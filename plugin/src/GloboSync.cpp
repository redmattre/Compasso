#include "GloboSync.h"

/*  Il formato OSC, quel poco che serve.

    Un messaggio OSC e' fatto cosi': l'indirizzo ("/smov2/hello"), poi una
    stringa che elenca i tipi degli argomenti (",sis"), poi gli argomenti.
    Tutto allineato a 4 byte; gli interi sono a 32 bit con il byte piu'
    significativo per primo. Qui servono solo tre tipi: stringa, intero e
    blocco di byte.

    E' scritto a mano, in sessanta righe, e non con il modulo OSC di JUCE:
    il suo ricevitore, su un errore di lettura del socket, o si ferma o
    interpreta dei byte a caso; e scrivendo a porte dove non ascolta
    nessuno (qui succede di continuo, e' cosi' che le istanze si cercano)
    Windows quell'errore lo segnala.                                        */
namespace
{
    const char* const helloAddress = "/smov2/hello";
    const char* const groupAddress = "/smov2/group";
    const char* const byeAddress   = "/smov2/bye";

    const int   chunkSize       = 3500;    // sta in un pacchetto UDP senza frammentarsi troppo
    const int   helloIntervalMs = 1000;
    const int   peerTimeoutMs   = 5000;
    const char* const localhost = "127.0.0.1";

    struct Writer
    {
        juce::MemoryOutputStream out;
        juce::String types { "," };
        juce::MemoryOutputStream args;

        static void pad (juce::MemoryOutputStream& s)
        {
            while (s.getDataSize() % 4 != 0)
                s.writeByte (0);
        }

        static void putString (juce::MemoryOutputStream& s, const juce::String& text)
        {
            const auto* utf8 = text.toRawUTF8();
            s.write (utf8, text.getNumBytesAsUTF8());
            s.writeByte (0);
            pad (s);
        }

        Writer& string (const juce::String& text)   { types << "s"; putString (args, text); return *this; }
        Writer& integer (int value)                 { types << "i"; args.writeIntBigEndian (value); return *this; }
        Writer& blob (const void* data, size_t size)
        {
            types << "b";
            args.writeIntBigEndian (static_cast<int> (size));
            args.write (data, size);
            pad (args);
            return *this;
        }

        juce::MemoryBlock finish (const char* address)
        {
            juce::MemoryOutputStream packet;
            putString (packet, address);
            putString (packet, types);
            packet.write (args.getData(), args.getDataSize());
            return packet.getMemoryBlock();
        }
    };

    struct Reader
    {
        const char* data;
        size_t size, pos = 0;
        bool ok = true;

        Reader (const char* d, size_t n) : data (d), size (n) {}

        juce::String string()
        {
            const auto start = pos;
            while (pos < size && data[pos] != 0)
                ++pos;
            if (pos >= size) { ok = false; return {}; }
            auto text = juce::String::fromUTF8 (data + start, static_cast<int> (pos - start));
            pos = (pos + 4) & ~size_t (3);           // lo zero finale, poi l'allineamento
            return text;
        }

        int integer()
        {
            if (pos + 4 > size) { ok = false; return 0; }
            const auto value = static_cast<int> (juce::ByteOrder::bigEndianInt (data + pos));
            pos += 4;
            return value;
        }

        juce::MemoryBlock blob()
        {
            const auto length = integer();
            if (! ok || length < 0 || pos + static_cast<size_t> (length) > size) { ok = false; return {}; }
            juce::MemoryBlock block (data + pos, static_cast<size_t> (length));
            pos = (pos + static_cast<size_t> (length) + 3) & ~size_t (3);
            return block;
        }
    };
}

//==============================================================================
GloboSync::GloboSync()
    : juce::Thread ("Globo sync")
{
    myId = juce::Uuid().toString();
}

GloboSync::~GloboSync()
{
    stop();
}

bool GloboSync::start (int newBasePort)
{
    stop();
    basePort = juce::jlimit (1024, 65535 - portRange, newBasePort);

    for (int port = basePort; port < basePort + portRange; ++port)
    {
        auto candidate = std::make_unique<juce::DatagramSocket> (false);
        /*  JUCE crea ogni socket UDP con il "riuso dell'indirizzo" acceso.
            Su Windows e su Linux questo permette a due programmi di mettersi
            in ascolto sulla STESSA porta, e a quel punto i pacchetti arrivano
            a uno solo dei due, a caso. Qui serve l'opposto: se la porta e'
            presa il bind deve fallire, perche' e' cosi' che ogni istanza
            trova la sua. Quindi il riuso si spegne prima di provarci. */
        candidate->setEnablePortReuse (false);
        if (candidate->bindToPort (port, localhost))
        {
            socket = std::move (candidate);
            myPort = port;
            break;
        }
    }

    if (socket == nullptr)
        return false;

    startThread();
    startTimer (helloIntervalMs);
    sendHello();                       // subito: chi c'e' gia' risponde con quello che ha
    return true;
}

