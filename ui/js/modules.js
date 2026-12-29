/* ═══════════════════════════════════════════════════════════════════════════
   COMPASSO  —  modules.js
   Renders the parameter panel for each movement module.
   ═══════════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  /* ── HTML builders ─────────────────────────────────────────────────────── */

  /** Slider row with label, range input, and live value display. The unit
   *  is its own tight suffix after the number (see .unit-suffix in
   *  components.css) rather than appended straight onto the value text. */
  function sliderRow(id, name, min, max, val, unit, tooltip, step, curve) {
    unit = unit || '';
    step = step || 1;
    const decimals = (String(step).split('.')[1] || '').length;
    if (curve) {
      // cursore a curva: il range lavora sulla posizione, vedi "CURSORI A CURVA"
      const pos = posizioneDi(val, min, max, curve);
      return `
      <div class="param-row">
        <span class="param-name"${tooltip ? ` title="${tooltip}"` : ''}>${name}</span>
        <input type="range" class="param-slider" id="${id}"
               min="0" max="${POS_MAX}" value="${pos}" step="1"
               data-curve="${curve}" data-vmin="${min}" data-vmax="${max}" data-unit="${unit}">
        <span class="param-value mono"><span id="${id}-val">${testoCurva(val)}</span><span class="unit-suffix">${unit}</span></span>
      </div>`;
    }
    return `
      <div class="param-row">
        <span class="param-name"${tooltip ? ` title="${tooltip}"` : ''}>${name}</span>
        <input type="range" class="param-slider" id="${id}"
               min="${min}" max="${max}" value="${val}" step="${step}"
               data-unit="${unit}" data-decimals="${decimals}">
        <span class="param-value mono"><span id="${id}-val">${Number(val).toFixed(decimals)}</span><span class="unit-suffix">${unit}</span></span>
      </div>`;
  }

  /* ── CURSORI A CURVA ──────────────────────────────────────────────────────
     Per i valori che vanno regolati fini in basso e grossi in alto (LFO
     Freq: tra 0 e 1 Hz serve precisione, sopra i 4 Hz no). Il range vero
     lavora su una POSIZIONE 0..POS_MAX e il valore e'
         min + (max - min) * (pos / POS_MAX) ^ curva
     Con curva 4 e 0..40 Hz: 1 Hz cade a circa il 40% della corsa, 4 Hz al
     56%, 10 Hz al 71%. Fuori dal cursore (memoria dei pannelli, preset,
     sessione, motore) gira sempre il valore vero, mai la posizione: per
     questo snapshot/apply e il ponte leggono e scrivono con rangeValue e
     setRangeValue, e i valori salvati prima restano validi. */
  const POS_MAX = 10000;
  function posizioneDi(v, lo, hi, k) {
    const t = hi > lo ? (Number(v) - lo) / (hi - lo) : 0;
    return Math.round(Math.pow(Math.max(0, Math.min(1, t)), 1 / k) * POS_MAX);
  }
  const curvaDi = el => parseFloat((el && el.dataset && el.dataset.curve) || '0');
  function rangeValue(el) {
    const k = curvaDi(el);
    if (!k) return Number(el.value);
    const lo = parseFloat(el.dataset.vmin), hi = parseFloat(el.dataset.vmax);
    const t = Math.max(0, Math.min(1, Number(el.value) / POS_MAX));
    return Math.round((lo + (hi - lo) * Math.pow(t, k)) * 1000) / 1000;
  }
  function setRangeValue(el, v) {
    const k = curvaDi(el);
    if (!k) { el.value = v; return; }
    el.value = posizioneDi(v, parseFloat(el.dataset.vmin), parseFloat(el.dataset.vmax), k);
  }
  // due decimali sotto 1, uno fino a 10, interi sopra
  function testoCurva(v) {
    v = Number(v);
    return v < 1 ? v.toFixed(2) : v < 10 ? v.toFixed(1) : v.toFixed(0);
  }

  /** Slider value as displayed: fixed decimals for fractional sliders. */
  function fmtSlider(slider, v) {
    if (curvaDi(slider)) return testoCurva(v === undefined ? rangeValue(slider) : v);
    return Number(v === undefined ? slider.value : v).toFixed(parseInt(slider.dataset.decimals || '0', 10));
  }

  /** Double-slider row: two independent handles on one track (min/max of a
   *  range), same visual as the persistent Speed control above this panel
   *  (see .dslider-track in components.css) but a plain linear range — no
   *  exponential curve/merge/lock, those are Speed-specific (initSpeedRange
   *  in app.js). Values shown together on the right, dash-joined, with the
   *  unit shown once as a tight suffix rather than repeated per number. */
  function doubleSliderRow(id, name, min, max, valLo, valHi, unit, tooltip) {
    unit = unit || '';
    return `
      <div class="param-row">
        <span class="param-name"${tooltip ? ` title="${tooltip}"` : ''}>${name}</span>
        <div class="dslider-track" id="${id}-track"
             data-min="${min}" data-max="${max}" data-unit="${unit}"
             data-lo="${valLo}" data-hi="${valHi}">
          <div class="dslider-fill" id="${id}-fill"></div>
          <div class="dslider-thumb" id="${id}-thumb-lo" title="Minimo"></div>
          <div class="dslider-thumb" id="${id}-thumb-hi" title="Massimo"></div>
        </div>
        <span class="param-value mono dslider-val" id="${id}-val"><span>${valLo}</span><span class="dslider-sep">–</span><span>${valHi}</span><span class="unit-suffix">${unit}</span></span>
      </div>`;
  }

  /** Single-thumb exponential slider — same low-end-fine/high-end-coarse
   *  curve and ms/s unit-switching as the persistent Rate/Speed control
   *  (see initSpeedRange in app.js), just one handle instead of two.
   *  Reuses the double-slider's track/fill/thumb look (see .dslider-track
   *  in components.css) — the fill just grows from the left edge up to
   *  the single thumb, like a plain fader — via the extra .exp-track hook
   *  class, which is what tells bindDoubleSliders to leave it alone (see
   *  bindExpSliders below). opts.zeroInf shows "∞" at 0 instead of "0ms"
   *  (Trail Decay: no decay at all). */
  function expSliderRow(id, name, max, val, opts) {
    opts = opts || {};
    const zeroInf = !!opts.zeroInf;
    const tooltip = opts.tooltip;
    return `
      <div class="param-row">
        <span class="param-name"${tooltip ? ` title="${tooltip}"` : ''}>${name}</span>
        <div class="dslider-track exp-track" id="${id}-track"
             data-max="${max}" data-val="${val}" data-zero-inf="${zeroInf ? '1' : ''}">
          <div class="dslider-fill" id="${id}-fill"></div>
          <div class="dslider-thumb" id="${id}-thumb"></div>
        </div>
        <span class="param-value mono" id="${id}-val"></span>
      </div>`;
  }

  /** Toggle / Multitoggle row: a segmented control whose segments carry
   *  their own text, so the choice is readable at a glance and there's no
   *  separate value slot to truncate (a toggle IS a multitoggle with
   *  exactly two options — see .mtoggle in components.css). The control
   *  takes the rest of the row, value column included. */
  function toggleRow(name, id, options, activeVal, tooltip) {
    const segs = options.map(o =>
      `<button type="button" class="mtoggle-seg${o.key === activeVal ? ' active' : ''}"
               data-val="${o.key}" data-label="${o.label}">${o.label}</button>`
    ).join('');
    return `
      <div class="param-row">
        <span class="param-name"${tooltip ? ` title="${tooltip}"` : ''}>${name}</span>
        <div class="mtoggle" id="${id}">${segs}</div>
      </div>`;
  }

  /** One integer (0–12) probability weight per zone slot, each tinted with
   *  its zone colour. Slots whose zone isn't active are greyed out (see
   *  refreshZoneWeights, kept in sync from arcs.js's updateArcButtons). */
  // All weights at 0 switches the probability system off (see refreshZoneWeights)
  const ZONE_WEIGHT_MIN = 0, ZONE_WEIGHT_MAX = 12, ZONE_WEIGHT_DEFAULT = 1;
  let zoneWeightsCollapsed = true; // starts collapsed; survives paradigm switches (the panel is rebuilt each time)
  function zoneWeightsRow(idPrefix, name, tooltip) {
    const colors = window.ARC_COLORS || [];
    const cells = colors.map((c, i) => `
      <label class="zw-cell" data-zone="${i}" style="--arc-color:${c}" title="Zona ${i + 1}">
        <span class="zw-idx mono">${i + 1}</span>
        <input type="number" class="che-input zw-input mono" id="${idPrefix}-${i}"
               min="${ZONE_WEIGHT_MIN}" max="${ZONE_WEIGHT_MAX}" step="1" value="${ZONE_WEIGHT_DEFAULT}">
      </label>`).join('');
    return `
      <div class="param-row zw-row${zoneWeightsCollapsed ? ' collapsed' : ''}">
        <button type="button" class="param-name zw-head" aria-expanded="${!zoneWeightsCollapsed}"${tooltip ? ` title="${tooltip}"` : ''}>
          <span class="zw-label">${name}</span><span class="zw-state mono" hidden>off</span><span class="zw-chevron" aria-hidden="true"></span>
        </button>
        <div class="zone-weights" id="${idPrefix}">${cells}</div>
      </div>`;
  }

  /** Shows "off" in the header when every weight is 0. */
  function updateZoneWeightsState() {
    const inputs = [...document.querySelectorAll('.zw-input')];
    const state = document.querySelector('.zw-state');
    if (state) state.hidden = !(inputs.length && inputs.every(i => clampWeight(i.value) === 0));
  }

  /** Greys out the weight of every zone that isn't currently active. */
  function refreshZoneWeights() {
    updateZoneWeightsState();
    const cs = window.CircleState;
    if (!cs || !window.CircleAPI) return;
    document.querySelectorAll('.zone-weights .zw-cell').forEach(cell => {
      const arc = cs.arcs[parseInt(cell.dataset.zone, 10)];
      cell.classList.toggle('disabled-ui', !window.CircleAPI.isArcOn(arc));
    });
  }

  /* ── PERIMETRO ─────────────────────────────────────────────────────────── */
  // Rate (position-transfer speed) is the shared persistent Speed control,
  // just relabelled while this paradigm is active too — see the
  // switchModule label swap in app.js (same as Aleatorio's Rate).
  // Transfer Ease only means anything if the point actually crosses a zone
  // boundary as it goes around — see updateArcButtons in arcs.js, which
  // greys it out only when there's a single active zone spanning the full
  // 360° (no boundary at all). With more than one zone there's always a
  // boundary somewhere, so it stays enabled.
  let lfoCollapsed = true; // chiusa di default; sopravvive al cambio paradigma
  function refreshLfo() {
    const on = document.querySelector('#p-lfo .mtoggle-seg.active');
    const ctrl = document.querySelector('.lfo-controls');
    if (ctrl) ctrl.classList.toggle('disabled', !on || on.dataset.val !== 'on');
  }

  function renderPerimetro() {
    return `
      ${toggleRow('Direction', 'p-direction', [
        { key: 'clk',     label: 'Clk'     },
        { key: 'anticlk', label: 'AntiClk' },
      ], 'anticlk')}
      ${sliderRow('p-elevation', 'Elevation', 0, 1, 0, '', undefined, 0.01)}
      ${sliderRow('p-tilt', 'Tilt', -90, 90, 0, '°', undefined, 1)}
      <div class="lfo-group${lfoCollapsed ? ' collapsed' : ''}">
        <button type="button" class="lfo-head" aria-expanded="${!lfoCollapsed}">
          <span>Elevation LFO</span><span class="zw-chevron" aria-hidden="true"></span>
        </button>
        <div class="lfo-body">
          ${toggleRow('Enable', 'p-lfo', [
            { key: 'off', label: 'Off' },
            { key: 'on',  label: 'On'  },
          ], 'off')}
          <div class="lfo-controls">
            ${sliderRow('p-lfo-freq', 'LFO Freq', 0, 40, 1, 'Hz', undefined, 0.01, 4)}
            ${toggleRow('LFO Wave', 'p-lfo-wave', [
              { key: 'sine', label: 'Sine' },
              { key: 'tri',  label: 'Tri'  },
              { key: 'up',   label: 'Up'   },
              { key: 'down', label: 'Down' },
              { key: 'bin',  label: 'Bin'  },
            ], 'sine')}
            ${sliderRow('p-lfo-depth', 'LFO Depth', 0, 1, 0.5, '', undefined, 0.01)}
          </div>
        </div>
      </div>
    `;
  }

  /* ── SEGMENTO ──────────────────────────────────────────────────────────── */
  function renderSegmento() {
    return doubleSliderRow('s-span', 'Ampiezza', 0, 360, 20, 90, '°') +
      sliderRow('s-height-dev', 'Height Deviation', 0, 1, 0, '', undefined, 0.01);
  }

  /* ── TRAVERSA ──────────────────────────────────────────────────────────── */
  function renderTraversa() {
    return toggleRow('Opposizione', 't-opp', [
      { key: 'origine', label: 'Origine' },
      { key: 'talete',  label: 'Talete'  },
    ], 'origine');
  }

  /* ── ALEATORIO ─────────────────────────────────────────────────────────── */
  // Rate (the position-transfer speed) is the shared persistent Speed
  // control, just relabelled while this paradigm is active — see the
  // switchModule label swap in app.js.
  function renderAleatorio() {
    return `
      ${sliderRow('a-smooth', 'Smooth', 0, 100, 50, '%',
        'Smoothness of transition time between random positions')}
      ${toggleRow('Lock on Speaker', 'a-lock-speaker-toggle', [
        { key: 'off', label: 'Off' },
        { key: 'on',  label: 'On'  },
      ], 'off', 'lock the random positions onto the speakers')}
      ${toggleRow('Mode', 'a-mode', [
        { key: 'simple',      label: 'Simple'      },
        { key: 'distributed', label: 'Distributed' },
      ], 'simple')}
      ${zoneWeightsRow('a-zone-weight', 'Zone Weights',
        'Probability weight (0–12) of each zone being picked — all at 0 turns the weighting off')}
    `;
  }

  /* ── DIRETTO ───────────────────────────────────────────────────────────── */
  // No movement: sound is spread statically across the drawn arcs, so the
  // readhead, spat selector and transport controls are all disabled.
  function renderDiretto() {
    return `<div class="empty-hint">Nessun movimento — il suono è distribuito staticamente sugli archi disegnati sul cerchio.</div>`;
  }

  /* ── Render + bind events ──────────────────────────────────────────────── */
  function renderModule(name) {
    const container = document.getElementById('module-params');
    if (!container) return;

    const renderers = {
      perimetro: renderPerimetro,
      segmento:  renderSegmento,
      traversa:  renderTraversa,
      aleatorio: renderAleatorio,
      diretto:   renderDiretto,
    };

    const fn = renderers[name];
    if (!fn) return;

    container.innerHTML = fn();
    bindSliders(container);
    bindDoubleSliders(container);
    bindExpSliders(container);
    bindToggles(container);
    bindZoneWeights(container);
    refreshZoneWeights();
    updateReadheadForModule(name);
  }

  /* ── Bind sliders ──────────────────────────────────────────────────────── */
  function bindSliders(container) {
    container.querySelectorAll('input[type="range"]').forEach(slider => {
      const valEl = document.getElementById(slider.id + '-val');
      if (!valEl) return;
      // Unit lives in its own static .unit-suffix sibling now, not appended
      // to this number on every input — see sliderRow above.
      slider.addEventListener('input', () => {
        valEl.textContent = fmtSlider(slider);
        if (window.ArcsAPI) window.ArcsAPI.autosave();
      });

      /* Doppio clic sul numero: si scrive il valore esatto. Stesso campo
         delle maniglie delle zone (ValueEditorAPI in circle.js). Il valore
         passa per il cursore e per il suo evento 'input', quindi da li' in
         poi e' come averlo trascinato: testo, scena e motore si aggiornano. */
      const box = valEl.closest('.param-value') || valEl;
      box.classList.add('value-editable');
      box.title = 'Double-click to type a value';
      box.addEventListener('dblclick', e => {
        e.stopPropagation();
        if (!window.ValueEditorAPI) return;
        const curva = curvaDi(slider);
        const lo   = curva ? parseFloat(slider.dataset.vmin) : parseFloat(slider.min);
        const hi   = curva ? parseFloat(slider.dataset.vmax) : parseFloat(slider.max);
        const step = curva ? 0.01 : (parseFloat(slider.step) || 1);
        const row  = slider.closest('.param-row');
        const nome = row && row.querySelector('.param-name') ? row.querySelector('.param-name').textContent.trim() : '';
        const unit = slider.dataset.unit || '';
        window.ValueEditorAPI.open({
          label: nome + (unit ? ' (' + unit + ')' : ''),
          min: lo, max: hi, step: step,
          value: curva ? rangeValue(slider) : Number(slider.value),
          screenX: e.clientX, screenY: e.clientY,
          onApply(v) {
            v = Math.max(lo, Math.min(hi, v));
            if (!curva) v = Math.round((v - lo) / step) * step + lo;
            setRangeValue(slider, v);
            slider.dispatchEvent(new Event('input', { bubbles: true }));
          },
        });
      });
    });
  }

  /* ── Bind double sliders (see doubleSliderRow) ───────────────────────────
     Plain linear drag, no exponential curve/merge/lock (that's Speed-
     specific, see initSpeedRange in app.js). Uses pointer capture on the
     track itself so a single set of listeners handles both thumbs and the
     track-click-to-jump case, with no window-level listeners to worry
     about leaking across paradigm switches (this whole container gets torn
     down and rebuilt on every renderModule() call). */
  function bindDoubleSliders(container) {
    // .exp-track is the single-thumb variant (see bindExpSliders below) —
    // it reuses this same .dslider-track look but has its own bind logic.
    container.querySelectorAll('.dslider-track:not(.exp-track)').forEach(track => {
      const id      = track.id.replace(/-track$/, '');
      const fill    = document.getElementById(id + '-fill');
      const thumbLo = document.getElementById(id + '-thumb-lo');
      const thumbHi = document.getElementById(id + '-thumb-hi');
      const valEl   = document.getElementById(id + '-val');
      if (!fill || !thumbLo || !thumbHi || !valEl) return;

      const min  = parseFloat(track.dataset.min);
      const max  = parseFloat(track.dataset.max);
      const unit = track.dataset.unit || '';
      let lo = parseFloat(track.dataset.lo);
      let hi = parseFloat(track.dataset.hi);
      let dragging = null; // 'lo' | 'hi' | null

      function pct(v) { return ((v - min) / (max - min)) * 100; }

      function render() {
        const pLo = pct(lo), pHi = pct(hi);
        thumbLo.style.left = pLo + '%';
        thumbHi.style.left = pHi + '%';
        fill.style.left  = pLo + '%';
        fill.style.width = (pHi - pLo) + '%';
        valEl.innerHTML = `<span>${Math.round(lo)}</span><span class="dslider-sep">–</span><span>${Math.round(hi)}</span><span class="unit-suffix">${unit}</span>`;
        track.dataset.lo = lo;
        track.dataset.hi = hi;
      }

      function valueFromEvent(e) {
        const rect = track.getBoundingClientRect();
        const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
        return min + (x / rect.width) * (max - min);
      }

      function moveTo(v) {
        if (dragging === 'lo') lo = Math.max(min, Math.min(v, hi));
        else if (dragging === 'hi') hi = Math.min(max, Math.max(v, lo));
        render();
      }

      function startDrag(which, e) {
        dragging = which;
        track.setPointerCapture(e.pointerId);
        moveTo(valueFromEvent(e));
        e.preventDefault();
      }

      thumbLo.addEventListener('pointerdown', e => { startDrag('lo', e); e.stopPropagation(); });
      thumbHi.addEventListener('pointerdown', e => { startDrag('hi', e); e.stopPropagation(); });
      track.addEventListener('pointerdown', e => {
        if (e.target === thumbLo || e.target === thumbHi) return;
        const v = valueFromEvent(e);
        startDrag(Math.abs(v - lo) <= Math.abs(v - hi) ? 'lo' : 'hi', e);
      });
      track.addEventListener('pointermove', e => { if (dragging) moveTo(valueFromEvent(e)); });
      track.addEventListener('pointerup', () => {
        if (dragging && window.ArcsAPI) window.ArcsAPI.autosave();
        dragging = null;
      });

      render();
    });
  }

  /* ── Bind single-thumb exponential sliders (see expSliderRow) ────────────
     Same curve/unit-switching idea as the persistent Rate/Speed control
     (initSpeedRange in app.js), reimplemented locally rather than shared —
     that one also handles the merge/lock behaviour this doesn't need, and
     the two live in different files with no shared module to import from.
     Pointer capture on the track, same leak-free pattern as
     bindDoubleSliders. */
  function bindExpSliders(container) {
    const CURVE = 5.2;
    container.querySelectorAll('.exp-track').forEach(track => {
      const id    = track.id.replace(/-track$/, '');
      const fill  = document.getElementById(id + '-fill');
      const thumb = document.getElementById(id + '-thumb');
      const valEl = document.getElementById(id + '-val');
      if (!fill || !thumb || !valEl) return;

      const absMax  = parseFloat(track.dataset.max);
      const zeroInf = track.dataset.zeroInf === '1';
      let val = parseFloat(track.dataset.val);
      let dragging = false;

      function valueToT(v) {
        return Math.pow(Math.max(0, Math.min(1, v / absMax)), 1 / CURVE);
      }
      function tToValue(t) {
        return absMax * Math.pow(Math.max(0, Math.min(1, t)), CURVE);
      }

      /** Below 1000ms it's a plain integer; at/above it's seconds with one
       *  decimal — same convention as the persistent Rate/Speed control.
       *  0 reads as "∞" instead of "0ms" when zeroInf is set (Trail Decay:
       *  nothing ever decays). */
      function format(v) {
        const rounded = Math.round(v);
        if (zeroInf && rounded === 0) return { text: '∞', unit: '' };
        return rounded >= 1000
          ? { text: (rounded / 1000).toFixed(1), unit: 's' }
          : { text: String(rounded), unit: 'ms' };
      }

      function render() {
        const p = valueToT(val) * 100;
        thumb.style.left = p + '%';
        fill.style.left  = '0%';
        fill.style.width = p + '%';
        const f = format(val);
        valEl.innerHTML = `<span>${f.text}</span><span class="unit-suffix">${f.unit}</span>`;
        track.dataset.val = val;
      }

      function valueFromEvent(e) {
        const rect = track.getBoundingClientRect();
        const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
        return tToValue(x / rect.width);
      }

      function startDrag(e) {
        dragging = true;
        track.setPointerCapture(e.pointerId);
        val = valueFromEvent(e);
        render();
        e.preventDefault();
      }

      thumb.addEventListener('pointerdown', e => { startDrag(e); e.stopPropagation(); });
      track.addEventListener('pointerdown', e => {
        if (e.target === thumb) return;
        startDrag(e);
      });
      track.addEventListener('pointermove', e => { if (dragging) { val = valueFromEvent(e); render(); } });
      track.addEventListener('pointerup', () => {
        if (dragging && window.ArcsAPI) window.ArcsAPI.autosave();
        dragging = false;
      });

      render();
    });
  }

  /* ── Bind toggle / multitoggle controls (see toggleRow) ──────────────────
     Same handler either way — a toggle is just a multitoggle with two
     segments. Updates the active segment plus the value slot on the right. */
  function bindToggles(container) {
    container.querySelectorAll('.mtoggle').forEach(group => {
      const valEl = document.getElementById(group.id + '-val');
      group.querySelectorAll('.mtoggle-seg').forEach(seg => {
        seg.addEventListener('click', () => {
          group.querySelectorAll('.mtoggle-seg').forEach(s => s.classList.remove('active'));
          seg.classList.add('active');
          if (valEl) valEl.textContent = seg.dataset.label || '';

          // Traversa opposition → update circle ghost
          if (group.id === 't-opp' && window.CircleState && window.CircleAPI) {
            window.CircleState.ghostOpposition = seg.dataset.val;
            window.CircleAPI.draw();
          }
          if (group.id === 'p-lfo') refreshLfo();
          if (window.ArcsAPI) window.ArcsAPI.autosave();
        });
      });
    });
    container.querySelectorAll('.lfo-head').forEach(head => {
      head.addEventListener('click', () => {
        lfoCollapsed = !lfoCollapsed;
        head.closest('.lfo-group').classList.toggle('collapsed', lfoCollapsed);
        head.setAttribute('aria-expanded', String(!lfoCollapsed));
      });
    });
    refreshLfo();
  }

  /* ── Bind zone weight inputs (see zoneWeightsRow) ───────────────────────── */
  function clampWeight(v) {
    const n = Math.round(parseFloat(v));
    return isNaN(n) ? ZONE_WEIGHT_DEFAULT : Math.max(ZONE_WEIGHT_MIN, Math.min(ZONE_WEIGHT_MAX, n));
  }

  // Pixels of vertical drag per whole step (Shift = finer)
  const ZW_DRAG_PX = 8, ZW_DRAG_FINE = 4;

  function bindZoneWeights(container) {
    container.querySelectorAll('.zw-head').forEach(head => {
      head.addEventListener('click', () => {
        zoneWeightsCollapsed = !zoneWeightsCollapsed;
        head.closest('.zw-row').classList.toggle('collapsed', zoneWeightsCollapsed);
        head.setAttribute('aria-expanded', String(!zoneWeightsCollapsed));
      });
    });

    container.querySelectorAll('.zw-input').forEach(input => {
      // Drag the number up/down to scrub it; a click without movement falls
      // through to normal typing.
      input.addEventListener('mousedown', e => {
        if (e.button !== 0 || document.activeElement === input) return;
        e.preventDefault();
        const startY = e.clientY;
        const startVal = clampWeight(input.value);
        let moved = false;
        const onMove = ev => {
          const dy = startY - ev.clientY;
          if (!moved && Math.abs(dy) < 3) return;
          moved = true;
          document.body.classList.add('zw-dragging');
          const px = ev.shiftKey ? ZW_DRAG_PX * ZW_DRAG_FINE : ZW_DRAG_PX;
          const v = clampWeight(startVal + Math.round(dy / px));
          if (String(v) !== input.value) {
            input.value = v;
            updateZoneWeightsState();
            if (window.ArcsAPI) window.ArcsAPI.autosave();
          }
        };
        const onUp = () => {
          window.removeEventListener('mousemove', onMove);
          window.removeEventListener('mouseup', onUp);
          document.body.classList.remove('zw-dragging');
          if (!moved) { input.focus(); input.select(); }
        };
        window.addEventListener('mousemove', onMove);
        window.addEventListener('mouseup', onUp);
      });

      // Clamp on commit (not on every keystroke) so typing "1" on the way to
      // "12" isn't snapped back mid-edit; spinner/arrow steps already stay in range.
      input.addEventListener('change', () => {
        input.value = clampWeight(input.value);
        updateZoneWeightsState();
        if (window.ArcsAPI) window.ArcsAPI.autosave();
      });
    });
  }

  /* ── Snapshot / restore the current module's own parameters ─────────────── */
  function snapshotModuleParams() {
    const container = document.getElementById('module-params');
    const snap = {};
    if (!container) return snap;
    container.querySelectorAll('input[type="range"]').forEach(el => {
      snap[el.id] = curvaDi(el) ? rangeValue(el) : el.value;   // il valore vero, non la posizione
    });
    container.querySelectorAll('.zw-input').forEach(el => {
      snap[el.id] = clampWeight(el.value);
    });
    container.querySelectorAll('.dslider-track:not(.exp-track)').forEach(track => {
      const id = track.id.replace(/-track$/, '');
      snap[id] = { lo: parseFloat(track.dataset.lo), hi: parseFloat(track.dataset.hi) };
    });
    container.querySelectorAll('.exp-track').forEach(track => {
      const id = track.id.replace(/-track$/, '');
      snap[id] = parseFloat(track.dataset.val);
    });
    container.querySelectorAll('.mtoggle').forEach(group => {
      const active = group.querySelector('.mtoggle-seg.active');
      if (active) snap[group.id] = active.dataset.val;
    });
    return snap;
  }

  function applyModuleParams(snap) {
    const container = document.getElementById('module-params');
    if (!container || !snap) return;
    Object.keys(snap).forEach(key => {
      const el = document.getElementById(key);
      if (el && el.classList.contains('zw-input')) {
        el.value = clampWeight(snap[key]);
        updateZoneWeightsState();
        return;
      }
      if (el && el.tagName === 'INPUT' && el.type === 'range') {
        setRangeValue(el, snap[key]);
        // Unit lives in its own static .unit-suffix sibling now, not here.
        const valEl = document.getElementById(key + '-val');
        if (valEl) valEl.textContent = fmtSlider(el, snap[key]);
        return;
      }
      const track = document.getElementById(key + '-track');
      if (track && track.classList.contains('exp-track') && typeof snap[key] === 'number') {
        const absMax  = parseFloat(track.dataset.max);
        const zeroInf = track.dataset.zeroInf === '1';
        const CURVE   = 5.2;
        const val = snap[key];
        track.dataset.val = val;
        const p = Math.pow(Math.max(0, Math.min(1, val / absMax)), 1 / CURVE) * 100;
        const fill  = document.getElementById(key + '-fill');
        const thumb = document.getElementById(key + '-thumb');
        const valEl = document.getElementById(key + '-val');
        if (thumb) thumb.style.left = p + '%';
        if (fill)  { fill.style.left = '0%'; fill.style.width = p + '%'; }
        if (valEl) {
          const rounded = Math.round(val);
          const f = (zeroInf && rounded === 0)
            ? { text: '∞', unit: '' }
            : rounded >= 1000
              ? { text: (rounded / 1000).toFixed(1), unit: 's' }
              : { text: String(rounded), unit: 'ms' };
          valEl.innerHTML = `<span>${f.text}</span><span class="unit-suffix">${f.unit}</span>`;
        }
        return;
      }
      if (track && snap[key] && typeof snap[key] === 'object') {
        const min  = parseFloat(track.dataset.min);
        const max  = parseFloat(track.dataset.max);
        const unit = track.dataset.unit || '';
        const lo = snap[key].lo, hi = snap[key].hi;
        track.dataset.lo = lo;
        track.dataset.hi = hi;
        const pct = v => ((v - min) / (max - min)) * 100;
        const fill    = document.getElementById(key + '-fill');
        const thumbLo = document.getElementById(key + '-thumb-lo');
        const thumbHi = document.getElementById(key + '-thumb-hi');
        const valEl   = document.getElementById(key + '-val');
        if (thumbLo) thumbLo.style.left = pct(lo) + '%';
        if (thumbHi) thumbHi.style.left = pct(hi) + '%';
        if (fill) { fill.style.left = pct(lo) + '%'; fill.style.width = (pct(hi) - pct(lo)) + '%'; }
        if (valEl) valEl.innerHTML = `<span>${Math.round(lo)}</span><span class="dslider-sep">–</span><span>${Math.round(hi)}</span><span class="unit-suffix">${unit}</span>`;
        return;
      }
      if (el && el.classList.contains('mtoggle')) {
        el.querySelectorAll('.mtoggle-seg').forEach(s => {
          s.classList.toggle('active', s.dataset.val === snap[key]);
        });
        const valEl = document.getElementById(key + '-val');
        const activeSeg = el.querySelector('.mtoggle-seg.active');
        if (valEl && activeSeg) valEl.textContent = activeSeg.dataset.label || '';
        if (key === 't-opp' && window.CircleState) {
          window.CircleState.ghostOpposition = snap[key];
        }
      }
    });
    refreshLfo();
  }

  /* ── Readhead adjustments per module ───────────────────────────────────── */
  function updateReadheadForModule(name) {
    const menu     = document.getElementById('rh-ease-menu');
    const randBtns = document.querySelectorAll('.rh-rand-btn');

    if (!menu) return;

    if (name === 'segmento') {
      // Add random ease choice if missing
      if (!menu.querySelector('[data-ease="random"]')) {
        const opt = document.createElement('button');
        opt.className = 'rh-ease-choice';
        opt.dataset.ease = 'random';
        opt.textContent = '? random';
        menu.appendChild(opt);
      }
      randBtns.forEach(b => { b.style.display = 'inline-flex'; });
    } else {
      const randOpt = menu.querySelector('[data-ease="random"]');
      if (randOpt) {
        const wasActive = randOpt.classList.contains('active');
        randOpt.remove();
        if (wasActive && window.AppBridge) window.AppBridge.setEaseChoice('in');
      }
      randBtns.forEach(b => { b.style.display = 'none'; });
    }
  }

  /* ── Public API ────────────────────────────────────────────────────────── */
  window.ModulesAPI = { renderModule, snapshotModuleParams, applyModuleParams, refreshZoneWeights, rangeValue };

  document.addEventListener('DOMContentLoaded', () => {
    window.ModulesAPI.renderModule('perimetro');
  });
})();
