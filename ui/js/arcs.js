/* ═══════════════════════════════════════════════════════════════════════════
   COMPASSO  —  arcs.js
   Multi-arc management: 8 color-coded slots, non-overlapping constraint,
   pattern presets (32 slots), multi-arc readhead path (0→1 proportional).
   ═══════════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  /* ── Pattern storage ────────────────────────────────────────────────────── */
  const patterns = Array(16).fill(null);
  let currentPattern = 0;
  let patternPos = 0;  // float 0.0–15.0 — may be fractional during morph drag/animation

  // Reorder-drag (shift+drag a slot): { fromIdx, targetIdx } while in progress, else null
  let reorderState = null;

  // Animated switch between presets (click a slot / delete / reorder land on
  // it) — a SEPARATE mechanism from the morph-track drag: it blends directly
  // between exactly the current live state and the target preset, over
  // `interpolationMs`, regardless of what other presets sit in between (a
  // switch from 1 to 5 never visits 2/3/4 — those only matter when you
  // physically drag the morph track across them).
  let interpolationMs = 800;
  let animRAF = null;

  function cancelAnimation() {
    if (animRAF !== null) { cancelAnimationFrame(animRAF); animRAF = null; }
  }

  function deepCopyArcs() {
    return JSON.parse(JSON.stringify(window.CircleState.arcs));
  }

  /* ── Subgroup selection (read/write the header's group checklist) ───────── */
  function getSelectedSubgroups() {
    return Array.from(document.querySelectorAll('#subgroup-menu .subgroup-item.active'))
      .map(function (item) { return item.dataset.subgroup; });
  }

  /** Small light-grey badge next to the subgroup button, showing the
   *  selected subset(s) own assigned name(s) (default "Subset A" etc., or
   *  whatever custom name was given on the Rig tab) — reads the menu
   *  items' own text rather than the raw id, so a rename there shows up
   *  here immediately without this needing to know about names itself. */
  function updateSubgroupLetters() {
    const badge = document.getElementById('subgroup-letters');
    if (!badge) return;
    badge.textContent = Array.from(document.querySelectorAll('#subgroup-menu .subgroup-item.active'))
      .map(function (item) { return item.textContent.trim(); })
      .join(', ');
  }

  function applySubgroups(list) {
    const menu = document.getElementById('subgroup-menu');
    if (!menu) return;
    const set = list || [];
    menu.querySelectorAll('.subgroup-item').forEach(function (item) {
      item.classList.toggle('active', set.indexOf(item.dataset.subgroup) !== -1);
    });
    updateSubgroupLetters();
  }

  /** Full snapshot saved into a pattern slot: arcs, subgroups, which movement
   *  paradigm is active (with its own parameters — including the spread
   *  macro, which is per-paradigm but lives in the header, not inside
   *  #module-params, so it needs its own field here) and speed range. */
  function snapshotState() {
    return {
      arcs:         deepCopyArcs(),
      subgroups:    getSelectedSubgroups(),
      module:       window.AppBridge   ? window.AppBridge.getCurrentModule()      : undefined,
      moduleParams: window.ModulesAPI  ? window.ModulesAPI.snapshotModuleParams() : {},
      speed:        window.SpeedRangeAPI ? window.SpeedRangeAPI.getValues()       : null,
      spread:       window.SpreadAPI     ? window.SpreadAPI.getValue()            : null,
      decay:        window.SpreadAPI     ? window.SpreadAPI.getDecay()            : null,
    };
  }

  /** Applies the module/params/speed/spread part of a snapshot (arcs and
   *  subgroups are handled separately by the caller). */
  function applyFullState(s) {
    if (s.module && window.AppBridge && window.AppBridge.switchModule) {
      window.AppBridge.switchModule(s.module, { skipAutosave: true });
    }
    if (window.ModulesAPI) window.ModulesAPI.applyModuleParams(s.moduleParams);
    if (s.speed && window.SpeedRangeAPI) window.SpeedRangeAPI.setValues(s.speed);
    if (typeof s.spread === 'number' && window.SpreadAPI) window.SpreadAPI.setValue(s.spread);
    if (typeof s.decay === 'number' && window.SpreadAPI) window.SpreadAPI.setDecay(s.decay);
  }

  function autosave() {
    if (!window.CircleState) return;
    // Snap to nearest integer slot before saving
    const slot = Math.round(patternPos);
    patternPos = slot;
    currentPattern = slot;
    patterns[slot] = snapshotState();
    updatePatternSlider();
  }

  /* ── Arc button bar ─────────────────────────────────────────────────────── */
  function initArcButtons() {
    const bar = document.getElementById('arc-btn-bar');
    if (!bar) return;
    bar.innerHTML = '';

    (window.ARC_COLORS || []).forEach((color, i) => {
      const btn = document.createElement('button');
      btn.className = 'arc-btn';
      btn.dataset.arc = i;
      btn.style.setProperty('--arc-color', color);
      btn.textContent = i + 1;
      // Single click toggles the zone on/off — every slot always exists, see
      // circle.js's isArcOn/activateArc/deactivateArc.
      btn.addEventListener('click', () => toggleArc(i));
      bar.appendChild(btn);
    });

    updateArcButtons();
  }

  function updateArcButtons() {
    const cs = window.CircleState;
    if (!cs || !window.CircleAPI) return;
    // Traversa caps active zones at 4 (see MAX_ACTIVE_TRAVERSA in circle.js)
    // — grey out the remaining OFF buttons once that cap is hit, same
    // .disabled-ui utility class Diretto already uses for its own
    // not-applicable controls, so it's clear before you even click.
    const atCap = cs.module === 'traversa' &&
      cs.arcs.filter(a => window.CircleAPI.isArcOn(a)).length >= 4;
    document.querySelectorAll('.arc-btn').forEach(function (btn) {
      const i      = parseInt(btn.dataset.arc, 10);
      const on     = window.CircleAPI.isArcOn(cs.arcs[i]);
      const capped = atCap && !on;
      btn.classList.toggle('active', on);
      // Ring only tracks live hover on the circle — no fallback to last-selected
      btn.classList.toggle('selected', cs.hovered >= 0 && i === cs.hovered);
      btn.classList.toggle('disabled-ui', capped);
      btn.title = 'Arco ' + (i + 1) + ' — ' + (on
        ? 'click: spegni'
        : capped ? 'Traversa: massimo 4 zone attive' : 'click: accendi');
    });

    if (window.ModulesAPI) window.ModulesAPI.refreshZoneWeights();

    // Perimetro: Transfer Ease/Transfer Decay only mean anything if the
    // point actually crosses a zone boundary as it goes around. The only
    // case with no boundary at all is a single active zone spanning the
    // full 360° — with more than one zone (however wide each is) there's
    // always at least one boundary between them, so both rows stay
    // enabled (same .disabled-ui convention as the Traversa cap above,
    // just the opposite direction).
    if (cs.module === 'perimetro') {
      const active = cs.arcs.filter(a => window.CircleAPI.isArcOn(a));
      const singleFullCircle = active.length === 1 &&
        ((((active[0].right - active[0].left) % 360) + 360) % 360) >= 359;
      ['p-transfer-ease-track'].forEach(function (id) {
        const el  = document.getElementById(id);
        const row = el && el.closest('.param-row');
        if (row) row.classList.toggle('disabled-ui', singleFullCircle);
      });
    }
  }

  /** Turning on auto-places the zone in the largest free gap (no cursor
   *  position available from a button click, unlike clicking the circle
   *  directly); turning off collapses it back to zero width. Both paths —
   *  button and circle click — end up calling the exact same activateArc. */
  function toggleArc(idx) {
    if (!window.CircleState || !window.CircleAPI) return;
    var arc = window.CircleState.arcs[idx];
    if (!arc) return;
    if (window.CircleAPI.isArcOn(arc)) {
      window.CircleAPI.deactivateArc(idx);
    } else if (!window.CircleAPI.activateArc(idx)) {
      return; // no room left anywhere on the circle
    }
    updateArcButtons();
    autosave();
    window.CircleAPI.draw();
    var rpos = (window.AppBridge && window.AppBridge.getReadheadPos) ? window.AppBridge.getReadheadPos() : 0.4;
    applyReadhead(rpos);
  }

  /* ── Height range slider sync ──────────────────────────────────────────────
     The dual-handle height control itself lives in app.js (HeightRangeAPI),
     same split as the speed range — arcs.js only owns the arc data. */
  function syncHeightSlider(idx) {
    if (window.HeightRangeAPI) window.HeightRangeAPI.sync(idx);
  }

  /* ── Pattern slider (16 slots, drag to morph) ──────────────────────────── */

  /** Shortest-path angle interpolation (handles 0↔360 wrap) */
  function lerpAngle(a, b, t) {
    var diff = ((b - a) % 360 + 360) % 360;
    if (diff > 180) diff -= 360;
    return ((a + diff * t) % 360 + 360) % 360;
  }

  /** Blend exactly two snapshots at t (0 = srcLo, 1 = srcHi). Shared by the
   *  morph-track drag (computeStateAtPos, below) and the direct preset-switch
   *  animation (animateDirectSwitch) — same math, different source pair. */
  function interpolateStates(srcLo, srcHi, t) {
    var arcs = srcLo.arcs.map(function (arcA, idx) {
      var arcB = srcHi.arcs[idx];
      return {
        left:       lerpAngle(arcA.left,  arcB.left,  t),
        right:      lerpAngle(arcA.right, arcB.right, t),
        heightMin:  arcA.heightMin + (arcB.heightMin - arcA.heightMin) * t,
        heightMax:  arcA.heightMax + (arcB.heightMax - arcA.heightMax) * t,
        heightMode: t < 0.5 ? arcA.heightMode : arcB.heightMode,
      };
    });
    var subgroups = (t < 0.5 ? srcLo.subgroups : srcHi.subgroups).slice();
    var module    = t < 0.5 ? srcLo.module : srcHi.module;
    var moduleParams = JSON.parse(JSON.stringify(t < 0.5 ? srcLo.moduleParams : srcHi.moduleParams));

    // Speed is a plain min/max pair regardless of module — safe to lerp smoothly.
    var speed = null;
    if (srcLo.speed && srcHi.speed) {
      speed = {
        min: srcLo.speed.min + (srcHi.speed.min - srcLo.speed.min) * t,
        max: srcLo.speed.max + (srcHi.speed.max - srcLo.speed.max) * t,
      };
    } else {
      speed = t < 0.5 ? srcLo.speed : srcHi.speed;
    }

    // Spread is a plain number too — same smooth-lerp treatment as speed.
    var spread = null;
    if (typeof srcLo.spread === 'number' && typeof srcHi.spread === 'number') {
      spread = srcLo.spread + (srcHi.spread - srcLo.spread) * t;
    } else {
      spread = t < 0.5 ? srcLo.spread : srcHi.spread;
    }

    // Decay — same smooth-lerp treatment as spread itself.
    var decay = null;
    if (typeof srcLo.decay === 'number' && typeof srcHi.decay === 'number') {
      decay = srcLo.decay + (srcHi.decay - srcLo.decay) * t;
    } else {
      decay = t < 0.5 ? srcLo.decay : srcHi.decay;
    }

    return {
      arcs: arcs, subgroups: subgroups, module: module, moduleParams: moduleParams,
      speed: speed, spread: spread, decay: decay,
    };
  }

  /**
   * Compute morphed state (arcs + subgroups) for a fractional pattern position.
   * Finds the nearest filled slots below and above pos, then interpolates.
   */
  function computeStateAtPos(pos) {
    // Search downward for a filled slot
    var srcLo = null, loIdx = Math.floor(pos);
    for (var i = Math.floor(pos); i >= 0; i--) {
      if (patterns[i]) { srcLo = patterns[i]; loIdx = i; break; }
    }
    // Search upward
    var srcHi = null, hiIdx = Math.ceil(pos);
    for (var j = Math.ceil(pos); j < 16; j++) {
      if (patterns[j]) { srcHi = patterns[j]; hiIdx = j; break; }
    }

    if (!srcLo && !srcHi) return snapshotState();
    if (!srcLo) return JSON.parse(JSON.stringify(srcHi));
    if (!srcHi) return JSON.parse(JSON.stringify(srcLo));
    if (loIdx === hiIdx)  return JSON.parse(JSON.stringify(srcLo));

    // Normalised t: 0 at loIdx, 1 at hiIdx
    var t = (pos - loIdx) / (hiIdx - loIdx);
    return interpolateStates(srcLo, srcHi, t);
  }

  /** Apply a blended (or exact) state to the live circle/module/etc — does
   *  NOT touch patternPos/currentPattern, so it's safe to call every frame
   *  of a direct-switch animation without disturbing the preset bar. */
  function applyBlendedLive(state) {
    window.CircleState.arcs = state.arcs;
    applySubgroups(state.subgroups);
    applyFullState(state);
    updateArcButtons();
    syncHeightSlider(window.CircleState.selected);
    if (window.CircleAPI) window.CircleAPI.draw();
    var rpos = (window.AppBridge && window.AppBridge.getReadheadPos) ? window.AppBridge.getReadheadPos() : 0.4;
    applyReadhead(rpos);
  }

  /** Direct A -> B switch: the preset bar jumps to `toIdx` immediately, while
   *  the live visual state eases from wherever it currently is straight into
   *  the target preset — never through whatever presets sit in between. */
  function animateDirectSwitch(toIdx) {
    cancelAnimation();
    var toSnap = patterns[toIdx];
    if (!toSnap) return;
    var fromSnap = snapshotState();

    patternPos     = toIdx;
    currentPattern = toIdx;
    updatePatternSlider();

    if (interpolationMs <= 0) { applyBlendedLive(toSnap); return; }

    var startTime = null;
    function tick(ts) {
      if (startTime === null) startTime = ts;
      var t = Math.min(1, (ts - startTime) / interpolationMs);
      applyBlendedLive(interpolateStates(fromSnap, toSnap, t));
      animRAF = (t < 1) ? requestAnimationFrame(tick) : null;
    }
    animRAF = requestAnimationFrame(tick);
  }

  /** Instant A -> B switch (no morph): same bookkeeping as animateDirectSwitch
   *  but applies the target snapshot immediately — used for option/alt+click. */
  function switchPresetInstant(toIdx) {
    var toSnap = patterns[toIdx];
    if (!toSnap) return;
    cancelAnimation();
    patternPos     = toIdx;
    currentPattern = toIdx;
    updatePatternSlider();
    applyBlendedLive(toSnap);
  }

  function updatePatternSlider() {
    var thumb = document.getElementById('pattern-thumb');
    if (thumb) {
      // Center of slot i is at (i + 0.5) / 16 of track length — the
      // sidebar is vertical now, so this positions via top, not left.
      thumb.style.top = ((patternPos + 0.5) / 16 * 100).toFixed(3) + '%';
    }
    var count = filledCount();
    document.querySelectorAll('.pslot').forEach(function (el) {
      var i = parseInt(el.dataset.slot, 10);
      var onActive  = (Math.round(patternPos) === i);
      var isMorphLo = (!onActive && Math.floor(patternPos) === i && patternPos !== Math.floor(patternPos));
      var isMorphHi = (!onActive && Math.ceil(patternPos)  === i && patternPos !== Math.ceil(patternPos));
      var filled = patterns[i] !== null;
      el.classList.toggle('filled',   filled);
      el.classList.toggle('active',   onActive);
      el.classList.toggle('morphing', !onActive && (isMorphLo || isMorphHi));
      var isReorderSrc = !!reorderState && reorderState.fromIdx === i;
      var isReorderTgt = !!reorderState && reorderState.targetIdx === i && reorderState.fromIdx !== i;
      el.classList.toggle('reorder-source', isReorderSrc);
      el.classList.toggle('reorder-target', isReorderTgt);
      // Preview the swap while dragging: the two involved slots trade their
      // number labels too, so it visibly reads as "these two are swapping".
      // They snap back to their normal positional number the moment you drop.
      el.textContent = isReorderSrc ? reorderState.targetIdx + 1
                      : isReorderTgt ? reorderState.fromIdx + 1
                      : i + 1;
      el.title = filled
        ? 'Preset ' + (i + 1) + ' — clic: richiama · alt+clic: istantaneo · shift+trascina: riordina · ctrl+clic: elimina'
        : (i === count ? 'Preset ' + (i + 1) + ' — clic: salva qui' : '');
    });
  }

  function setPatternPos(pos) {
    // No holes allowed: filled slots are always a contiguous run from 0,
    // so the reachable range simply stops at the last filled one.
    var maxPos = Math.max(0, filledCount() - 1);
    patternPos = Math.max(0, Math.min(maxPos, pos));
    var morphed = computeStateAtPos(patternPos);
    window.CircleState.arcs = morphed.arcs;
    applySubgroups(morphed.subgroups);
    applyFullState(morphed);
    currentPattern = Math.round(patternPos);
    updatePatternSlider();
    updateArcButtons();
    syncHeightSlider(window.CircleState.selected);
    if (window.CircleAPI) window.CircleAPI.draw();
    var rpos = (window.AppBridge && window.AppBridge.getReadheadPos) ? window.AppBridge.getReadheadPos() : 0.4;
    applyReadhead(rpos);
  }

  /* ── Preset memory: contiguous, no holes ─────────────────────────────────
     Filled slots always occupy indices [0, filledCount()-1]. Creating always
     appends at the end; deleting always compacts what follows. */
  function filledCount() {
    var n = 0;
    while (n < 16 && patterns[n] !== null) n++;
    return n;
  }

  /** Load an existing preset by index (clamped to the filled range), morphing
   *  into it over `interpolationMs` — unless `instant` is set (option/alt+click),
   *  which jumps straight there with no animation. */
  function loadPreset(idx, instant) {
    var count = filledCount();
    if (count === 0) return;
    var target = Math.max(0, Math.min(idx, count - 1));
    if (instant) switchPresetInstant(target);
    else animateDirectSwitch(target);
  }

  /** Reorder: swap two existing presets — the one being dragged takes the
   *  target's spot, and the target takes the dragged one's old spot. Only
   *  ever trades two already-filled slots, so it can never create a hole. */
  function movePreset(fromIdx, toIdx) {
    var count = filledCount();
    if (fromIdx === toIdx || fromIdx < 0 || toIdx < 0 || fromIdx >= count || toIdx >= count) return;
    var tmp = patterns[fromIdx];
    patterns[fromIdx] = patterns[toIdx];
    patterns[toIdx]   = tmp;
    loadPreset(toIdx);
  }

  /** Save the current live state as a brand-new preset — always at the next
   *  free slot, regardless of which empty slot was clicked. */
  function createPreset() {
    var count = filledCount();
    if (count >= 16) return; // memory full
    patterns[count] = snapshotState();
    setPatternPos(count);
  }

  /** Remove a preset and shift everything after it down, so no gap is left.
   *  Refuses to delete the last remaining preset — there must always be one. */
  function deletePreset(idx) {
    var count = filledCount();
    if (idx >= count || count <= 1) return;
    patterns.splice(idx, 1);
    patterns.push(null);
    // Round first: if we were mid-drag (fractional patternPos), we still want
    // to land exactly on a real preset, not an interpolated position.
    loadPreset(Math.min(Math.round(patternPos), count - 2));
  }

  function initPatterns() {
    var bar   = document.getElementById('pattern-bar');
    var track = document.getElementById('pattern-morph-track');
    if (!bar || !track) return;
    bar.innerHTML = '';

    // Create 16 slot markers
    for (var i = 0; i < 16; i++) {
      var slot = document.createElement('div');
      slot.className = 'pslot' + (i === 0 ? ' active filled' : '');
      slot.dataset.slot = i;
      slot.textContent = i + 1;
      bar.appendChild(slot);
    }

    // Seed slot 0
    patterns[0] = snapshotState();
    updatePatternSlider();

    /* ── Numbers: plain click loads a slot (or creates one at the frontier),
       ctrl+click deletes it, shift+drag reorders it within the filled
       range — dropping on itself is a no-op. ── */
    function slotIndexFromEvent(e) {
      var rect = bar.getBoundingClientRect();
      var y = (e.clientY - rect.top) / rect.height;
      return Math.max(0, Math.min(15, Math.floor(y * 16)));
    }

    bar.addEventListener('mousedown', function (e) {
      var slotEl = e.target.closest('.pslot');
      if (!slotEl) return;
      var idx   = parseInt(slotEl.dataset.slot, 10);
      var count = filledCount();
      cancelAnimation();

      if (e.ctrlKey) {
        if (idx < count) deletePreset(idx);
        return;
      }
      if (e.shiftKey) {
        if (idx >= count) return; // only existing presets can be reordered
        reorderState = { fromIdx: idx, targetIdx: idx };
        document.body.classList.add('reordering-preset');
        updatePatternSlider();
        e.preventDefault();
        return;
      }
      if (idx < count) loadPreset(idx, e.altKey);
      else createPreset();
    });

    window.addEventListener('mousemove', function (e) {
      if (!reorderState) return;
      var count  = filledCount();
      var target = Math.max(0, Math.min(count - 1, slotIndexFromEvent(e)));
      if (target !== reorderState.targetIdx) {
        reorderState.targetIdx = target;
        updatePatternSlider();
      }
    });

    window.addEventListener('mouseup', function () {
      if (!reorderState) return;
      var from = reorderState.fromIdx, to = reorderState.targetIdx;
      reorderState = null;
      document.body.classList.remove('reordering-preset');
      if (from !== to) movePreset(from, to);
      else updatePatternSlider();
    });

    /* ── Morph track (the "underline" below the numbers): drag to blend
       continuously between existing presets; the range stops at the last
       filled slot, same as before. ── */
    var isDragging = false;

    function posFromEvent(e) {
      var rect = track.getBoundingClientRect();
      var y = (e.clientY - rect.top) / rect.height;
      // Each slot occupies 1/16; slot i centre at (i+0.5)/16
      return Math.max(0, Math.min(15, y * 16 - 0.5));
    }

    track.addEventListener('mousedown', function (e) {
      cancelAnimation();
      isDragging = true;
      setPatternPos(posFromEvent(e));
      e.preventDefault();
    });

    window.addEventListener('mousemove', function (e) {
      if (!isDragging) return;
      setPatternPos(posFromEvent(e));
    });

    window.addEventListener('mouseup', function () {
      isDragging = false;
    });
  }

  /* ── Multi-arc readhead path ────────────────────────────────────────────── */
  /* LE ZONE IN FILA COME LE LEGGE IL MOTORE (test_zones_perimetro, "ordine
     di concatenazione"): per inizio zona riportato in 0..360, a parita' per
     numero di zona. Una zona larga quasi un giro (>= 359.5°) il motore la
     riceve come 0..360 (vedi pushZones in max-bridge.js), quindi anche qui
     parte da 0 ed e' larga 360. Se cambia la', va cambiata qui: la testina
     A e la posizione che il motore rimanda devono parlare della stessa fila. */
  var GIRO_INTERO = 359.5;
  function zoneInFila() {
    var cs = window.CircleState;
    var norm = function (a) { return ((a % 360) + 360) % 360; };
    var fila = [];
    if (!cs || !window.CircleAPI) return fila;
    cs.arcs.forEach(function (a, i) {
      if (!window.CircleAPI.isArcOn(a)) return;
      var left = norm(a.left);
      var span = norm(a.right - a.left);
      if (span < 0.01) span = 359.5;
      if (span >= GIRO_INTERO) { left = 0; span = 360; }
      fila.push({ idx: i, left: left, right: norm(left + span), span: span, hMin: a.heightMin, hMax: a.heightMax });
    });
    fila.sort(function (a, b) { return (a.left - b.left) || (a.idx - b.idx); });
    return fila;
  }
  // Active arcs in the engine's order (see zoneInFila above).
  // The 0→1 range covers ONLY active arcs proportionally.
  // Gaps are NOT part of the 0→1 space — the position dot jumps across them.
  /** Zones can stack vertically (same azimuth, different elevation bands),
   *  so the angle alone no longer says which zone the sound object is in —
   *  this returns both: { angle, arcIdx } (arcIdx indexes CircleState.arcs,
   *  -1 if there's no active zone). */
  function computePositionInfo(pos) {
    var cs = window.CircleState;
    if (!cs) return { angle: 0, arcIdx: -1 };

    var active = zoneInFila();
    if (active.length === 0) return { angle: 0, arcIdx: -1 };

    var spans = active.map(function (a) { return a.span; });
    var total = spans.reduce(function (sum, v) { return sum + v; }, 0);
    if (total === 0) return { angle: active[0].left, arcIdx: active[0].idx };

    var cum = 0;
    for (var i = 0; i < active.length; i++) {
      var share = spans[i] / total;
      if (pos <= cum + share || i === active.length - 1) {
        var local = Math.min(1, (pos - cum) / Math.max(share, 1e-6));
        return { angle: ((active[i].left + local * spans[i]) + 360) % 360, arcIdx: active[i].idx };
      }
      cum += share;
    }
    return { angle: active[active.length - 1].right, arcIdx: active[active.length - 1].idx };
  }

  function computePositionAngle(pos) {
    return computePositionInfo(pos).angle;
  }

  /** Moves the sound object to readhead position `pos` (angle + which zone). */
  function syncPosition(pos) {
    var cs = window.CircleState;
    if (!cs) return;
    var info = computePositionInfo(pos);
    cs.positionAngle = info.angle;
    cs.positionArc   = info.arcIdx;
  }

  /** Inverse of computePositionAngle for dragging the sound object by hand:
   *  maps a cursor azimuth to the (eased) 0–1 readhead position along the
   *  active arcs. An angle inside a zone maps straight onto it; one in a gap
   *  snaps to the nearest zone edge, since the object can't rest outside
   *  the zones. Where zones are stacked at that azimuth, `elev` (the
   *  cursor's elevation in degrees) picks the one whose height band it's
   *  closest to. Returns { pos, arcIdx } (arcIdx indexes CircleState.arcs). */
  function positionForAngle(angle, elev) {
    var cs = window.CircleState;
    if (!cs || !window.CircleAPI) return null;
    var norm = function (a) { return ((a % 360) + 360) % 360; };
    var active = zoneInFila();
    if (active.length === 0) return null;
    var total = active.reduce(function (sum, a) { return sum + a.span; }, 0);

    var best = null;
    active.forEach(function (a) {
      var d = norm(angle - a.left);
      if (d <= a.span) { a.local = d / a.span; a.dist = 0; }
      else {
        var toRight = d - a.span;
        var toLeft  = 360 - d;
        if (toLeft < toRight) { a.local = 0; a.dist = toLeft; }
        else                  { a.local = 1; a.dist = toRight; }
      }
      var hd = (elev === undefined || elev === null) ? 0
        : Math.max(a.hMin - elev, elev - a.hMax, 0);
      var closer = !best || a.dist < best.dist - 0.01 ||
        (Math.abs(a.dist - best.dist) <= 0.01 && hd < best.hd);
      a.hd = hd;
      if (closer) best = a;
    });

    var cum = 0;
    for (var i = 0; i < active.length; i++) {
      if (active[i] === best) break;
      cum += active[i].span / total;
    }
    // The start of one zone shares its 0–1 value with the end of the previous
    // one, and computePositionAngle resolves that tie to the previous zone —
    // nudge forward so a snap onto a zone's left edge stays on that zone.
    var nudge = (best.local === 0 && cum > 0) ? 1e-6 : 0;
    return { pos: Math.min(1, cum + best.local * best.span / total + nudge), arcIdx: best.idx };
  }

  function applyReadhead(pos) {
    if (!window.CircleState || !window.CircleAPI) return;
    syncPosition(pos);
    // Only the dot moves here — arc geometry is untouched by a readhead
    // tick — so this uses the cheap position-only update rather than a
    // full draw() (see updatePositionDot in circle.js for why that matters
    // during playback). Callers that also changed arc geometry (toggleArc,
    // pattern morph) already ran their own full draw() just before this.
    window.CircleAPI.updatePositionDot();
    if (window.CircleIsoAPI && window.CircleIsoAPI.isActive()) window.CircleIsoAPI.draw();
  }

  /* ── Public API ─────────────────────────────────────────────────────────── */
  window.ArcsAPI = {
    init: function () {
      initArcButtons();
      initPatterns();
      syncHeightSlider(window.CircleState ? window.CircleState.selected : 0);
      updateSubgroupLetters();
    },
    toggleArc:            toggleArc,
    updateArcButtons:     updateArcButtons,
    syncHeightSlider:     syncHeightSlider,
    computePositionAngle: computePositionAngle,
    syncPosition:         syncPosition,
    positionForAngle:     positionForAngle,
    autosave:             autosave,
    applyReadhead:        applyReadhead,
    refreshSubgroupBadge: updateSubgroupLetters,
    getSelectedSubgroups: getSelectedSubgroups,
    getInterpolationTime: function ()   { return interpolationMs; },
    setInterpolationTime: function (ms) { interpolationMs = Math.max(0, ms); },

    /* Il banco delle 16 scene, per i preset su file (vedi presets.js). */
    getBank: function () {
      return {
        scenes:  JSON.parse(JSON.stringify(patterns)),
        current: Math.round(patternPos),
      };
    },
    /** Sostituisce le 16 scene e richiama `current` senza morph. Le scene
     *  vuote restano vuote; ne serve almeno una piena. */
    setBank: function (scenes, current) {
      if (!Array.isArray(scenes) || !scenes.some(Boolean)) return false;
      cancelAnimation();
      for (var i = 0; i < 16; i++) patterns[i] = scenes[i] ? JSON.parse(JSON.stringify(scenes[i])) : null;
      // niente buchi: le scene piene stanno sempre dall'inizio
      var piene = patterns.filter(Boolean);
      for (var j = 0; j < 16; j++) patterns[j] = piene[j] || null;
      var n = piene.length;
      var c = Math.max(0, Math.min(n - 1, Math.round(+current || 0)));
      switchPresetInstant(c);
      updatePatternSlider();
      return true;
    },

    /* Sessione (vedi session.js): i 16 preset, il punto in cui sta il
       cursore dei preset, e lo stato VIVO — che non coincide per forza con
       un preset: a meta' di un morph sta fra due. */
    getSession: function () {
      return {
        patterns:        JSON.parse(JSON.stringify(patterns)),
        patternPos:      patternPos,
        interpolationMs: interpolationMs,
        live:            snapshotState(),
      };
    },
    setSession: function (s) {
      if (!s) return;
      cancelAnimation();
      // prima lo stato vivo: applicarlo puo' far scattare un autosave, che
      // scriverebbe nel preset corrente. I preset veri arrivano subito dopo
      // e hanno l'ultima parola.
      if (s.live) applyBlendedLive(JSON.parse(JSON.stringify(s.live)));
      if (Array.isArray(s.patterns)) {
        for (var i = 0; i < 16; i++) patterns[i] = s.patterns[i] || null;
      }
      if (typeof s.patternPos === 'number') {
        patternPos = s.patternPos;
        currentPattern = Math.round(patternPos);
      }
      if (typeof s.interpolationMs === 'number') interpolationMs = s.interpolationMs;
      updatePatternSlider();
    },
  };
})();
