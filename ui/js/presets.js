/* =========================================================================
   presets.js — i preset su file

   UN PRESET e' il banco intero delle 16 scene (la colonna a sinistra del
   cerchio) piu' la modalita' stereo. Non contiene MAI l'impianto, le
   impostazioni Audio, il subset scelto, l'algoritmo ne' il moltiplicatore
   di velocita': caricare un preset non deve cambiare la sala.

   Il file e' JSON, con un formato nostro e versionato:

     { "format": "compasso-preset", "version": 1,
       "name": "Slow orbit", "category": "Rotations",
       "scenes": [ ...16 scene, null quelle vuote... ], "current": 0,
       "settings": { "pair": "single" } }

   Le scene sono quelle di arcs.js (snapshotState), senza `subgroups`.
   Niente nomi di parametri RNBO: se il patcher cambia, i preset restano
   validi. Se un giorno il formato cambia, `version` sale e qui sotto si
   converte (vedi `leggi`).

   DOVE STANNO i file non lo sa questa pagina: lo sa chi la ospita (il
   plugin: GloboHost.preset*). I preset di fabbrica sono dentro il plugin
   (cartella `presets/` del progetto), quelli dell'utente in
   Documenti/Compasso/Presets; la categoria e' il nome della cartella.
   Senza host (Max, un browser) restano solo Default, e Save/Load passano
   per download e scelta di un file.

   Nella barra in alto: il nome del preset caricato, con * se da allora
   il banco e' cambiato. Il nome si salva nel progetto (sessione).
   ========================================================================= */
