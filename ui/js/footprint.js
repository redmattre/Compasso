/* =========================================================================
   L'IMPRONTA DELLA SORGENTE  (spread + decay in un segno solo)

   La sorgente non e' un punto: e' la porzione di sfera che il suono occupa.
     - quanto e' LARGA lo dice lo spread (in VBAP i gradi dell'MDAP, in
       ambisonic l'ordine: piu' basso l'ordine, piu' larga; a ordine 0 e'
       tutta la sfera, cioe' nessuna direzione)
     - quanto RESTA dopo che la sorgente e' passata lo dice il decay delle
       casse: dove e' stata rimane un alone che si stringe e si spegne

   Questo file non sa niente di Max, di parametri o di algoritmi. Riceve
   dei punti sulla sfera con una larghezza e li disegna. Chi gli passa i
   dati e' max-bridge.js (mostraViz).

   COME E' FATTO
   Ogni impronta e' una calotta sulla sfera. Per disegnarla in una vista se
   ne prendono dei punti, si proiettano, e se ne riempie il contorno
   convesso. Funziona perche' tutte e due le viste (pianta e 3D) sono
   proiezioni parallele: l'ombra di una calotta e' sempre convessa. Quindi
   la geometria si calcola una volta sola, e le due viste non possono mai
   mostrare cose diverse.

   La sfumatura non e' un gradiente ma poche FASCE piatte una dentro
   l'altra: la piu' esterna e' la piu' chiara. Invecchiando un'impronta
   perde le fasce interne e si stringe, finche' sparisce.
   ========================================================================= */
