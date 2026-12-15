#pragma once

#include <juce_core/juce_core.h>
#include <juce_events/juce_events.h>
#include <functional>
#include <map>
#include <set>
#include <vector>

/*  La sincronizzazione fra le istanze del plugin.

    COSA FA
    Tiene allineati, fra tutte le istanze aperte SULLO STESSO COMPUTER, dei
    "gruppi" di impostazioni (l'impianto, il pannello Audio...). Un gruppo e'
    un nome piu' un testo; cosa ci sia dentro il testo qui non interessa.
    Quando un'istanza pubblica un gruppo, le altre lo ricevono. Un'istanza
    che nasce dopo lo riceve appena si presenta.

    COME
    Messaggi OSC su UDP, solo sull'indirizzo locale 127.0.0.1: non escono
    dal computer, non hanno bisogno di una rete accesa e non svegliano il
    firewall. Su un indirizzo locale pero' una porta la puo' ascoltare un
    solo programma alla volta, quindi le istanze non condividono UNA porta:
    ognuna prende la prima libera a partire dalla porta base (quella scelta
    nella scheda Network) e si presenta alle altre scrivendo a tutte le
    porte dell'intervallo. Da li' in poi ognuna sa dove stanno le altre.

    I messaggi sono tre:
      /smov2/hello   chi sono, su che porta ascolto, che versione ho di
                     ogni gruppo. Una volta al secondo, a tutto l'intervallo.
      /smov2/group   un gruppo, a pezzi se e' lungo.
      /smov2/bye     me ne vado.

    Non c'e' un messaggio "mandami lo stato": basta l'hello. Chi lo riceve
    confronta le versioni e, se ne ha una piu' recente, la spedisce. Cosi'
    un'istanza appena nata, un pacchetto perso e due istanze rimaste
    indietro si sistemano tutti allo stesso modo, entro un secondo.

    CHI VINCE
    La versione di un gruppo e' l'istante in cui e' stato modificato
    (millisecondi). Vince la piu' recente; a parita', l'identificativo
    dell'istanza piu' alto, cosi' tutte scelgono la stessa.

    Tutto cio' che e' pubblico va chiamato dal thread dei messaggi, e le
    callback arrivano su quel thread.                                       */
class GloboSync : private juce::Thread,
                  private juce::Timer,
                  private juce::AsyncUpdater
{
public:
    struct Group
    {
        juce::String payload;
        juce::int64  revision = 0;
        juce::String origin;          // l'istanza che l'ha modificato
    };

    static constexpr int defaultBasePort = 41840;
    static constexpr int portRange       = 64;     // quante istanze al massimo

    GloboSync();
    ~GloboSync() override;

    /** Si mette in ascolto sulla prima porta libera da basePort in su.
        Ritorna false se nell'intervallo non ce n'e' nessuna. */
    bool start (int basePort);
    void stop();

    bool isRunning() const      { return socket != nullptr; }
    int  getPort() const        { return myPort; }
    int  getBasePort() const    { return basePort; }
    int  getNumPeers() const    { return static_cast<int> (peers.size()); }
    const juce::String& getInstanceId() const   { return myId; }

    /** Una modifica fatta QUI: prende una versione nuova e parte verso
        tutte le altre istanze. */
    void publish (const juce::String& group, const juce::String& payload);

    /** Un gruppo ripreso da un progetto salvato: si mette in memoria con la
        versione che aveva, senza annunciarlo come modifica. Se un'altra
        istanza ne ha uno piu' recente arrivera' da solo. */
    void restore (const juce::String& group, const Group& saved);

    /** Questa istanza vuole ricevere questo gruppo? Di default si'.
        Con false il gruppo qui e' "stray": si dimentica quello che c'era in
        memoria, non lo si riceve piu', e lo si dice alle altre istanze
        perche' smettano di proporlo. */
    void setWanted (const juce::String& group, bool wanted);
    bool isWanted (const juce::String& group) const   { return declined.count (group) == 0; }
    juce::StringArray getDeclinedGroups() const;

    bool  has (const juce::String& group) const   { return groups.count (group) != 0; }
    Group get (const juce::String& group) const;
    juce::StringArray getGroupNames() const;

    /** E' arrivato un gruppo piu' recente di quello che c'era. */
    std::function<void (const juce::String& group, const Group&)> onGroup;

    /** E' cambiato il numero di istanze in vista. */
    std::function<void()> onPeersChanged;

private:
    struct Incoming
    {
        juce::String address, id, group, revision, digest;
        int port = 0, part = 0, parts = 0;
        juce::MemoryBlock blob;
    };

    struct Peer      { juce::String id; juce::int64 lastSeen = 0; };
    struct Partial   { std::vector<juce::MemoryBlock> parts; int received = 0; juce::int64 started = 0; };

    void run() override;
    void timerCallback() override;
    void handleAsyncUpdate() override;

    void handle (const Incoming&);
    void sendHello();
    void sendGroupTo (int port, const juce::String& group);
    void sendRaw (int port, const juce::MemoryBlock& packet);
    juce::String makeDigest() const;
    static bool isNewer (juce::int64 rev, const juce::String& origin, const Group& than);

    std::unique_ptr<juce::DatagramSocket> socket;
    int basePort = defaultBasePort;
    int myPort   = 0;
    juce::String myId;

    std::map<juce::String, Group>   groups;
    std::set<juce::String>          declined;       // i gruppi che qui sono "stray"
    std::map<int, Peer>             peers;
    std::map<juce::String, Partial> partials;

    juce::CriticalSection      inboxLock;
    std::vector<Incoming>      inbox;

    JUCE_DECLARE_NON_COPYABLE_WITH_LEAK_DETECTOR (GloboSync)
};
