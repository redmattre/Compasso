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
        cb(daTesto(m && m.state), daTesto(m && m.params));
      });
    }
  };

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
