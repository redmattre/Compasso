# Problemi noti

Quello che sappiamo già di questa beta. Se trovi qualcosa che non è qui,
[segnalalo](../feedback.md).

## Audio

**L'uscita 64 è muta.** Il motore è esportato con uno strumento (RNBO 1.3.5)
che fa passare solo le prime 63 uscite del renderer. Un altoparlante
sull'uscita 64 non suona, e al 7° ordine il segnale ambiX manca dell'ultimo
canale (fino al 6° ordine, 49 canali, il segnale è completo). In attesa di una
correzione da parte di chi sviluppa lo strumento.

**Interpolation Factor usa solo valori interi.** 1.5 si comporta come 1, 2.7
come 2.

**Il sub non ha filtro.** È una copia a banda intera dell'ingresso, sommata
all'uscita scelta. Filtralo dopo il plugin o nel subwoofer.

**La distanza degli altoparlanti non cambia il suono.** Serve per il disegno
ed è salvata nei file, ma tutti gli altoparlanti sono trattati come
equidistanti.

**L'Interpolation Time si perde dopo un movimento.** Perimetro e Aleatorio
impostano da soli il tempo del travaso mentre suonano, e l'interfaccia
rimanda l'Interpolation Time solo quando lo cambi. Dopo che un movimento ha
suonato, i salti a mano usano l'ultimo tempo impostato dal movimento. Tocca
l'impostazione per ripristinarlo.

**Il suono può saltare quando fermi un movimento.** Quando il trasporto si
ferma, le testine ripartono dall'ultima posizione del movimento, ma in alcuni
casi la leggono in modo diverso: Perimetro con vuoti fra le zone o con Tilt,
Aleatorio con pesi delle zone diversi dalle loro larghezze (anche pesi uguali
su zone di larghezza diversa) o con Distributed. In verifica.

**VBAP sull'orizzonte ha bisogno degli altoparlanti dell'anello.** Entro 5°
dall'orizzonte VBAP usa solo gli altoparlanti dell'anello del subset scelto.
Con un subset che non ne ha (per esempio solo la cupola) un suono
sull'orizzonte tace o resta fermo. Succede con la zona di partenza ed
Elevation a 0.

**Lock on Speaker resta acceso dopo lo stop**, se Aleatorio è il movimento
scelto: trascinando il suono a mano, si aggancia agli altoparlanti.

**Rate a 0.** Un Rate di 0 ms fa smettere di funzionare bene il movimento:
tieni almeno qualche millisecondo.

## Interfaccia

**Preset Interpolation Time non è collegato.** I morph fra preset durano
sempre 800 ms.

**Trascinare il suono mentre un movimento suona.** Il pallino segue il
mouse, ma il suono continua a seguire il movimento: il controllo a mano
funziona solo a trasporto fermo.

**Ordine delle zone: disegno e suono possono non coincidere.** Il motore
concatena le zone nell'ordine del loro numero, l'interfaccia in senso orario a
partire da 0°. Se i numeri delle zone non sono in senso orario, o una zona
attraversa il davanti (0°), la testina A e il pallino possono non
corrispondere a quello che senti. Tieni i numeri delle zone in senso orario.

**Larghezza stereo: disegno e suono possono differire.** Il motore calcola la
larghezza della coppia Stereo small/large solo dagli altoparlanti dell'anello
(entro 5° dall'orizzonte), il disegno da tutti gli altoparlanti del subset.
Su impianti con altoparlanti in alto la larghezza disegnata può non essere
quella che senti.

**Un morph può sovrapporre le zone.** Le modifiche dirette non lasciano mai
sovrapporre le zone; un morph fra due preset non lo controlla.

**Rate è un tempo, non una velocità.** La scritta dice *Rate*, ma un valore
più grande vuol dire un movimento più lento. L'unità è scritta una volta sola
(`200–1.0 s` vuol dire da 200 ms a 1.0 s).

**Lo Spread non ha un valore numerico.** Il suo valore si legge solo dalla
forma sul cerchio.

**Max Order non diventa grigio con il decoder interno**, dove non ha effetto.

**Elevation LFO ed Elevation.** Quando l'LFO è acceso, il cursore
**Elevation** è ignorato ma non diventa grigio.

**Le scritte della testina H.** Le etichette 0°/90° accanto al cursore H fanno
pensare a gradi assoluti; il cursore in realtà imposta l'altezza dentro la
fascia della zona corrente.

**Altoparlanti in 2D.** La vista 2D disegna solo gli altoparlanti fra 0° e 5°
di elevazione; gli altri si vedono nella vista 3D.

**Le zone si spengono solo con i pulsanti delle zone**, che di partenza sono
nascosti (triangolo sul bordo inferiore del cerchio).

**Lingue mescolate.** Le etichette dei controlli sono in inglese, mentre
diversi suggerimenti e messaggi sono in italiano (i messaggi delle schede Rig
e Network, la pagina *Generali* della scheda Audio). Il suggerimento del
moltiplicatore di velocità (*Mockup (non collegato)*) è superato: il
controllo funziona.

**L'etichetta dell'istanza riporta sempre #1.**

**La larghezza delle colonne della scheda Rig** non viene ricordata quando si
riapre la finestra.

## Progetto e automazione

**Alla riapertura della finestra l'interfaccia vince sull'automazione.** Se
l'automazione ha cambiato un parametro mentre la finestra era chiusa,
riaprendola l'interfaccia manda di nuovo il valore che ricorda.

**La DAW vede tutti i parametri del motore**, compresi altoparlanti e subset,
che non vanno automatizzati.

**Un morph non avanza mentre la finestra è chiusa.**

**Un'istanza mai aperta**, in un progetto dove nessuno ha modificato
l'impianto, suona sull'impianto predefinito del motore. Apri una volta la sua
finestra, o modifica l'impianto in una qualunque istanza.

## Piattaforme

**Windows** è compilato automaticamente ma è stato provato pochissimo.
**DAW diverse da REAPER** sono state provate pochissimo.