void GloboSync::stop()
{
    stopTimer();
    cancelPendingUpdate();

    if (socket != nullptr)
    {
        for (const auto& peer : peers)
            sendRaw (peer.first, Writer().string (myId).integer (myPort).finish (byeAddress));

        signalThreadShouldExit();
        socket->shutdown();
        stopThread (1000);
        socket.reset();
    }

    myPort = 0;
    const bool hadPeers = ! peers.empty();
    peers.clear();
    partials.clear();

    {
        const juce::ScopedLock lock (inboxLock);
        inbox.clear();
    }

    if (hadPeers && onPeersChanged)
        onPeersChanged();
}

//==============================================================================
// Il thread che ascolta: legge un pacchetto, lo decodifica, lo mette in coda
// per il thread dei messaggi. Non tocca nient'altro.
void GloboSync::run()
{
    juce::HeapBlock<char> buffer (65536);

    while (! threadShouldExit())
    {
        auto* s = socket.get();
        if (s == nullptr)
            return;

        const auto ready = s->waitUntilReady (true, 100);
        if (ready < 0)
        {
            wait (20);                             // un errore: si riprova, ma senza girare a vuoto
            continue;
        }
        if (ready == 0)
            continue;

        const auto bytes = s->read (buffer.getData(), 65536, false);
        if (bytes < 16)
            continue;                              // errore o pacchetto troppo corto per essere nostro

        Reader in (buffer.getData(), static_cast<size_t> (bytes));
        Incoming m;
        m.address = in.string();
        const auto types = in.string();

        if (m.address == helloAddress && types == ",sis")
        {
            m.id = in.string();  m.port = in.integer();  m.digest = in.string();
        }
        else if (m.address == groupAddress && types == ",sissiib")
        {
            m.id = in.string();  m.port = in.integer();  m.group = in.string();
            m.revision = in.string();  m.part = in.integer();  m.parts = in.integer();
            m.blob = in.blob();
        }
        else if (m.address == byeAddress && types == ",si")
        {
            m.id = in.string();  m.port = in.integer();
        }
        else
        {
            continue;                              // non e' roba nostra
        }

        if (! in.ok || m.id == myId)
            continue;

        {
            const juce::ScopedLock lock (inboxLock);
            inbox.push_back (std::move (m));
        }
        triggerAsyncUpdate();
    }
}

void GloboSync::handleAsyncUpdate()
{
    std::vector<Incoming> messages;
    {
        const juce::ScopedLock lock (inboxLock);
        messages.swap (inbox);
    }

    for (const auto& m : messages)
        handle (m);
}

//==============================================================================
bool GloboSync::isNewer (juce::int64 rev, const juce::String& origin, const Group& than)
{
    return rev > than.revision || (rev == than.revision && origin > than.origin);
}

void GloboSync::handle (const Incoming& m)
{
    if (socket == nullptr || m.port < basePort || m.port >= basePort + portRange || m.port == myPort)
        return;

    const auto now = juce::Time::currentTimeMillis();

    if (m.address == byeAddress)
    {
        if (peers.erase (m.port) > 0 && onPeersChanged)
            onPeersChanged();
        return;
    }

    // chiunque scriva e' vivo
    const bool isNew = peers.count (m.port) == 0;
    peers[m.port] = { m.id, now };
    if (isNew && onPeersChanged)
        onPeersChanged();

    if (m.address == helloAddress)
    {
        /*  Il riassunto dell'altro: "rig=1734300000000;audio=-1".
            -1 vuol dire "questo gruppo non lo voglio" (da lui e' stray).
            Per ogni gruppo che ho io: se lui non lo conosce, o ne ha una
            versione piu' vecchia, glielo mando. Se la sua e' piu' recente
            non faccio niente: me lo mandera' lui quando leggera' il mio hello. */
        std::map<juce::String, juce::int64> theirs;
        for (const auto& item : juce::StringArray::fromTokens (m.digest, ";", ""))
        {
            const auto name = item.upToFirstOccurrenceOf ("=", false, false);
            if (name.isNotEmpty())
                theirs[name] = item.fromFirstOccurrenceOf ("=", false, false).getLargeIntValue();
        }

        for (const auto& mine : groups)
        {
            const auto found = theirs.find (mine.first);
            if (found != theirs.end() && found->second < 0)
                continue;                                         // non lo vuole
            if (found == theirs.end() || found->second < mine.second.revision)
                sendGroupTo (m.port, mine.first);
        }

        if (isNew)
            sendHello();          // cosi' il nuovo arrivato mi vede subito, senza aspettare il prossimo giro
        return;
    }

    if (m.address == groupAddress)
    {
        if (m.parts < 1 || m.parts > 4096 || m.part < 0 || m.part >= m.parts || ! isWanted (m.group))
            return;

        const auto revision = m.revision.getLargeIntValue();
        const auto current = groups.find (m.group);
        if (current != groups.end() && ! isNewer (revision, m.id, current->second))
            return;                                               // ce l'ho gia', o ne ho uno piu' recente

        const auto key = m.id + "|" + m.group + "|" + m.revision;
        auto& partial = partials[key];
        if (partial.parts.empty())
        {
            partial.parts.resize (static_cast<size_t> (m.parts));
            partial.started = now;
        }
        if (static_cast<int> (partial.parts.size()) != m.parts)
            return;

        auto& slot = partial.parts[static_cast<size_t> (m.part)];
        if (slot.getSize() == 0)
        {
            slot = m.blob;
            ++partial.received;
        }

        if (partial.received < m.parts)
            return;

        juce::MemoryOutputStream whole;
        for (const auto& part : partial.parts)
            whole.write (part.getData(), part.getSize());
        partials.erase (key);

        Group g;
        g.payload  = whole.toUTF8();
        g.revision = revision;
        g.origin   = m.id;
        groups[m.group] = g;

        if (onGroup)
            onGroup (m.group, g);
    }
}

