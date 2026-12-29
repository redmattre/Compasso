/* =========================================================================
   max-bridge.js — ponte fra l'interfaccia di Compasso e l'oggetto rnbo~ in Max.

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
  const inviatoIl = Object.create(null);   // quando la pagina ha mandato ogni parametro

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
      inviatoIl[name] = adesso();
      apriGesto(name);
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
       a schermo e l'uscita ambisonica. L'ordine ambisonico non c'e':
       si ricalcola da Max Order e Spread, che sono gia' salvati altrove. */
    getSession() {
      return {
        playing:    playing,
        uscitaAmbi: uscitaAmbi,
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
      playing = !!s.playing;
      const btn = document.getElementById('transport-toggle');
      if (btn) btn.dataset.state = playing ? 'playing' : 'paused';
    },

    /** Vedi `trattenuto` in cima al file. */
    hold(on) { trattenuto = !!on; },

    /** La pagina e' ripartita da uno stato salvato: per i parametri che
        il motore puo' aver cambiato da solo (automazione della DAW) vale
        il motore, non lo stato salvato. Vedi "dal motore all'interfaccia". */
    adotta(valori) { adottaDalMotore(valori); },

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
    // cursori a curva (LFO Freq): il range tiene la posizione, il valore lo da' ModulesAPI
    if (e && e.dataset && e.dataset.curve && window.ModulesAPI && window.ModulesAPI.rangeValue)
      return window.ModulesAPI.rangeValue(e);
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

  /* In uscita ambiX il sub non esiste: le 64 uscite sono i canali
     ambisonici, e il motore lo chiude da solo (lo fa il patcher RNBO, non
     l'interfaccia). Qui si BLOCCANO soltanto i due controlli, perche' non
     sembri che facciano qualcosa: il livello nell'intestazione e Sub Channel
     nelle impostazioni diventano grigi e non si possono toccare. I valori
     restano quelli che erano, e continuano ad andare al motore come sempre.
     Il grigio e il blocco del mouse li fa components.css su `sub-bloccato`;
     il campo delle impostazioni viene anche disabilitato, per la tastiera. */
  function bloccaSub(si) {
    if (si !== subBloccato) {
      subBloccato = si;
      document.documentElement.classList.toggle('sub-bloccato', si);
    }
    // il campo esiste solo a pannello Audio aperto, e viene ricreato ogni volta
    const can = document.getElementById('au-sub-chan');
    if (can && can.disabled !== si) can.disabled = si;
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
  let hoaordCorr = 7;              // ordine ambisonico mandato al motore (lo ricalcola pushAll)
  let spatCorr = null;             // algoritmo corrente: 'vbap' | 'ambisonics' | 'direct'
  let subBloccato = null;          // i controlli del sub sono bloccati? (vedi bloccaSub)
  const EPS = 0.0005;
  let lastA = -1, lastH = -1, raf = null;

  function tick() {
    if (trascinaSuono() || (!playing && !motore())) {   // la mano batte il motore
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
    spatCorr = spatKey;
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

       Max Order, nel pannello Audio, e' il tetto in uscita ambiX: un
       intero. Lo Spread scende da li' a 0 in modo continuo: 0 -> Max
       Order, 100 -> ordine 0. Con Max Order 3 lo Spread copre quindi da 3
       a 0. Col decoder interno il tetto e' sempre 7. L'ordine mandato e'
       sempre calcolato da questi due valori, e non c'e' piu' niente da
       ricordare su chi dei due e' stato mosso per ultimo. */
    const sprd = (window.SpreadAPI && window.SpreadAPI.getValue)
      ? num(window.SpreadAPI.getValue(), 0) : 0;            // 0..100
    MaxBridge.send('renderer/spread', sprd * 0.9);          // 0..100 -> 0..90 gradi (MDAP)

    const ordUI = rng('au-order');                          // null solo se manca app.js
    /* Max Order vale per l'uscita ambiX, dove deve combaciare con chi c'e'
       dopo. Col decoder interno il tetto e' sempre 7: non c'e' niente a
       valle a cui adeguarsi, e l'ordine piu' alto e' il piu' preciso. */
    const ordMax = (uscitaAmbi === 'bformat' && ordUI !== null)
      ? Math.max(0, Math.min(7, Math.round(ordUI))) : 7;
    // in VBAP l'ordine non lo sfoca nessuno: resta al tetto
    hoaordCorr = spatKey === 'ambisonics' ? ordMax * (1 - sprd / 100) : ordMax;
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
      const e = rng('p-elevation');  if (e !== null) MaxBridge.send('perimetralElevation', e);   // sta nel main: vedi DAL_MOTORE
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

    bloccaSub(spatKey === 'ambisonics' && uscitaAmbi === 'bformat');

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
     6-ter-bis. DAL MOTORE ALL'INTERFACCIA (automazione della DAW)
     Un parametro puo' cambiare senza passare dalla pagina: l'automazione
     della DAW, i cursori generici dell'host, un setparam nel patcher. Il
     plugin guarda i parametri elencati qui (DAL_MOTORE) e manda alla pagina
     quelli che cambiano; la pagina aggiorna il controllo SENZA rimandarlo.
     Alla riapertura della finestra gli stessi parametri vengono presi dal
     motore e non dallo stato salvato, altrimenti la pagina rimandava i suoi
     valori vecchi e cancellava l'automazione.

     Fuori dall'elenco, apposta:
       - testine/testinaA e testinaH, test_zones/sweepmode e rndon: li
         scrive il motore stesso, di continuo o dal trasporto
       - interp/msTrasferimento: lo riscrivono Perimetro e Aleatorio
       - i parametri active dei paradigmi: il trasporto lo decide la pagina
       - casse e subset: li gestiscono la scheda Rig e la sincronizzazione
       - renderer/hoaord: lo calcola la pagina da Spread e Max Order
       - renderer/algo, renderer/stmode, le zone: per ora no

     E nell'altro verso, i GESTI: mentre trascini un controllo la DAW deve
     sapere che lo stai toccando, altrimenti in Touch/Latch scrive a pezzi
     (un punto tuo, poi torna a leggere la curva, poi un altro punto tuo:
     la curva frastagliata). Il gesto si apre al primo invio di un
     parametro con il puntatore premuto e si chiude quando lo rilasci.
     ======================================================================= */
  const ECO_MS = 300;        // un valore appena mandato dalla pagina non torna indietro

  /* Un controllo di un pannello di paradigma: se il pannello e' a schermo
     si scrive li', altrimenti nella sua memoria, e lo ritrovera' quando
     torna a schermo (vedi la memoria dei pannelli, sopra). */
  function nelPannello(mod, id, val) {
    if (paradigmaCorrente() === mod) {
      if (window.ModulesAPI && window.ModulesAPI.applyModuleParams)
        window.ModulesAPI.applyModuleParams({ [id]: val });
    } else {
      memoriaPannelli[mod] = Object.assign({}, memoriaPannelli[mod], { [id]: val });
    }
  }
  const nellAudio = (id, val) => {
    if (window.AppBridge && window.AppBridge.setAudioSession) window.AppBridge.setAudioSession({ [id]: val });
  };
  const rate = (mod, quale, v) => {
    if (paradigmaCorrente() !== mod || !window.SpeedRangeAPI) return;   // il Rate e' uno per tutti
    const r = window.SpeedRangeAPI.getValues();
    window.SpeedRangeAPI.setValues(quale === 'min' ? { min: v, max: r.max } : { min: r.min, max: v });
  };
  const ONDE = ['sine', 'tri', 'up', 'down', 'bin'];

  const DAL_MOTORE = {
    // intestazione
    'scalespeed':          v => { if (window.ScaleSpeedAPI) window.ScaleSpeedAPI.set(v); },
    'renderer/spread':     v => { if (window.SpreadAPI) window.SpreadAPI.setValue(v / 0.9); },
    'renderer/spkDecay':   v => { if (window.SpreadAPI) window.SpreadAPI.setDecay(v / 1000); },
    'sub/sub_send':        v => { if (window.SubAPI) window.SubAPI.setDb(v > 0 ? 20 * Math.log10(v) : -60); },
    // Rate
    'perimetro/velMax':    v => rate('perimetro', 'max', v),
    'aleatorio/velMin':    v => rate('aleatorio', 'min', v),
    'aleatorio/velMax':    v => rate('aleatorio', 'max', v),
    // Perimetro
    /* Elevation sta nel main e non nel perimetro: un subpatcher polifonico
       non puo' scriversi i suoi param (RNBO: "Disabling incoming attachment(s)
       to param ... in polyphonic subpatcher"), e al Play il main la porta
       all'altezza della testina H. */
    'perimetralElevation':           v => nelPannello('perimetro', 'p-elevation', v),
    'test_zones/tilt':               v => nelPannello('perimetro', 'p-tilt', v),
    'perimetro/direction':           v => nelPannello('perimetro', 'p-direction', v >= 0.5 ? 'anticlk' : 'clk'),
    'perimetro/heightMod':           v => nelPannello('perimetro', 'p-lfo', v >= 0.5 ? 'on' : 'off'),
    'perimetro/lfo/lfoFrequency':    v => nelPannello('perimetro', 'p-lfo-freq', v),
    'perimetro/lfo/lfoDepth':        v => nelPannello('perimetro', 'p-lfo-depth', v),
    'perimetro/lfo/lfoWave':         v => nelPannello('perimetro', 'p-lfo-wave', ONDE[Math.max(0, Math.min(4, Math.round(v)))]),
    // Aleatorio
    'aleatorio/smooth':    v => nelPannello('aleatorio', 'a-smooth', v * 100),
    /* fuori dall'aleatorio la pagina tiene il magnete a 0 nel motore, ma
       l'interruttore del pannello ricorda com'era: non va toccato */
    'test_zones/lockspk':  v => { if (paradigmaCorrente() === 'aleatorio') nelPannello('aleatorio', 'a-lock-speaker-toggle', v >= 0.5 ? 'on' : 'off'); },
    'test_zones/rndmode':  v => nelPannello('aleatorio', 'a-mode', v >= 1.5 ? 'distributed' : 'simple'),
    // impostazioni Audio
    'renderer/spkAtk':            v => nellAudio('au-speakers-attack', v),
    'test_zones/thrdeg':          v => nellAudio('au-jump-threshold', v),
    'interp/factorTrasferimento': v => nellAudio('au-interp-factor', v),
    'sub/sub_chan':               v => nellAudio('au-sub-chan', Math.round(v)),
    'renderer/sphmode':           v => nellAudio('au-sphere-mode', v >= 0.5 ? 'on' : 'off'),
  };
  for (let i = 1; i <= 8; i++)
    DAL_MOTORE['test_zones/z' + i + 'wgt'] = v => nelPannello('aleatorio', 'a-zone-weight-' + (i - 1), Math.round(v));

  /** Un valore arrivato dal motore. `ancheSeRecente`: alla riapertura non
      c'e' nessun invio in corso, si prende tutto. */
  function dalMotore(nome, v, ancheSeRecente) {
    const applica = DAL_MOTORE[nome];
    if (!applica || typeof v !== 'number' || !isFinite(v)) return;
    if (!ancheSeRecente) {
      if (gesti.has(nome)) return;                                   // lo stai toccando tu
      if (adesso() - (inviatoIl[nome] || -1e9) < ECO_MS) return;     // l'hai appena mandato tu
      if (last[nome] === v) return;                                  // la pagina lo sa gia'
    }
    try { applica(v); } catch (e) { console.warn('[max-bridge] ' + nome + ': ' + e.message); }
    last[nome] = v;          // e' gia' il valore del motore: pushAll non lo rimanda
  }

  function adottaDalMotore(valori) {
    if (!valori) return;
    Object.keys(DAL_MOTORE).forEach(n => { if (n in valori) dalMotore(n, Number(valori[n]), true); });
  }

  /* --- i gesti ---
     Per i parametri guardati qui sopra, e per le due testine: non tornano
     dal motore (le scrive anche il motore, di continuo, mentre suona un
     movimento), ma muovere il suono a mano serve proprio a scriverne
     l'automazione, quindi la DAW deve sapere quando le stai toccando. */
  const SOLO_GESTO = { 'testine/testinaA': 1, 'testine/testinaH': 1 };
  const gesti = new Set();
  let puntatoreGiu = false;
  function apriGesto(nome) {
    if (!puntatoreGiu || gesti.has(nome) || !(DAL_MOTORE[nome] || SOLO_GESTO[nome])) return;
    const H = window.GloboHost;
    if (!H || !H.gesture) return;
    gesti.add(nome);
    H.gesture(nome, true);
  }
  function chiudiGesti() {
    puntatoreGiu = false;
    const H = window.GloboHost;
    gesti.forEach(n => { if (H && H.gesture) H.gesture(n, false); });
    gesti.clear();
  }
  function agganciaMotore() {
    document.addEventListener('pointerdown', () => { puntatoreGiu = true; }, true);
    ['pointerup', 'pointercancel'].forEach(e => document.addEventListener(e, chiudiGesti, true));
    window.addEventListener('blur', chiudiGesti);
    const H = window.GloboHost;
    if (!H || !H.watch || !H.onParams) return;
    H.onParams(coppie => (coppie || []).forEach(c => dalMotore(String(c[0]), Number(c[1]), false)));
    H.watch(Object.keys(DAL_MOTORE));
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
       distanza la UI la tiene gia' in metri (0..50): passa cosi' com'e'.
                Nessun algoritmo del renderer la legge (li' la distanza
                che conta e' quella della SORGENTE, in4/in8), quindi e'
                per ora solo documentazione del rig.
       elevazione  -90..+90 da una parte e dall'altra: nessuna conversione.
     ======================================================================= */
  const MAX_SPK = 64;          // spk0..spk63: ora spk_parameters le dichiara tutte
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
      out['spk_parameters/spk' + i + '_d']  = num(s.dist, 1);     // gia' in metri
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
    return { viva: false, az0: 0, el0: 0, az1: 0, el1: 0, t1: -1e9, periodo: 60, saltaFino: -1 };
  }
  const tracciaA = nuovaTraccia(), tracciaB = nuovaTraccia();

  function dove(tr, ora) {
    let a = (ora - tr.t1) / tr.periodo;
    if (!(a > 0)) a = 0;
    if (a > 1) a = 1;
    return { az: n360(tr.az0 + dAz(tr.az0, tr.az1) * a), el: tr.el0 + (tr.el1 - tr.el0) * a };
  }

  /* Una voce che ricomincia a suonare dopo un travaso non ci "arriva": e'
     comparsa li'. Il suo dato precedente era il punto dove stava
     parcheggiata, e interpolando da li' il pallino (e l'alone dietro di
     lui) disegnava una curva che il suono non ha mai fatto: e' quello che
     si vedeva con l'aleatorio a rate alti, dove i travasi sono fitti.
     I numeri di una stessa posizione arrivano in piu' messaggi ravvicinati,
     e il toggle puo' arrivare prima o dopo le coordinate nuove: quindi la
     voce resta "da far saltare" anche per i messaggi della stessa raffica. */
  function salta(tr, ora) {
    tr.az0 = tr.az1;  tr.el0 = tr.el1;
    tr.saltaFino = ora + 2 * VIZ_RAFFICA_MS;
  }

  function nuovoDato(tr, az, el, ora) {
    if (!tr.viva) {
      tr.viva = true;
      tr.az0 = tr.az1 = az;  tr.el0 = tr.el1 = el;  tr.t1 = ora;
      return;
    }
    if (az === tr.az1 && el === tr.el1) return;                 // niente di nuovo
    if (ora <= tr.saltaFino) {                                  // appena dopo un travaso: appare
      tr.az0 = tr.az1 = az;  tr.el0 = tr.el1 = el;  tr.t1 = ora;
      return;
    }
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
     occupa `trascinaSuono`, che da' sempre la precedenza alla mano. */
  const motore = () => VIZ.vivo && (adesso() - VIZ.ultimoMsg) < 500 && !trascinaSuono();

  /* CHI COMANDA LA TESTINA
     Prima avevo legato tutto a "il motore si muove", e si chiudeva un
     circolo: se l'interfaccia teneva ferma la sorgente, il motore non si
     muoveva, quindi l'interfaccia continuava a tenerla ferma. L'arbitro
     giusto e' piu' semplice: mentre TRASCINI IL SUONO comandi tu, punto.
     Appena lasci, se il motore si sta muovendo da solo riprende lui.
     Conta solo il gesto sul suono: il pallino nel cerchio (circle.js lo
     segnala con setScrubbing) o i due cursori delle testine. Un clic
     qualunque nel cerchio no: modificare una zona o ruotare la vista 3D
     non deve togliere il comando al motore, altrimenti il pallino si
     fermava sulla posizione manuale finche' durava il gesto. */
  let suiCursori = false;
  const trascinaSuono = () => suiCursori ||
    !!(window.AppBridge && window.AppBridge.isScrubbing && window.AppBridge.isScrubbing());
  function agganciaTrascinamento() {
    const dentro = ev => !!(ev.target && ev.target.closest &&
      ev.target.closest('#az-slider-track, #el-slider-track'));
    document.addEventListener('pointerdown', ev => { if (dentro(ev)) suiCursori = true; }, true);
    ['pointerup', 'pointercancel'].forEach(e =>
      document.addEventListener(e, () => { suiCursori = false; }, true));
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
      }
      if (typeof gapms === 'number') VIZ.gapms = gapms;
      VIZ.azA = azA;  VIZ.elA = elA;
      VIZ.azB = azB;  VIZ.elB = elB;
      const flip = VIZ.conta > 1 && tg !== VIZ.toggle;
      VIZ.toggle = tg;
      VIZ.vivo = true;
      nuovoDato(tracciaA, azA, elA, VIZ.ultimoMsg);
      nuovoDato(tracciaB, azB, elB, VIZ.ultimoMsg);
      if (flip) salta(tg < 0.5 ? tracciaA : tracciaB, VIZ.ultimoMsg);   // la voce nuova appare, non scivola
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
      g.setAttribute('data-viz', '');     // circle.js lo conserva quando ridisegna
      svg.appendChild(g);
    }
    /* NIENTE riordino qui: ci sono due strati, l'impronta e i punti, e
       rimetterli in fondo a turno li farebbe scambiare di posto a ogni
       frame. Quando la vista si ridisegna azzerando innerHTML spariscono
       entrambi e vengono ricreati nell'ordine giusto, impronta prima e
       punti dopo, quindi i punti restano sopra. */
    return g;
  }

  function pallino(g, i, x, y, opacita, raggio, colore) {
    let c = g.childNodes[i];
    if (!c) {
      c = document.createElementNS(NS, 'circle');
      g.appendChild(c);
    }
    /* Nero pieno di norma. Con un colore suo (la maniglia dello stereo)
       prende anche un filo bianco attorno, cosi' si stacca sia dalla carta
       sia dal nero di un'impronta o di un pallino che ha sotto. */
    const tinta = colore || '#0F0E0D';
    if (c.__tinta !== tinta) {
      c.__tinta = tinta;
      c.setAttribute('fill', tinta);
      if (colore) { c.setAttribute('stroke', '#fff'); c.setAttribute('stroke-width', '0.9'); }
      else { c.removeAttribute('stroke'); c.removeAttribute('stroke-width'); }
    }
    /* solo cio' che cambia: vedi la nota in aggiornaBarra (presets.js),
       ogni scrittura nel DOM puo' rimettere il cursore a freccia */
    const r = (raggio || 4.5).toFixed(2), cx = x.toFixed(2), cy = y.toFixed(2), op = String(opacita);
    if (c.__r  !== r)  { c.setAttribute('r', r);         c.__r  = r;  }
    if (c.__cx !== cx) { c.setAttribute('cx', cx);       c.__cx = cx; }
    if (c.__cy !== cy) { c.setAttribute('cy', cy);       c.__cy = cy; }
    if (c.__op !== op) { c.setAttribute('opacity', op);  c.__op = op; }
    if (c.style.display !== '') c.style.display = '';
  }

  // vista piatta: stesse costanti di circle.js (CX 100, CY 100, R 80)
  const puntoPiatto = (az, el) => {
    const r = 80 * Math.cos(el * Math.PI / 180);
    const a = az * Math.PI / 180;
    return { x: 100 + r * Math.sin(a), y: 100 - r * Math.cos(a) };
  };

  /** Differenza fra due azimut per la via breve, in -180..180. */
  function dAz(a, b) { let d = b - a; return d - Math.round(d / 360) * 360; }

  /* Le due viste come proiezioni: dove finiscono il centro e i tre assi
     (x = destra, y = fronte, z = alto). La pianta e' fissa; la 3D ruota,
     quindi si chiede alla vista stessa dove manda tre punti e da li' si
     ricava tutto, senza rifare qui i suoi conti. */
  const VISTA_PIATTA = { ox: 100, oy: 100, xx: 80, xy: 0, yx: 0, yy: -80, zx: 0, zy: 0 };
  function vistaIso(API) {
    const R0 = API.floorRadius ? API.floorRadius() : 1;
    const o = API.worldToScreen(0, 0, 0);
    const x = API.worldToScreen(90, 0, R0), y = API.worldToScreen(0, 0, R0), z = API.worldToScreen(0, 90, R0);
    return { ox: o.x, oy: o.y, xx: x.x - o.x, xy: x.y - o.y,
             yx: y.x - o.x, yy: y.y - o.y, zx: z.x - o.x, zy: z.y - o.y };
  }

  /* Un fotogramma: prima l'impronta, poi (se accesi) i pallini sopra.
     Si disegna solo nella vista che si vede: l'altra e' nascosta, e quando
     torna a schermo si ridisegna da sola al primo fotogramma. */
  function disegnaExtra(sorgenti, punti) {
    const IMPRONTA = window.GloboFootprint;
    const ora = adesso();
    if (IMPRONTA) IMPRONTA.aggiorna(sorgenti, decaySec(), ora);

    const API = window.CircleIsoAPI;
    const in3D = !!(API && API.isActive && API.isActive() && API.worldToScreen);
    const svg = document.getElementById(in3D ? 'nav-circle-iso' : 'nav-circle');
    if (!svg) return;
    if (IMPRONTA) {
      IMPRONTA.disegna(strato(svg, in3D ? 'viz-impronta-iso' : 'viz-impronta'),
                       in3D ? vistaIso(API) : VISTA_PIATTA, soloEmisfero(), ora);
    }
    const g = strato(svg, in3D ? 'viz-extra-iso' : 'viz-extra');
    const R0 = in3D && API.floorRadius ? API.floorRadius() : 1;
    punti.forEach((p, i) => {
      const q = in3D ? API.worldToScreen(p.az, p.el, R0) : puntoPiatto(p.az, p.el);
      pallino(g, i, q.x, q.y, p.op, p.r, p.colore);
    });
    for (let i = punti.length; i < g.childNodes.length; i++)
      if (g.childNodes[i].style.display !== 'none') g.childNodes[i].style.display = 'none';
  }

  /* =======================================================================
     L'IMPRONTA (spread + decay)
     Niente piu' coda e niente piu' sfocatura: la sorgente e' una macchia
     larga quanto lo spread, che lascia un alone lungo quanto il decay.
     La geometria e il disegno stanno in footprint.js; qui si decide solo
     COSA mostrare: dove sono le sorgenti e quanto sono larghe.
     ======================================================================= */
  const decaySec = () => (window.SpreadAPI && window.SpreadAPI.getDecay)
    ? num(window.SpreadAPI.getDecay(), 0) : 0;

  /* Quanto e' larga l'impronta, in gradi di raggio sulla sfera.
     VBAP: sono i gradi dello spread (MDAP), gli stessi mandati al motore.
     Ambisonic: lo spread li' e' l'ordine. La larghezza del lobo a un dato
     ordine e' una STIMA (la formula del max-rE, 137.9/(N+1.51)): a ordine
     7 sono 16 gradi, a ordine 1 sono 55. Sotto l'ordine 1 si allarga fino
     a 180, cioe' tutta la sfera: a ordine 0 resta solo il canale omni. */
  function larghezza() {
    if (spatCorr === 'ambisonics') {
      const N = Math.max(0, Math.min(7, hoaordCorr));
      return N >= 1 ? 137.9 / (N + 1.51) : 55 + (1 - N) * 125;
    }
    const s = (window.SpreadAPI && window.SpreadAPI.getValue) ? num(window.SpreadAPI.getValue(), 0) : 0;
    return s * 0.9;
  }
  /* Lo spread come lo vede chi guarda, 0..100: il cursore, in tutti e due
     gli algoritmi. In ambisonic 0 vuol dire "al Max Order", qualunque sia. */
  function spreadPercento() {
    return (window.SpreadAPI && window.SpreadAPI.getValue) ? num(window.SpreadAPI.getValue(), 0) : 0;
  }
  /* Il pallino pieno. Di norma c'e' solo a spread basso: pieno a 0, poi
     svanisce e resta l'impronta (`solidoFinoA` in footprint.js). Se in
     footprint.js `pallino` e' true c'e' sempre; in ambisonic sparisce
     comunque fra ordine 1 e ordine 0, dove non c'e' una direzione. */
  function opacitaPallino(sempre) {
    if (!sempre) return window.GloboFootprint ? window.GloboFootprint.nucleo(spreadPercento()) : 1;
    return spatCorr === 'ambisonics' ? Math.max(0, Math.min(1, hoaordCorr)) : 1;
  }

  /* In VBAP, quando la sorgente sta sull'equatore il renderer usa il
     calcolo a due dimensioni: lo spread allarga il suono solo lungo
     l'anello, non verso l'alto. L'impronta deve dire la stessa cosa: un
     arco sull'equatore e non una calotta. La soglia e' quella del codebox
     del renderer (`e_thr = 5` gradi, `use2d = abs(el) < e_thr`): se cambia
     la', va cambiata qui. In ambisonic non succede mai: e' sempre sferico. */
  const VBAP_2D_GRADI = 5;
  const sulPiano = el => spatCorr !== 'ambisonics' && Math.abs(el) < VBAP_2D_GRADI;

  /* Sotto l'orizzonte si disegna solo se qualche zona e' in modalita'
     sfera; altrimenti l'impronta viene tagliata all'orizzonte. */
  function soloEmisfero() {
    const cs = window.CircleState;
    if (!cs || !cs.arcs) return true;
    return !cs.arcs.some(a => a.left !== a.right && a.heightMode === 'sphere');
  }

  function mostraViz() {
    const IMPRONTA = window.GloboFootprint;
    const sempre = !IMPRONTA || IMPRONTA.regolazioni.pallino;   // pallino a ogni spread
    const opP = opacitaPallino(sempre);
    const R_PALLINO = IMPRONTA ? IMPRONTA.regolazioni.pallinoMinimo : 4.5;
    /* La maniglia: il pallino piccolo e grigio che segna il punto da
       prendere. In stereo, dove i punti sono due, c'e' sempre. In mono
       compare man mano che il pallino nero svanisce (`quanto` = 1 - opP):
       a spread 0 non c'e', perche' li' il punto da prendere e' il pallino
       nero stesso; quando resta solo l'impronta c'e' lei.
       Va messa per ULTIMA fra i pallini, cosi' resta sopra. */
    const maniglia = (p, k, quanto) => {
      const r = IMPRONTA ? +IMPRONTA.regolazioni.manigliaRaggio || 0 : 0;
      if (r > 0 && quanto > 0.01)
        punti.push({ az: p.az, el: p.el, op: quanto, r: r * k, colore: IMPRONTA.regolazioni.manigliaColore });
    };
    const manigliaMono = !IMPRONTA || IMPRONTA.regolazioni.manigliaMono !== false;
    const th = larghezza();
    const sorgenti = [];        // per l'impronta: [{ id, az, el, th, k }]
    const punti = [];           // i pallini pieni

    if (!motore()) {
      /* Comanda la mano: la sorgente e' dove l'ha messa l'interfaccia. In
         stereo i punti resi sono due anche qui, e l'impronta li mostra. */
      tracciaA.viva = false; tracciaB.viva = false;
      const cs = window.CircleState, CA = window.CircleAPI;
      if (cs && cs.module !== 'diretto' && CA && CA.positionAzEl) {
        const p = CA.positionAzEl();
        const c2 = coppia(p.az, p.el);
        c2.forEach((c, i) => {
          sorgenti.push({ id: 'mano' + i, az: c.az, el: c.el, th: th, k: 1, piano: sulPiano(c.el) });
          /* un pallino per ogni punto reso, sopra la sua impronta. Con
             `pallino: true` invece resta quello nativo dell'interfaccia. */
          if (!sempre && opP > 0.01) punti.push({ az: c.az, el: c.el, op: opP, r: R_PALLINO });
        });
        if (!sempre) {
          if (c2.length > 1) maniglia(p, 1, 1);
          else if (manigliaMono) maniglia(p, 1, 1 - opP);
        }
      }
      nativo(sempre ? opP : 0);
      disegnaExtra(sorgenti, punti);
      return;
    }

    /* Le due voci, ognuna nel punto in cui si trova in QUESTO fotogramma
       lungo la strada fra il penultimo dato e l'ultimo (vedi "il movimento
       fra un dato e l'altro", sopra). A regime la viva sta a 1 e l'altra a
       0, quindi la voce parcheggiata non si vede. */
    const vivaA = VIZ.toggle < 0.5;
    const oraViz = adesso();
    const A = dove(tracciaA, oraViz);
    const B = dove(tracciaB, oraViz);

    /* Il travaso: la voce che se ne va cala fino a sparire, quella nuova
       cresce da zero. Nell'impronta `k` e' quanto la voce e' presente:
       calando si stringe e schiarisce; dove stava resta l'alone, perche'
       le casse ci mettono tutto il decay a spegnersi. */
    let q = (adesso() - VIZ.flipT) / Math.max(1, VIZ.flipDur);
    if (!(q >= 0)) q = 1;
    if (q > 1) q = 1;
    const kViva = q, kAltra = 1 - q;

    /* In stereo i punti resi sono due, ma il CENTRO della coppia e' dove
       sta davvero la sorgente: il pallino del centro e' piu' grande e
       pieno, i due laterali piu' piccoli e sbiaditi. L'impronta invece e'
       una per canale, perche' e' li' che il suono esce davvero. */
    const R_CENTRO = 5.5, R_LATO = 3, OP_LATO = 0.5;
    const metti = (p, k, voce) => {
      if (k <= 0.02) return;             // sotto questa presenza non si vede piu'
      const c = coppia(p.az, p.el);
      c.forEach((x, i) => sorgenti.push({ id: voce + i, az: x.az, el: x.el, th: th, k: k, piano: sulPiano(x.el) }));
      if (!sempre) {
        // un pallino per ogni punto reso; nel travaso si stringe con la voce
        if (opP > 0.01) c.forEach(x => punti.push({ az: x.az, el: x.el, op: opP, r: R_PALLINO * k }));
        if (c.length > 1) maniglia(p, k, 1);
        else if (manigliaMono) maniglia(p, k, 1 - opP);
        return;
      }
      if (c.length < 2) { punti.push({ az: c[0].az, el: c[0].el, op: opP, r: 4.5 * k }); return; }
      punti.push({ az: p.az, el: p.el, op: opP, r: R_CENTRO * k });
      c.forEach(x => punti.push({ az: x.az, el: x.el, op: OP_LATO * opP, r: R_LATO * k }));
    };
    metti(vivaA ? A : B, kViva,  vivaA ? 'A' : 'B');
    metti(vivaA ? B : A, kAltra, vivaA ? 'B' : 'A');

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

    nativo(0);              // il pallino dell'interfaccia si toglie di mezzo
    disegnaExtra(sorgenti, punti);
  }

  /** Il pallino nativo dell'interfaccia (.position-dot). Mentre comanda il
      motore va nascosto: passa per la mappatura sugli archi e per l'easing
      della testina, e non sta ai gradi veri. Va nascosto anche quando il
      pallino e' spento del tutto. Non lo si cerca nel disegno a ogni
      fotogramma (le viste lo ricreano di continuo): si scrive una variabile
      sulla radice, e components.css la applica. */
  let nativoOp = null;
  function nativo(opacita) {
    const v = String(Math.round(opacita * 100) / 100);
    if (v === nativoOp) return;
    nativoOp = v;
    document.documentElement.style.setProperty('--pallino-op', v);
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
    agganciaMotore();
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
    // solo adesso, a stato iniziale mandato: vedi `pronta` in groups.js
    if (window.GloboGroups && window.GloboGroups.pronta) window.GloboGroups.pronta();
    if (!raf) raf = requestAnimationFrame(tick);
    console.log('[max-bridge] attivo' + (inMax ? ' (dentro Max)' : ' (fuori da Max: non manda niente)'));
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
