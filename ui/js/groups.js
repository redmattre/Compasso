/* =========================================================================
   groups.js — le impostazioni "global", uguali in tutte le istanze

   Nelle impostazioni ogni scheda ha il suo interruttore global / stray.
   Global vuol dire: quello che imposto qui vale per tutte le istanze del
   plugin aperte su questo computer, comprese quelle che aprirò dopo.
   Stray vuol dire: questa istanza fa per conto suo.

   Il trasporto (i messaggi fra le istanze) non sta qui: lo fa il plugin, e
   lo fa anche a finestra chiusa. Qui si decide COSA viaggia.

   Un GRUPPO e' un pezzo di impostazioni che viaggia tutto insieme:

       rig     l'impianto: casse, posizioni, subset e i loro nomi
       audio   tutto il pannello Audio

   Di ogni gruppo viaggiano tre cose, in un unico testo:

       state    com'e' l'interfaccia, per chi lo riceve a finestra aperta o
                la aprira' poi
       params   i parametri del motore, { nome: valore }: il plugin che
                riceve li scrive nel suo motore anche a finestra chiusa
       remap    regole per i parametri il cui valore dipende da chi riceve
                (vedi parametriAudio in max-bridge.js)

   LA REGOLA CHE EVITA I DISASTRI: un gruppo parte solo quando viene
   MODIFICATO, mai perche' una finestra si e' aperta. Se bastasse aprire
   una finestra, la prima istanza aperta dopo aver caricato un progetto
   imporrebbe il suo impianto a tutte le altre, anche se e' quello di
   default.

   AGGIUNGERE UN GRUPPO: una voce in GRUPPI qui sotto, con la scheda delle
   impostazioni a cui appartiene e tre funzioni: leggi, scrivi, parametri.
   Nel C++ non c'e' niente da toccare.
   ========================================================================= */
(function () {
  'use strict';

  var OGNI_MS = 300;

  var GRUPPI = {
    rig: {
      scheda:    'rig',
      leggi:     function () { return window.RigAPI.getShared(); },
      scrivi:    function (s) { window.RigAPI.setShared(s); },
      parametri: function () { return window.MaxBridge.groupParams('rig'); }
    },
    audio: {
      scheda:    'audio',
      leggi:     function () { return window.AppBridge.getAudioSession(); },
      scrivi:    function (s) { window.AppBridge.setAudioSession(s); },
      parametri: function () { return window.MaxBridge.groupParams('audio'); }
    }
  };

  var host = null;
  var ultimo = Object.create(null);     // per gruppo: lo stato gia' noto, come testo

  function globale(nome) {
    return window.AppBridge.getGs(GRUPPI[nome].scheda) !== 'stray';
  }

  function fotografa(nome) {
    try { return JSON.stringify(GRUPPI[nome].leggi()); }
    catch (e) { console.warn('[groups] ' + nome + ': ' + e.message); return null; }
  }

  /** Un gruppo arrivato da un'altra istanza (o trovato all'apertura). */
  function applica(nome, testo) {
    var g = GRUPPI[nome];
    if (!g || !testo || !globale(nome)) return;
    var m;
    try { m = JSON.parse(testo); } catch (e) { return; }
    if (!m || m.state === undefined) return;

    var ponte = window.MaxBridge;
    /* E' gia' cosi' (succede a ogni apertura della finestra, quando il
       plugin riconsegna i gruppi che la pagina ha gia' letto): non c'e'
       niente da riscrivere ne' da ridisegnare. */
    if (JSON.stringify(m.state) === fotografa(nome)) {
      if (ponte && ponte.seed && m.params) ponte.seed(m.params);
      ultimo[nome] = fotografa(nome);
      return;
    }
    // niente verso il motore mentre l'interfaccia cambia: i valori li ha
    // gia' scritti il plugin, direttamente
    if (ponte && ponte.hold) ponte.hold(true);
    try { g.scrivi(m.state); }
    catch (e) { console.warn('[groups] ' + nome + ': ' + e.message); }
    if (ponte && ponte.hold) ponte.hold(false);
    if (ponte && ponte.seed && m.params) ponte.seed(m.params);

    // quello che ho appena ricevuto non e' una modifica MIA: non va rimandato
    ultimo[nome] = fotografa(nome);
    if (window.CircleAPI) window.CircleAPI.draw();
  }

  /** Ogni tanto: e' cambiato qualcosa in un gruppo global? Allora parte. */
  function controlla() {
    Object.keys(GRUPPI).forEach(function (nome) {
      if (!globale(nome)) return;
      var ora = fotografa(nome);
      if (ora === null || ora === ultimo[nome]) return;
      ultimo[nome] = ora;
      var p = GRUPPI[nome].parametri() || {};
      host.shareGroup(nome, JSON.stringify({
        state:  JSON.parse(ora),
        params: p.params || {},
        remap:  p.remap  || {}
      }));
    });
  }

  function riparti(condivisi) {
    if (!host) return;
    Object.keys(GRUPPI).forEach(function (nome) {
      host.setWanted(nome, globale(nome));
      if (condivisi && condivisi[nome]) applica(nome, condivisi[nome]);
      ultimo[nome] = fotografa(nome);       // da qui si misurano le modifiche
    });
  }

  function avvia() {
    host = window.GloboHost;
    if (!host || !host.shareGroup) { host = null; return; }   // Max, o un browser
    riparti(host.loadShared ? host.loadShared() : null);
    host.onShared(applica);
    setInterval(controlla, OGNI_MS);
  }

  /** La pagina ha finito di partire (lo chiama max-bridge.js, DOPO aver
      mandato al motore il suo stato iniziale): si chiede al plugin di
      riconsegnare i gruppi condivisi. Un'istanza appena aggiunta al
      progetto li riceve dalle altre pochi istanti dopo essere nata, cioe'
      mentre la sua pagina si sta ancora caricando: senza questa domanda
      resterebbe con l'impianto di default finche' qualcuno non ne modifica
      uno. L'ordine conta: se la domanda partisse prima dello stato
      iniziale, quello arriverebbe dopo la risposta e la sovrascriverebbe
      nel motore. */
  function pronta() {
    if (host && host.pronta) host.pronta();
  }

  /** L'interruttore global / stray di una scheda e' stato toccato. */
  function gsCambiato(scheda, valore) {
    if (!host) return;
    Object.keys(GRUPPI).forEach(function (nome) {
      if (GRUPPI[nome].scheda !== scheda) return;
      host.setWanted(nome, valore !== 'stray');
      // tornare global non e' una modifica: si aspetta quello che hanno le
      // altre, non si impone il proprio
      ultimo[nome] = fotografa(nome);
    });
  }

  window.GloboGroups = { avvia: avvia, riparti: riparti, gsCambiato: gsCambiato, pronta: pronta };
})();