(function () {
  'use strict';

  const FORMATO = 'compasso-preset';
  const VERSIONE = 1;
  const RITARDO_SOTTOMENU_MS = 350;
  const $ = id => document.getElementById(id);
  const host = () => window.GloboHost && window.GloboHost.presetList ? window.GloboHost : null;

  let elenco = [];                      // [{ id, name, category, factory }]
  let attuale = { id: null, name: 'Default', category: '' };
  let base = null;                      // il banco com'era quando e' stato caricato/salvato
  let predefinito = null;               // il preset Default, fotografato all'avvio

  /* ---------- fotografia e applicazione ---------- */

  function coppiaAttuale() {
    const c = document.querySelector('#pair-menu .pair-choice.active');
    return c ? c.dataset.pair : 'single';
  }

  /** Il banco attuale come preset (senza nome). */
  function fotografa() {
    const A = window.ArcsAPI;
    const banco = A && A.getBank ? A.getBank() : { scenes: [], current: 0 };
    const scenes = banco.scenes.map(sc => {
      if (!sc) return null;
      const c = Object.assign({}, sc);
      delete c.subgroups;               // il subset dipende dalla sala, non dal preset
      return c;
    });
    return { scenes: scenes, current: banco.current, settings: { pair: coppiaAttuale() } };
  }

  const impronta = p => JSON.stringify({ s: p.scenes, p: p.settings && p.settings.pair });

  function applica(p) {
    const A = window.ArcsAPI;
    if (!A || !A.setBank) return false;
    const sub = A.getSelectedSubgroups ? A.getSelectedSubgroups() : [];
    const scenes = (p.scenes || []).slice(0, 16).map(sc => sc ? Object.assign({}, sc, { subgroups: sub.slice() }) : null);
    while (scenes.length < 16) scenes.push(null);
    const pair = p.settings && p.settings.pair;
    if (pair) {
      const c = document.querySelector('#pair-menu .pair-choice[data-pair="' + pair + '"]');
      if (c && !c.classList.contains('active')) c.click();
    }
    return A.setBank(scenes, p.current || 0);
  }

  /** Testo -> preset, o null se non e' un preset nostro. */
  function leggi(testo) {
    let p;
    try { p = JSON.parse(testo); } catch (e) { return null; }
    if (!p || p.format !== FORMATO || !Array.isArray(p.scenes)) return null;
    if ((p.version || 1) > VERSIONE) {
      console.warn('[presets] preset scritto da una versione piu\' recente: lo provo lo stesso');
    }
    return p;
  }

  function scrivi(nome, categoria) {
    return JSON.stringify(Object.assign({
      format: FORMATO, version: VERSIONE, name: nome, category: categoria || ''
    }, fotografa()), null, 2);
  }

  /* ---------- nome nella barra ---------- */

  /* Si scrive nel DOM SOLO se qualcosa e' cambiato: questa funzione gira
     ogni mezzo secondo, e ogni scrittura (anche dello stesso testo) fa
     ricalcolare la pagina. Su WebKit (Safari, la finestra del plugin su Mac)
     un ricalcolo rimette il cursore a freccia finche' il mouse non si muove:
     scrivendo sempre, i cursori dei pulsanti lampeggiavano. */
  function aggiornaBarra() {
    const n = $('preset-name'), d = $('preset-dirty');
    const testo = attuale.name || 'Untitled';
    if (n && n.textContent !== testo) n.textContent = testo;
    const nascosto = !(base && impronta(fotografa()) !== base);
    if (d && d.hidden !== nascosto) d.hidden = nascosto;
  }

  function caricato(p, info) {
    if (!applica(p)) return false;
    attuale = { id: info.id || null, name: info.name || p.name || 'Untitled', category: info.category || p.category || '' };
    base = impronta(fotografa());
    aggiornaBarra();
    return true;
  }

  /* ---------- le azioni del menu ---------- */

  function apriPreset(voce) {
    const H = host();
    if (!H) return;
    H.presetRead(voce.id, r => {
      const p = r && r.ok ? leggi(r.text) : null;
      if (!p) { avviso('This file is not a Compasso preset'); return; }
      caricato(p, { id: voce.id, name: voce.name, category: voce.category });
    });
  }

  function salva() {
    const H = host();
    if (H) {
      H.presetSave(attuale.name === 'Default' ? 'Untitled' : attuale.name, scrivi(attuale.name, attuale.category), r => {
        if (!r || !r.ok) return;
        attuale = { id: r.id || null, name: r.name || attuale.name, category: r.category || '' };
        base = impronta(fotografa());
        aggiornaBarra();
        aggiornaElenco();
      });
      return;
    }
    // senza host: download
    const nome = (attuale.name === 'Default' ? 'Untitled' : attuale.name) || 'Untitled';
    const blob = new Blob([scrivi(nome, attuale.category)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = nome + '.json';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  function carica() {
    const H = host();
    if (H) {
      H.presetOpen(r => {
        if (!r || !r.ok) return;
        const p = leggi(r.text);
        if (!p) { avviso('This file is not a Compasso preset'); return; }
        caricato(p, { id: r.id || null, name: r.name, category: r.category });
      });
      return;
    }
    // senza host: scelta di un file
    const inp = document.createElement('input');
    inp.type = 'file'; inp.accept = '.json,application/json';
    inp.addEventListener('change', () => {
      const f = inp.files && inp.files[0];
      if (!f) return;
      const fr = new FileReader();
      fr.onload = () => {
        const p = leggi(String(fr.result));
        if (!p) { avviso('This file is not a Compasso preset'); return; }
        caricato(p, { name: f.name.replace(/\.json$/i, '') });
      };
      fr.readAsText(f);
    });
    inp.click();
  }

  function torna() {
    if (predefinito) caricato(JSON.parse(JSON.stringify(predefinito)), { name: 'Default' });
  }

  /* preset precedente/successivo: tutti, nell'ordine del menu */
  function passo(d) {
    const l = ordinato();
    if (!l.length) return;
    const i = l.findIndex(v => v.id === attuale.id);
    const j = i < 0 ? (d > 0 ? 0 : l.length - 1) : (i + d + l.length) % l.length;
    apriPreset(l[j]);
  }

  /* ---------- elenco e menu ---------- */

  function categorie() {
    const per = {};
    elenco.forEach(v => { (per[v.category || 'User'] = per[v.category || 'User'] || []).push(v); });
    Object.keys(per).forEach(c => per[c].sort((a, b) =>
      (a.factory === b.factory ? 0 : a.factory ? -1 : 1) || a.name.localeCompare(b.name)));
    return per;
  }
  function ordinato() {
    const per = categorie();
    return Object.keys(per).sort((a, b) => a.localeCompare(b)).reduce((l, c) => l.concat(per[c]), []);
  }

  function aggiornaElenco(poi) {
    const H = host();
    if (!H) { elenco = []; if (poi) poi(); return; }
    H.presetList(items => { elenco = Array.isArray(items) ? items : []; if (poi) poi(); });
  }

  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function costruisciMenu() {
    const per = categorie();
    const cats = Object.keys(per).sort((a, b) => a.localeCompare(b));
    let h = '';
    if (!cats.length) h += '<div class="pm-empty">No presets yet</div>';
    cats.forEach(c => {
      h += '<div class="pm-item pm-sub">' + esc(c) + '<span class="pm-arrow">▸</span><div class="pm-submenu">' +
        per[c].map(v => '<button class="pm-item' + (v.id === attuale.id ? ' active' : '') + '" data-id="' + esc(v.id) + '">' + esc(v.name) + '</button>').join('') +
        '</div></div>';
    });
    h += '<div class="pm-sep"></div>' +
         '<button class="pm-item" data-act="save">Save Preset…</button>' +
         '<button class="pm-item" data-act="load">Load Preset…</button>' +
         '<div class="pm-sep"></div>' +
         '<button class="pm-item" data-act="default">Default</button>';
    $('preset-menu').innerHTML = h;
    agganciaSottomenu();
  }

  /* I sottomenu si aprono col passaggio del mouse e si chiudono con un
     attimo di ritardo: uscendo di poco, o tagliando in diagonale, restano. */
  function agganciaSottomenu() {
    $('preset-menu').querySelectorAll('.pm-sub').forEach(voce => {
      let t = null;
      voce.addEventListener('mouseenter', () => {
        clearTimeout(t);
        $('preset-menu').querySelectorAll('.pm-sub.open').forEach(v => { if (v !== voce) v.classList.remove('open'); });
        voce.classList.add('open');
      });
      voce.addEventListener('mouseleave', () => {
        clearTimeout(t);
        t = setTimeout(() => voce.classList.remove('open'), RITARDO_SOTTOMENU_MS);
      });
    });
  }

  function chiudi() {
    const m = $('preset-menu'), b = $('preset-btn');
    if (m) m.hidden = true;
    if (b) b.classList.remove('open');
  }

  function avviso(t) { console.warn('[presets] ' + t); }

  /* ---------- avvio ---------- */

  function avvia() {
    if (!$('preset-btn')) return;
    // Default = com'e' l'interfaccia appena partita, prima che la sessione
    // ripristini qualcosa (questo script gira dopo app.js e arcs.js, e prima
    // di max-bridge.js, che ripristina la sessione)
    predefinito = fotografa();
    base = impronta(predefinito);

    $('preset-btn').addEventListener('click', e => {
      e.stopPropagation();
      const apri = $('preset-menu').hidden;
      chiudi();
      if (!apri) return;
      aggiornaElenco(() => {
        costruisciMenu();
        $('preset-menu').hidden = false;
        $('preset-btn').classList.add('open');
      });
    });
    $('preset-menu').addEventListener('click', e => {
      const b = e.target.closest('[data-id],[data-act]');
      e.stopPropagation();
      if (!b) return;
      chiudi();
      if (b.dataset.id) { const v = elenco.find(x => x.id === b.dataset.id); if (v) apriPreset(v); return; }
      if (b.dataset.act === 'save') salva();
      else if (b.dataset.act === 'load') carica();
      else if (b.dataset.act === 'default') torna();
    });
    const prev = $('preset-prev'), next = $('preset-next');
    if (prev) prev.addEventListener('click', e => { e.stopPropagation(); aggiornaElenco(() => passo(-1)); });
    if (next) next.addEventListener('click', e => { e.stopPropagation(); aggiornaElenco(() => passo(+1)); });
    document.addEventListener('click', chiudi);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') chiudi(); });

    // l'asterisco: ogni mezzo secondo si confronta il banco con quello caricato
    setInterval(aggiornaBarra, 500);
    aggiornaBarra();
  }

  window.GloboPresets = {
    /* Sessione (vedi session.js): quale preset e' caricato, e com'era. */
    getSession() { return { id: attuale.id, name: attuale.name, category: attuale.category, base: base }; },
    setSession(s) {
      if (!s) return;
      attuale = { id: s.id || null, name: s.name || 'Default', category: s.category || '' };
      base = typeof s.base === 'string' ? s.base : impronta(fotografa());
      aggiornaBarra();
    },
    // per le prove e per chi scrive preset a mano
    fotografa: fotografa, scrivi: scrivi, leggi: leggi,
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', avvia);
  else avvia();
})();
