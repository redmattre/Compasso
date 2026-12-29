/* =========================================================================
   session.js — l'interfaccia come VISTA: si puo' chiudere e riaprire

   Un plugin distrugge la sua finestra ogni volta che la chiudi e la
   ricostruisce da zero quando la riapri: vale per qualsiasi interfaccia,
   web o no. Quello che la fa "riaprire com'era" e' sempre lo stesso
   meccanismo: lo stato non vive nella finestra ma nel plugin, e la
   finestra, nascendo, se lo fa ridare.

   Qui "lo stato" e' tutto cio' che l'interfaccia sa e il motore RNBO no:
   le zone come le hai disegnate, i preset, i nomi delle casse e dei
   subset, quale paradigma e quale pannello stavi guardando, la memoria
   dei pannelli non a schermo. I VALORI dei parametri no: quelli li tiene
   gia' il motore, e la DAW li salva per conto suo.

   Tre momenti:
     snapshot()  raccoglie lo stato da ogni file in un solo oggetto
     restore(s)  lo rimette al suo posto, nell'ordine giusto
     avvia()     chiamata da max-bridge prima di mandare qualsiasi cosa:
                 chiede a chi ospita la pagina (window.GloboHost) lo stato
                 salvato, lo ripristina, e da li' in poi lo riconsegna ogni
                 volta che cambia

   Chi ospita la pagina decide dove lo stato va a finire. Nel plugin lo
   prende il processore e lo scrive nel progetto della DAW (host-bridge.js).
   In Max window.GloboHost non c'e', e questo file non fa niente.

   AGGIUNGERE UN PEZZO DI STATO: se un file tiene qualcosa in una variabile
   sua, va esposto con una coppia getSession()/setSession() su quel file e
   aggiunto qui sotto in snapshot() e restore(). Se invece e' gia' dentro
   uno dei pezzi esistenti, non c'e' niente da fare.
   ========================================================================= */
