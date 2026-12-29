/* =========================================================================
   host-bridge.js — lo stesso contratto di jweb, dentro un plugin

   max-bridge.js parla con il mondo esterno attraverso due sole funzioni:

       window.max.outlet(nome, valore...)     pagina -> motore
       window.max.bindInlet(nome, callback)   motore -> pagina

   In Max le fornisce jweb. Dentro il VST non esistono, e questo file le
   ricrea sopra il canale di JUCE (window.__JUCE__.backend), cosi' tutto il
   resto dell'interfaccia non sa e non deve sapere dove sta girando.

   Va caricato PRIMA di max-bridge.js, che decide se e' "dentro Max"
   guardando window.max nel momento in cui parte.

   Dentro jweb questo file non fa niente: window.max c'e' gia'.
   In un browser normale nemmeno: window.__JUCE__ non c'e'.
   ========================================================================= */
(function () {
  'use strict';

  if (window.max) return;                               // jweb: gia' a posto
  var juce = window.__JUCE__;
  if (!juce || !juce.backend) return;                   // browser normale

  /* Uscite a messaggi del patcher RNBO che l'interfaccia conosce con un
     altro nome. Nel device Max for Live questa traduzione la fa un
     [prepend viz] dopo l'ultima uscita; qui la fa questa tabella.
     Sparisce il giorno in cui nel patcher [out 66] diventa [outport viz]:
     a quel punto il nome arriva gia' giusto, in Max e nel plugin. */
  var ALIAS = { out66: 'viz' };

  var ascoltatori = Object.create(null);

  juce.backend.addEventListener('globoIn', function (m) {
    if (!m || !m.tag) return;
    if (m.tag === '__sconosciuto') {
      console.warn('[host-bridge] il motore non ha un parametro chiamato "' +
                   (m.args && m.args[0]) + '": nome cambiato nel patcher RNBO?');
      return;
    }
    var nome = ALIAS[m.tag] || m.tag;
    var lista = ascoltatori[nome];
    if (!lista) return;
    for (var i = 0; i < lista.length; i++) lista[i].apply(null, m.args || []);
  });

  /* --- lo stato dell'interfaccia (vedi session.js) -----------------------
     Il plugin consegna alla pagina, nel momento in cui nasce, due cose:
     com'era l'interfaccia l'ultima volta (state) e i valori che il motore
     ha in questo momento (params). Arrivano come testo JSON dentro
     initialisationData, cioe' sono disponibili subito, prima che parta
     qualsiasi altro script: nessuna attesa, nessun primo fotogramma con
     i default. */
  var iniziale = (juce.initialisationData && juce.initialisationData.globo &&
                  juce.initialisationData.globo[0]) || {};

  function daTesto(t) {
    if (!t || typeof t !== 'string') return null;
    try { return JSON.parse(t); } catch (e) { return null; }
  }

  window.GloboHost = {
    nome: 'juce',
    loadState:  function () { return daTesto(iniziale.state); },
    loadParams: function () { return daTesto(iniziale.params); },
    saveState:  function (testo) { juce.backend.emitEvent('globoState', testo); },
    onRestore:  function (cb) {
      juce.backend.addEventListener('globoRestore', function (m) {
        if (m && m.sync) sincronia = m.sync;
        cb(daTesto(m && m.state), daTesto(m && m.params), daTesto(m && m.shared));
      });
    },

    /* --- i gruppi condivisi con le altre istanze (vedi groups.js) ---------
       Un gruppo e' un nome ("rig", "audio") piu' un testo JSON. La pagina
       lo consegna al plugin quando lo modifica; il plugin lo spedisce alle
       altre istanze e riconsegna alla pagina quelli che arrivano da fuori. */
    loadShared: function () { return daTesto(iniziale.shared) || {}; },
    shareGroup: function (nome, testo) { juce.backend.emitEvent('globoShare', { group: nome, payload: testo }); },
    setWanted:  function (nome, vuole) { juce.backend.emitEvent('globoWanted', { group: nome, wanted: !!vuole }); },
    onShared:   function (cb) {
      juce.backend.addEventListener('globoShared', function (m) { if (m) cb(m.group, m.payload); });
    },
    /* "Sono pronta": la pagina ha finito di partire e ascolta. Il plugin
       risponde riconsegnando i gruppi condivisi che ha in quel momento.
       Serve perche' quelli letti con loadShared sono una fotografia fatta
       quando la finestra e' stata creata, e un gruppo arrivato mentre la
       pagina si stava ancora caricando non lo sentiva nessuno. */
    pronta:     function () { juce.backend.emitEvent('globoPageReady', {}); },

    /* --- i parametri che cambiano senza passare dalla pagina --------------
       watch: l'elenco dei parametri da tenere d'occhio. Il plugin li
       controlla sessanta volte al secondo e manda quelli cambiati
       (automazione della DAW, cursori generici dell'host, setparam nel
       patcher) come [[nome, valore], ...]. Quelli scritti dalla pagina non
       tornano indietro.
       gesture: la pagina comincia o finisce di toccare un parametro, perche'
       la DAW in Touch/Latch scriva la curva intera. */
    watch:      function (nomi) { juce.backend.emitEvent('globoWatch', { names: nomi || [] }); },
    onParams:   function (cb) {
      juce.backend.addEventListener('globoParams', function (m) { cb(m && m.changed); });
    },
    gesture:    function (nome, inizio) {
      juce.backend.emitEvent('globoGesture', { name: String(nome), on: !!inizio });
    },

    /* --- salvare un file --------------------------------------------------
       Dentro la finestra web di un plugin un "download" non va da nessuna
       parte. Il file lo scrive quindi il plugin, dopo aver aperto la sua
       finestra "Salva con nome". E' un servizio generico: un nome proposto
       e un testo. La risposta arriva a cb: { ok, name } oppure { ok: false }. */
    saveFile: function (nome, testo, cb) {
      attesaSalvataggio = cb || null;
      juce.backend.emitEvent('globoSaveFile', { name: String(nome), text: String(testo) });
    },

    /* --- i preset su file (vedi presets.js) --------------------------------
       Il plugin si occupa solo dei file: elenca i preset di fabbrica (dentro
       il plugin) e quelli dell'utente (Documenti/Compasso/Presets), legge e
       scrive testi, apre le finestre di dialogo. Il contenuto lo conosce
       solo la pagina.
         presetList(cb)        cb([{ id, name, category, factory }])
         presetRead(id, cb)    cb({ ok, text, name, category })
         presetSave(nome, testo, cb)  "Salva con nome" nella cartella dei
                               preset: cb({ ok, id, name, category })
         presetOpen(cb)        "Apri" da qualunque cartella: cb come presetRead */
    presetList: function (cb) { attesa.lista = cb; juce.backend.emitEvent('globoPresetList', {}); },
    presetRead: function (id, cb) { attesa.testo = cb; juce.backend.emitEvent('globoPresetRead', { id: String(id) }); },
    presetSave: function (nome, testo, cb) {
      attesa.salvato = cb;
      juce.backend.emitEvent('globoPresetSave', { name: String(nome), text: String(testo) });
    },
    presetOpen: function (cb) { attesa.testo = cb; juce.backend.emitEvent('globoPresetOpen', {}); },

    /* --- la scheda Network ------------------------------------------------ */
    syncInfo: function () { return sincronia; },
    setSync:  function (cfg) {
      juce.backend.emitEvent('globoSyncSet', { enabled: !!cfg.enabled, basePort: cfg.basePort | 0 });
    }
  };

  var attesa = { lista: null, testo: null, salvato: null };
  function rispondi(chi, valore) {
    var cb = attesa[chi];
    attesa[chi] = null;
    if (cb) cb(valore);
  }
  juce.backend.addEventListener('globoPresetItems', function (m) { rispondi('lista', (m && m.items) || []); });
  juce.backend.addEventListener('globoPresetText',  function (m) { rispondi('testo', m || { ok: false }); });
  juce.backend.addEventListener('globoPresetSaved', function (m) { rispondi('salvato', m || { ok: false }); });

  var attesaSalvataggio = null;
  juce.backend.addEventListener('globoFileSaved', function (r) {
    var cb = attesaSalvataggio;
    attesaSalvataggio = null;
    if (cb) cb(r || { ok: false });
  });

  var sincronia = iniziale.sync || null;
  juce.backend.addEventListener('globoSyncInfo', function (info) {
    sincronia = info;
    if (window.NetworkAPI) window.NetworkAPI.refresh(info);
  });

  window.max = {
    host: 'juce',
    outlet: function (nome) {
      juce.backend.emitEvent('globoSend', {
        name: String(nome),
        args: Array.prototype.slice.call(arguments, 1)
      });
    },
    bindInlet: function (nome, cb) {
      (ascoltatori[nome] = ascoltatori[nome] || []).push(cb);
    }
  };
})();
