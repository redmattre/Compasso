/* ═══════════════════════════════════════════════════════════════════════════
   COMPASSO  —  app.js
   Application state, navigation, overlay panel, readhead, height slider,
   slave indicator, secondary-panel content renderers.
   ═══════════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  /* ── App state ─────────────────────────────────────────────────────────── */
  const state = {
    currentModule:   'perimetro',
    currentSettings: 'rig',
    secondaryOpen:   false,
    instanceNumber:  1,
    slaveGroup:      2,     // 0 = standalone; N = N diagonal lines shown
    gsState: { audio: 'global', rig: 'global', network: 'global' },
    readheadPos:     0.,  // 0 to 1
    activeReadhead:  'A',    // which readhead's ease settings are shown/edited — the A/H
                             // switch that used to change this is gone (see initReadhead
                             // in app.js), and the ease panel itself is parked for now, so
                             // this just stays 'A' (the only one that ever drove anything)
    ease: {                  // separate ease curve per readhead — A actually drives
      A: { type: 'in', intensity: 0 },   // playback easing; H's is stored for later use
      H: { type: 'in', intensity: 0 },
    },
    playing:         false,
    scrubbing:       false,  // sound object being dragged by hand in the circle
    // Spread macro (header, beside the paradigm card) — a mockup value
    // remembered separately per paradigm AND per spat algorithm (so e.g.
    // Aleatorio+VBAP and Aleatorio+AmbiV each keep their own value),
    // rather than a single number per paradigm. Switching either one shows
    // whatever that combination was last left at. See window.SpreadAPI
    // below and its use in arcs.js's snapshotState (it's part of the
    // preset, same as the other per-module params — a preset just captures
    // whichever single cell was active when it was saved).
    spread: {
      perimetro: { vbap: 0, dbap: 0, ambisonics: 0, direct: 0 },
      segmento:  { vbap: 0, dbap: 0, ambisonics: 0, direct: 0 },
      traversa:  { vbap: 0, dbap: 0, ambisonics: 0, direct: 0 },
      aleatorio: { vbap: 0, dbap: 0, ambisonics: 0, direct: 0 },
      diretto:   { vbap: 0, dbap: 0, ambisonics: 0, direct: 0 },
    },
  };

  const PLAY_CYCLE_MS = 4000; // 0 -> 1 sweep duration, then loops back to 0
  let playRAF   = null;
  let playStart = null;

  /* ═══════════════════════════════════════════════════════════════════════
     PANEL NAVIGATION
  ════════════════════════════════════════════════════════════════════════ */
  function openSecondary() {
    state.secondaryOpen = true;
    const p = document.getElementById('secondary-panel');
    if (p) p.removeAttribute('hidden');
    document.getElementById('logo-btn')?.classList.add('active');
    renderSettings(state.currentSettings);
    syncGSToggle();
  }

  function closeSecondary() {
    state.secondaryOpen = false;
    const p = document.getElementById('secondary-panel');
    if (p) p.setAttribute('hidden', '');
    document.getElementById('logo-btn')?.classList.remove('active');
  }

  function toggleSecondary() {
    state.secondaryOpen ? closeSecondary() : openSecondary();
  }

  /* ═══════════════════════════════════════════════════════════════════════
     MODULE (PARADIGM) SELECT
  ════════════════════════════════════════════════════════════════════════ */
  function switchModule(name, opts) {
    state.currentModule = name;
    const menu = document.getElementById('module-menu');
    const label = document.getElementById('module-btn-label');
    if (menu) {
      menu.querySelectorAll('.module-choice').forEach(choice => {
        choice.classList.toggle('active', choice.dataset.module === name);
      });
      const active = menu.querySelector('.module-choice.active');
      if (label && active) label.textContent = active.textContent.trim();
    }
    if (window.ModulesAPI) window.ModulesAPI.renderModule(name);
    if (window.CircleAPI)  window.CircleAPI.setModule(name);
    // Refreshes the arc-btn-bar immediately — e.g. Traversa's 4-zone cap
    // (see arcs.js's updateArcButtons) should grey out the remaining OFF
    // buttons the moment you switch in, not just on the next hover.
    if (window.ArcsAPI) window.ArcsAPI.updateArcButtons();
    // Perimetro has a single speed — lock the min handle to 0
    if (window.SpeedRangeAPI) window.SpeedRangeAPI.setLocked(name === 'perimetro');
    // Spread is remembered per paradigm — show whichever value this one
    // was last left at, not whatever the previous paradigm had.
    if (window.SpreadAPI) window.SpreadAPI.refresh();
    // Speed is the same shared control for every paradigm, but Perimetro
    // and Aleatorio both read it as a "Rate" (of position transfer) rather
    // than a "Speed" — same range/behaviour, just a different label (+
    // tooltip for Aleatorio specifically) while either is active.
    const speedLabel = document.getElementById('speed-label');
    const speedTrack = document.getElementById('speed-track');
    if (name === 'aleatorio') {
      if (speedLabel) speedLabel.textContent = 'Rate';
      if (speedTrack) speedTrack.title = 'rate of position transfer, double click to set min and max random range';
    } else if (name === 'perimetro') {
      if (speedLabel) speedLabel.textContent = 'Rate';
      if (speedTrack) speedTrack.title = 'Doppio click per unire/separare i due limiti';
    } else {
      if (speedLabel) speedLabel.textContent = 'Speed';
      if (speedTrack) speedTrack.title = 'Doppio click per unire/separare i due limiti';
    }
    // Diretto spreads sound statically over the drawn arcs — no position to
    // read, no spat algorithm to pick, nothing to transport.
    setDirettoMode(name === 'diretto');
    // Diretto (paradigm) and Direct (spat algorithm) are inseparable — one
    // implies the other, in both directions. Guarded on the current spat so
    // this doesn't loop back and forth with setSpatChoice's own matching
    // guard below. Leaving Diretto for any other paradigm means Direct no
    // longer makes sense either — falls back to VBAP rather than leaving
    // the spat selector stuck showing "Direct" for an unrelated paradigm.
    if (name === 'diretto') {
      if (currentSpatKey() !== 'direct') setSpatChoice('direct');
    } else if (currentSpatKey() === 'direct') {
      setSpatChoice('vbap');
    }
    // Skipped while a preset is being restored — it would otherwise overwrite
    // the very slot we're in the middle of applying.
    if (!(opts && opts.skipAutosave) && window.ArcsAPI) window.ArcsAPI.autosave();
  }

  /** Diretto has no movement: dim + block interaction on the readhead, the
   *  spat selector, the speed row and play/transport-mock. NOT the paradigm
   *  dropdown itself (#module-select, inside #transport-card) — that has to
   *  stay clickable, or there'd be no way back out of Diretto. */
  function setDirettoMode(active) {
    const readhead     = document.getElementById('readhead-bar');
    const spatSelect    = document.getElementById('spat-select');
    const speedRow      = document.getElementById('params-speed-row');
    const playBtn        = document.getElementById('transport-toggle');
    const transportGroup = document.getElementById('transport-group-mini');
    [readhead, spatSelect, speedRow, playBtn, transportGroup].forEach(el => {
      if (el) el.classList.toggle('disabled-ui', active);
    });
  }

  /* ═══════════════════════════════════════════════════════════════════════
     SETTINGS TABS
  ════════════════════════════════════════════════════════════════════════ */
  function switchSettings(name) {
    state.currentSettings = name;
    document.querySelectorAll('#settings-tabs .tab').forEach(tab => {
      tab.classList.toggle('active', tab.dataset.settings === name);
    });
    renderSettings(name);
    syncGSToggle();
  }

  function syncGSToggle() {
    const toggle = document.getElementById('gs-toggle');
    if (!toggle) return;
    const current = state.gsState[state.currentSettings] || 'global';
    toggle.querySelectorAll('.gs-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.gs === current);
    });
    // Nella scheda Network non c'e' niente da rendere global o stray: e' lei
    // che decide COME le istanze si parlano, e deve valere per tutte.
    toggle.style.display = state.currentSettings === 'network' ? 'none' : '';
  }

  /* ═══════════════════════════════════════════════════════════════════════
     SECONDARY PANEL CONTENT RENDERERS
  ════════════════════════════════════════════════════════════════════════ */
  function renderSettings(tab) {
    const body = document.getElementById('settings-body');
    if (!body) return;
    const map = { audio: renderAudio, rig: renderRig, network: renderNetwork };
    const fn = map[tab];
    if (fn) {
      body.innerHTML = fn();
      bindSettingsEvents(tab);
    }
  }

  /* ── Audio tab ─────────────────────────────────────────────────────────── */
  // Same order as the main-panel spat dropdown (VBAP, DBAP, AmbiV, Direct).
  // DBAP/Direct are hidden — not currently offered anywhere (see the
  // spat-menu buttons in index.html) — but the entries (and AUDIO_PARAMS
  // below) stay in place rather than being deleted, same convention as the
  // hidden Traversa/Diretto paradigms.
  const AUDIO_TYPES = [
    { key: 'vbap',       label: 'VBAP' },
    { key: 'dbap',       label: 'DBAP', hidden: true },
    { key: 'ambisonics', label: 'AMBI' },
    { key: 'direct',     label: 'Direct', hidden: true },
    { key: 'generali',   label: 'Generali' },
  ];

  // Sub-tab picked in the Audio list. 'generali' isn't a spat algorithm (not
  // in the spat dropdown), so it's tracked here instead of via the dropdown;
  // null means "follow whichever algorithm is selected globally".
  let audioSubtab = null;

  // Parameters per algorithm — still mockup (no real DSP behind them), but
  // now the actual parameter set for each, not placeholders. `type` picks
  // the control: 'slider' (range + numeric readout), 'numbox' (a plain
  // number input — for values with no natural 0–100 range, like a
  // millisecond time), or 'toggle' (a small set of mutually exclusive
  // choices, same look as the Generali tab's global/stray switch).
  const AUDIO_PARAMS = {
    vbap: [
      { type: 'numbox', id: 'au-speakers-attack', name: 'Speakers Attack', min: 0.05, max: 10000, step: 0.05, val: 5, unit: 'ms' },
    ],
    dbap: [
      { type: 'slider', id: 'au-focus', name: 'Focus', min: 0, max: 100, step: 1, val: 50, unit: '%' },
    ],
    ambisonics: [
      /* L'ordine PIU' ALTO a cui si arriva in uscita ambiX, intero. Lo
         Spread scende da qui fino a 0 in modo continuo: Spread 0 = questo
         ordine, Spread 100 = ordine 0 (vedi il blocco hoaord in
         max-bridge.js). Col decoder interno non conta: li' il tetto e'
         sempre 7. */
      { type: 'slider', id: 'au-order',  name: 'Max Order',  min: 1, max: 7, step: 1, val: 7, unit: '' },
      { type: 'toggle', id: 'au-output', name: 'Output', val: 'decoder', options: [
        { key: 'decoder', label: 'Decoder' },
        { key: 'bformat', label: 'ambiX' },
      ] },
    ],
    direct: [
      { type: 'numbox', id: 'au-smooth-ms', name: 'Smooth', min: 0, max: 10000, step: 10, val: 50, unit: 'ms' },
    ],
    generali: [
      { type: 'slider', id: 'au-jump-threshold', name: 'Jump Threshold', min: 0, max: 360, step: 1, val: 30, unit: '°' },
      { type: 'numbox', id: 'au-interp-time', name: 'Interpolation Time', min: 0, max: 10000, step: 10, val: 100, unit: 'ms' },
      { type: 'numbox', id: 'au-preset-interp-time', name: 'Preset Interpolation Time', min: 0, max: 10000, step: 10, val: 500, unit: 'ms' },
      { type: 'slider', id: 'au-interp-factor', name: 'Interpolation Factor', min: 1, max: 4, step: 0.01, val: 1, unit: 'x' },
      /* Su quale uscita esce il sub (il [gate~ 64] dentro `p sub`). Zero
         significa gate chiuso: nessuna uscita, che e' anche il valore di
         partenza del parametro in RNBO. Il livello invece sta nella
         testata, accanto al Decay — vedi initSubLevel. */
      { type: 'numbox', id: 'au-sub-chan', name: 'Sub Channel', min: 0, max: 64, step: 1, val: 0, unit: '' },
      /* `sphmode` nel renderer. Riguarda SOLO Mirrored e Opposite: nel
         codebox si riduce a `elsg = 1; if (sphmode > 0.5) { elsg = -1; }`,
         e elsg moltiplica l'elevazione del canale R in quei due rami. Su
         un emisfero va tenuto off, altrimenti il canale R finisce sotto
         il pavimento dove non ci sono casse; serve quando l'impianto e'
         una sfera piena e vuoi l'immagine davvero antipodale. */
      { type: 'toggle', id: 'au-sphere-mode', name: 'Stereo Sphere Mode', val: 'off', options: [
        { key: 'off', label: 'Off' },
        { key: 'on',  label: 'On' },
      ] },
    ],
  };

  /* Testo di spiegazione sotto i controlli di una sotto-scheda. Un
     paragrafo per voce. Sta fuori da AUDIO_PARAMS perche' non e' un
     valore: non va salvato, ne' mandato alle altre istanze. */
  const AUDIO_NOTES = {
    ambisonics: [
      'ambiX signal: ACN order, SN3D normalization.',
      'Max Order defines the highest order achievable via the spread control.',
      'If you use the internal decoder you always have 7th order ambisonics and the floating order control of the spread is automatically compensated in volume.',
    ],
  };

  /* I pannelli dell'inspector si ridisegnano da AUDIO_PARAMS ogni volta che
     apri Impostazioni o cambi sotto-scheda, quindi senza una memoria ogni
     valore toccato tornava al suo default appena uscivi. La memoria e'
     AUDIO_PARAMS stesso: i binding qui sotto riscrivono `val` nell'entry,
     cosi' il prossimo render riparte da li'. */
  function audioEntry(id) {
    for (const k in AUDIO_PARAMS) {
      const p = AUDIO_PARAMS[k].find(e => e.id === id);
      if (p) return p;
    }
    return null;
  }

  /* Il bridge ha bisogno di questi valori anche a pannello CHIUSO, e li'
     il DOM non c'e': #au-jump-threshold esiste solo mentre guardi la
     scheda Generali. Finche' si leggeva solo il DOM, quei parametri non
     partivano mai finche' non aprivi Impostazioni almeno una volta.
     Qui il DOM ha la precedenza quando c'e' (e' il valore che stai
     muovendo adesso), altrimenti si ricade sulla memoria. */
  window.AudioParamsAPI = {
    get(id) {
      const el = document.getElementById(id);
      if (el && el.tagName === 'INPUT') return Number(el.value);
      const p = audioEntry(id);
      return p && typeof p.val === 'number' ? p.val : null;
    },
    getToggle(id) {
      const g = document.getElementById(id);
      const a = g && g.querySelector('.gs-btn.active');
      if (a) return a.dataset.value;
      const p = audioEntry(id);
      return p && typeof p.val === 'string' ? p.val : null;
    },
  };

  function currentSpatKey() {
    const active = document.querySelector('#spat-menu .spat-choice.active');
    return (active && AUDIO_PARAMS[active.dataset.spat]) ? active.dataset.spat : 'vbap';
  }

  function renderAudioParams(key) {
    const note = (AUDIO_NOTES[key] || []).map(t => `<p class="param-note">${t}</p>`).join('');
    return (AUDIO_PARAMS[key] || []).map(p => {
      if (p.type === 'numbox') {
        return `
          <div class="param-row">
            <span class="param-name">${p.name}</span>
            <input type="number" class="che-input param-numbox mono" id="${p.id}" min="${p.min}" max="${p.max}" step="${p.step}" value="${p.val}">
            <span class="param-value mono">${p.unit}</span>
          </div>`;
      }
      if (p.type === 'toggle') {
        return `
          <div class="param-row">
            <span class="param-name">${p.name}</span>
            <div class="gs-toggle param-toggle" id="${p.id}">
              ${p.options.map(o =>
                `<button class="gs-btn${o.key === p.val ? ' active' : ''}" data-value="${o.key}">${o.label}</button>`
              ).join('')}
            </div>
          </div>`;
      }
      return `
        <div class="param-row">
          <span class="param-name">${p.name}</span>
          <input type="range" class="param-slider" id="${p.id}" min="${p.min}" max="${p.max}" step="${p.step}" value="${p.val}" data-unit="${p.unit}">
          <span class="param-value mono" id="${p.id}-val">${Number(p.val).toFixed((String(p.step).split('.')[1] || '').length)}${p.unit}</span>
        </div>`;
    }).join('') + note;
  }

  function renderAudio() {
    const active = audioSubtab || currentSpatKey();
    return `
      <div class="settings-left audio-left">
        <ul class="spat-list">
          ${AUDIO_TYPES.filter(t => !t.hidden).map(t =>
            `<li class="spat-item${t.key === active ? ' active' : ''}" data-spat="${t.key}">${t.label}</li>`
          ).join('')}
        </ul>
      </div>
      <div class="settings-right audio-right">
        <div id="audio-params">${renderAudioParams(active)}</div>
      </div>`;
  }

  /* ── Rig tab (roster, position editor, subsets — implemented in rig.js) ─── */
  function renderRig() {
    return window.RigAPI ? window.RigAPI.render() : '';
  }

  /* ── Network tab (placeholder — nothing here yet) ─────────────────────── */
  /* ── Network tab: la sincronizzazione fra le istanze ───────────────────
     Le impostazioni "global" (l'impianto, il pannello Audio) vengono tenute
     uguali fra tutte le istanze aperte su questo computer. Qui si accende,
     si spegne, e si sceglie la porta da cui le istanze partono a cercarsi.
     Lo stato vero lo tiene il plugin: la pagina lo chiede e lo mostra. */
  function networkStatusText(info) {
    if (!info) return 'Disponibile solo dentro il plugin.';
    if (!info.enabled) return 'Spenta: questa istanza non manda e non riceve.';
    if (!info.running) return 'Nessuna porta libera fra ' + info.basePort + ' e ' + (info.basePort + info.maxInstances - 1) + '.';
    const n = info.peers || 0;
    return 'In ascolto sulla porta ' + info.port + ' · ' +
           (n === 0 ? 'nessun\'altra istanza' : n === 1 ? '1 altra istanza' : n + ' altre istanze');
  }

  function renderNetwork() {
    const host = window.GloboHost;
    const info = host && host.syncInfo ? host.syncInfo() : null;
    const on   = info ? !!info.enabled : true;
    const port = info ? info.basePort : 41840;
    const off  = info ? '' : ' disabled';
    return `
      <div class="settings-right audio-right">
        <div id="network-params">
          <div class="param-row">
            <span class="param-name">Instance Sync</span>
            <div class="gs-toggle param-toggle${info ? '' : ' disabled-ui'}" id="net-sync">
              <button class="gs-btn${on ? '' : ' active'}" data-value="off"${off}>Off</button>
              <button class="gs-btn${on ? ' active' : ''}" data-value="on"${off}>On</button>
            </div>
          </div>
          <div class="param-row">
            <span class="param-name">Base Port</span>
            <input type="number" class="che-input param-numbox mono" id="net-port" min="1024" max="65000" step="1" value="${port}"${off}>
            <span class="param-value mono"></span>
          </div>
          <div class="param-row">
            <span class="param-name mono" id="net-status" style="opacity:.6">${networkStatusText(info)}</span>
          </div>
        </div>
      </div>`;
  }

  function bindNetwork(body) {
    const host = window.GloboHost;
    if (!host || !host.setSync) return;
    const leggi = () => {
      const acceso = body.querySelector('#net-sync .gs-btn.active');
      const porta  = parseInt((body.querySelector('#net-port') || {}).value, 10);
      const info   = host.syncInfo() || {};
      return { enabled: acceso ? acceso.dataset.value === 'on' : true,
               basePort: isFinite(porta) ? porta : info.basePort };
    };
    body.querySelectorAll('#net-sync .gs-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        body.querySelectorAll('#net-sync .gs-btn').forEach(b => b.classList.toggle('active', b === btn));
        host.setSync(leggi());
      });
    });
    // 'change' e non 'input': la porta parte quando hai finito di scriverla,
    // non a ogni cifra (ogni cambio fa spostare tutte le istanze)
    const porta = body.querySelector('#net-port');
    if (porta) porta.addEventListener('change', () => host.setSync(leggi()));
  }

  /** Chiamata da host-bridge quando il plugin dice che qualcosa e' cambiato. */
  function refreshNetwork(info) {
    if (!(state.secondaryOpen && state.currentSettings === 'network')) return;
    const st = document.getElementById('net-status');
    if (st) st.textContent = networkStatusText(info);
    const porta = document.getElementById('net-port');
    if (porta && info && document.activeElement !== porta) porta.value = info.basePort;
  }
  window.NetworkAPI = { refresh: refreshNetwork };

  /* ── Bind settings events (sliders, spat list) ─────────────────── */
  function bindRangeSliders(container) {
    container.querySelectorAll('input[type="range"]').forEach(slider => {
      const valEl = document.getElementById(slider.id + '-val');
      if (!valEl) return;
      const unit = slider.dataset.unit || '';
      const decimals = (String(slider.step).split('.')[1] || '').length;
      slider.addEventListener('input', () => {
        valEl.textContent = Number(slider.value).toFixed(decimals) + unit;
        const entry = audioEntry(slider.id);
        if (entry) entry.val = Number(slider.value);   // vedi audioEntry
      });
    });
  }

  /** I numbox non avevano nessun binding: nascevano dal markup e basta.
   *  Ora ricordano anche loro il valore digitato (vedi audioEntry). */
  function bindParamNumboxes(container) {
    container.querySelectorAll('input.param-numbox').forEach(box => {
      box.addEventListener('input', () => {
        const entry = audioEntry(box.id);
        if (entry && isFinite(parseFloat(box.value))) entry.val = Number(box.value);
      });
    });
  }

  /** Binds the audio params' toggle-type controls (e.g. Ambisonics'
   *  decoder/B-format switch) — same click-to-select-one pattern as
   *  .gs-toggle elsewhere, just scoped to whichever .param-toggle it's in. */
  function bindParamToggles(container) {
    container.querySelectorAll('.param-toggle').forEach(toggle => {
      toggle.querySelectorAll('.gs-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          toggle.querySelectorAll('.gs-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          const entry = audioEntry(toggle.id);
          if (entry) entry.val = btn.dataset.value;   // vedi audioEntry
        });
      });
    });
  }

  function bindSettingsEvents(tab) {
    const body = document.getElementById('settings-body');
    if (!body) return;

    bindRangeSliders(body);
    bindParamToggles(body);
    bindParamNumboxes(body);

    // Spat list (Audio tab) — each type shows its own mockup parameters
    if (tab === 'audio') {
      body.querySelectorAll('.spat-item').forEach(item => {
        item.addEventListener('click', () => {
          body.querySelectorAll('.spat-item').forEach(i => i.classList.remove('active'));
          item.classList.add('active');
          /* Questa lista sceglie solo DI QUALE algoritmo stai guardando le
             impostazioni: non deve cambiare l'algoritmo attivo, che resta
             quello del menu in alto a destra. Prima chiamava setSpatChoice
             e te lo spostava sotto il naso. */
          audioSubtab = item.dataset.spat;
          const paramsEl = document.getElementById('audio-params');
          if (paramsEl) {
            paramsEl.innerHTML = renderAudioParams(item.dataset.spat);
            bindRangeSliders(paramsEl);
            bindParamToggles(paramsEl);
            bindParamNumboxes(paramsEl);
          }
        });
      });
    }

    // Rig tab: roster, position editor, subsets (own module — see rig.js)
    if (tab === 'rig' && window.RigAPI) window.RigAPI.bind();
    if (tab === 'network') bindNetwork(body);
  }

  /* ═══════════════════════════════════════════════════════════════════════
     READHEAD
  ════════════════════════════════════════════════════════════════════════ */
  /** Maps t (0-1) through the chosen ease curve at given intensity (0-100). */
  function applyEase(t, type, intensity) {
    const k = 1 + 3 * (intensity / 100); // k=1 -> linear; k=4 -> strong curve
    switch (type) {
      case 'in':     return Math.pow(t, k);
      case 'out':    return 1 - Math.pow(1 - t, k);
      case 'double':
        return t < 0.5
          ? Math.pow(2 * t, k) / 2
          : 1 - Math.pow(2 * (1 - t), k) / 2;
      default:       return t;
    }
  }

  /** Inverse of applyEase — recovers the raw slider position that produces
   *  a given eased position, so dragging the sound object can move the
   *  azimuth thumb to match. */
  function invertEase(e, type, intensity) {
    const k = 1 + 3 * (intensity / 100);
    switch (type) {
      case 'in':     return Math.pow(e, 1 / k);
      case 'out':    return 1 - Math.pow(1 - e, 1 / k);
      case 'double':
        return e < 0.5
          ? Math.pow(2 * e, 1 / k) / 2
          : 1 - Math.pow(2 * (1 - e), 1 / k) / 2;
      default:       return e;
    }
  }

  /** Reposition density dots to reflect the active readhead's ease type + intensity. */
  function updateDots() {
    const dotsEl = document.getElementById('rh-dots');
    if (!dotsEl) return;
    const dots = dotsEl.querySelectorAll('.rh-dot');
    const N    = dots.length;
    const ease = state.ease[state.activeReadhead];
    dots.forEach((dot, i) => {
      const rawT  = (i + 0.5) / N;
      const eased = applyEase(rawT, ease.type, ease.intensity);
      dot.style.left = (eased * 100).toFixed(2) + '%';
    });
  }

  /** Refresh the ease button/menu/force-slider/dots to reflect whichever
   *  readhead (A or H) is currently active — each keeps its own ease
   *  settings, so switching the A/H toggle swaps which one is shown here. */
  function syncEaseUIToActiveReadhead() {
    const ease = state.ease[state.activeReadhead];
    const btn  = document.getElementById('rh-ease-btn');
    const menu = document.getElementById('rh-ease-menu');
    if (btn) btn.dataset.ease = ease.type;
    if (menu) {
      menu.querySelectorAll('.rh-ease-choice').forEach(c => {
        c.classList.toggle('active', c.dataset.ease === ease.type);
      });
    }
    const forceEl    = document.getElementById('rh-force');
    const forceValEl = document.getElementById('rh-force-val');
    if (forceEl)    forceEl.value = ease.intensity;
    if (forceValEl) forceValEl.textContent = ease.intensity + '%';
    updateDots();
  }

  function initReadhead() {
    // Azimuth slider (readhead A) — its own standalone track above the arc
    // on/off buttons, same drag-anywhere-on-track behaviour the old shared
    // track used, just retargeted to the new element.
    const azTrack = document.getElementById('az-slider-track');
    if (azTrack) {
      setReadheadPos(state.readheadPos);

      let dragging = false;
      azTrack.addEventListener('mousedown', e => {
        dragging = true;
        moveAz(e);
        e.preventDefault();
      });
      window.addEventListener('mousemove', e => { if (dragging) moveAz(e); });
      window.addEventListener('mouseup',   () => { dragging = false; });

      function moveAz(e) {
        const rect = azTrack.getBoundingClientRect();
        const x    = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
        state.readheadPos = x / rect.width;
        setReadheadPos(state.readheadPos);
        applyReadheadToCircle(state.readheadPos);
      }
    }

    // Elevation slider (readhead H) — its own standalone vertical track to
    // the left of the height-range slider. Reads 0–1 through the
    // heightMin/heightMax range of whichever arc the sound object is
    // azimuthally inside right now. Moves the position dot's radius on the
    // flat circle (see positionDotPoint in circle.js) and the dot's
    // elevation in the isometric view. Top of the track = 1 (matches the
    // adjacent height-range's own top=max convention), bottom = 0.
    const elTrack = document.getElementById('el-slider-track');
    if (elTrack) {
      setHeightReadPos(window.CircleState ? window.CircleState.heightReadPos : 0);

      let draggingH = false;
      elTrack.addEventListener('mousedown', e => {
        draggingH = true;
        moveEl(e);
        e.preventDefault();
      });
      window.addEventListener('mousemove', e => { if (draggingH) moveEl(e); });
      window.addEventListener('mouseup',   () => { draggingH = false; });

      function moveEl(e) {
        const rect = elTrack.getBoundingClientRect();
        const y    = Math.max(0, Math.min(e.clientY - rect.top, rect.height));
        const pct  = 1 - (y / rect.height);
        if (window.CircleState) window.CircleState.heightReadPos = pct;
        setHeightReadPos(pct);
        // Position-only update (see circle.js) — heightReadPos changing
        // doesn't touch arc geometry, so this is the same cheap path used
        // by the A readhead's own drag, avoiding a full rebuild per pixel.
        if (window.CircleAPI) window.CircleAPI.updatePositionDot();
        if (window.CircleIsoAPI && window.CircleIsoAPI.isActive()) window.CircleIsoAPI.draw();
      }
    }

    // Ease density dots — parked along with the rest of the ease controls
    // (see #readhead-bar[hidden] in components.css) but kept fully live, so
    // both work immediately if that panel is ever shown again.
    const dotsEl = document.getElementById('rh-dots');
    if (dotsEl) {
      dotsEl.innerHTML = Array(15).fill('<span class="rh-dot"></span>').join('');
      updateDots();
    }
    syncEaseUIToActiveReadhead();
  }

  function setReadheadPos(pos) {
    const thumb = document.getElementById('az-slider-thumb');
    if (thumb) thumb.style.left = (pos * 100).toFixed(1) + '%';
  }

  function setHeightReadPos(pos) {
    const thumb = document.getElementById('el-slider-thumb');
    if (thumb) thumb.style.top = ((1 - pos) * 100).toFixed(1) + '%';
  }

  /** Apply ease curve to raw readhead pos, then map to positionAngle on circle.
   *  Always uses readhead A's ease settings — A is the one that actually
   *  drives the azimuth sweep; H's ease is stored separately (see state.ease)
   *  but the panel to edit it is parked for now (see #readhead-bar[hidden]
   *  in components.css) — state.activeReadhead just stays 'A'. */
  function applyReadheadToCircle(pos) {
    if (!window.CircleState || !window.CircleAPI) return;
    const ease = state.ease.A;
    const easedPos = applyEase(pos, ease.type, ease.intensity);
    if (window.ArcsAPI) {
      window.ArcsAPI.applyReadhead(easedPos);
    } else {
      var cs  = window.CircleState;
      var arc = cs.arcs ? cs.arcs[cs.selected || 0] : cs;
      var left  = arc.left  !== undefined ? arc.left  : (cs.leftAngle  || 0);
      var right = arc.right !== undefined ? arc.right : (cs.rightAngle || 60);
      var span  = ((right - left) + 360) % 360;
      cs.positionAngle = ((left + easedPos * span) + 360) % 360;
      window.CircleAPI.draw();
    }
  }

  /* ═══════════════════════════════════════════════════════════════════════
     TRANSPORT TOGGLE  (mockup play/pause — sweeps the readhead 0 -> 1, loops)
  ════════════════════════════════════════════════════════════════════════ */
  function playTick(ts) {
    if (!state.playing) return;
    if (state.scrubbing) {
      // Sound object is being dragged by hand: hold playback and resume from
      // wherever it was left
      playStart = ts - state.readheadPos * PLAY_CYCLE_MS;
      playRAF = requestAnimationFrame(playTick);
      return;
    }
    if (playStart === null) playStart = ts;
    const pos = ((ts - playStart) % PLAY_CYCLE_MS) / PLAY_CYCLE_MS; // 0 -> 1, then restarts at 0
    state.readheadPos = pos;
    setReadheadPos(pos);
    applyReadheadToCircle(pos);
    playRAF = requestAnimationFrame(playTick);
  }

  function setPlaying(playing) {
    state.playing = playing;
    const btn = document.getElementById('transport-toggle');
    if (btn) {
      btn.dataset.state = playing ? 'playing' : 'paused';
      btn.title = playing ? 'Pause' : 'Play';
    }
    if (playing) {
      playStart = null;
      playRAF = requestAnimationFrame(playTick);
    } else if (playRAF !== null) {
      cancelAnimationFrame(playRAF);
      playRAF = null;
    }
  }

  /** Snaps to the nearest 0.5° — same grid the azimuth handles in circle.js/
   *  circle-iso.js use, so elevation can't be dragged/typed any finer either. */
  function roundToHalf(deg) { return Math.round(deg * 2) / 2; }

  /* ═══════════════════════════════════════════════════════════════════════
     HEIGHT RANGE  (dual-handle vertical slider next to the circle — the
     currently selected arc's elevation MIN/MAX, same drag pattern as the
     unified speed range in the footer, just vertical.)
  ════════════════════════════════════════════════════════════════════════ */
  function initHeightSlider() {
    const track      = document.getElementById('height-range');
    const fill       = document.getElementById('height-fill');
    const thumbMin   = document.getElementById('height-thumb-min');
    const thumbMax   = document.getElementById('height-thumb-max');
    const valEl      = document.getElementById('height-val');
    const lblBot     = document.querySelector('.height-lbl.bot');
    const modeToggle = document.getElementById('height-mode-toggle');
    if (!track || !fill || !thumbMin || !thumbMax || !valEl) return;

    let dragging = null; // 'min' | 'max' | null

    function bounds() {
      const mode = modeToggle ? modeToggle.dataset.mode : 'hemisphere';
      return mode === 'sphere' ? { min: -90, max: 90 } : { min: 0, max: 90 };
    }
    function pctFromAngle(angle) {
      const b = bounds();
      return ((b.max - angle) / (b.max - b.min)) * 100;
    }
    function angleFromPct(pct) {
      const b = bounds();
      return b.max - (pct / 100) * (b.max - b.min);
    }
    function currentArc() {
      return (window.CircleState && window.CircleState.arcs)
        ? window.CircleState.arcs[window.CircleState.selected]
        : null;
    }

    function render() {
      const arc = currentArc();
      if (!arc) return;
      const pMin = pctFromAngle(arc.heightMin);
      const pMax = pctFromAngle(arc.heightMax);
      const top  = Math.min(pMin, pMax), bottom = Math.max(pMin, pMax);
      thumbMin.style.top = pMin + '%';
      thumbMax.style.top = pMax + '%';
      fill.style.top     = top + '%';
      fill.style.height  = (bottom - top) + '%';
      valEl.textContent  = arc.heightMin === arc.heightMax
        ? arc.heightMin + '°'
        : arc.heightMin + '°/' + arc.heightMax + '°';
    }

    function angleFromEvent(e) {
      const rect = track.getBoundingClientRect();
      const y = Math.max(0, Math.min(e.clientY - rect.top, rect.height));
      return roundToHalf(angleFromPct((y / rect.height) * 100));
    }

    function moveTo(angle) {
      const arc = currentArc();
      if (!arc) return;
      const b = bounds();
      angle = Math.max(b.min, Math.min(b.max, angle));
      // No hard clamp against the other handle — that's what caused the
      // freeze (min could never pass a max stuck at 0 in hemisphere mode).
      // Instead let the dragged handle cross over: whichever value ends up
      // smaller becomes the min, larger becomes the max, and the handle
      // being dragged keeps following the cursor under its new label.
      // A band may not take elevation another zone sharing its azimuth
      // already occupies (zones can stack vertically, not collide): if the
      // cursor is past a neighbour, stop at the last height that still fits.
      const idx = window.CircleState.selected;
      const fits = p => !window.CircleAPI || window.CircleAPI.heightFits(idx, p.min, p.max);
      const propose = (v) => {
        if (dragging === 'min') {
          return v <= arc.heightMax ? { min: v, max: arc.heightMax, drag: 'min' }
                                    : { min: arc.heightMax, max: v, drag: 'max' };
        }
        return v >= arc.heightMin ? { min: arc.heightMin, max: v, drag: 'max' }
                                  : { min: v, max: arc.heightMin, drag: 'min' };
      };
      let next = propose(angle);
      if (!fits(next)) {
        const cur = dragging === 'min' ? arc.heightMin : arc.heightMax;
        const dir = Math.sign(angle - cur);
        next = null;
        for (let v = cur + dir * 0.5; dir !== 0 && (dir > 0 ? v <= angle : v >= angle); v += dir * 0.5) {
          const pr = propose(v);
          if (!fits(pr)) break;
          next = pr;
        }
        if (!next) return;
      }
      arc.heightMin = next.min;
      arc.heightMax = next.max;
      dragging = next.drag;
      render();
      // The flat circle now shows a height indicator on the selected zone
      // too (see circle.js's height ring), and the isometric view (if
      // visible) has its own live height handles — keep both tracking this
      // slider in real time.
      if (window.CircleAPI) window.CircleAPI.draw();
    }

    /** Double-click a thumb to punch in a precise value — same shared popup
     *  (window.ValueEditorAPI, defined in circle.js) used by the flat
     *  circle's own handles and by the isometric view's handles. */
    function openHeightEditor(which, e) {
      const arc = currentArc();
      if (!arc || !window.ValueEditorAPI) return;
      const b = bounds();
      window.ValueEditorAPI.open({
        label: which === 'min' ? 'Elevazione min (°)' : 'Elevazione max (°)',
        value: roundToHalf(which === 'min' ? arc.heightMin : arc.heightMax),
        min: b.min, max: b.max,
        screenX: e.clientX, screenY: e.clientY,
        onApply(raw) {
          const v = Math.max(b.min, Math.min(b.max, roundToHalf(raw)));
          let nMin = arc.heightMin, nMax = arc.heightMax;
          if (which === 'min') {
            if (v <= arc.heightMax) nMin = v; else { nMin = arc.heightMax; nMax = v; }
          } else {
            if (v >= arc.heightMin) nMax = v; else { nMax = arc.heightMin; nMin = v; }
          }
          // Refuse a band that collides with a zone stacked at the same azimuth
          if (window.CircleAPI && !window.CircleAPI.heightFits(window.CircleState.selected, nMin, nMax)) return;
          arc.heightMin = nMin;
          arc.heightMax = nMax;
          render();
          if (window.ArcsAPI) window.ArcsAPI.autosave();
          if (window.CircleAPI) window.CircleAPI.draw();
        },
      });
    }
    thumbMin.addEventListener('dblclick', e => { e.stopPropagation(); openHeightEditor('min', e); });
    thumbMax.addEventListener('dblclick', e => { e.stopPropagation(); openHeightEditor('max', e); });

    thumbMin.addEventListener('mousedown', e => { dragging = 'min'; e.preventDefault(); e.stopPropagation(); });
    thumbMax.addEventListener('mousedown', e => { dragging = 'max'; e.preventDefault(); e.stopPropagation(); });
    track.addEventListener('mousedown', e => {
      if (e.target === thumbMin || e.target === thumbMax) return;
      const arc = currentArc();
      if (!arc) return;
      const angle = angleFromEvent(e);
      dragging = (Math.abs(angle - arc.heightMin) <= Math.abs(angle - arc.heightMax)) ? 'min' : 'max';
      moveTo(angle);
      e.preventDefault();
    });
    window.addEventListener('mousemove', e => { if (dragging) moveTo(angleFromEvent(e)); });
    window.addEventListener('mouseup', () => {
      if (dragging && window.ArcsAPI) window.ArcsAPI.autosave();
      dragging = null;
    });

    if (modeToggle) {
      modeToggle.addEventListener('click', () => {
        const mode = modeToggle.dataset.mode === 'sphere' ? 'hemisphere' : 'sphere';
        modeToggle.dataset.mode = mode;
        modeToggle.title = mode === 'sphere'
          ? 'Sfera (clic: semisfera)'
          : 'Semisfera (clic: sfera)';
        const arc = currentArc();
        if (arc) {
          arc.heightMode = mode;
          // Hemisphere has no below-horizon range — clamp back into [0, 90]
          if (mode === 'hemisphere') {
            arc.heightMin = Math.max(0, arc.heightMin);
            arc.heightMax = Math.max(0, arc.heightMax);
          }
        }
        if (lblBot) lblBot.textContent = mode === 'sphere' ? '−90°' : '0°';
        if (window.ArcsAPI) {
          window.ArcsAPI.autosave();
          window.ArcsAPI.syncHeightSlider(window.CircleState.selected);
        }
      });
    }

    render();

    window.HeightRangeAPI = {
      /** Refresh the control to reflect arc `idx` — its color, mode, values. */
      sync(idx) {
        const arc = (window.CircleState && window.CircleState.arcs) ? window.CircleState.arcs[idx] : null;
        if (!arc) return;
        if (modeToggle) {
          modeToggle.dataset.mode = arc.heightMode;
          modeToggle.title = arc.heightMode === 'sphere'
            ? 'Sfera (clic: semisfera)'
            : 'Semisfera (clic: sfera)';
        }
        if (lblBot) lblBot.textContent = arc.heightMode === 'sphere' ? '−90°' : '0°';
        const color = window.ARC_COLORS ? window.ARC_COLORS[idx] : null;
        if (color) {
          track.style.setProperty('--thumb-color', color); // inherited by fill + thumbs
          valEl.style.color = color;                        // sibling of track, needs it directly
        }
        render();
      },
    };
  }

  /* ═══════════════════════════════════════════════════════════════════════
     SUBGROUP SELECTOR  (which speaker subset, among the Rig tab's fixed 16
     tags, this spat drives; single-select — a speaker can carry several of
     those tags at once now (see the Rig tab's own multi-tag picker), but
     only one subset drives the spat at a time, to keep that part simple.)
  ════════════════════════════════════════════════════════════════════════ */
  function initSubgroupSelect() {
    const btn  = document.getElementById('subgroup-btn');
    const menu = document.getElementById('subgroup-menu');
    if (!btn || !menu) return;

    function close() {
      menu.hidden = true;
      btn.classList.remove('open');
    }
    function open() {
      menu.hidden = false;
      btn.classList.add('open');
    }
    function updateTitle() {
      const active = menu.querySelector('.subgroup-item.active');
      btn.title = active ? 'Subgroup: ' + active.textContent.trim() : 'Nessun subgroup selezionato';
    }

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      menu.hidden ? open() : close();
    });

    // Single-select — picking one clears any other and closes the menu,
    // same convention as every other dropdown in this app (module/spat/
    // pair-mode).
    menu.addEventListener('click', (e) => {
      const item = e.target.closest('.subgroup-item');
      if (!item) return;
      menu.querySelectorAll('.subgroup-item').forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      updateTitle();
      if (window.ArcsAPI) {
        window.ArcsAPI.refreshSubgroupBadge();
        // Persist the selection into the current pattern preset
        window.ArcsAPI.autosave();
      }
      // The speaker illustrations (both views) only show the currently
      // selected subgroup's speakers — see drawSpeakerIcons in circle.js.
      if (window.CircleAPI) window.CircleAPI.draw();
      close();
    });

    document.addEventListener('click', (e) => {
      if (!menu.hidden && !e.target.closest('#subgroup-select')) close();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !menu.hidden) close();
    });

    rebuildSubgroupMenu();
    updateTitle();
  }

  /** Rebuilds the subgroup dropdown from the Rig tab's tags that are
   *  currently in use (window.RigAPI.getUsedSubsets()) — a tag nobody's
   *  speakers are assigned to doesn't show up at all. Called on init and
   *  again, via window.AppBridge.rebuildSubgroupMenu, every time a speaker
   *  is retagged/added/removed on the Rig tab, since any of those can
   *  change which tags are in use. */
  function rebuildSubgroupMenu() {
    const menu = document.getElementById('subgroup-menu');
    const btn  = document.getElementById('subgroup-btn');
    if (!menu || !window.RigAPI) return;

    // An empty menu means this is the very first build (nothing rendered
    // yet, so there's no real prior selection to preserve) — default to
    // the first used tag (normally "Subset A", the one every speaker
    // starts in). Any later rebuild still respects whatever the user
    // actually had selected, including nothing at all.
    const isFirstBuild = menu.children.length === 0;
    const prevActive = new Set(
      Array.from(menu.querySelectorAll('.subgroup-item.active')).map(i => i.dataset.subgroup)
    );
    const subsets = window.RigAPI.getUsedSubsets();
    if (isFirstBuild && subsets.length > 0) prevActive.add(subsets[0].id);

    menu.innerHTML = subsets.map(su =>
      `<button class="subgroup-item${prevActive.has(su.id) ? ' active' : ''}" data-subgroup="${su.id}">${su.name}</button>`
    ).join('');

    const activeNames = subsets.filter(su => prevActive.has(su.id)).map(su => su.name);
    if (btn) btn.title = activeNames.length ? 'Subgroup: ' + activeNames.join(', ') : 'Nessun subgroup selezionato';
    if (window.ArcsAPI) window.ArcsAPI.refreshSubgroupBadge();
  }

  /* ═══════════════════════════════════════════════════════════════════════
     BRAND CREDITS  (click the logo to show dev/build info)
  ════════════════════════════════════════════════════════════════════════ */
  function initBrandMenu() {
    const menu     = document.getElementById('brand-menu');
    const backdrop = document.getElementById('brand-backdrop');
    if (!menu || !backdrop) return;

    function close() {
      menu.classList.remove('open');
      backdrop.classList.remove('open');
    }
    function open() {
      menu.classList.add('open');
      backdrop.classList.add('open');
    }

    // Both the main panel and the settings panel have their own trigger
    // button (same brand, same credits modal — one shared #brand-menu).
    document.querySelectorAll('.brand-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        menu.classList.contains('open') ? close() : open();
      });
    });
    backdrop.addEventListener('click', close);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.classList.contains('open')) close();
    });
  }

  /* ═══════════════════════════════════════════════════════════════════════
     SPAT SELECTOR  (custom dropdown in header, same pattern as the subgroup
     button — not an OS-native <select>)
  ════════════════════════════════════════════════════════════════════════ */
  function setSpatChoice(key) {
    audioSubtab = null;
    // The main panel and the settings panel each have their own spat-select
    // instance — both mirror the same global choice, so update them together.
    document.querySelectorAll('.spat-select').forEach(sel => {
      const menu = sel.querySelector('.spat-menu');
      const btn  = sel.querySelector('.spat-btn');
      if (!menu || !btn) return;
      const choice = menu.querySelector('.spat-choice[data-spat="' + key + '"]');
      if (!choice) return;
      menu.querySelectorAll('.spat-choice').forEach(c => c.classList.remove('active'));
      choice.classList.add('active');
      btn.textContent = choice.textContent;
    });
    // Spread is remembered per algorithm too, not just per paradigm — show
    // whichever value this (paradigm, algorithm) pair was last left at.
    if (window.SpreadAPI) window.SpreadAPI.refresh();
    // Direct (spat algorithm) and Diretto (paradigm) are inseparable — one
    // implies the other, in both directions (mirrors switchModule's own
    // guard above; same reasoning, so it doesn't loop back and forth).
    // Picking Direct forces the paradigm to Diretto; picking anything else
    // while Diretto is still active falls back to Perimetro, since Diretto
    // without the Direct algorithm doesn't make sense either.
    if (key === 'direct') {
      if (state.currentModule !== 'diretto') switchModule('diretto');
    } else if (state.currentModule === 'diretto') {
      switchModule('perimetro');
    }
  }

  function initSpatSelect() {
    document.querySelectorAll('.spat-select').forEach(sel => {
      const btn  = sel.querySelector('.spat-btn');
      const menu = sel.querySelector('.spat-menu');
      if (!btn || !menu) return;

      function close() {
        menu.hidden = true;
        btn.classList.remove('open');
      }
      function open() {
        menu.hidden = false;
        btn.classList.add('open');
      }

      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        menu.hidden ? open() : close();
      });
      menu.querySelectorAll('.spat-choice').forEach(choice => {
        choice.addEventListener('click', () => {
          setSpatChoice(choice.dataset.spat);
          close();
        });
      });
      document.addEventListener('click', (e) => {
        if (!menu.hidden && !sel.contains(e.target)) close();
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !menu.hidden) close();
      });
    });
  }

  /* ═══════════════════════════════════════════════════════════════════════
     PAIR-MODE SELECTOR  (source single/double-point mode, top-left of the
     circle — mockup only for now, not wired to any real audio logic. Same
     dropdown pattern as spat/subgroup/module. The button's own icon swaps
     between a single circle and a double circle to match the picked mode.)
  ════════════════════════════════════════════════════════════════════════ */
  function initPairSelect() {
    const sel  = document.getElementById('pair-select');
    const btn  = document.getElementById('pair-btn');
    const menu = document.getElementById('pair-menu');
    if (!sel || !btn || !menu) return;

    // One distinct icon per mode: Mono a plain circle; Stereo small the
    // (previously only) overlapping double circle; Stereo large the same
    // pair pushed apart with a visible gap; Mirrored two circles with a
    // dashed centre line; Opposite two separated circles joined by a
    // short connecting line.
    const ICONS = {
      single: '<svg class="ico" viewBox="0 0 18 18" aria-hidden="true">' +
        '<circle cx="9" cy="9" r="4" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',
      'stereo-small': '<svg class="ico" viewBox="0 0 18 18" aria-hidden="true">' +
        '<circle cx="7" cy="9" r="4" fill="none" stroke="currentColor" stroke-width="1.4"/>' +
        '<circle cx="11" cy="9" r="4" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',
      'stereo-large': '<svg class="ico" viewBox="0 0 18 18" aria-hidden="true">' +
        '<circle cx="4.5" cy="9" r="3.5" fill="none" stroke="currentColor" stroke-width="1.4"/>' +
        '<circle cx="13.5" cy="9" r="3.5" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',
      // Circles pushed well apart (same spacing as Stereo large) so the
      // symbol sitting in the gap between them — dashed line, short
      // connector — actually reads, instead of getting crowded out.
      mirrored: '<svg class="ico" viewBox="0 0 18 18" aria-hidden="true">' +
        '<circle cx="4.5" cy="9" r="3.2" fill="none" stroke="currentColor" stroke-width="1.4"/>' +
        '<circle cx="13.5" cy="9" r="3.2" fill="none" stroke="currentColor" stroke-width="1.4"/>' +
        '<line x1="9" y1="2.5" x2="9" y2="15.5" stroke="currentColor" stroke-width="1.2" stroke-dasharray="1.6 1.4"/></svg>',
      // Same two-circle spacing as Mirrored, but a crossed X in the gap
      // instead of a dashed line — reads as "swapped/inverted" rather than
      // the earlier short bridge, which read as a pair of glasses.
      // Circles pulled further apart than Mirrored (smaller radius, wider
      // gap) so the X actually sits in clear space instead of overlapping
      // the circle strokes — at icon size, the previous version's X arms
      // cut across the circles themselves and the whole thing blurred into
      // a single blob/infinity shape instead of two circles plus an X.
      opposite: '<svg class="ico" viewBox="0 0 18 18" aria-hidden="true">' +
        '<circle cx="3.5" cy="9" r="3" fill="none" stroke="currentColor" stroke-width="1.4"/>' +
        '<circle cx="14.5" cy="9" r="3" fill="none" stroke="currentColor" stroke-width="1.4"/>' +
        '<line x1="7" y1="6.3" x2="11" y2="11.7" stroke="currentColor" stroke-width="1.6"/>' +
        '<line x1="7" y1="11.7" x2="11" y2="6.3" stroke="currentColor" stroke-width="1.6"/></svg>',
    };

    function close() {
      menu.hidden = true;
      btn.classList.remove('open');
    }
    function open() {
      menu.hidden = false;
      btn.classList.add('open');
    }
    function setChoice(key) {
      const choice = menu.querySelector('.pair-choice[data-pair="' + key + '"]');
      if (!choice) return;
      menu.querySelectorAll('.pair-choice').forEach(c => c.classList.remove('active'));
      choice.classList.add('active');
      btn.innerHTML = ICONS[key] || ICONS.single;
      btn.title = choice.textContent.trim();
    }

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      menu.hidden ? open() : close();
    });
    menu.querySelectorAll('.pair-choice').forEach(choice => {
      choice.addEventListener('click', () => {
        setChoice(choice.dataset.pair);
        close();
      });
    });
    document.addEventListener('click', (e) => {
      if (!menu.hidden && !sel.contains(e.target)) close();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !menu.hidden) close();
    });

    setChoice('single');
  }

  /* ═══════════════════════════════════════════════════════════════════════
     MODULE (PARADIGM) SELECTOR  (custom dropdown, same pattern as spat/
     subgroup/ease — not an OS-native <select>)
  ════════════════════════════════════════════════════════════════════════ */
  function initModuleSelect() {
    const sel  = document.getElementById('module-select');
    const btn  = document.getElementById('module-btn');
    const menu = document.getElementById('module-menu');
    if (!sel || !btn || !menu) return;

    function close() {
      menu.hidden = true;
      btn.classList.remove('open');
    }
    function open() {
      menu.hidden = false;
      btn.classList.add('open');
    }

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      menu.hidden ? open() : close();
    });
    menu.querySelectorAll('.module-choice[data-module]').forEach(choice => {
      choice.addEventListener('click', () => {
        switchModule(choice.dataset.module);
        close();
      });
    });
    document.addEventListener('click', (e) => {
      if (!menu.hidden && !sel.contains(e.target)) close();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !menu.hidden) close();
    });
  }

  /* ═══════════════════════════════════════════════════════════════════════
     EASE SELECTOR  (custom dropdown for the readhead ease curve, same
     pattern as spat/subgroup — not an OS-native <select>)
  ════════════════════════════════════════════════════════════════════════ */
  function setEaseChoice(key) {
    const menu = document.getElementById('rh-ease-menu');
    const btn  = document.getElementById('rh-ease-btn');
    if (!menu || !btn) return;
    const choice = menu.querySelector('.rh-ease-choice[data-ease="' + key + '"]');
    if (!choice) return;
    menu.querySelectorAll('.rh-ease-choice').forEach(c => c.classList.remove('active'));
    choice.classList.add('active');
    btn.dataset.ease = key;
    state.ease[state.activeReadhead].type = key;
    updateDots();
    if (state.activeReadhead === 'A') applyReadheadToCircle(state.readheadPos);
  }

  function initEaseSelect() {
    const btn  = document.getElementById('rh-ease-btn');
    const menu = document.getElementById('rh-ease-menu');
    if (!btn || !menu) return;

    function close() {
      menu.hidden = true;
      btn.classList.remove('open');
    }
    function open() {
      menu.hidden = false;
      btn.classList.add('open');
    }

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      menu.hidden ? open() : close();
    });
    // Delegated: modules.js adds/removes the "random" choice dynamically
    menu.addEventListener('click', (e) => {
      const choice = e.target.closest('.rh-ease-choice');
      if (!choice) return;
      setEaseChoice(choice.dataset.ease);
      close();
    });
    document.addEventListener('click', (e) => {
      if (!menu.hidden && !e.target.closest('#rh-ease-select')) close();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !menu.hidden) close();
    });
  }

  /* ═══════════════════════════════════════════════════════════════════════
     UNIFIED SPEED RANGE  (params footer — dual-handle min/max, shared by
     every movement paradigm. Perimetro has only one speed, so the min
     handle locks to 0 while it's the active module.)
  ════════════════════════════════════════════════════════════════════════ */
  function initSpeedRange() {
    const track    = document.getElementById('speed-track');
    const fill     = document.getElementById('speed-fill');
    const thumbMin = document.getElementById('speed-thumb-min');
    const thumbMax = document.getElementById('speed-thumb-max');
    const lblMin   = document.getElementById('speed-min-val');
    const lblMax   = document.getElementById('speed-max-val');
    const unitEl   = document.getElementById('speed-unit');
    if (!track || !fill || !thumbMin || !thumbMax || !lblMin || !lblMax) return;

    const ABS_MIN = 0, ABS_MAX = 10000, MIN_GAP = 5;
    // Exponential taper: thumb position maps to value as t^CURVE (and back
    // as t^(1/CURVE)) instead of linearly. With CURVE > 1, the low end of
    // the range gets more screen space per unit of value (finer control
    // over small numbers) and the high end gets less (coarser control —
    // the same drag distance sweeps through a much wider span up there).
    const CURVE = 3;
    /* Col Perimetro il controllo e' bloccato su un solo valore: min va a
       ABS_MIN e il max non puo' scendere sotto min + MIN_GAP. Il fondo
       utile diventa quindi MIN_GAP, non 0, e mappare comunque da 0
       lasciava morto il primo quarto di corsa (5 ms cadeva al 23%: e'
       quello che si vedeva). Qui il fondoscala segue lo stato. */
    function fondo() { return locked ? MIN_GAP : ABS_MIN; }
    function valueToT(v) {
      const lo = fondo();
      const norm = Math.max(0, Math.min(1, (v - lo) / (ABS_MAX - lo)));
      return Math.pow(norm, 1 / CURVE);
    }
    function tToValue(t) {
      const lo = fondo();
      return lo + (ABS_MAX - lo) * Math.pow(Math.max(0, Math.min(1, t)), CURVE);
    }
    // max e' anche il rate unico del Perimetro, che e' bloccato sul solo
    // valore alto: 1000 ms = il giro di default di un secondo.
    let min = 200, max = 1000;
    let locked     = false; // true while Perimetro is the active module
    let preLockMin = min;   // remembered min, restored when unlocked
    let dragging   = null;  // 'min' | 'max' | null
    let merged      = false;      // true when double-click has collapsed min/max into one thumb
    let preMergeMin = min, preMergeMax = max; // remembered split values, restored when un-merged

    /** Below 1000 it's milliseconds as a plain integer; at/above 1000 it's
     *  seconds with one decimal (the second one added no useful precision
     *  at this scale) — same value, just switching how it's read once it's
     *  big enough that seconds are the more natural unit. */
    function formatSpeedVal(v) {
      const rounded = Math.round(v);
      return rounded >= 1000 ? (rounded / 1000).toFixed(1) : String(rounded);
    }

    function render() {
      const pMin = valueToT(min) * 100;
      const pMax = valueToT(max) * 100;
      thumbMin.style.left = pMin + '%';
      thumbMax.style.left = pMax + '%';
      fill.style.left  = pMin + '%';
      fill.style.width = (pMax - pMin) + '%';
      lblMin.textContent = formatSpeedVal(min);
      lblMax.textContent = formatSpeedVal(max);
      // One shared suffix for both numbers — driven by max, since that's
      // usually what defines which regime the range is in. In the rare
      // case where min and max straddle the 1000 threshold on their own,
      // this is a mockup-level simplification, not a per-number label.
      if (unitEl) unitEl.textContent = max >= 1000 ? 's' : 'ms';
      thumbMin.classList.toggle('locked', locked);
      // Locked (Perimetro): there's only one rate, so the unused min handle
      // and its "0 –" are hidden rather than shown greyed out
      lblMin.hidden = locked;
      const sepEl = lblMin.nextElementSibling;
      if (sepEl && sepEl.classList.contains('dslider-sep')) sepEl.hidden = locked;
    }

    /** Double-click anywhere on the track (or either thumb, since both
     *  bubble dblclick up to it) collapses the two handles into one at
     *  their current midpoint, or restores the two independent values it
     *  remembered from just before merging. Min/max stay equal while
     *  merged — see the CSS .dslider-thumb.merged-hidden rule, which just
     *  hides the redundant second thumb, not the label showing its value
     *  (both sides keep displaying it, per spec). Disabled while locked
     *  (Perimetro) — that mode already dictates the min handle on its own. */
    function toggleMerge() {
      if (locked) return;
      merged = !merged;
      if (merged) {
        preMergeMin = min;
        preMergeMax = max;
        const mid = Math.round((min + max) / 2);
        min = mid;
        max = mid;
      } else {
        min = preMergeMin;
        max = preMergeMax;
        if (max - min < MIN_GAP) max = Math.min(ABS_MAX, min + MIN_GAP);
      }
      thumbMax.classList.toggle('merged-hidden', merged);
      render();
      if (window.ArcsAPI) window.ArcsAPI.autosave();
    }

    function posFromEvent(e) {
      const rect = track.getBoundingClientRect();
      const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
      return tToValue(x / rect.width);
    }

    function moveTo(val) {
      // Merged: min and max move together as one value, in either
      // direction — no MIN_GAP between them to enforce since they're
      // meant to stay equal, and no "which handle is this" to resolve
      // (the hidden max thumb never receives its own drag anyway).
      if (merged) {
        const v = Math.max(ABS_MIN, Math.min(val, ABS_MAX));
        min = v;
        max = v;
        preLockMin = v;
      } else if (dragging === 'min' && !locked) {
        min = Math.max(ABS_MIN, Math.min(val, max - MIN_GAP));
        preLockMin = min;
      } else if (dragging === 'max') {
        max = Math.min(ABS_MAX, Math.max(val, min + MIN_GAP));
      }
      render();
    }

    thumbMin.addEventListener('mousedown', e => {
      if (locked) return;
      dragging = 'min';
      e.preventDefault();
    });
    thumbMax.addEventListener('mousedown', e => {
      dragging = 'max';
      e.preventDefault();
    });
    track.addEventListener('mousedown', e => {
      if (e.target === thumbMin || e.target === thumbMax) return;
      const val = posFromEvent(e);
      dragging = (!locked && Math.abs(val - min) <= Math.abs(val - max)) ? 'min' : 'max';
      moveTo(val);
      e.preventDefault();
    });
    // Bubbles up from either thumb too, since both are children of the track.
    track.addEventListener('dblclick', e => {
      toggleMerge();
      e.preventDefault();
    });

    /* Doppio clic su uno dei due numeri: si scrive il valore esatto, in ms.
       In Perimetro (un solo valore) il minimo non si vede; con le due
       maniglie unite si scrive un valore solo, per tutte e due. */
    function editaVelocita(quale, e) {
      e.stopPropagation();
      if (!window.ValueEditorAPI) return;
      window.ValueEditorAPI.open({
        label: (locked || merged) ? 'Rate (ms)' : (quale === 'min' ? 'Rate min (ms)' : 'Rate max (ms)'),
        min: ABS_MIN, max: ABS_MAX, step: 1,
        value: Math.round(quale === 'min' ? min : max),
        screenX: e.clientX, screenY: e.clientY,
        onApply(v) {
          v = Math.max(ABS_MIN, Math.min(ABS_MAX, v));
          if (locked)               window.SpeedRangeAPI.setValues({ min: min, max: v });
          else if (merged)          { min = max = v; render(); }    // setValues le separerebbe
          else if (quale === 'min') window.SpeedRangeAPI.setValues({ min: Math.min(v, max), max: Math.max(max, v) });
          else                      window.SpeedRangeAPI.setValues({ min: Math.min(min, v), max: v });
          if (window.ArcsAPI) window.ArcsAPI.autosave();
        },
      });
    }
    [['min', lblMin], ['max', lblMax]].forEach(([q, el]) => {
      if (!el) return;
      el.classList.add('value-editable');
      el.title = 'Double-click to type a value';
      el.addEventListener('dblclick', e => editaVelocita(q, e));
    });
    window.addEventListener('mousemove', e => { if (dragging) moveTo(posFromEvent(e)); });
    window.addEventListener('mouseup',   () => {
      if (dragging && window.ArcsAPI) window.ArcsAPI.autosave();
      dragging = null;
    });

    render();

    window.SpeedRangeAPI = {
      getValues() { return { min, max }; },
      setValues(v) {
        if (!v) return;
        max = Math.max(ABS_MIN, Math.min(v.max, ABS_MAX));
        if (locked) {
          preLockMin = (typeof v.min === 'number') ? v.min : preLockMin;
          min = ABS_MIN;
        } else {
          min = Math.max(ABS_MIN, Math.min(v.min, max - MIN_GAP));
          preLockMin = min;
        }
        // A restored preset's min/max come in independently — if they landed
        // on genuinely different values while a merge was still in effect,
        // that'd leave the (still-hidden) max thumb out of sync with its
        // real value. Exit merge rather than risk that.
        if (merged && min !== max) {
          merged = false;
          thumbMax.classList.remove('merged-hidden');
        }
        render();
      },
      setLocked(next) {
        if (next === locked) return;
        locked = next;
        if (locked) {
          // Perimetro's own lock already dictates the min handle — merging
          // on top of that would leave the hidden max thumb desynced the
          // moment min snaps to ABS_MIN below.
          if (merged) {
            merged = false;
            thumbMax.classList.remove('merged-hidden');
          }
          preLockMin = min;
          min = ABS_MIN;
        } else {
          min = preLockMin;
        }
        render();
      },
    };
  }

  /* ═══════════════════════════════════════════════════════════════════════
     DRAG NUMBER  (shared helper) — a small square/box, vertical drag
     scrubs a numeric value continuously (drag up = increase), like a
     Blender/Ableton number field. Used by the decay box beside Spread and
     by the mockup box in the transport card.

     Options:
       min/max/default   value range and reset value
       dragPx            px of vertical drag to cover the full range (linear)
                          or the full min..max span in log space (log:true)
       log               log-mapped drag instead of linear — for ratio/
                          multiplier values (e.g. 0.1x–10x) where a fixed
                          px-per-unit would feel wildly uneven end to end
       fineDiv           drag sensitivity divisor while Shift is held
                          (default 8) — same total range, finer per-pixel steps
       format(v)         value -> displayed text
       editable          if true: double-click opens a type-in text field
                          (Enter commits, Escape cancels) instead of
                          resetting, and triple-click resets. If false
                          (default): double-click resets, like before.
       parseEdit(str)     typed text -> value (default: parseFloat)
       editSeed(v)        value -> text shown when the type-in field opens
                          (default: the value itself)
  ════════════════════════════════════════════════════════════════════════ */
  function initDragNumber(el, valEl, opts) {
    if (!el || !valEl) return null;
    const min      = opts.min;
    const max      = opts.max;
    const dragPx   = opts.dragPx || 160;
    const log      = !!opts.log;
    const fineDiv  = opts.fineDiv || 8;
    const format   = opts.format || (v => String(v));
    const editable = !!opts.editable;
    const parseEdit = opts.parseEdit || (str => parseFloat(str));
    const editSeed  = opts.editSeed  || (v => String(v));
    const logMin = log ? Math.log(min) : 0;
    const logMax = log ? Math.log(max) : 0;
    // Optional power curve (value = min + (max-min) * t^curve): a plain drag
    // gets much finer at the low end. Optional intStep: while Shift is held
    // the value moves in whole steps of that size (intPx px of drag each)
    // instead of continuously.
    const curve   = opts.curve || 1;
    const intStep = opts.intStep || 0;
    const intPx   = opts.intPx || 4;
    let value = opts.default;

    function clamp(v) { return Math.max(min, Math.min(max, v)); }

    function render() {
      valEl.textContent = format(value);
      if (opts.onChange) opts.onChange(value);
    }

    function setValue(v) {
      value = clamp(v);
      render();
    }

    let dragging = false;
    let editing  = false;
    let startY = 0;
    let startValue = 0;
    let startLog = 0;
    let lastShift = false;

    function anchor(y) {
      startY = y;
      startValue = value;
      if (log) startLog = Math.log(Math.max(value, min));
    }

    el.addEventListener('mousedown', e => {
      if (editing) return;
      dragging = true;
      lastShift = e.shiftKey;
      anchor(e.clientY);
      el.classList.add('dragging');
      e.preventDefault();
    });
    window.addEventListener('mousemove', e => {
      if (!dragging) return;
      // Re-anchor when Shift is pressed/released mid-drag so the value
      // doesn't jump between the two modes
      if (e.shiftKey !== lastShift) { lastShift = e.shiftKey; anchor(e.clientY); }
      if (intStep && e.shiftKey) {
        const steps = Math.round((startY - e.clientY) / intPx);
        setValue((Math.round(startValue / intStep) + steps) * intStep);
        return;
      }
      if (curve !== 1) {
        const t0 = Math.pow(Math.max(0, (startValue - min) / (max - min)), 1 / curve);
        const t  = Math.max(0, Math.min(1, t0 + (startY - e.clientY) / dragPx));
        setValue(min + (max - min) * Math.pow(t, curve));
        return;
      }
      const fine = e.shiftKey ? fineDiv : 1;
      if (log) {
        const dLog = ((startY - e.clientY) / (dragPx * fine)) * (logMax - logMin);
        setValue(Math.exp(startLog + dLog));
      } else {
        const d = ((startY - e.clientY) / (dragPx * fine)) * (max - min);
        setValue(startValue + d);
      }
    });
    window.addEventListener('mouseup', () => {
      if (dragging && window.ArcsAPI) window.ArcsAPI.autosave();
      dragging = false;
      el.classList.remove('dragging');
    });

    function reset() {
      setValue(opts.default);
      if (window.ArcsAPI) window.ArcsAPI.autosave();
    }

    // Type-in field: replaces the displayed text with an <input>, seeded
    // from the current value, while dragging is suppressed (see the
    // `editing` guard on mousedown above).
    function enterEdit() {
      if (editing) return;
      editing = true;
      const input = document.createElement('input');
      input.type = 'text';
      input.className = 'drag-num-input';
      input.value = editSeed(value);
      valEl.style.display = 'none';
      el.appendChild(input);
      input.focus();
      input.select();

      function exit(commit) {
        if (!editing) return; // blur fires again once the input is removed
        if (commit) {
          const parsed = parseEdit(input.value);
          if (typeof parsed === 'number' && isFinite(parsed)) setValue(parsed);
        }
        editing = false;
        input.remove();
        valEl.style.display = '';
        if (commit && window.ArcsAPI) window.ArcsAPI.autosave();
      }
      input.addEventListener('keydown', e => {
        if (e.key === 'Enter') exit(true);
        else if (e.key === 'Escape') exit(false);
        e.stopPropagation();
      });
      input.addEventListener('blur', () => exit(true));
      input.addEventListener('mousedown', e => e.stopPropagation());
    }

    // Double-click vs triple-click: both start as the same 'click' event
    // sequence (browsers fire a click at every step, with e.detail counting
    // how many landed within the double-click window), so the double-click
    // action is held for a beat — long enough for a third click to arrive
    // and pre-empt it — before it actually runs.
    let clickTimer = null;
    el.addEventListener('click', e => {
      if (e.detail === 2) {
        clickTimer = setTimeout(() => { editable ? enterEdit() : reset(); }, 220);
      } else if (e.detail === 3) {
        clearTimeout(clickTimer);
        reset();
      }
    });

    render();

    return {
      get: () => value,
      set(v) {
        if (typeof v !== 'number' || !isFinite(v)) return;
        setValue(v);
      },
    };
  }

  /* ═══════════════════════════════════════════════════════════════════════
     SPREAD MACRO  (header, beside the paradigm card) — single-thumb 0–100
     slider, same drag-anywhere-on-track pattern as the other sliders here.
     Mockup only (no real DSP), but the value IS meaningful: it's remembered
     per paradigm AND per spat algorithm (state.spread[module][spat]) and
     folded into presets (see arcs.js).
  ════════════════════════════════════════════════════════════════════════ */
  function initSpreadSelect() {
    const track = document.getElementById('spread-track');
    const thumb = document.getElementById('spread-thumb');
    if (!track || !thumb) return;

    // The one cell this paradigm+algorithm combination reads/writes right
    // now — lazily created so a future paradigm/spat key added without
    // updating state.spread's initial shape still works instead of
    // throwing on a missing object.
    function cell() {
      const mod = state.spread[state.currentModule] || (state.spread[state.currentModule] = {});
      const key = currentSpatKey();
      if (typeof mod[key] !== 'number') mod[key] = 0;
      return { get: () => mod[key], set: v => { mod[key] = v; } };
    }

    // Sul cerchio lo spread si vede come larghezza dell'impronta: la
    // disegna max-bridge.js (mostraViz) con footprint.js, leggendo il valore
    // da SpreadAPI.getValue(). Qui si muove solo il cursore.
    function render() {
      thumb.style.left = cell().get() + '%';
    }

    function posFromEvent(e) {
      const rect = track.getBoundingClientRect();
      const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
      return Math.round((x / rect.width) * 100);
    }

    let dragging = false;
    track.addEventListener('mousedown', e => {
      dragging = true;
      cell().set(posFromEvent(e));
      render();
      e.preventDefault();
    });
    window.addEventListener('mousemove', e => {
      if (!dragging) return;
      cell().set(posFromEvent(e));
      render();
    });
    window.addEventListener('mouseup', () => {
      if (dragging && window.ArcsAPI) window.ArcsAPI.autosave();
      dragging = false;
    });

    render();

    /* Decay delle casse: 0–5 s, globale (non per paradigma/algoritmo),
       quindi sta come campo suo nei preset e non dentro cell(). Shift+drag
       muove a passi di 1 ms; doppio click si digita in ms; triplo click
       torna al default.

       Il tetto e' 5 s, lo stesso del renderer: prima la UI arrivava a 10 s
       ma il gen faceva clamp(spkDecay, 0.05, 2000), quindi piu' di meta'
       corsa dello slider non faceva niente. Ora i due valori combaciano —
       se cambi uno, cambia anche l'altro. */
    const decay = initDragNumber(
      document.getElementById('spread-decay'),
      document.getElementById('spread-decay-val'),
      {
        min: 0, max: 5, default: 0.005, dragPx: 160, editable: true,
        curve: 3, intStep: 0.001, intPx: 4,
        format: v => v < 1 ? Math.round(v * 1000) + 'ms' : v.toFixed(2) + 's',
        parseEdit: str => { const ms = parseFloat(str.replace(',', '.')); return isFinite(ms) ? ms / 1000 : NaN; },
        editSeed: v => String(Math.round(v * 1000)),
      }
    );

    window.SpreadAPI = {
      // The current paradigm+algorithm cell's own value — there's no
      // single global value to get/set independent of both.
      getValue()  { return cell().get(); },
      setValue(v) {
        if (typeof v !== 'number') return;
        cell().set(Math.max(0, Math.min(100, v)));
        render();
      },
      // Decay box's own value (seconds, 0–5) — global, so presets/patterns
      // store and restore it through these too (see snapshotState/
      // applyFullState/interpolateStates in arcs.js).
      getDecay() { return decay ? decay.get() : 0; },
      setDecay(v) { if (decay) decay.set(v); },
      // Called from switchModule/setSpatChoice — refreshes the slider to
      // show whichever value this (now newly active) combination was last
      // left at.
      refresh: render,
    };
  }

  /* ═══════════════════════════════════════════════════════════════════════
     LIVELLO DEL SUB  (intestazione, a sinistra del Decay)

     Quello che si trascina qui sono DECIBEL, da -inf a +6. Il parametro
     `sub/sub_send` in RNBO invece e' un guadagno lineare, quindi la
     conversione sta tutta qui: chi legge SubAPI.getGain() riceve gia' il
     numero giusto da mandare e non deve sapere niente di decibel.

     Il fondo scala e' -60 dB e vale ZERO esatto, non 0.001: "-inf" deve
     essere silenzio vero, altrimenti il sub continua a suonare pianissimo
     quando credi di averlo chiuso. La corsa del trascinamento e' lineare
     IN DECIBEL, che e' il modo in cui si sente il volume — una corsa
     lineare nel guadagno spenderebbe meta' della sua escursione nella
     parte alta, dove cambia poco.
  ════════════════════════════════════════════════════════════════════════ */
  const SUB_DB_MIN = -60;   // fondo scala: qui sotto e' silenzio, cioe' 0
  const SUB_DB_MAX = 6;

  function subDbToGain(db) {
    return db <= SUB_DB_MIN ? 0 : Math.pow(10, db / 20);
  }

  function initSubLevel() {
    const sub = initDragNumber(
      document.getElementById('sub-level'),
      document.getElementById('sub-level-val'),
      {
        min: SUB_DB_MIN, max: SUB_DB_MAX, default: 0, dragPx: 220,
        fineDiv: 6, editable: true,
        format: v => v <= SUB_DB_MIN ? '-inf'
                                     : (v > 0 ? '+' : '') + v.toFixed(1) + 'dB',
        // Digitando si scrivono dB. "-inf" (o "inf", o un trattino solo)
        // porta al fondo scala, cioe' a zero.
        parseEdit: str => {
          const s = String(str).trim().toLowerCase();
          if (s === '-inf' || s === 'inf' || s === '-') return SUB_DB_MIN;
          const n = parseFloat(s.replace(',', '.'));
          return isFinite(n) ? n : NaN;
        },
        editSeed: v => v <= SUB_DB_MIN ? '-inf' : v.toFixed(1),
      }
    );

    window.SubAPI = {
      getDb()   { return sub ? sub.get() : SUB_DB_MIN; },
      setDb(v)  { if (sub) sub.set(v); },
      /** Quello che vuole RNBO: guadagno lineare, 0 al fondo scala. */
      getGain() { return subDbToGain(sub ? sub.get() : SUB_DB_MIN); },
    };
  }

  /* ═══════════════════════════════════════════════════════════════════════
     TRANSPORT MOCK NUMBER  (transport card, right side) — replaces the old
     loop/direction toggle buttons. Pure UI mockup for now: not wired to
     any parameter, not saved in presets. Borderless/backgroundless so it
     reads as a small inline number, matching the slim transport card.
  ════════════════════════════════════════════════════════════════════════ */
  function initTransportMockNumber() {
    window.ScaleSpeedAPI = initDragNumber(
      document.getElementById('transport-mock'),
      document.getElementById('transport-mock-val'),
      {
        min: 0.1, max: 10, default: 1, dragPx: 160, log: true,
        format: v => v.toFixed(2) + 'x',
      }
    );
  }

  /* ═══════════════════════════════════════════════════════════════════════
     SLAVE INDICATOR  (diagonal lines, bottom-right of params section)
  ════════════════════════════════════════════════════════════════════════ */
  function drawSlaveIndicator() {
    const canvas  = document.getElementById('slave-canvas');
    const section = document.querySelector('.params-section');
    if (!canvas || !section) return;

    const count = state.slaveGroup;
    const size  = 64;
    canvas.width  = size;
    canvas.height = size;
    canvas.style.width  = size + 'px';
    canvas.style.height = size + 'px';

    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, size, size);
    if (count === 0) return;

    ctx.strokeStyle = '#ACAAA4';
    ctx.lineWidth = 1;

    // Draw N lines in the bottom-right triangle (clipped by CSS to corner)
    // Each line: from (size - k*gap, size) to (size, size - k*gap)
    const gap = size / (count + 1);
    for (let i = 1; i <= count; i++) {
      const offset = i * gap;
      ctx.beginPath();
      ctx.moveTo(size - offset, size);
      ctx.lineTo(size,          size - offset);
      ctx.stroke();
    }
  }

  /* ═══════════════════════════════════════════════════════════════════════
     EVENT BINDINGS
  ════════════════════════════════════════════════════════════════════════ */
  function bindEvents() {
    // Logo buttons
    document.getElementById('logo-btn')
      ?.addEventListener('click', toggleSecondary);
    document.getElementById('logo-btn-2')
      ?.addEventListener('click', closeSecondary);

    // ESC key
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && state.secondaryOpen) closeSecondary();
    });

    // This is a plugin UI, not a web page — the browser's native right-click
    // menu (Inspect, Reload, Back...) has nothing relevant to offer here.
    document.addEventListener('contextmenu', e => e.preventDefault());

    // Buttons don't keep keyboard focus after a click — CSS alone
    // (outline:none) only hides the ring, it doesn't stop the button from
    // staying focused, which is also why Space would otherwise "press" it
    // again later. Blurring right after the click removes both at once.
    document.addEventListener('click', e => {
      const btn = e.target.closest('button');
      if (btn) btn.blur();
    });

    // Settings tab bar (event delegation)
    document.getElementById('settings-tabs')
      ?.addEventListener('click', e => {
        const tab = e.target.closest('.tab[data-settings]');
        if (tab) switchSettings(tab.dataset.settings);
      });

    // Global / stray toggle
    document.getElementById('gs-toggle')
      ?.addEventListener('click', e => {
        const btn = e.target.closest('.gs-btn');
        if (!btn) return;
        state.gsState[state.currentSettings] = btn.dataset.gs;
        syncGSToggle();
        // la sincronizzazione fra istanze deve saperlo (vedi groups.js)
        if (window.GloboGroups) window.GloboGroups.gsCambiato(state.currentSettings, btn.dataset.gs);
      });

    // Transport toggle (mockup play/pause)
    document.getElementById('transport-toggle')
      ?.addEventListener('click', () => setPlaying(!state.playing));

    // Speaker-illustration toggle — shared flag read by both circle.js's
    // flat view and circle-iso.js's isometric view (see CircleState.showSpeakers).
    document.getElementById('speaker-viz-toggle')
      ?.addEventListener('click', function () {
        var cs = window.CircleState;
        if (!cs) return;
        cs.showSpeakers = !cs.showSpeakers;
        this.classList.toggle('active', cs.showSpeakers);
        if (window.CircleAPI) window.CircleAPI.draw();
      });

    // Edge tabs — collapse/expand the preset sidebar and the arc colour
    // boxes. Both default to shown; [hidden] is what CSS actually keys off.
    document.getElementById('pattern-sidebar-tab')
      ?.addEventListener('click', function () {
        const sidebar = document.getElementById('pattern-sidebar');
        if (!sidebar) return;
        sidebar.hidden = !sidebar.hidden;
        this.classList.toggle('collapsed', sidebar.hidden);
      });
    document.getElementById('arc-bar-tab')
      ?.addEventListener('click', function () {
        const wrap = document.getElementById('arc-btn-bar-wrap');
        if (!wrap) return;
        wrap.hidden = !wrap.hidden;
        this.classList.toggle('collapsed', wrap.hidden);
      });
  }

  /* ═══════════════════════════════════════════════════════════════════════
     RESIZE PANEL SPLIT
  ════════════════════════════════════════════════════════════════════════ */
  function initResize() {
    const handle     = document.getElementById('panel-resize');
    const circ       = document.querySelector('.circle-section');
    const body       = document.querySelector('.panel-body');
    if (!handle || !circ || !body) return;

    let dragging = false;
    let startX, startW;

    handle.addEventListener('mousedown', e => {
      dragging = true;
      startX   = e.clientX;
      startW   = circ.getBoundingClientRect().width;
      handle.classList.add('dragging');
      e.preventDefault();
    });

    window.addEventListener('mousemove', e => {
      if (!dragging) return;
      const bodyW = body.getBoundingClientRect().width;
      const newW  = Math.max(200, Math.min(bodyW - 180, startW + (e.clientX - startX)));
      circ.style.flex = `0 0 ${newW}px`;
      /* La barra in alto NON si tocca.

         Prima qui c'era `headerLeft.style.flex = '0 0 ' + newW + 'px'`,
         per tenere la transport card centrata sulla colonna del cerchio
         mentre la ridimensionavi. Due problemi, ed e' per questo che e'
         sparito: spostava gli equilibri della barra a ogni trascinamento
         del divisore, e — essendo uno style inline, che batte il foglio
         di stile — rimetteva .header-left a shrink zero, annullando la
         protezione che impedisce al tasto delle impostazioni di uscire
         dalla barra (vedi .header-left in components.css).

         Ora il divisore muove solo il corpo del pannello. La zona
         sinistra della barra resta alla sua base var(--circle-w), quindi
         si adatta soltanto alla larghezza della FINESTRA. */
    });

    window.addEventListener('mouseup', () => {
      if (!dragging) return;
      dragging = false;
      handle.classList.remove('dragging');
    });
  }

  /* ═══════════════════════════════════════════════════════════════════════
     APP BRIDGE  (cross-module communication hook)
  ════════════════════════════════════════════════════════════════════════ */
  window.AppBridge = {
    getReadheadPos() { return state.readheadPos; },
    /** Drag of the sound object in the flat circle: moves the A readhead
     *  (given as an eased position along the active arcs) and the H readhead
     *  to match. */
    scrubSoundObject(easedPos, heightPct) {
      const ease = state.ease.A;
      state.readheadPos = invertEase(easedPos, ease.type, ease.intensity);
      setReadheadPos(state.readheadPos);
      if (window.CircleState) window.CircleState.heightReadPos = heightPct;
      setHeightReadPos(heightPct);
      applyReadheadToCircle(state.readheadPos);
    },
    setScrubbing(on) { state.scrubbing = !!on; },
    isScrubbing() { return !!state.scrubbing; },
    computePositionAngle(pos) {
      return window.ArcsAPI ? window.ArcsAPI.computePositionAngle(pos) : 0;
    },
    onCircleChange() {},
    setEaseChoice,
    getCurrentModule() { return state.currentModule; },
    switchModule,
    rebuildSubgroupMenu,

    /* Il gruppo "audio" della sincronizzazione (vedi groups.js): i valori
       di tutto il pannello Audio, cosi' come sono in AUDIO_PARAMS. */
    getAudioSession() {
      const audio = {};
      Object.keys(AUDIO_PARAMS).forEach(k => AUDIO_PARAMS[k].forEach(p => { audio[p.id] = p.val; }));
      return audio;
    },
    setAudioSession(audio) {
      if (!audio) return;
      Object.keys(audio).forEach(id => {
        const e = audioEntry(id);
        if (e && typeof audio[id] === typeof e.val) e.val = audio[id];
      });
      // se il pannello Audio e' a schermo va ridisegnato, altrimenti
      // continuerebbe a mostrare (e a rimandare) i valori di prima
      if (state.secondaryOpen && state.currentSettings === 'audio') renderSettings('audio');
    },
    /** 'global' o 'stray' per una scheda delle impostazioni. */
    getGs(tab) { return state.gsState[tab] || 'global'; },

    /* Sessione (vedi session.js): tutto cio' che questo file tiene per se'
       e che non sta ne' nei preset ne' nell'impianto. */
    getSession() {
      const audio = {};
      Object.keys(AUDIO_PARAMS).forEach(k => AUDIO_PARAMS[k].forEach(p => { audio[p.id] = p.val; }));
      const pair = document.querySelector('#pair-menu .pair-choice.active');
      const circ = document.querySelector('.circle-section');
      return {
        spread:          JSON.parse(JSON.stringify(state.spread)),
        gsState:         Object.assign({}, state.gsState),
        currentSettings: state.currentSettings,
        secondaryOpen:   state.secondaryOpen,
        audioSubtab:     audioSubtab,
        readheadPos:     state.readheadPos,
        heightReadPos:   window.CircleState ? window.CircleState.heightReadPos : 0,
        spat:            currentSpatKey(),
        pair:            pair ? pair.dataset.pair : 'single',
        audio:           audio,
        subDb:           window.SubAPI ? window.SubAPI.getDb() : null,
        scaleSpeed:      window.ScaleSpeedAPI ? window.ScaleSpeedAPI.get() : null,
        circleFlex:      circ ? circ.style.flex : '',
      };
    },
    setSession(s) {
      if (!s) return;
      if (s.spread) {
        Object.keys(s.spread).forEach(m => {
          state.spread[m] = Object.assign(state.spread[m] || {}, s.spread[m]);
        });
      }
      if (s.gsState) Object.assign(state.gsState, s.gsState);
      if (s.audio) {
        Object.keys(s.audio).forEach(id => {
          const e = audioEntry(id);
          if (e && typeof s.audio[id] === typeof e.val) e.val = s.audio[id];
        });
      }
      if (s.spat && s.spat !== currentSpatKey()) setSpatChoice(s.spat);
      audioSubtab = s.audioSubtab || null;      // dopo setSpatChoice, che lo azzera
      if (s.pair) {
        const c = document.querySelector('#pair-menu .pair-choice[data-pair="' + s.pair + '"]');
        if (c && !c.classList.contains('active')) c.click();
      }
      if (typeof s.subDb === 'number' && window.SubAPI) window.SubAPI.setDb(s.subDb);
      if (typeof s.scaleSpeed === 'number' && window.ScaleSpeedAPI) window.ScaleSpeedAPI.set(s.scaleSpeed);
      if (typeof s.readheadPos === 'number') {
        state.readheadPos = s.readheadPos;
        setReadheadPos(s.readheadPos);
      }
      if (typeof s.heightReadPos === 'number' && window.CircleState) {
        window.CircleState.heightReadPos = s.heightReadPos;
        setHeightReadPos(s.heightReadPos);
      }
      const circ = document.querySelector('.circle-section');
      if (circ && typeof s.circleFlex === 'string' && s.circleFlex) circ.style.flex = s.circleFlex;
      if (s.currentSettings) switchSettings(s.currentSettings);
      if (s.secondaryOpen) openSecondary();
      else if (state.secondaryOpen) closeSecondary();
      if (window.SpreadAPI) window.SpreadAPI.refresh();
    },
  };

  /* ═══════════════════════════════════════════════════════════════════════
     INIT
  ════════════════════════════════════════════════════════════════════════ */
  document.addEventListener('DOMContentLoaded', () => {
    bindEvents();
    initReadhead();
    initHeightSlider();
    initResize();
    initSubgroupSelect();
    initSpatSelect();
    initPairSelect();
    initModuleSelect();
    initEaseSelect();
    initBrandMenu();
    initSpeedRange();
    initSpreadSelect();
    initSubLevel();
    initTransportMockNumber();
    if (window.SpeedRangeAPI) window.SpeedRangeAPI.setLocked(state.currentModule === 'perimetro');
    drawSlaveIndicator();
    // Init arc buttons + pattern bar (ArcsAPI defined in arcs.js)
    if (window.ArcsAPI) window.ArcsAPI.init();
    // Align position dot with initial readhead position
    applyReadheadToCircle(state.readheadPos);
  });
})();