(function () {
  'use strict';

  /* ── REGOLAZIONI A MANO ──────────────────────────────────────────────────
     Queste sono le uniche cose da toccare per cambiare l'aspetto. */
  const REGOLAZIONI = {
    /* Il pallino nero pieno.
       false = c'e' solo a spread basso: pieno a spread 0, poi svanisce e
               lascia l'impronta (vedi `solidoFinoA` qui sotto).
       true  = c'e' sempre, a qualunque spread (e in stereo ci sono anche
               il centro della coppia e i due laterali piccoli). */
    pallino: false,

    /* Fino a che spread si vede il pallino pieno, in percento del cursore.
       A 0 e' nero pieno; salendo si fa trasparente; da questo valore in su
       non c'e' piu' e resta solo l'impronta. In ambisonic 0% vuol dire
       "al Max Order" scelto nelle impostazioni. Metti 0 per non averlo mai. */
    solidoFinoA: 10,

    /* La maniglia: il pallino piccolo e grigio che segna il punto da
       prendere e trascinare. In stereo c'e' sempre, a qualunque spread (e'
       il centro della coppia; in mirrored e opposite coincide con il
       canale sinistro). Raggio nelle unita' della pianta; 0 = niente
       maniglia. */
    manigliaRaggio: 2.6,
    manigliaColore: '#8C8A85',

    /* La maniglia anche in mono: compare man mano che il pallino nero
       svanisce, cosi' quando resta solo l'impronta si vede ancora dove
       prenderla. false = in mono niente maniglia. */
    manigliaMono: true,

    /* Quanto e' scura ogni fascia, dalla piu' esterna alla piu' interna
       (0 = invisibile, 1 = nero pieno). L'ultima e' il centro. A ordine 0
       tutta la sfera prende l'ultimo valore: tienilo basso, sotto devono
       restare leggibili zone, casse e scritte. */
    opacita: [0.05, 0.10, 0.16, 0.22, 0.28],

    /* Quanto e' scuro il centro quando l'impronta e' al minimo. I valori
       qui sopra valgono per un'impronta larga (da 45 gradi in su); piu' e'
       stretta piu' si scurisce, fino a questo valore: lo stesso suono su
       meno superficie e' piu' concentrato, e un'impronta piccola e chiara
       non si vedrebbe. */
    centroStretto: 0.85,

    /* Colore: lo stesso del pallino. */
    colore: '#0F0E0D',

    /* Grandezza minima sullo schermo: l'impronta non e' mai piu' piccola
       di un pallino di questo raggio, nelle unita' della pianta (dove il
       cerchio ha raggio 80; il vecchio pallino era 4.5). Serve soprattutto
       all'orizzonte: vista dall'alto, una calotta stretta appoggiata al
       bordo e' una fettina sottilissima e non si vedrebbe. */
    pallinoMinimo: 4.6,

    /* Quanto in fretta si spegne l'alone. A fine decay ne resta e^-curva:
       con 3 e' il 5%. Piu' alto = alone piu' corto a parita' di decay. */
    curva: 3,
  };

  /* ── costanti interne ──────────────────────────────────────────────────── */
  const RAD = Math.PI / 180;
  const NS = 'http://www.w3.org/2000/svg';
  /* A che intensita' (0..1) finisce ogni fascia. Un'impronta di intensita'
     f ha solo le fasce con soglia < f. Una per ogni valore di `opacita`. */
  const SOGLIE = [0.14, 0.30, 0.48, 0.66, 0.84];
  const DECAY_MIN = 0.02;     // s: sotto, niente alone
  const GRADI_MIN = 0.5;      // calotta piu' stretta che si calcola (la grandezza minima VISIBILE e' pallinoMinimo)
  const SALTO_GRADI = 60;     // oltre, fra due fotogrammi, e' un salto e non un percorso
  const NODI_MAX = 96;        // tetto ai punti ricordati, in tutto
  const ANELLO = 36;          // punti sul bordo di una calotta, al massimo
  const GIRO = 48;            // punti sull'orizzonte e sul contorno della vista

  /* Il bordo di una calotta si traccia con piu' o meno punti secondo
     quanto e' grande: una calotta di pochi gradi con 32 punti sarebbero
     numeri sprecati (gli spigoli li arrotonda gia' il bordo spesso del
     tracciato). Una tabella di seni e coseni per ogni numero di punti. */
  const ANELLI = {};
  function anello(gradi) {
    const n = Math.max(10, Math.min(ANELLO, 2 * Math.round(4 + gradi / 2.5)));
    if (!ANELLI[n]) {
      const c = [], s = [];
      for (let i = 0; i < n; i++) { c.push(Math.cos(i / n * 2 * Math.PI)); s.push(Math.sin(i / n * 2 * Math.PI)); }
      /* Un poligono dentro un cerchio ha meno area del cerchio: lo si
         allarga di quel poco che serve perche' l'area torni giusta. */
      ANELLI[n] = { n: n, cos: c, sin: s, k: Math.sqrt(2 * Math.PI / (n * Math.sin(2 * Math.PI / n))) };
    }
    return ANELLI[n];
  }
  const ORIZZONTE = [];
  for (let i = 0; i < GIRO; i++) {
    const a = i / GIRO * 2 * Math.PI;
    ORIZZONTE.push([Math.sin(a), Math.cos(a), 0]);
  }

  /* Le fasce sono una dentro l'altra e si sovrappongono: per ARRIVARE alle
     opacita' scritte sopra, ogni fascia deve aggiungere solo la sua parte. */
  function opacitaDiStrato(th) {
    const ultima = +REGOLAZIONI.opacita[SOGLIE.length - 1] || 0.01;
    const stretta = Math.max(0, Math.min(1, (45 - th) / 45));
    const piu = 1 + (REGOLAZIONI.centroStretto / ultima - 1) * stretta;
    const out = [];
    let sotto = 0;
    for (let i = 0; i < SOGLIE.length; i++) {
      const voluta = Math.max(sotto, Math.min(0.95, (+REGOLAZIONI.opacita[i] || 0) * piu));
      out.push(1 - (1 - voluta) / (1 - sotto));
      sotto = voluta;
    }
    return out;
  }

  /* ── i punti sulla sfera ───────────────────────────────────────────────────
     Stessa convenzione delle due viste: x = destra (azimuth 90), y = fronte
     (azimuth 0), z = alto. Ogni punto si porta dietro due assi perpendicolari
     (u, v), calcolati una volta: servono a tracciargli attorno la calotta. */
  function nodo(x, y, z, th, w, t, piano) {
    let ux = -y, uy = x;
    const l = Math.hypot(ux, uy);
    if (l < 1e-6) { ux = 1; uy = 0; } else { ux /= l; uy /= l; }
    // v = s x u  (u non ha componente z)
    return { x: x, y: y, z: z, ux: ux, uy: uy, uz: 0,
             vx: -z * uy, vy: z * ux, vz: x * uy - y * ux,
             th: th, w: w, t: t, piano: !!piano };
  }
  /* `piano`: l'impronta non e' una calotta ma un ARCO sull'equatore, largo
     +/- th in azimuth e senza altezza (vedi `arco` piu' sotto). Il punto
     viene appoggiato all'equatore, perche' e' li' che il suono esce. */
  function daAzEl(az, el, th, w, t, piano) {
    const a = az * RAD, e = (piano ? 0 : el) * RAD, c = Math.cos(e);
    return nodo(c * Math.sin(a), c * Math.cos(a), Math.sin(e), th, w, t, piano);
  }
  function angolo(a, b) {      // gradi fra due punti
    const d = a.x * b.x + a.y * b.y + a.z * b.z;
    return Math.acos(d > 1 ? 1 : d < -1 ? -1 : d) / RAD;
  }
  function fra(a, b, q) {      // punto intermedio lungo la strada da a a b
    let x = a.x + (b.x - a.x) * q, y = a.y + (b.y - a.y) * q, z = a.z + (b.z - a.z) * q;
    const l = Math.hypot(x, y, z) || 1;
    return nodo(x / l, y / l, z / l, a.th + (b.th - a.th) * q,
                a.w + (b.w - a.w) * q, a.t + (b.t - a.t) * q, a.piano && b.piano);
  }

  /* ── la memoria: dove e' stata la sorgente ─────────────────────────────────
     Una CATENA per ogni sorgente: i punti lasciati indietro, dal piu'
     vecchio al piu' recente, piu' il punto dove sta adesso (`viva`).
     I punti di una catena sono un percorso continuo, quindi fra due vicini
     si disegna un tratto pieno. Un salto chiude la catena e ne apre
     un'altra: fra i due posti non si disegna niente, perche' la sorgente li'
     in mezzo non c'e' mai stata. */
  const vive = new Map();     // id -> catena
  let morte = [];             // catene senza piu' sorgente, che stanno svanendo
  let decay = 0;              // secondi
  let larghezzaOra = 90;      // gradi: l'impronta piu' recente

  function forza(n, ora) {
    if (decay <= DECAY_MIN) return 0;
    return n.w * Math.exp(-REGOLAZIONI.curva * (ora - n.t) / 1000 / decay);
  }

  function chiudi(c) {
    if (c.viva && decay > DECAY_MIN) c.nodi.push(c.viva);
    c.viva = null;
    if (c.nodi.length) morte.push(c);
  }

  /* La sorgente si e' spostata da `prima` a `adesso`: cosa lascia dietro. */
  function deposita(c, adesso) {
    const prima = c.viva;
    const ultimo = c.nodi.length ? c.nodi[c.nodi.length - 1] : null;

    /* Si sta spegnendo sul posto (un travaso: la voce che se ne va cala in
       mezzo secondo, ma le casse ci mettono tutto il decay). Si ferma
       un'impronta al massimo, una volta: l'alone parte da li'. */
    if (adesso.w < prima.w - 1e-3) {
      if (!c.inCalo) { c.nodi.push(prima); c.inCalo = true; }
      return;
    }
    c.inCalo = false;

    if (!ultimo) {
      if (angolo(prima, adesso) > 0.05) c.nodi.push(prima);   // primo movimento
      return;
    }
    /* Un punto ogni tot gradi di strada, non ogni tot millisecondi: cosi'
       il numero di forme dipende da quanta strada si vede, non da quanto
       dura il decay. Impronta larga = passo largo. */
    const passo = Math.max(5, Math.min(10, prima.th / 4));
    const a = angolo(ultimo, prima);
    if (a < passo) return;
    const pezzi = Math.ceil(a / (passo * 1.5));
    for (let i = 1; i < pezzi; i++) c.nodi.push(fra(ultimo, prima, i / pezzi));
    c.nodi.push(prima);
  }

  function pota(ora) {
    const tutte = Array.from(vive.values()).concat(morte);
    if (decay <= DECAY_MIN) {
      tutte.forEach(function (c) { c.nodi.length = 0; });
      morte = [];
      return;
    }
    let totale = 0;
    tutte.forEach(function (c) {
      while (c.nodi.length && forza(c.nodi[0], ora) <= SOGLIE[0]) c.nodi.shift();
      totale += c.nodi.length;
    });
    while (totale > NODI_MAX) {       // via il punto piu' vecchio di tutti
      let peggiore = null;
      tutte.forEach(function (c) {
        if (c.nodi.length && (!peggiore || c.nodi[0].t < peggiore.nodi[0].t)) peggiore = c;
      });
      if (!peggiore) break;
      peggiore.nodi.shift();
      totale--;
    }
    morte = morte.filter(function (c) { return c.nodi.length > 0; });
  }

  /** Una volta per fotogramma.
      sorgenti: [{ id, az, el, th, k, piano }]
        id  chi e' (resta lo stesso da un fotogramma all'altro)
        th  larghezza dell'impronta, in gradi (180 = tutta la sfera)
        k   quanto e' presente, 0..1 (durante un travaso sale o scende)
        piano  true = il suono si allarga solo lungo l'equatore (un arco),
               non su una calotta. Chi lo decide e' max-bridge.js.
      decaySec: il decay delle casse, in secondi. */
  function aggiorna(sorgenti, decaySec, ora) {
    decay = +decaySec || 0;
    const visti = {};
    (sorgenti || []).forEach(function (s) {
      if (!(s.k > 0.02)) return;
      const th = Math.max(GRADI_MIN, Math.min(180, s.th));
      const n = daAzEl(s.az, s.el, th, Math.min(1, s.k), ora, s.piano);
      let c = vive.get(s.id);
      if (c && angolo(c.viva, n) > SALTO_GRADI) { chiudi(c); c = null; }
      if (!c) { c = { nodi: [], viva: null, inCalo: false }; vive.set(s.id, c); }
      else if (decay > DECAY_MIN) deposita(c, n);
      c.viva = n;
      visti[s.id] = true;
    });
    vive.forEach(function (c, id) {
      if (!visti[id]) { chiudi(c); vive.delete(id); }
    });
    pota(ora);
  }

  function azzera() {
    vive.clear();
    morte = [];
  }

  /* ── il disegno ────────────────────────────────────────────────────────────
     Una vista e' una proiezione parallela, quindi basta dire dove finiscono
     il centro e i tre assi:
        schermo = (ox, oy) + x*(xx, xy) + y*(yx, yy) + z*(zx, zy)          */

  /* Il contorno della sfera vista da li': il cerchio massimo perpendicolare
     alla direzione in cui si guarda. I punti piu' esterni di una calotta
     grande stanno su questo cerchio, non sul suo bordo. */
  const contorni = {};
  function contornoDi(v) {
    const chiave = [v.xx, v.xy, v.yx, v.yy, v.zx, v.zy].map(function (n) { return n.toFixed(3); }).join(',');
    if (contorni[chiave]) return contorni[chiave];
    // direzione dello sguardo = quella che la proiezione schiaccia a zero
    let dx = v.yx * v.zy - v.zx * v.yy;
    let dy = v.zx * v.xy - v.xx * v.zy;
    let dz = v.xx * v.yy - v.yx * v.xy;
    const l = Math.hypot(dx, dy, dz) || 1;
    dx /= l; dy /= l; dz /= l;
    // due assi perpendicolari allo sguardo
    let ax, ay, az;
    if (Math.abs(dz) < 0.9) { ax = -dy; ay = dx; az = 0; } else { ax = 1; ay = 0; az = 0; }
    const k = ax * dx + ay * dy + az * dz;
    ax -= k * dx; ay -= k * dy; az -= k * dz;
    const la = Math.hypot(ax, ay, az) || 1;
    ax /= la; ay /= la; az /= la;
    const bx = dy * az - dz * ay, by = dz * ax - dx * az, bz = dx * ay - dy * ax;
    const giro = [];
    for (let i = 0; i < GIRO; i++) {
      const a = i / GIRO * 2 * Math.PI, c = Math.cos(a), s = Math.sin(a);
      giro.push([c * ax + s * bx, c * ay + s * by, c * az + s * bz]);
    }
    const quante = Object.keys(contorni);
    if (quante.length > 8) delete contorni[quante[0]];     // la vista 3D ruota: non accumulare
    contorni[chiave] = giro;
    return giro;
  }

  /* I punti di una calotta, gia' proiettati nella vista. Il contorno
     convesso di questi punti e' la sua ombra esatta:
       - il bordo della calotta
       - il contorno della vista, dove cade dentro la calotta
       - l'orizzonte, dove cade dentro la calotta (solo con il taglio a
         emisfero: sotto l'orizzonte non si disegna) */
  function campiona(n, gradi, v, giro, emisfero) {
    const out = [];
    const cr = Math.cos(gradi * RAD), sr = Math.sin(gradi * RAD);
    const metti = function (x, y, z) {
      out.push([v.ox + x * v.xx + y * v.yx + z * v.zx, v.oy + x * v.xy + y * v.yy + z * v.zy]);
    };
    if (gradi < 179.5) {
      const A = anello(gradi);
      for (let i = 0; i < A.n; i++) {
        const c = A.cos[i] * sr * A.k, s = A.sin[i] * sr * A.k;
        let x = cr * n.x + c * n.ux + s * n.vx, y = cr * n.y + c * n.uy + s * n.vy;
        const z = cr * n.z + c * n.uz + s * n.vz;
        const fuori = x * x + y * y;          // allargato di un pelo: mai oltre il bordo della sfera
        if (fuori > 1) { const l = Math.sqrt(fuori); x /= l; y /= l; }
        if (emisfero && z < 0) {
          /* sotto l'orizzonte: il punto si appoggia all'orizzonte, alla
             stessa direzione. Cosi' una calotta stretta non perde meta'
             dei suoi punti (e l'orizzonte a campioni la mancherebbe). */
          const l = Math.hypot(x, y);
          if (l > 1e-6) metti(x / l, y / l, 0);
          continue;
        }
        metti(x, y, z);
      }
    }
    const soglia = cr - 1e-9;
    for (let i = 0; i < giro.length; i++) {
      const q = giro[i];
      if (emisfero && q[2] < -1e-9) continue;
      if (q[0] * n.x + q[1] * n.y + q[2] * n.z >= soglia) metti(q[0], q[1], q[2]);
    }
    if (emisfero) {
      for (let i = 0; i < GIRO; i++) {
        const h = ORIZZONTE[i];
        if (h[0] * n.x + h[1] * n.y >= soglia) metti(h[0], h[1], 0);
      }
    }
    if (!emisfero || n.z >= 0) metti(n.x, n.y, n.z);
    else { const l = Math.hypot(n.x, n.y); if (l > 1e-6) metti(n.x / l, n.y / l, 0); }
    return out;
  }

  /* Contorno convesso (catena monotona). Gira sempre nello stesso verso,
     e questo conta: dentro un solo <path> le forme che si sovrappongono si
     fondono invece di bucarsi a vicenda. */
  function contornoConvesso(p) {
    if (!p.length) return null;
    p.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
    const giu = [], su = [];
    const gira = function (o, a, b) { return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); };
    for (let i = 0; i < p.length; i++) {
      while (giu.length > 1 && gira(giu[giu.length - 2], giu[giu.length - 1], p[i]) <= 0) giu.pop();
      giu.push(p[i]);
    }
    for (let i = p.length - 1; i >= 0; i--) {
      while (su.length > 1 && gira(su[su.length - 2], su[su.length - 1], p[i]) <= 0) su.pop();
      su.push(p[i]);
    }
    giu.pop(); su.pop();
    const h = giu.concat(su);
    if (h.length >= 3) return h;
    /* Tutti i punti allineati o coincidenti (calotta minuscola, o vista di
       taglio): un triangolino. Da solo non si vedrebbe, ma il bordo spesso
       del tracciato (pallinoMinimo) lo fa diventare un pallino. */
    const a = p[0], b = p[p.length - 1];
    return [[a[0], a[1]], [b[0] + 0.02, b[1]], [b[0], b[1] + 0.02]];
  }
  function tracciato(h) {
    let d = 'M' + h[0][0].toFixed(1) + ' ' + h[0][1].toFixed(1);
    for (let i = 1; i < h.length; i++) d += 'L' + h[i][0].toFixed(1) + ' ' + h[i][1].toFixed(1);
    return d + 'Z';
  }

  /* L'impronta "sul piano": un arco dell'equatore largo +/- gradi attorno
     al punto. Non ha area, quindi non si puo' riempirne il contorno
     (verrebbe fuori una fetta di cerchio, che in pianta vorrebbe dire
     "anche in alto"): si traccia l'arco andata e ritorno, cosi' la forma e'
     chiusa ma vuota, e a renderla visibile e' il bordo spesso del
     tracciato, lo stesso che fa la grandezza minima. */
  function arco(n, gradi, v) {
    const passo = Math.max(3, gradi / 8);
    const m = Math.max(1, Math.ceil(gradi / passo));
    const p = [];
    for (let i = -m; i <= m; i++) {
      const dl = (i / m) * gradi * RAD, c = Math.cos(dl), s = Math.sin(dl);
      const x = n.x * c + n.y * s, y = n.y * c - n.x * s;       // ruotato di dl attorno alla verticale
      p.push((v.ox + x * v.xx + y * v.yx).toFixed(1) + ' ' + (v.oy + x * v.xy + y * v.yy).toFixed(1));
    }
    let d = 'M' + p[0];
    for (let i = 1; i < p.length; i++) d += 'L' + p[i];
    for (let i = p.length - 2; i > 0; i--) d += 'L' + p[i];
    return d + 'Z';
  }

  /* Il raggio di un'impronta in una data fascia. Verso il centro le fasce
     si stringono (e' quello che fa la sfumatura), ma man mano che
     l'impronta supera i 90 gradi si stringono sempre meno: a 180, cioe'
     ordine 0, coincidono tutte e la sfera ha una tinta sola, senza un
     centro piu' scuro che indicherebbe una direzione che non c'e'. */
  function raggio(th, f, soglia) {
    const piatta = th <= 90 ? 0 : Math.min(1, (th - 90) / 90);
    return Math.max(0.3, th * (1 - (soglia / f) * (1 - piatta)));
  }

  /** Disegna nello strato `g` (un <g> SVG) visto dalla vista `v`.
      emisfero: true = taglia sotto l'orizzonte. */
  function disegna(g, v, emisfero, ora) {
    if (!g) return;
    const catene = Array.from(vive.values()).concat(morte);
    // la larghezza di adesso decide quanto e' scura (vedi centroStretto)
    catene.forEach(function (c) { if (c.viva) larghezzaOra = c.viva.th; });
    const strati = opacitaDiStrato(larghezzaOra);
    while (g.childNodes.length < SOGLIE.length) {
      const p = document.createElementNS(NS, 'path');
      p.setAttribute('fill', REGOLAZIONI.colore);
      p.setAttribute('stroke', REGOLAZIONI.colore);
      p.setAttribute('stroke-linejoin', 'round');
      p.setAttribute('stroke-linecap', 'round');
      g.appendChild(p);
    }
    /* Niente alone e sorgenti ferme: il disegno e' identico a quello di
       prima, si salta tutto. E' il caso piu' frequente (oggetto fermo). */
    let fermo = null;
    if (!catene.some(function (c) { return c.nodi.length > 0; })) {
      fermo = [emisfero ? 1 : 0, v.ox, v.oy, v.xx, v.xy, v.yx, v.yy, v.zx, v.zy].map(function (n) { return n.toFixed(2); }).join(',');
      catene.forEach(function (c) {
        const n = c.viva;
        if (n) fermo += '|' + n.x.toFixed(4) + ',' + n.y.toFixed(4) + ',' + n.z.toFixed(4) + ',' + n.th.toFixed(2) + ',' + n.w.toFixed(3) + (n.piano ? 'p' : '');
      });
      fermo += '|' + strati.join(',') + '|' + REGOLAZIONI.pallinoMinimo;
      if (g.__fermo === fermo) return;
    }
    g.__fermo = fermo;

    const giro = contornoDi(v);
    // pallinoMinimo e' in unita' della pianta (raggio 80): si riporta alla scala di questa vista
    const bordo = REGOLAZIONI.pallinoMinimo *
      Math.max(Math.hypot(v.xx, v.xy), Math.hypot(v.yx, v.yy), Math.hypot(v.zx, v.zy)) / 80;
    for (let b = 0; b < SOGLIE.length; b++) {
      const soglia = SOGLIE[b];
      let d = '';
      for (let ci = 0; ci < catene.length; ci++) {
        const c = catene[ci];
        let prima = null;                       // i punti dell'impronta precedente
        const quanti = c.nodi.length + (c.viva ? 1 : 0);
        for (let j = 0; j < quanti; j++) {
          const n = j < c.nodi.length ? c.nodi[j] : c.viva;
          const f = n === c.viva ? n.w : forza(n, ora);
          if (!(f > soglia)) { prima = null; continue; }
          const r = raggio(n.th, f, soglia);
          let pts;
          if (n.piano) {
            /* sul piano: il suo arco, piu' un tratto che lo unisce alla
               precedente (per questo come "punti" lascia solo il centro) */
            d += arco(n, r, v);
            pts = [[v.ox + n.x * v.xx + n.y * v.yx, v.oy + n.x * v.xy + n.y * v.yy]];
            if (prima) { const ponte = contornoConvesso(prima.concat(pts)); if (ponte) d += tracciato(ponte); }
          } else {
            pts = campiona(n, r, v, giro, emisfero);
            // con la precedente fa un tratto pieno; da sola, la sua calotta
            const h = contornoConvesso(prima ? prima.concat(pts) : pts.slice());
            if (h) d += tracciato(h);
          }
          prima = pts;
        }
      }
      const p = g.childNodes[b];
      if (p.__d !== d) { p.setAttribute('d', d); p.__d = d; }
      /* `opacity` e non `fill-opacity`: cosi' riempimento, bordo e forme
         sovrapposte della stessa fascia si fondono in una tinta sola,
         invece di scurirsi dove si toccano. */
      const op = strati[b].toFixed(3);
      if (p.__op !== op) { p.setAttribute('opacity', op); p.__op = op; }
      /* Il bordo spesso e' la grandezza minima: allarga ogni forma di un
         raggio fisso sullo schermo. Le fasce interne ne hanno meno. */
      const sw = (2 * bordo * (1 - 0.72 * b / (SOGLIE.length - 1))).toFixed(2);
      if (p.__sw !== sw) { p.setAttribute('stroke-width', sw); p.__sw = sw; }
    }
  }

  /** Quanto e' pieno il pallino (0..1) a un dato spread (0..100). */
  function nucleo(percento) {
    const fine = +REGOLAZIONI.solidoFinoA || 0;
    if (fine <= 0) return 0;
    return Math.max(0, Math.min(1, 1 - percento / fine));
  }

  window.GloboFootprint = {
    regolazioni: REGOLAZIONI,
    nucleo: nucleo,
    aggiorna: aggiorna,
    disegna: disegna,
    azzera: azzera,
    // per le prove
    _stato: function () {
      return { vive: Array.from(vive.entries()), morte: morte, decay: decay };
    },
  };
})();