//==============================================================================
juce::String GloboSync::makeDigest() const
{
    juce::StringArray items;
    for (const auto& g : groups)
        items.add (g.first + "=" + juce::String (g.second.revision));
    for (const auto& name : declined)
        items.add (name + "=-1");
    return items.joinIntoString (";");
}

void GloboSync::sendHello()
{
    if (socket == nullptr)
        return;

    const auto packet = Writer().string (myId).integer (myPort).string (makeDigest()).finish (helloAddress);

    // a tutto l'intervallo, non solo a chi conosco: e' cosi' che ci si trova
    for (int port = basePort; port < basePort + portRange; ++port)
        if (port != myPort)
            sendRaw (port, packet);
}

void GloboSync::sendGroupTo (int port, const juce::String& group)
{
    const auto found = groups.find (group);
    if (found == groups.end())
        return;

    const auto& g = found->second;
    const auto* bytes = g.payload.toRawUTF8();
    const auto total = static_cast<int> (g.payload.getNumBytesAsUTF8());
    const auto parts = juce::jmax (1, (total + chunkSize - 1) / chunkSize);

    for (int part = 0; part < parts; ++part)
    {
        const auto offset = part * chunkSize;
        const auto length = juce::jmin (chunkSize, total - offset);

        sendRaw (port, Writer().string (g.origin).integer (myPort).string (group)
                               .string (juce::String (g.revision)).integer (part).integer (parts)
                               .blob (bytes + offset, static_cast<size_t> (juce::jmax (0, length)))
                               .finish (groupAddress));
    }
}

void GloboSync::sendRaw (int port, const juce::MemoryBlock& packet)
{
    if (socket != nullptr)
        socket->write (localhost, port, packet.getData(), static_cast<int> (packet.getSize()));
}

void GloboSync::timerCallback()
{
    const auto now = juce::Time::currentTimeMillis();

    bool changed = false;
    for (auto it = peers.begin(); it != peers.end();)
    {
        if (now - it->second.lastSeen > peerTimeoutMs) { it = peers.erase (it); changed = true; }
        else                                            ++it;
    }

    for (auto it = partials.begin(); it != partials.end();)
    {
        if (now - it->second.started > peerTimeoutMs) it = partials.erase (it);
        else                                          ++it;
    }

    if (changed && onPeersChanged)
        onPeersChanged();

    sendHello();
}

//==============================================================================
void GloboSync::publish (const juce::String& group, const juce::String& payload)
{
    if (! isWanted (group))
        return;                        // qui e' stray: non si annuncia niente

    auto& g = groups[group];
    g.revision = juce::jmax (juce::Time::currentTimeMillis(), g.revision + 1);
    g.payload  = payload;
    g.origin   = myId;

    for (const auto& peer : peers)
        sendGroupTo (peer.first, group);
}

void GloboSync::restore (const juce::String& group, const Group& saved)
{
    if (isWanted (group))
        groups[group] = saved;
}

void GloboSync::setWanted (const juce::String& group, bool wanted)
{
    if (wanted)
    {
        declined.erase (group);
    }
    else
    {
        declined.insert (group);
        groups.erase (group);
    }
}

GloboSync::Group GloboSync::get (const juce::String& group) const
{
    const auto found = groups.find (group);
    return found != groups.end() ? found->second : Group();
}

juce::StringArray GloboSync::getDeclinedGroups() const
{
    juce::StringArray names;
    for (const auto& name : declined)
        names.add (name);
    return names;
}

juce::StringArray GloboSync::getGroupNames() const
{
    juce::StringArray names;
    for (const auto& g : groups)
        names.add (g.first);
    return names;
}
