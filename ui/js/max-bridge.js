/* =========================================================================
   max-bridge.js — ponte fra l'interfaccia Globo e l'oggetto rnbo~ in Max.

   NON MODIFICA NESSUN ALTRO FILE. Tutto quello che serve lo fa a runtime:
   sostituisce il comportamento del transport, campiona le testine e gli
   altri controlli, manda le zone. Togli lo <script> e l'interfaccia torna
   esattamente com'era.

   In index.html, ultimo script prima di </body>:
       <script src="js/max-bridge.js"></script>

   COME PARLA CON MAX
   ------------------
   window.max.outlet("renderer/algo", 2)  ->  messaggio Max `renderer/algo 2`
   -> route url title -> rnbo~ : i parametri RNBO sono attributi, si
   impostano con <nome> <valore>. I parametri annidati si chiamano
   letteralmente `sottopatcher/parametro`.
   Fonti: docs.cycling74.com/apiref/jweb/maxbridge/
          rnbo.cycling74.com/learn/using-parameters
   ========================================================================= */

(function () {
  'use strict';

  const inMax = typeof window !== 'undefined' && !!window.max;

  /* =======================================================================
     1. IL PRIMITIVO
     ======================================================================= */
  const last = Object.create(null);   // ultimo valore mandato, per non ripetersi
  /* Mentre la sessione viene ripristinata l'interfaccia attraversa stati
     intermedi: il paradigma cambia prima che arrivino i suoi parametri, il
     play viene rimesso per ultimo. Ogni passo fa scattare un invio, e a
     motore acceso quei valori di passaggio si sentirebbero (paradigma
     spento e riacceso, decay a 5 ms per un istante). Finche' e' alzata
     questa bandiera non parte niente e non si ricorda niente: a ripristino
     finito parte, una volta sola, lo stato finale. */
  let trattenuto = false;

  const MaxBridge = {
    available: inMax,
    debug: false,

    /** Manda <name> <value>. Salta i doppioni: la UI rigenera molti eventi. */
    send(name, value, force) {
      let v = value;
      if (typeof v === 'boolean') v = v ? 1 : 0;
      if (typeof v === 'string' && v !== '' && !isNaN(Number(v))) v = Number(v);
      if (trattenuto) return;
      if (!force && last[name] === v) return;
      last[name] = v;
      if (MaxBridge.debug) console.log('[max]', name, v);
      if (inMax) window.max.outlet(name, v);
    },

    sendAll(obj) { Object.keys(obj).forEach(k => this.send(k, obj[k])); },

    /** Max -> pagina. Lato Max: manda <nome> <valore> all'inlet di jweb. */
    on(name, cb) { if (inMax) window.max.bindInlet(name, cb); },

    /** Rimanda tutto, ignorando la cache. Per il primo allineamento. */
    resync() { last && Object.keys(last).forEach(k => delete last[k]); pushAll(); },

    /** Dice al ponte quali valori il motore ha GIA'. Serve quando la pagina
        nasce a motore acceso (nel plugin succede a ogni apertura della
        finestra): senza, il primo giro rimanderebbe tutti i parametri, e
        ogni cassa rimandata fa ricalcolare l'impianto mentre l'audio gira.
        Cosi' viaggia solo cio' che e' davvero diverso. */
    seed(valori) {
      if (!valori) return;
      Object.keys(valori).forEach(k => { last[k] = valori[k]; });
    },

    /* Sessione (vedi session.js): quello che il ponte ricorda per conto
       suo — se si sta suonando, la memoria dei pannelli dei paradigmi non
       a schermo, l'uscita ambisonica e l'ordine corrente. */
    getSession() {
      return {
        playing:    playing,
        uscitaAmbi: uscitaAmbi,
        hoaordCorr: hoaordCorr,
        pannelli:   JSON.parse(JSON.stringify(memoriaPannelli)),
      };
    },
    setSession(s) {
      if (!s) return;
      if (s.pannelli) {
        Object.keys(memoriaPannelli).forEach(k => delete memoriaPannelli[k]);
        Object.keys(s.pannelli).forEach(k => { memoriaPannelli[k] = s.pannelli[k]; });
      }
      pannelloCorrente = paradigmaCorrente();
      if (s.uscitaAmbi) uscitaAmbi = s.uscitaAmbi;
      if (typeof s.hoaordCorr === 'number') hoaordCorr = s.hoaordCorr;
      /* L'ordine ambisonico lo scrive "chi e' stato mosso per ultimo" fra
         Spread e Order. Appena ripristinati nessuno dei due e' stato mosso:
         dichiaro i valori attuali come gia' visti, altrimenti al primo giro
         lo Spread si crederebbe appena toccato e riscriverebbe l'ordine. */
      prevSpread = (window.SpreadAPI && window.SpreadAPI.getValue) ? num(window.SpreadAPI.getValue(), 0) : null;
      prevOrdine = rng('au-order');
      playing = !!s.playing;
      const btn = document.getElementById('transport-toggle');
      if (btn) btn.dataset.state = playing ? 'playing' : 'paused';
    },

    /** Vedi `trattenuto` in cima al file. */
    hold(on) { trattenuto = !!on; },

    /** I parametri del motore che appartengono a un gruppo condiviso, per
        mandarli alle altre istanze (vedi groups.js). */
    groupParams(gruppo) {
      if (gruppo === 'rig') {
        const R = window.RigAPI;
        return { params: (R && R.getSpeakerPositions) ? parametriRig(R.getSpeakerPositions()) : {} };
      }
      if (gruppo === 'audio') return parametriAudio();
      return { params: {} };
    },

    /** Riapplica lo stato dei paradigmi (chi e' acceso) e rimanda il resto. */
    refresh() { applicaStato(); }
  };
  window.MaxBridge = MaxBridge;

  const num = (v, d) => { const n = parseFloat(v); return isFinite(n) ? n : d; };
  /* Nella UI convivono DUE markup per la stessa idea di segmentato:
       - pannelli dei paradigmi (toggleRow)  -> .mtoggle   > .mtoggle-seg[data-val]
       - pannello Settings > Audio           -> .gs-toggle > .gs-btn[data-value]
     Leggendo solo il primo, au-output tornava sempre null. */
  /* I controlli della scheda Audio esistono nel DOM solo mentre il loro
     pannello e' aperto. Senza una scorciatoia, parametri come thrdeg o
     spkAtk non arrivavano MAI alla patch finche' non aprivi Impostazioni
     almeno una volta. AudioParamsAPI (app.js) tiene il valore anche a
     pannello chiuso; il DOM, quando c'e', ha sempre la precedenza perche'
     e' quello che stai muovendo in questo momento. */
  const seg = id => {
    const g = document.getElementById(id);
    const a = g && g.querySelector('.mtoggle-seg.active, .gs-btn.active');
    if (a) return a.dataset.val !== undefined ? a.dataset.val : a.dataset.value;
    return window.AudioParamsAPI ? window.AudioParamsAPI.getToggle(id) : null;
  };
  const rng = id => {
    const e = document.getElementById(id);
    if (e) return num(e.value, 0);
    const v = window.AudioParamsAPI ? window.AudioParamsAPI.get(id) : null;
    return (typeof v === 'number' && isFinite(v)) ? v : null;
  };
  const dbl = id => { const t = document.getElementById(id + '-track'); return t ? { lo: num(t.dataset.lo, 0), hi: num(t.dataset.hi, 0) } : null; };
  const exp = id => { const t = document.getElementById(id + '-track'); return t ? num(t.dataset.val, 0) : null; };

  /* =======================================================================
     2. PARADIGMI — l'esclusivita' vive qui
     Nella UI il paradigma e' gia' single-select; lato Max no: ogni
     generatore ha il suo `active` e vanno spenti a mano.
     ======================================================================= */
  const PARADIGMI = {
    perimetro: { active: 'perimetro/active', sweep: 1, rnd: 0 },
    aleatorio: { active: 'aleatorio/active', sweep: 0, rnd: 1 },
    segmento:  { active: 'segmento/active',  sweep: 0, rnd: 0 },
    /* Non e' un paradigma del menu: e' lo stato di PAUSA. Tutti i
       generatori spenti e le testine grafiche al comando. */
    pausa:     { active: null,               sweep: 0, rnd: 0 }
  };

  /* LO STATO E' UNO SOLO, e dipende da due cose: quale paradigma e'
     selezionato nel menu e se si sta suonando.

       in pausa  ->  tutti i generatori spenti; al manuale ci passa la
                     patch da sola, vedi la nota su testinaState sotto.
       in play   ->  si accende il generatore che porta il nome scritto
                     nel menu.

     Selezionare un paradigma NON lo accende: mette solo il nome nel
     transport. Lo accende il play, lo spegne la pausa. */
  function applicaStato(soloDifferenze) {
    /* Di norma questi cinque valori si rimandano SEMPRE, anche se uguali:
       sono loro a tenere in riga i generatori. Fa eccezione la riapertura
       della finestra del plugin: li' il motore sta gia' suonando in questo
       stato, e ribadirglielo non serve a niente. */
    const forza = !soloDifferenze;
    const nome = playing ? paradigmaCorrente() : 'pausa';
    Object.keys(PARADIGMI).forEach(k => {
      const p = PARADIGMI[k];
      if (p.active) MaxBridge.send(p.active, k === nome ? 1 : 0, forza);
    });
    const p = PARADIGMI[nome] || PARADIGMI.pausa;
    /* testinaState NON lo manda piu' l'interfaccia: lo decide la patch,
       dal segnale "nessun paradigma e' vivo" che esce dal latch. Deve
       essere cosi' perche' i paradigmi si accendono anche dagli attrui
       in Max, dove l'interfaccia non ha voce in capitolo, e due padroni
       sullo stesso parametro si contendevano il controllo. */
    MaxBridge.send('test_zones/rndon',     p.rnd,   forza);
    MaxBridge.send('test_zones/sweepmode', p.sweep, forza);
    aggiornaTransport();
    pushAll();
  }

  /* =======================================================================
     3. TRANSPORT — via l'animazione finta, play accende il paradigma
     ======================================================================= */
  let playing = false;

  function paradigmaCorrente() {
    return (window.AppBridge && window.AppBridge.getCurrentModule)
      ? window.AppBridge.getCurrentModule() : 'perimetro';
  }

  function aggiornaTransport() {
    const btn = document.getElementById('transport-toggle');
    if (btn) btn.title = playing ? 'Pause' : 'Play';
    // in pausa le testine si muovono a mano: gli slider restano vivi
    ['az-slider-track', 'el-slider-track'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.classList.remove('disabled-ui');
    });
  }

  function setPlaying(on) {
    playing = on;
    const btn = document.getElementById('transport-toggle');
    if (btn) {
      btn.dataset.state = on ? 'playing' : 'paused';
      btn.title = on ? 'Pause' : 'Play';
    }
    applicaStato();
  }

  /* L'animazione del mockup (playTick, 4 s a giro) scriveva readheadPos a
     ogni frame. Ora il movimento lo fa il motore, quindi il bottone viene
     riagganciato: niente requestAnimationFrame, solo acceso/spento.
     Il listener originale resta ma e' innocuo perche' AppBridge non espone
     setPlaying; intercetto l'evento in fase di CAPTURE e lo fermo prima. */
  function agganciaTransport() {
    const btn = document.getElementById('transport-toggle');
    if (!btn) return;
    btn.addEventListener('click', ev => {
      ev.stopImmediatePropagation();
      ev.preventDefault();
      setPlaying(!playing);
    }, true);
  }

  /* Gli altri paradigmi passano da switchModule: mi ci aggancio senza
     riscriverlo, incapsulandolo. */
  function agganciaParadigmi() {
    if (!window.AppBridge || !window.AppBridge.switchModule) return;
    const orig = window.AppBridge.switchModule;
    window.AppBridge.switchModule = function (nome, opts) {
      const r = orig.apply(this, arguments);
      applicaStato();
      return r;
    };
    document.querySelectorAll('#module-menu .module-choice[data-module]')
      .forEach(ch => {
        ch.addEventListener('click', () => {
          setTimeout(applicaStato, 0);
        });
      });
  }

  /* =======================================================================
     5. LE DUE TESTINE
     state.readheadPos (azimuth) e CircleState.heightReadPos (elevazione)
     sono entrambe 0..1, come testinaA e testinaH. Non esiste un setter
     centrale -- vengono scritte in sette punti diversi -- quindi invece di
     intercettare CAMPIONO a ogni frame e mando solo quando cambia.
     Il verso dipende dal paradigma, altrimenti si innesca un anello:
       in pausa  -> la UI comanda Max
       in play   -> Max comanda la UI (serve il ritorno, vedi sotto)
     ======================================================================= */
  let uscitaAmbi = 'decoder';      // decoder (AllRAD) | bformat (ambiX)
  let hoaordCorr = 7;              // ordine ambisonico corrente
  let prevSpread = null, prevOrdine = null;   // per capire chi e' stato mosso
  const EPS = 0.0005;
  let lastA = -1, lastH = -1, raf = null;

  function tick() {
    if (trascinando || (!playing && !motore())) {   // la mano batte il motore
      const a = (window.AppBridge && window.AppBridge.getReadheadPos)
        ? window.AppBridge.getReadheadPos() : null;
      const h = window.CircleState ? window.CircleState.heightReadPos : null;
      if (a !== null && Math.abs(a - lastA) > EPS) { lastA = a; MaxBridge.send('testine/testinaA', a); }
      if (h !== null && Math.abs(h - lastH) > EPS) { lastH = h; MaxBridge.send('testine/testinaH', h); }
    }
    /* I cursori costruiti a mano (doubleSlider, expSlider, speed, spread)
       sono div con handler sui puntatori: non emettono 'input' ne' 'change',
       quindi ad eventi si sentiva solo il click finale -- il classico
       "manda al rilascio". Campionando qui ogni frame il movimento e'
       continuo qualunque cosa la UI emetta. Il filtro anti doppione dentro
       send() fa viaggiare solo cio' che e' davvero cambiato. */
    pushAll();
    mostraViz();
    raf = requestAnimationFrame(tick);
  }

  /* =======================================================================
     6. MAPPA DEI PARAMETRI
     Le corrispondenze sicure. Quelle incerte sono in fondo, commentate,
     con accanto il dubbio: non le attivo finche' non me le confermi.
     ======================================================================= */
  function pushAll() {
    if (!document.getElementById('module-params')) return;
    const nome = paradigmaCorrente();

    /* --- sempre validi: intestazione e algoritmo --- */
    const spat = (document.querySelector('#spat-menu .spat-choice.active') || {}).dataset;
    const spatKey = spat ? spat.spat : null;
    if (spatKey === 'vbap' || spatKey === 'direct') {
      MaxBridge.send('renderer/algo', 1);
    } else if (spatKey === 'ambisonics') {
      /* Dentro Ambisonics, Output sceglie fra decoder AllRAD (algo 3) e
         ambiX grezzo (algo 2). Il controllo vive nel pannello Audio, che
         non e' quasi mai a schermo: senza ricordarselo, appena cambiavi
         scheda tornava di nascosto al decoder. */
      const u = seg('au-output');
      if (u) uscitaAmbi = u;
      MaxBridge.send('renderer/algo', uscitaAmbi === 'bformat' ? 2 : 3);
    }
    const pair = (document.querySelector('#pair-menu .pair-choice.active') || {}).dataset;
    if (pair && pair.pair) {
      const m = { single: 0, 'stereo-small': 1, 'stereo-large': 2, mirrored: 3, opposite: 4 };
      if (m[pair.pair] !== undefined) MaxBridge.send('renderer/stmode', m[pair.pair]);
    }
    /* --- SPREAD = sfocatura, ma i due algoritmi la fanno in due modi ---
       In VBAP sfocare vuol dire spalmare su piu' direzioni: e' l'MDAP, in
       gradi, e nel renderer `spread` viene letto SOLO dentro il ramo VBAP.
       In ambisonic quel parametro non lo guarda nessuno: li' sfocare vuol
       dire scendere di ordine, perche' a ordine 0 resta la sola W, cioe'
       omni, cioe' la sfocatura massima. Quindi lo stesso cursore pilota
       `hoaord`, che e' gia' un float rampato, da intero a 0.

       Lo Spread copre tutta la scala: 0 -> ordine 7, 100 -> ordine 0.
       Su `hoaord` scrive anche `au-order` nel pannello Audio: sono due
       controlli sulla stessa destinazione, e se li mandassi tutti e due a
       ogni frame si sovrascriverebbero a vicenda. Mando quindi solo
       quello che e' stato MOSSO; l'altro resta dov'e' finche' non lo
       tocchi. */
    const sprd = (window.SpreadAPI && window.SpreadAPI.getValue)
      ? num(window.SpreadAPI.getValue(), 0) : 0;            // 0..100
    MaxBridge.send('renderer/spread', sprd * 0.9);          // 0..100 -> 0..90 gradi (MDAP)

    const ordUI = rng('au-order');                          // null se il pannello non c'e'
    if (spatKey === 'ambisonics') {
      if (sprd !== prevSpread)            hoaordCorr = 7 * (1 - sprd / 100);
      else if (ordUI !== null && ordUI !== prevOrdine) hoaordCorr = ordUI;
    } else if (ordUI !== null) {
      hoaordCorr = ordUI;                 // in VBAP l'ordine non lo sfoca nessuno
    }
    prevSpread = sprd;
    if (ordUI !== null) prevOrdine = ordUI;
    MaxBridge.send('renderer/hoaord', hoaordCorr);

    /* --- velocita': lo stesso doppio slider pilota generatori diversi --- */
    if (window.SpeedRangeAPI && window.SpeedRangeAPI.getValues) {
      const v = window.SpeedRangeAPI.getValues();
      if (v) {
        if (nome === 'aleatorio') { MaxBridge.send('aleatorio/velMin', v.min); MaxBridge.send('aleatorio/velMax', v.max); }
        if (nome === 'segmento')  { MaxBridge.send('segmento/velMin',  v.min); MaxBridge.send('segmento/velMax',  v.max); }
        if (nome === 'perimetro') { MaxBridge.send('perimetro/velMax', v.max); }
      }
    }

    /* --- PERIMETRO --- */
    if (nome === 'perimetro') {
      const d = seg('p-direction');  if (d) MaxBridge.send('perimetro/direction', d === 'clk' ? 0 : 1);
      const e = rng('p-elevation');  if (e !== null) MaxBridge.send('perimetro/perimetralElevation', e);
      const t = rng('p-tilt');       if (t !== null) MaxBridge.send('test_zones/tilt', t);
      const lf = seg('p-lfo');       if (lf) MaxBridge.send('perimetro/heightMod', lf === 'on' ? 1 : 0);
      const lfq = rng('p-lfo-freq'); if (lfq !== null) MaxBridge.send('perimetro/lfo/lfoFrequency', lfq);
      const lfd = rng('p-lfo-depth');if (lfd !== null) MaxBridge.send('perimetro/lfo/lfoDepth', lfd);
      const lw = seg('p-lfo-wave');
      if (lw) { const m = { sine: 0, tri: 1, up: 2, down: 3, bin: 4 }; MaxBridge.send('perimetro/lfo/lfoWave', m[lw] || 0); }
    }

    /* --- SEGMENTO --- */
    if (nome === 'segmento') {
      const s = dbl('s-span');
      if (s) { MaxBridge.send('segmento/segMin', s.lo); MaxBridge.send('segmento/segMax', s.hi); }
      const hd = rng('s-height-dev'); if (hd !== null) MaxBridge.send('segmento/heightDeviation', hd);
    }

    /* --- ALEATORIO --- */
    if (nome === 'aleatorio') {
      const sm = rng('a-smooth');    if (sm !== null) MaxBridge.send('aleatorio/smooth', sm / 100); // % -> 0..1
      const lk = seg('a-lock-speaker-toggle'); if (lk) MaxBridge.send('test_zones/lockspk', lk === 'on' ? 1 : 0);
      const md = seg('a-mode');      if (md) MaxBridge.send('test_zones/rndmode', md === 'distributed' ? 2 : 1);
      for (let i = 0; i < 8; i++) {
        const el = document.getElementById('a-zone-weight-' + i);
        if (el) MaxBridge.send('test_zones/z' + (i + 1) + 'wgt', num(el.value, 0));
      }
    } else {
      /* Il magnete sulle casse ha senso solo nell'aleatorio: uscendo da li'
         va spento, altrimenti restava acceso anche nel perimetro. Non tocco
         l'interruttore nel pannello: se lo ricorda la memoria dei pannelli,
         quindi rientrando nell'aleatorio torna com'era. */
      MaxBridge.send('test_zones/lockspk', 0);
    }

    /* --- decadimento delle casse, accanto a Spread nell'intestazione --- */
    if (window.SpreadAPI && window.SpreadAPI.getDecay) {
      MaxBridge.send('renderer/spkDecay', num(window.SpreadAPI.getDecay(), 0) * 1000); // s -> ms
    }

    /* --- livello del Sub, accanto al Decay nell'intestazione.
           `sub_send` sta dentro [p sub], e in RNBO i parametri di un
           subpatcher prendono il nome del subpatcher come prefisso: da
           qui il "sub/". Il valore e' un guadagno LINEARE: i decibel
           restano nell'interfaccia, SubAPI li ha gia' convertiti. --- */
    if (window.SubAPI && window.SubAPI.getGain) {
      MaxBridge.send('sub/sub_send', window.SubAPI.getGain());
    }

    /* --- scalespeed: il moltiplicatore accanto al nome nel transport.
           E' un parametro globale di rnbo~, senza prefisso. --- */
    if (window.ScaleSpeedAPI && window.ScaleSpeedAPI.get) {
      MaxBridge.send('scalespeed', num(window.ScaleSpeedAPI.get(), 1));
    }

    /* --- pannello Settings > Audio --- */
    const audio = parametriAudio().params;
    if (audio['interp/msTrasferimento'] !== undefined) msTrasf = audio['interp/msTrasferimento'];
    Object.keys(audio).forEach(k => MaxBridge.send(k, audio[k]));

    /* ---------------------------------------------------------------------
       NON COLLEGATI, di proposito.

       'au-smooth-ms'  — e' lo Smooth dell'algoritmo `direct`, che nel
            renderer RNBO non esiste (ci sono solo algo 1 VBAP, 2 ambiX,
            3 AllRAD). Nessun corrispondente.

       'p-transfer-ease' — e' la durata della dissolvenza quando il punto
            scavalca un vuoto fra due zone. Ma con sweepmode 1 quel tempo
            lo calcola gia' out9 del reader dalla velocita' di rotazione.
            Collegarlo qui lo sovrascriverebbe. Da decidere: o diventa un
            fattore moltiplicativo sul tempo calcolato, o resta un comando
            valido solo fuori dal perimetro.

       'au-focus' (DBAP) — DBAP non e' implementato nel renderer.

       'au-preset-interp-time' — i preset non passano ancora da qui.

       --------------------------------------------------------------------- */

    pushZones();
    pushSpeakers();
  }

  /* =======================================================================
     6-bis. GEOMETRIA DELLE ZONE
     Gli otto archi disegnati sul cerchio -> test_zones/z1min..z8elmax.

     Le due convenzioni combaciano gia' senza conversioni:
       - azimuth: 0..360, 0 = fronte, crescente in senso orario. E' la
         stessa di circle.js (angleOf) e la stessa con cui parte testinaA,
         quindi zone e testina parlano degli stessi gradi.
       - elevazione: arc.heightMin/heightMax sono GIA' gradi veri. Il
         heightMode cambia solo i limiti che la UI lascia impostare
         ('hemisphere' 0..90, 'sphere' -90..90), non l'unita'.

     Due punti delicati, entrambi gestiti qui sotto.

     1) ZONA SPENTA. Per il reader una zona e' spenta quando min e max
        valgono entrambi 0 ("se min e max xe 0 allora spento"). Nella UI
        invece e' spenta quando il suo arco ha ampiezza nulla, e questo
        puo' capitare a qualunque angolo: un arco chiuso a 100 gradi
        manderebbe 100, 100, che per il reader e' una zona ACCESA larga
        zero. Quindi non si mandano mai left/right grezzi: si guarda
        isArcOn e per le spente si manda 0, 0.

     2) GIRO INTERO. La UI non puo' rappresentare 360 gradi esatti:
        left e right coinciderebbero e l'arco risulterebbe di ampiezza
        nulla, cioe' spento. Per questo il valore di partenza e' 359.9.
        Mandato cosi' com'e' pero' lascia scoperti 0.1 gradi, e per il
        reader quello e' un VUOTO fra zone: in sweepmode 1 il punto ci
        passa dentro a ogni rivoluzione e fa scattare un travaso per
        giro, circa un millisecondo a 90 gradi/s. Il reader il giro
        chiuso sa rappresentarlo (w = mx - mn con mx = 360, e il test
        dz2 <= w diventa sempre vero), ma solo partendo da 0, perche'
        altrimenti mx uscirebbe dal fondoscala del parametro. Una zona
        che copre praticamente tutto la si manda quindi come 0 -> 360:
        su una zona che gira tutta l'origine non vuol dire niente.

     Il wrap attraverso lo 0 invece non va toccato: il reader fa da se'
     `w = mx - mn; if (w < 0) w = w + 360`, quindi una zona 350 -> 20
     si manda tale e quale.
     ======================================================================= */
  const n360 = a => ((a % 360) + 360) % 360;
  const GIRO_INTERO = 359.5;   // sopra questa ampiezza la zona e' "tutta"

  function pushZones() {
    const cs = window.CircleState;
    if (!cs || !cs.arcs || !window.CircleAPI) return;
    for (let i = 0; i < 8; i++) {
      const a = cs.arcs[i];
      let mn = 0, mx = 0, elmin = 0, elmax = 0;      // zona spenta
      if (a && window.CircleAPI.isArcOn(a)) {
        mn = n360(a.left);
        mx = n360(a.right);
        if (n360(a.right - a.left) >= GIRO_INTERO) { mn = 0; mx = 360; }
        elmin = num(a.heightMin, 0);
        elmax = num(a.heightMax, 0);
        if (elmin > elmax) { const t = elmin; elmin = elmax; elmax = t; }
      }
      const z = 'test_zones/z' + (i + 1);
      MaxBridge.send(z + 'min',   mn);
      MaxBridge.send(z + 'max',   mx);
      MaxBridge.send(z + 'elmin', elmin);
      MaxBridge.send(z + 'elmax', elmax);
    }
  }

  /* Ogni modifica nel pannello parametri rimanda tutto: il filtro anti
     doppione dentro send() fa si' che viaggi solo cio' che cambia. */
  function agganciaControlli() {
    ['input', 'change', 'click'].forEach(ev =>
      document.addEventListener(ev, () => setTimeout(pushAll, 0), true));
  }

  /* =======================================================================
     6-ter. MEMORIA DEI PANNELLI
     renderModule() ridisegna il pannello con innerHTML, e le funzioni che
     generano l'HTML hanno i valori di partenza scritti dentro: cambiando
     paradigma e tornando indietro, quello che avevi impostato era perso.
     Non riscrivo modules.js: snapshotModuleParams/applyModuleParams
     esistono gia' (li usano i preset), semplicemente nessuno li chiamava
     al cambio di paradigma. Qui incapsulo renderModule e li chiamo io.
     I valori ripristinati ripartono verso Max da soli, perche' pushAll
     rilegge il pannello a ogni frame.
     ======================================================================= */
  /* Fuori dalla funzione, e non piu' chiuse dentro: la sessione
     (MaxBridge.getSession/setSession) deve poterle salvare e ripristinare. */
  const memoriaPannelli = {};
  let pannelloCorrente = null;

  function agganciaMemoriaPannelli() {
    const API = window.ModulesAPI;
    if (!API || !API.renderModule || !API.snapshotModuleParams) return;
    const orig = API.renderModule;
    // il primo pannello e' gia' disegnato quando arriviamo qui
    pannelloCorrente = paradigmaCorrente();
    API.renderModule = function (nome) {
      if (pannelloCorrente) memoriaPannelli[pannelloCorrente] = API.snapshotModuleParams();
      const r = orig.apply(this, arguments);
      pannelloCorrente = nome;
      if (memoriaPannelli[nome]) API.applyModuleParams(memoriaPannelli[nome]);
      return r;
    };
  }

  /* =======================================================================
     6-quater. ALTOPARLANTI E SOTTOGRUPPI

     La catena nella patch, verificata sui collegamenti di main.rnbopat:

        subset_params/grp_spkN , subset_params/tagN_on
            |  (dentro subset_params c'e' un [pak f f f ...] di 53 valori,
            |   quindi QUALSIASI parametro cambi fa uscire subito la lista)
            v
        subset_manager  inlet 2        e, in parallelo, [t b] -> inlet 1
            |  unpack -> setparam sui 64 grp_spk/tag del suo codebox
            v
        codebox: spk_active, active_idx, subset_meta[0] = n_attive
            |  out1
            v
        precompute_vbap

     Quindi basta scrivere i parametri: il ricalcolo riparte da solo, non
     serve nessun bang in piu'.

     APPARTENENZA = MASCHERA DI 16 BIT, come ricordavi. Nel codebox:
        bit 0 = gruppo 1, bit 1 = gruppo 2, ... bit 15 = gruppo 16
     e una cassa e' attiva se sta in ALMENO UN gruppo acceso (unione).
     Nella UI i subset sono le lettere 'a'..'p' e una cassa puo' averne
     quante vuole (rig.js, subsetTags): combacia esattamente, 'a' -> bit 0.

     CONVENZIONI, le uniche due conversioni necessarie:
       azimuth  la UI lo tiene 0..359 orario da fronte, il parametro della
                cassa e' +/-180 (la UI stessa mostra +/-180: azToDisplay)
       distanza la UI la tiene adimensionale 0..2 con 1 = distanza di
                riferimento, e la riferisce a 1.5 m -> la mando in metri.
                Nessun algoritmo del renderer la legge (li' la distanza
                che conta e' quella della SORGENTE, in4/in8), quindi e'
                per ora solo documentazione del rig.
       elevazione  -90..+90 da una parte e dall'altra: nessuna conversione.
     ======================================================================= */
  const MAX_SPK = 64;          // spk0..spk63: ora spk_parameters le dichiara tutte
  const METRI_RIF = 1.5;       // BASE_DISTANCE_M del rig
  let avvisoCasse = false;

  /** 'a'..'p' -> maschera di 16 bit. 'a' e' il bit 0, cioe' il gruppo 1. */
  function maschera(tags) {
    let m = 0;
    (tags || []).forEach(t => {
      const b = String(t).charCodeAt(0) - 97;
      if (b >= 0 && b < 16) m += (1 << b);
    });
    return m;
  }

  /** I parametri del motore che descrivono l'IMPIANTO: posizione di ogni
      cassa e gruppi a cui appartiene. Come oggetto { nome: valore } e non
      come invii, perche' servono due volte: a questo motore (pushSpeakers)
      e alle altre istanze, quando l'impianto e' "global" (groups.js).
      NON ci sono i tagN_on: quali gruppi sono accesi lo sceglie ogni
      istanza per conto suo. */
  function parametriRig(casse) {
    const out = {};
    for (let i = 0; i < MAX_SPK; i++) {
      const s = casse[i];
      // Slot vuoto: maschera 0 = nessun gruppo = cassa sempre spenta.
      // E' anche cio' che la rende "cancellabile" senza lasciare residui.
      if (!s) { out['subset_params/grp_spk' + i] = 0; continue; }
      const az = ((s.az % 360) + 360) % 360;
      out['spk_parameters/spk' + i + '_az'] = az > 180 ? az - 360 : az;
      out['spk_parameters/spk' + i + '_el'] = num(s.el, 0);
      out['spk_parameters/spk' + i + '_d']  = num(s.dist, 1) * METRI_RIF;
      out['subset_params/grp_spk' + i]      = maschera(s.subsetTags);
    }
    return out;
  }

  /** Lo stesso per il pannello Audio. Qui c'e' anche un "remap": l'uscita
      ambisonica (decoder o ambiX) si traduce nell'algoritmo 3 o 2, ma solo
      per chi e' in ambisonico. A un'altra istanza non si puo' quindi
      mandare un valore: le si manda la regola, "se sei a 3 passa a 2". */
  function parametriAudio() {
    const out = {};
    const atk = rng('au-speakers-attack');   if (atk !== null) out['renderer/spkAtk'] = atk;
    const jt  = rng('au-jump-threshold');    if (jt  !== null) out['test_zones/thrdeg'] = jt;
    const it  = rng('au-interp-time');       if (it  !== null) out['interp/msTrasferimento'] = it;
    const ifc = rng('au-interp-factor');     if (ifc !== null) out['interp/factorTrasferimento'] = ifc;
    /* Su quale delle 64 uscite esce il sub: e' il [gate~ 64] dentro
       [p sub], quindi 0 = chiuso, 1..64 = canale. Intero per forza. */
    const sch = rng('au-sub-chan');          if (sch !== null) out['sub/sub_chan'] = Math.round(sch);
    /* Stereo Sphere Mode: nel renderer e' `sphmode`, e vale solo per
       Mirrored e Opposite — ribalta di segno l'elevazione del canale R.
       Su un emisfero va lasciato off, altrimenti il canale R va sotto il
       pavimento dove non ci sono casse. */
    const sph = seg('au-sphere-mode');       if (sph) out['renderer/sphmode'] = sph === 'on' ? 1 : 0;
    const usc = seg('au-output') || uscitaAmbi;
    return { params: out,
             remap: { 'renderer/algo': usc === 'bformat' ? { '3': 2 } : { '2': 3 } } };
  }

  function pushSpeakers() {
    const R = window.RigAPI;
    if (!R || !R.getSpeakerPositions) return;
    const casse = R.getSpeakerPositions();

    if (casse.length > MAX_SPK && !avvisoCasse) {
      avvisoCasse = true;
      console.warn('[max-bridge] ' + casse.length + ' casse nel rig ma la patch ' +
                   'ne dichiara ' + MAX_SPK + ' (spk0..spk36): le altre non vengono mandate.');
    }

    const p = parametriRig(casse);
    Object.keys(p).forEach(k => MaxBridge.send(k, p[k]));

    /* Gruppi accesi. La UI ne tiene selezionato uno solo per volta, ma la
       funzione ne restituisce un array e il codebox fa l'unione, quindi
       qui va bene qualunque numero. Se non c'e' selezione accendo tutti i
       gruppi in uso: a tag tutti spenti il codebox non lascia attiva
       nessuna cassa, e ci si ritroverebbe in silenzio senza capire. */
    let accesi = (window.ArcsAPI && window.ArcsAPI.getSelectedSubgroups)
      ? window.ArcsAPI.getSelectedSubgroups() : [];
    if (!accesi || !accesi.length) {
      accesi = (R.getUsedSubsets ? R.getUsedSubsets() : []).map(s => s.id);
    }
    const mAcc = maschera(accesi);
    for (let k = 0; k < 16; k++) {
      MaxBridge.send('subset_params/tag' + (k + 1) + '_on', (mAcc >> k) & 1);
    }
  }

  /* =======================================================================
     8. RITORNO DAL MOTORE — il messaggio 'viz'

     Dalla patch arriva una lista di cinque numeri, preceduta dal tag:

         viz  azA  elA  azB  elB  toggle

     azimuth ed elevazione in GRADI (non normalizzati: i gradi non sono
     ambigui in nessuna modalita', tilt compreso), per entrambe le voci,
     piu' il toggle che dice quale sta suonando: 0 = A, 1 = B. Durante un
     travaso le due voci sono tutte e due vive, quindi si vedono entrambe.

     In Max: le cinque uscite del reader -> snapshot~ -> [prepend viz] ->
     inlet di jweb. Domani nel VST lo stesso outport arriva come message
     event con lo stesso tag e lo stesso payload: cambia solo dove ci si
     aggancia, non questo codice.
     ======================================================================= */
  const VIZ = { azA: 0, elA: 0, azB: 0, elB: 0, toggle: 0, vivo: false,
                conta: 0, lamentato: false,
                flipT: -1e9, flipDur: 500, gapms: -1, ultimoMsg: 0,
                flips: 0, ultimoDur: 0 };
  let msTrasf = 500;   // tempo di trasferimento letto dall'interfaccia
  const adesso = () => (typeof performance !== 'undefined' ? performance.now() : Date.now());

  /* --- IL MOVIMENTO FRA UN DATO E L'ALTRO --------------------------------
     La posizione arriva dal motore ogni 60 ms circa (gli snapshot~ del
     patcher): sedici volte al secondo. Lo schermo ne disegna sessanta.
     Mettendo il pallino dove dice l'ultimo dato, per tre fotogrammi su
     quattro restava fermo e al quarto saltava: a un giro al secondo sono
     scatti di 21 gradi, ed e' quello che si legge come "va a pochi frame"
     anche se la pagina in realta' ne disegna sessanta.

     Qui ogni voce ricorda da dove e' partita e dove deve arrivare, e a
     ogni fotogramma sta nel punto giusto lungo la strada. Il prezzo e' un
     ritardo di un intervallo (60 ms) fra il suono e il disegno: e' il
     minimo possibile senza indovinare il futuro.

     Tre accortezze:
       - si riparte sempre da dove il pallino E', non dal dato vecchio:
         se il dato nuovo arriva un po' prima o un po' dopo non c'e' scatto
       - i valori di una stessa posizione arrivano in piu' messaggi a
         distanza di meno di un millisecondo (il pak del patcher ne manda
         uno per ingresso): quelli vicinissimi aggiornano il traguardo
         senza far ripartire la corsa
       - un salto vero (travaso, voce che viene riparcheggiata) non si
         interpola: ci si arriva di colpo, altrimenti il pallino
         attraverserebbe il cerchio dove il suono non e' mai passato        */
  const VIZ_SALTO_AZ = 120, VIZ_SALTO_EL = 60;    // oltre, e' un salto
  const VIZ_RAFFICA_MS = 8;

  function nuovaTraccia() {
    return { viva: false, az0: 0, el0: 0, az1: 0, el1: 0, t1: -1e9, periodo: 60 };
  }
  const tracciaA = nuovaTraccia(), tracciaB = nuovaTraccia();

  function dove(tr, ora) {
    let a = (ora - tr.t1) / tr.periodo;
    if (!(a > 0)) a = 0;
    if (a > 1) a = 1;
    return { az: n360(tr.az0 + dAz(tr.az0, tr.az1) * a), el: tr.el0 + (tr.el1 - tr.el0) * a };
  }

  function nuovoDato(tr, az, el, ora) {
    if (!tr.viva) {
      tr.viva = true;
      tr.az0 = tr.az1 = az;  tr.el0 = tr.el1 = el;  tr.t1 = ora;
      return;
    }
    if (az === tr.az1 && el === tr.el1) return;                 // niente di nuovo
    if (ora - tr.t1 < VIZ_RAFFICA_MS) { tr.az1 = az; tr.el1 = el; return; }
    const qui = dove(tr, ora);
    const dt = ora - tr.t1;
    /* Dopo una sosta (aleatorio fra due sorteggi) l'intervallo misurato e'
       la durata della sosta, non il passo dei dati: si tiene quello di
       prima, altrimenti il primo passo dopo la sosta andrebbe al rallentatore. */
    if (dt <= 150) tr.periodo = Math.max(12, dt);
    tr.az0 = qui.az;  tr.el0 = qui.el;
    tr.az1 = az;      tr.el1 = el;
    tr.t1 = ora;
    if (Math.abs(dAz(tr.az0, az)) > VIZ_SALTO_AZ || Math.abs(el - tr.el0) > VIZ_SALTO_EL) {
      tr.az0 = az;  tr.el0 = el;
    }
  }
  /* Il motore comanda quando si MUOVE, non quando il play e' stato premuto
     nell'interfaccia: i paradigmi si possono accendere anche dagli attrui
     in Max, e in quel caso 'playing' qui resta falso. Se per 300 ms i
     numeri non cambiano si torna al comando manuale. */
  /* Comanda il motore quando i MESSAGGI arrivano, non quando i numeri
     cambiano. L'aleatorio tiene la stessa posizione fra un sorteggio e
     l'altro, e dopo un travaso il punto resta parcheggiato: col vecchio
     criterio "si sta muovendo" dopo 300 ms il motore risultava spento, i
     miei pallini sparivano e tornava quello nativo dell'interfaccia, fermo
     dove l'aveva lasciato la testina. Era quello il punto in mezzo al
     cerchio. Lo stallo che temevo non serve piu' evitarlo cosi': se ne
     occupa `trascinando`, che da' sempre la precedenza alla mano. */
  const motore = () => VIZ.vivo && (adesso() - VIZ.ultimoMsg) < 500 && !trascinando;

  /* CHI COMANDA LA TESTINA
     Prima avevo legato tutto a "il motore si muove", e si chiudeva un
     circolo: se l'interfaccia teneva ferma la sorgente, il motore non si
     muoveva, quindi l'interfaccia continuava a tenerla ferma. L'arbitro
     giusto e' piu' semplice: mentre TRASCINI comandi tu, punto. Appena
     lasci, se il motore si sta muovendo da solo riprende lui. */
  let trascinando = false;
  function agganciaTrascinamento() {
    const dentro = ev => !!(ev.target && ev.target.closest &&
      ev.target.closest('#nav-circle, #nav-circle-iso, #az-slider-track, #el-slider-track'));
    document.addEventListener('pointerdown', ev => { if (dentro(ev)) trascinando = true; }, true);
    ['pointerup', 'pointercancel'].forEach(e =>
      document.addEventListener(e, () => { trascinando = false; }, true));
  }

  function riceviViz() {
    /* Il sesto numero (gapms, cioe' out9) e' OPZIONALE: se lo aggiungi al
       pak la dissolvenza diventa esatta anche nel perimetro, dove la durata
       la calcola il motore; se non c'e' si usa il tempo di trasferimento
       impostato nell'interfaccia. */
    MaxBridge.on('viz', (azA, elA, azB, elB, toggle, gapms) => {
      if (typeof azA !== 'number') {
        if (!VIZ.lamentato) { VIZ.lamentato = true;
          console.warn('[max-bridge] viz ricevuto ma il primo valore non e\' un numero:', azA); }
        return;
      }
      if (!VIZ.conta) {
        console.log('[max-bridge] primo viz:', azA, elA, azB, elB, toggle);
      }
      VIZ.conta++;
      VIZ.ultimoMsg = adesso();
      // fronte del toggle: da qui parte la dissolvenza di opacita'
      const tg = toggle || 0;
      if (VIZ.conta > 1 && tg !== VIZ.toggle) {
        VIZ.flipT = adesso();
        VIZ.flipDur = (typeof gapms === 'number' && gapms > 1) ? gapms : msTrasf;
        VIZ.flips++;              // quanti travasi ho visto: serve a capire
        VIZ.ultimoDur = VIZ.flipDur;
        /* La scia NON si azzera al travaso: nell'audio non c'e' nessuna
           interruzione, la voce vecchia decade dov'e' mentre la nuova
           parte, quindi il suono e' nei due posti insieme. La coda deve
           attraversare, collegando il punto di partenza a quello di
           arrivo. */
      }
      if (typeof gapms === 'number') VIZ.gapms = gapms;
      VIZ.azA = azA;  VIZ.elA = elA;
      VIZ.azB = azB;  VIZ.elB = elB;
      VIZ.toggle = tg;
      VIZ.vivo = true;
      nuovoDato(tracciaA, azA, elA, VIZ.ultimoMsg);
      nuovoDato(tracciaB, azB, elB, VIZ.ultimoMsg);
    });
  }

  /** Diagnostica da console. */
  MaxBridge.viz = () => ({
    agganciato: MaxBridge.available, ricevuti: VIZ.conta,
    ultimo: { azA: VIZ.azA, elA: VIZ.elA, azB: VIZ.azB, elB: VIZ.elB, toggle: VIZ.toggle },
    inMovimento: motore(), playUI: playing,
  });

  /* --------------------------------------------------------------------
     L'APERTURA DELLA COPPIA STEREO
     Nel renderer la divisione e' solo in azimuth e l'apertura viene da
     spk_meta: gmin e' il piu' piccolo scarto azimutale positivo fra le
     casse attive, gmax = gmin * round(90/gmin). Qui si rifa' lo stesso
     conto sulle casse che il browser gia' conosce, cosi' non serve
     chiedere niente alla patch. E' l'unico pezzo di logica duplicato:
     se un giorno si stacca, si passa a mandare slaz/slel dal renderer.
     -------------------------------------------------------------------- */
  function aperture() {
    const R = window.RigAPI;
    if (!R || !R.getSpeakerPositions) return { gmin: 30, gmax: 90 };
    let accesi = (window.ArcsAPI && window.ArcsAPI.getSelectedSubgroups)
      ? window.ArcsAPI.getSelectedSubgroups() : [];
    if (!accesi || !accesi.length) {
      accesi = (R.getUsedSubsets ? R.getUsedSubsets() : []).map(s => s.id);
    }
    const az = R.getSpeakerPositions()
      .filter(s => (s.subsetTags || []).some(t => accesi.indexOf(t) !== -1))
      .map(s => n360(s.az))
      .sort((a, b) => a - b);
    let gmin = 360;
    for (let i = 0; i < az.length; i++) {
      const g = n360(az[(i + 1) % az.length] - az[i]);
      if (g > 1e-6 && g < gmin) gmin = g;
    }
    if (gmin >= 359.999) gmin = az.length > 0 ? 360 / az.length : 360;
    const nk = Math.max(1, Math.floor(90 / gmin + 0.5));
    return { gmin: gmin, gmax: gmin * nk };
  }

  /** Da un punto sorgente ai punti davvero resi, secondo stmode. In mono
      e' uno solo; nelle altre quattro modalita' sono due. */
  function coppia(az, el) {
    const pair = (document.querySelector('#pair-menu .pair-choice.active') || {}).dataset;
    const modo = pair ? pair.pair : 'single';
    if (modo === 'single' || !modo) return [{ az: az, el: el }];
    if (modo === 'stereo-small' || modo === 'stereo-large') {
      /* aperture() gira sulle casse, quindi la chiamo solo dove serve
         davvero: mirrored e opposite non ne hanno bisogno. */
      const ap = aperture();
      const off = (modo === 'stereo-small' ? ap.gmin : ap.gmax) * 0.5;
      return [{ az: n360(az - off), el: el }, { az: n360(az + off), el: el }];
    }
    /* Stereo Sphere Mode: nel renderer e' `elsg`, e moltiplica l'elevazione
       del canale R nei soli rami mirr e oppo. Qui vale la stessa cosa, e
       riguarda solo il SECONDO punto della coppia, che e' il canale R in
       entrambe le modalita'. Nota che in pianta non si vede comunque: la'
       l'elevazione diventa raggio come 80*cos(el), e il coseno non
       distingue +el da -el. Si vede solo nella vista 3D, dove
       l'elevazione e' altezza. */
    const elR = (seg('au-sphere-mode') === 'on') ? -el : el;
    if (modo === 'opposite') {
      return [{ az: az, el: el }, { az: n360(az + 180), el: elR }];
    }
    /* mirrored: specchio PURO sul piano mediano, aR = -aL, identico al ramo
       `mirr` del renderer. Il piano taglia l'anello in 0 e in 180: li'
       sorgente e immagine coincidono e i due punti si attraversano. Non e'
       un difetto, e' lo specchio.

       Qui prima c'era una clausola che teneva la coppia mai piu' stretta di
       gmin. Due guai. Primo, il renderer quella protezione non ce l'ha (lo
       dice l'intestazione del suo codebox, ma il codice fa altro), quindi
       vicino a 0 il disegno mostrava la coppia aperta mentre l'audio aveva
       i due punti chiusi sullo stesso azimuth: una figura falsa. Secondo,
       confrontava `Math.abs(a1 - a2)`, cioe' la differenza ARITMETICA e non
       la distanza angolare: a 179 e -179 i due punti distano 2 gradi ma la
       differenza fa 358, quindi la clausola scattava solo davanti e mai
       dietro. Da qui l'asimmetria: salto e scambio di lato passando in
       alto, attraversamento pulito passando in basso. */
    const a1 = az > 180 ? az - 360 : az;          // -180..180
    return [{ az: n360(a1), el: el }, { az: n360(-a1), el: elR }];
  }

  /* --------------------------------------------------------------------
     DISEGNO
     Il punto principale resta quello dell'interfaccia: lo muovo tramite
     scrubSoundObject, cosi' le due viste, l'aggancio alle zone e tutto il
     resto continuano a funzionare come prima. I punti IN PIU' (il gemello
     stereo e la seconda voce durante il travaso) li disegno io in uno
     strato mio, perche' l'interfaccia non ha il concetto di coppia.
     Le due viste si ridisegnano azzerando innerHTML, quindi lo strato va
     riattaccato se sparisce: lo controllo a ogni frame.
     -------------------------------------------------------------------- */
  const NS = 'http://www.w3.org/2000/svg';

  function strato(svg, id) {
    if (!svg) return null;
    let g = svg.querySelector('#' + id);
    if (!g || !g.isConnected) {
      g = document.createElementNS(NS, 'g');
      g.setAttribute('id', id);
      g.setAttribute('pointer-events', 'none');
      svg.appendChild(g);
    }
    /* La sfocatura dello Spread si applica al GRUPPO, una volta, e non a
       ogni pallino e a ogni tratto della coda: e' un filtro SVG vero (vedi
       #globo-blur in index.html), e ogni elemento filtrato costa una
       passata fuori schermo. Con centocinquanta tratti di coda sarebbero
       centocinquanta passate a fotogramma; cosi' sono una per strato. */
    // letta dallo stile scritto da app.js sulla radice: nessun ricalcolo di stile
    const filtro = document.documentElement.style.getPropertyValue('--spread-filter').trim();
    const vuole = (filtro && filtro !== 'none') ? 'url(#globo-blur)' : null;
    if (vuole) { if (g.getAttribute('filter') !== vuole) g.setAttribute('filter', vuole); }
    else if (g.hasAttribute('filter')) g.removeAttribute('filter');
    /* NIENTE riordino qui: ci sono due strati, la scia e i punti, e
       rimetterli in fondo a turno li farebbe scambiare di posto a ogni
       frame. Quando la vista si ridisegna azzerando innerHTML spariscono
       entrambi e vengono ricreati nell'ordine giusto, scia prima e punti
       dopo, quindi i punti restano sopra. */
    return g;
  }

  function pallino(g, i, x, y, opacita, raggio) {
    let c = g.childNodes[i];
    if (!c) {
      c = document.createElementNS(NS, 'circle');
      c.setAttribute('fill', '#0F0E0D');
      /* Lo Spread sfoca e ingrossa il punto: in app.js (initSpreadSelect)
         vengono scritte --spread-blur e --spread-scale sulla radice, e
         components.css le applica a .position-dot. Nascondendo il pallino
         nativo l'effetto si era perso: qui me lo riprendo riusando le
         stesse variabili, senza toccare il CSS. */
      c.style.transform = 'scale(var(--spread-scale, 1))';
      c.style.transformBox = 'fill-box';
      c.style.transformOrigin = 'center';
      g.appendChild(c);
    }
    c.setAttribute('r', (raggio || 4.5).toFixed(2));
    c.setAttribute('cx', x.toFixed(2));
    c.setAttribute('cy', y.toFixed(2));
    c.setAttribute('opacity', String(opacita));
    c.style.display = '';
  }

  // vista piatta: stesse costanti di circle.js (CX 100, CY 100, R 80)
  const puntoPiatto = (az, el) => {
    const r = 80 * Math.cos(el * Math.PI / 180);
    const a = az * Math.PI / 180;
    return { x: 100 + r * Math.sin(a), y: 100 - r * Math.cos(a) };
  };

  /* La scia come TRATTO continuo che si assottiglia, non come collana di
     pallini: segmenti consecutivi che condividono gli estremi, con
     linecap tondo, larghezza e opacita' crescenti verso la testa. Un
     salto grosso (travaso) spezza il tratto invece di tirare una corda
     dritta attraverso il cerchio. */
  function segmento(g, i, x1, y1, x2, y2, op, larg) {
    let l = g.childNodes[i];
    if (!l) {
      l = document.createElementNS(NS, 'line');
      l.setAttribute('stroke', '#0F0E0D');
      l.setAttribute('stroke-linecap', 'round');
      g.appendChild(l);
    }
    l.setAttribute('x1', x1.toFixed(2)); l.setAttribute('y1', y1.toFixed(2));
    l.setAttribute('x2', x2.toFixed(2)); l.setAttribute('y2', y2.toFixed(2));
    l.setAttribute('stroke-width', larg.toFixed(2));
    l.setAttribute('opacity', String(op));
    l.style.display = '';
  }

  /* Nessun taglio sui salti: il tratto che collega i due punti di un
     travaso E' l'informazione, non un artefatto. Durante il trasferimento
     il suono sta davvero in tutti e due i posti. */

  /** Differenza fra due azimut per la via breve, in -180..180. */
  function dAz(a, b) { let d = b - a; return d - Math.round(d / 360) * 360; }

  /* --- La coda seguiva le CORDE, non il cerchio -------------------------
     I campioni arrivano dal patcher ogni 60 ms (cinque snapshot~ 60), e
     la coda univa due campioni consecutivi con un segmento dritto. A
     rotazione veloce fra un campione e l'altro ci sono decine di gradi, e
     una corda che taglia dentro al cerchio non e' la strada che
     l'oggetto ha fatto: da qui i poligoni. Irregolari per giunta, perche'
     i 60 ms del patcher battono contro i 16 della coda e i vertici
     cadono a distanze diverse.

     La via d'uscita non e' campionare piu' fitto — non si puo', piu'
     spesso di cosi' il dato non arriva — ma RICOSTRUIRE il percorso fra
     due campioni, che e' noto: azimut ed elevazione si interpolano, e i
     punti intermedi cadono esattamente sul cerchio. Il passo si adatta
     a quanto e' larga la coda, con un tetto ai segmenti disegnati, cosi'
     a oggetto lento non cambia niente e a oggetto veloce non esplode il
     numero di nodi SVG.

     Un travaso resta una corda: li' l'oggetto non ha percorso niente, e'
     saltato, e il segmento dritto e' proprio l'informazione da dare. */
  const SCIA_PASSO_MIN = 3;    // gradi per segmento, quando c'e' spazio
  const SCIA_SEG_MAX   = 150;  // tetto ai segmenti disegnati, per vista

  function disegnaScia(svg, verso, opBase, rBase) {
    const g = strato(svg, svg.id === 'nav-circle' ? 'viz-scia' : 'viz-scia-iso');
    if (!g) return;
    /* i punti memorizzati, piu' quello dove sta il pallino adesso */
    const u0 = scia.length ? scia[scia.length - 1] : null;
    const pts = (sciaTesta && u0 && (u0.az !== sciaTesta.az || u0.el !== sciaTesta.el))
      ? scia.concat([sciaTesta]) : scia;
    const n = pts.length;

    /* Quanto arco copre la coda: decide la finezza. A coda corta si va di
       3 gradi; a coda lunghissima (giri su giri) il passo si allarga da
       solo per restare dentro al tetto. */
    let arco = 0;
    for (let i = 1; i < n; i++) {
      if (pts[i].salto) continue;
      arco += Math.max(Math.abs(dAz(pts[i - 1].az, pts[i].az)),
                       Math.abs(pts[i].el - pts[i - 1].el));
    }
    const passo = Math.max(SCIA_PASSO_MIN, arco / SCIA_SEG_MAX);

    let k = 0;
    for (let i = 1; i < n; i++) {
      const s0 = pts[i - 1], s1 = pts[i];
      const p0 = (i - 1) / (n - 1 || 1), p1 = i / (n - 1 || 1);   // 1 = la testa
      const dz = s1.salto ? 0 : dAz(s0.az, s1.az);
      const de = s1.salto ? 0 : s1.el - s0.el;
      const sub = s1.salto ? 1
        : Math.max(1, Math.ceil(Math.max(Math.abs(dz), Math.abs(de)) / passo));
      let a = verso(s0);
      for (let j = 1; j <= sub; j++) {
        const t = j / sub;
        const c0 = s1.salto ? verso(s1)
          : verso({ az: s0.az + dz * t, el: s0.el + de * t });
        if (a && c0) {
          let c = c0;
          /* Quando l'oggetto sta fermo (aleatorio fra due sorteggi, punto
             parcheggiato) i campioni coincidono e il segmento ha lunghezza
             zero: con il capo tondo DOVREBBE rendere come punto, ma non
             tutti i motori lo fanno, ed e' il motivo per cui la scia a
             volte si vedeva e a volte no. Un epsilon lo rende sempre. */
          if (Math.hypot(c.x - a.x, c.y - a.y) < 0.01) c = { x: a.x + 0.01, y: a.y };
          const peso = p0 + (p1 - p0) * t;
          /* Con SOLO_SCIA la testa deve arrivare a piena opacita', perche'
             e' lei l'oggetto; l'esponente concentra la sfumatura sulla
             coda invece di spalmarla su tutta la lunghezza. */
          const opP = SOLO_SCIA ? Math.pow(peso, 2) : peso * 0.55;
          segmento(g, k++, a.x, a.y, c.x, c.y,
                   opBase * opP, rBase * 2 * (0.2 + 0.8 * peso));
        }
        a = c0;
      }
    }
    for (let i = k; i < g.childNodes.length; i++) g.childNodes[i].style.display = 'none';
  }

  let sciaOp = 1, sciaR = 4.5;
  function disegnaExtra(punti) {
    const svgP = document.getElementById('nav-circle');
    if (svgP) disegnaScia(svgP, s => puntoPiatto(s.az, s.el), sciaOp, sciaR);
    const piatto = strato(svgP, 'viz-extra');
    if (piatto) {
      punti.forEach((p, i) => { const q = puntoPiatto(p.az, p.el); pallino(piatto, i, q.x, q.y, p.op, p.r); });
      for (let i = punti.length; i < piatto.childNodes.length; i++) piatto.childNodes[i].style.display = 'none';
    }
    const API = window.CircleIsoAPI;
    if (API && API.isActive && API.isActive() && API.worldToScreen) {
      const svg = document.getElementById('nav-circle-iso');
      const R0 = API.floorRadius ? API.floorRadius() : 1;
      if (svg) disegnaScia(svg, s => API.worldToScreen(s.az, s.el, R0), sciaOp, sciaR);
      const iso = strato(svg, 'viz-extra-iso');
      if (iso) {
        const R = R0;
        punti.forEach((p, i) => { const q = API.worldToScreen(p.az, p.el, R); pallino(iso, i, q.x, q.y, p.op, p.r); });
        for (let i = punti.length; i < iso.childNodes.length; i++) iso.childNodes[i].style.display = 'none';
      }
    }
  }

  /* =======================================================================
     LA SCIA (speaker decay)
     Le casse non si spengono di colpo quando la sorgente se ne va: ci
     mettono spkDecay. La coda mostra quello, quindi la costruisco con le
     posizioni DAVVERO passate dell'oggetto, campionate nel tempo, non con
     una catena di pallini che si inseguono: quelli starebbero dove la
     sorgente non e' mai stata.
     Il campionamento e' uno ogni decay/N, cosi' la coda copre esattamente
     la finestra del decay con N punti, qualunque sia la durata.
     ======================================================================= */
  /* SOLO_SCIA = true: niente pallino pieno, c'e' solo la coda e la sua
     testa fa da oggetto. Piu' pulito, ma la coda esiste solo se l'oggetto
     si muove: quando sta fermo (aleatorio fra due sorteggi, punto
     parcheggiato, decay a zero) il pallino torna, altrimenti sparirebbe.
     In stereo restano i due laterali piccoli, che la coda da sola non
     saprebbe dire. Mettilo a false per tornare a coda + pallini. */
  const SOLO_SCIA = false;

  /* 96 campioni, non piu' 64. Ora che si registra solo quando la
     posizione CAMBIA (vedi aggiornaScia) un campione vale 60 ms invece di
     16, quindi 64 bastavano appena per un secondo di coda: con il decay
     portato a 5 secondi la coda sarebbe rimasta corta un quinto di quello
     che doveva rappresentare. 96 coprono i 5 secondi pieni. */
  const SCIA_MAX = 96;     // campioni tenuti in memoria
  const SCIA_MS  = 16;     // non piu' spesso di cosi', anche se il dato arrivasse
  let scia = [];           // [{az, el, t, salto}] dal piu' vecchio al piu' recente
  let sciaT = 0;
  /* Quale delle due voci stava guidando all'ultimo campione. Serve solo a
     riconoscere il travaso: li' l'oggetto non ha percorso la strada fra i
     due punti, e' saltato, quindi quel tratto non va ricostruito come arco
     ma lasciato dritto (vedi disegnaScia). */
  let sciaVoce = null;
  /* Dove sta il pallino in questo fotogramma. La coda memorizza un punto
     ogni tanto, ma si disegna fino a QUI: senza, fra l'ultimo punto
     memorizzato e il pallino resterebbe un buco che si apre e si chiude. */
  let sciaTesta = null;

  const decaySec = () => (window.SpreadAPI && window.SpreadAPI.getDecay)
    ? num(window.SpreadAPI.getDecay(), 0) : 0;

  function aggiornaScia(p, voce) {
    const dec = decaySec();
    if (dec <= 0.02) { scia.length = 0; sciaVoce = null; sciaTesta = null; return; }  // decay a zero: niente coda
    const ora = adesso();
    /* Si registra solo quando la posizione e' DAVVERO cambiata. Il dato
       dal patcher arriva ogni 60 ms e nel frattempo resta fermo, quindi
       senza questo controllo su quattro campioni tre erano copie esatte
       del precedente: riempivano la memoria con niente, accorciavano la
       coda, e sullo stesso punto si sovrapponevano quattro tratti di
       spessore diverso, perche' la sfumatura va per indice. Ora ogni
       campione e' un dato vero e il percorso fra due campioni lo
       ricostruisce disegnaScia. */
    /* Ora che il pallino si muove a ogni fotogramma la posizione cambia
       sempre: il passo fra due punti memorizzati lo decide il tempo, e
       si allarga con il decay perche' i punti a disposizione coprano
       tutta la finestra (5 secondi in 96 punti = uno ogni 54 ms). */
    const passoMs = Math.max(SCIA_MS, dec * 1000 / (SCIA_MAX - 4));
    sciaTesta = { az: p.az, el: p.el, t: ora, salto: sciaVoce !== null && voce !== sciaVoce };
    const u = scia.length ? scia[scia.length - 1] : null;
    if (sciaTesta.salto) sciaT = -1e9;                 // un travaso si registra subito
    if (ora - sciaT >= passoMs && (!u || u.az !== p.az || u.el !== p.el)) {
      sciaT = ora;
      scia.push({ az: p.az, el: p.el, t: ora,
                  salto: sciaVoce !== null && voce !== sciaVoce });
      sciaVoce = voce;
      if (scia.length > SCIA_MAX) scia.shift();
    }
    // via i campioni piu' vecchi della finestra del decay
    const limite = ora - dec * 1000;
    while (scia.length && scia[0].t < limite) scia.shift();
  }

  function mostraViz() {
    if (!motore()) {
      scia.length = 0; sciaVoce = null; sciaTesta = null;
      tracciaA.viva = false; tracciaB.viva = false;
      disegnaExtra([]); nativo(true); return;
    }

    /* Le due voci, ognuna nel punto in cui si trova in QUESTO fotogramma
       lungo la strada fra il penultimo dato e l'ultimo (vedi "il movimento
       fra un dato e l'altro", sopra). A regime la viva sta a scala 1 e
       l'altra a 0, quindi la voce parcheggiata non si vede. */
    const vivaA = VIZ.toggle < 0.5;
    const oraViz = adesso();
    const A = dove(tracciaA, oraViz);
    const B = dove(tracciaB, oraViz);

    /* Il travaso si vede come RIMPICCIOLIMENTO, non come dissolvenza: la
       voce che se ne va si stringe fino a sparire, quella nuova cresce da
       zero. Molto piu' pulito di due fantasmi semitrasparenti. L'opacita'
       resta piena per entrambe. */
    let q = (adesso() - VIZ.flipT) / Math.max(1, VIZ.flipDur);
    if (!(q >= 0)) q = 1;
    if (q > 1) q = 1;
    const kViva = q, kAltra = 1 - q;     // fattori di SCALA, non di opacita'

    /* La coda segue il centro della sorgente viva, e si disegna per
       prima cosi' finisce sotto ai punti veri. */
    aggiornaScia(vivaA ? A : B, vivaA);
    sciaOp = 1; sciaR = 4.5 * kViva;
    const punti = [];
    /* In stereo i punti resi sono due, ma il CENTRO della coppia e' dove
       sta davvero la sorgente: lo disegno piu' grande e pieno, e i due
       laterali piu' piccoli e sbiaditi, cosi' si legge subito chi e' cosa.
       In mono c'e' solo il punto, con la misura di sempre. */
    const R_CENTRO = 5.5, R_LATO = 3, OP_LATO = 0.5;
    // `k` e' il fattore di scala del travaso: 1 = a pieno, 0 = sparita
    // con SOLO_SCIA il centro lo fa la testa della coda, tranne quando la
    // coda non c'e' (oggetto fermo o decay a zero): li' serve il pallino
    const codaViva = SOLO_SCIA && scia.length > 2;
    const metti = (p, k, conCoda) => {
      if (k <= 0.02) return;             // sotto questa scala non si vede piu'
      const c = coppia(p.az, p.el);
      if (c.length < 2) {
        if (!conCoda) punti.push({ az: c[0].az, el: c[0].el, op: 1, r: 4.5 * k });
        return;
      }
      if (!conCoda) punti.push({ az: p.az, el: p.el, op: 1, r: R_CENTRO * k });
      c.forEach(x => punti.push({ az: x.az, el: x.el, op: OP_LATO, r: R_LATO * k }));
    };
    metti(vivaA ? A : B, kViva, codaViva);
    // la voce che se ne va non ha coda propria: si stringe e basta
    metti(vivaA ? B : A, kAltra, false);

    /* Gli slider delle testine seguono l'oggetto. Li muovo con
       scrubSoundObject, che sposta anche il pallino nativo: ma quello e'
       nascosto, quindi non c'e' doppione e i miei punti restano ai gradi
       esatti. Gli slider invece passano per la mappatura sugli archi, che
       e' la loro scala naturale. */
    const viva2 = vivaA ? A : B;
    const AR = window.ArcsAPI, AB = window.AppBridge;
    if (AR && AR.positionForAngle && AB && AB.scrubSoundObject) {
      const r = AR.positionForAngle(viva2.az, viva2.el);
      if (r) {
        const cs = window.CircleState;
        const arc = (cs && cs.arcs) ? cs.arcs[r.arcIdx] : null;
        let h = 0;
        if (arc) {
          const banda = arc.heightMax - arc.heightMin;
          h = banda > 1e-9 ? (viva2.el - arc.heightMin) / banda : 0;
          h = Math.max(0, Math.min(1, h));
        }
        AB.scrubSoundObject(r.pos, h);
      }
    }

    nativo(false);          // il pallino dell'interfaccia si toglie di mezzo
    disegnaExtra(punti);
  }

  /** Il pallino nativo dell'interfaccia: lo nascondo mentre comanda il
      motore, perche' quello passa per la mappatura sugli archi e per
      l'easing della testina, e non sta ai gradi veri. */
  function nativo(visibile) {
    ['nav-circle', 'nav-circle-iso'].forEach(id => {
      const svg = document.getElementById(id);
      const d = svg && svg.querySelector('.position-dot');
      if (d) d.setAttribute('opacity', visibile ? '1' : '0');
    });
  }

  /* =======================================================================
     7. AVVIO
     ======================================================================= */
  function start() {
    agganciaMemoriaPannelli();
    agganciaTrascinamento();
    agganciaParadigmi();
    agganciaTransport();
    agganciaControlli();
    riceviViz();
    /* Prima di mandare qualsiasi cosa: se chi ospita la pagina ha uno stato
       da restituire (il plugin, a ogni apertura della finestra), lo si
       ripristina QUI. Un attimo dopo applicaStato() manderebbe i default,
       e a motore acceso vorrebbe dire spegnere il paradigma che sta
       suonando per poi riaccenderlo. */
    const ripreso = window.GloboSession ? window.GloboSession.avvia() : false;
    // i gruppi condivisi con le altre istanze: dopo la sessione, perche'
    // quello che e' "global" ha l'ultima parola su quello che era salvato qui
    if (window.GloboGroups) window.GloboGroups.avvia();
    applicaStato(ripreso);
    if (!raf) raf = requestAnimationFrame(tick);
    console.log('[max-bridge] attivo' + (inMax ? ' (dentro Max)' : ' (fuori da Max: non manda niente)'));
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