(function () {
  'use strict';

  var VERSIONE = 1;
  var OGNI_MS  = 300;      // ogni quanto si controlla se c'e' qualcosa da salvare

  function prova(nome, fn) {
    // Un pezzo di stato rovinato non deve impedire all'interfaccia di
    // aprirsi: si salta quel pezzo, si dice quale, e si va avanti.
    try { return fn(); }
    catch (e) { console.warn('[session] ' + nome + ': ' + (e && e.message ? e.message : e)); }
    return undefined;
  }

  function snapshot() {
    var cs = window.CircleState || {};
    var iso = window.CircleIsoAPI;
    return {
      v:      VERSIONE,
      rig:    window.RigAPI    && window.RigAPI.getSession    ? window.RigAPI.getSession()    : null,
      app:    window.AppBridge && window.AppBridge.getSession ? window.AppBridge.getSession() : null,
      arcs:   window.ArcsAPI   && window.ArcsAPI.getSession   ? window.ArcsAPI.getSession()   : null,
      bridge: window.MaxBridge && window.MaxBridge.getSession ? window.MaxBridge.getSession() : null,
      preset: window.GloboPresets && window.GloboPresets.getSession ? window.GloboPresets.getSession() : null,
      vista: {
        selected:        cs.selected,
        ghostOpposition: cs.ghostOpposition,
        showSpeakers:    !!cs.showSpeakers,
        iso:             !!(iso && iso.isActive && iso.isActive()),
        isoRot:          iso && iso.getRotation ? iso.getRotation() : null
      }
    };
  }

  /* L'ORDINE CONTA.
     1. l'impianto: il menu dei subgroup elenca i subset in uso, quindi le
        casse devono esserci prima che qualcuno provi a selezionarli
     2. app: algoritmo, coppia stereo, tabella degli spread, impostazioni
     3. zone, preset e paradigma corrente (che ridisegna il suo pannello)
     4. il ponte per ULTIMO: la memoria dei pannelli viene scritta a ogni
        cambio di paradigma, e il punto 3 ne fa uno. Ripristinandola prima
        verrebbe sovrascritta con i default del pannello appena disegnato. */
  function restore(s) {
    if (!s || typeof s !== 'object') return false;

    // niente verso il motore finche' non e' tutto al suo posto
    var ponte = window.MaxBridge;
    if (ponte && ponte.hold) ponte.hold(true);

    prova('impianto', function () { if (s.rig && window.RigAPI && window.RigAPI.setSession) window.RigAPI.setSession(s.rig); });
    prova('app',      function () { if (s.app && window.AppBridge && window.AppBridge.setSession) window.AppBridge.setSession(s.app); });

    prova('vista', function () {
      var v = s.vista; if (!v) return;
      var cs = window.CircleState;
      if (cs) {
        if (typeof v.selected === 'number') cs.selected = v.selected;
        if (v.ghostOpposition) cs.ghostOpposition = v.ghostOpposition;
        cs.showSpeakers = !!v.showSpeakers;
        var b = document.getElementById('speaker-viz-toggle');
        if (b) b.classList.toggle('active', cs.showSpeakers);
      }
      var iso = window.CircleIsoAPI;
      if (iso) {
        if (iso.setRotation && typeof v.isoRot === 'number') iso.setRotation(v.isoRot);
        if (iso.isActive && iso.isActive() !== !!v.iso) { if (v.iso) iso.show(); else iso.hide(); }
      }
    });

    prova('zone e preset', function () { if (s.arcs && window.ArcsAPI && window.ArcsAPI.setSession) window.ArcsAPI.setSession(s.arcs); });
    prova('ponte',         function () { if (s.bridge && window.MaxBridge && window.MaxBridge.setSession) window.MaxBridge.setSession(s.bridge); });
    // il nome del preset caricato: per ultimo, dopo che il banco e' tornato
    prova('preset',        function () { if (s.preset && window.GloboPresets && window.GloboPresets.setSession) window.GloboPresets.setSession(s.preset); });

    prova('ridisegno', function () { if (window.CircleAPI) window.CircleAPI.draw(); });
    if (ponte && ponte.hold) ponte.hold(false);
    return true;
  }

  var ultimoSalvato = null;

  function salvaSeCambiato() {
    var host = window.GloboHost;
    if (!host || !host.saveState) return;
    var testo = prova('snapshot', function () { return JSON.stringify(snapshot()); });
    if (!testo || testo === ultimoSalvato) return;
    ultimoSalvato = testo;
    host.saveState(testo);
  }

  function avvia() {
    var host = window.GloboHost;
    if (!host) return false;                             // Max, o un browser qualsiasi

    // 1. cosa ha GIA' il motore: il ponte non lo rimandera'
    var valori = host.loadParams ? host.loadParams() : null;
    if (valori && window.MaxBridge && window.MaxBridge.seed) window.MaxBridge.seed(valori);

    // 2. com'era l'interfaccia l'ultima volta
    var salvato = host.loadState ? host.loadState() : null;
    var ripreso = salvato ? restore(salvato) : false;
    /* 2b. per i parametri che l'automazione puo' aver cambiato a finestra
       chiusa vale il motore. Solo se c'era uno stato: un'istanza mai aperta
       ha nel motore i default dell'export, che non sono quelli della pagina. */
    if (ripreso && window.MaxBridge && window.MaxBridge.adotta) window.MaxBridge.adotta(valori);

    // 3. da qui in poi, ogni cambiamento torna a chi ospita la pagina
    setInterval(salvaSeCambiato, OGNI_MS);
    window.addEventListener('pagehide', salvaSeCambiato);
    document.addEventListener('visibilitychange', salvaSeCambiato);

    // 4. lo stato puo' anche essere sostituito a finestra aperta: succede
    //    quando la DAW carica un progetto o richiama un suo preset
    if (host.onRestore) {
      host.onRestore(function (nuovo, nuoviValori, condivisi) {
        if (nuoviValori && window.MaxBridge && window.MaxBridge.seed) window.MaxBridge.seed(nuoviValori);
        if (nuovo) restore(nuovo);
        if (nuovo && nuoviValori && window.MaxBridge && window.MaxBridge.adotta) window.MaxBridge.adotta(nuoviValori);
        if (window.GloboGroups) window.GloboGroups.riparti(condivisi);
        ultimoSalvato = prova('snapshot', function () { return JSON.stringify(snapshot()); }) || null;
        if (window.MaxBridge && window.MaxBridge.refresh) window.MaxBridge.refresh();
      });
    }

    // true = la pagina e' ripartita da uno stato salvato, non dai default
    return ripreso;
  }

  window.GloboSession = { snapshot: snapshot, restore: restore, avvia: avvia, VERSIONE: VERSIONE };
})();
