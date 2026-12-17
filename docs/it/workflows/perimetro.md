# Rotazioni con Perimetro

**Perimetro** fa girare il suono attorno all'ascoltatore a velocità costante.
Con le zone, la stessa rotazione diventa un insieme di archi; con il Tilt e
l'LFO esce dal piano orizzontale.

## Una rotazione semplice

1. Scegli **Perimetro** nella barra superiore.
2. Imposta il **Rate** al tempo di un giro completo: 4 s danno una rotazione
   lenta, 250 ms una veloce.
3. Scegli la **Direction**: **Clk** orario, **AntiClk** antiorario.
4. Premi **Play**.

Il **moltiplicatore di velocità** (1.00x) accelera o rallenta la rotazione
senza toccare il Rate: utile per suonare dal vivo un cambio di velocità.

## Archi invece di un cerchio intero

Crea due o più zone con dei vuoti fra loro (vedi
[Il cerchio](../interface/circle.md#zone)). La rotazione mantiene la sua
velocità: dentro una zona il suono si muove con continuità; a un vuoto
**salta** all'inizio della zona successiva e lì aspetta che la rotazione la
raggiunga. Il salto è una dissolvenza che dura quanto la rotazione
impiegherebbe ad attraversare il vuoto: un vuoto largo dà un travaso lungo e
morbido, uno stretto un cambio rapido.

Un giro dura sempre il tempo di Rate, vuoti compresi: mentre la rotazione
attraversa un vuoto, il suono aspetta già all'inizio della zona successiva.

## Altezza

- **Elevation** (da 0 a 1) alza la rotazione dentro la fascia di altezza delle
  zone: 0 = fondo della fascia, 1 = cima. Con la zona di partenza (da 0° a
  90°), 0.5 vuol dire un anello a 45°.
- Ogni zona ha la sua fascia, quindi una rotazione che attraversa due zone con
  fasce diverse cambia altezza passando dall'una all'altra.

## Tilt: ruotare su un piano inclinato

Il **Tilt** inclina il cerchio attorno all'asse davanti–dietro. A 90° il suono
va davanti, sopra, dietro, sotto: un giro verticale.

Perché il Tilt funzioni le zone devono avere spazio in altezza: rendi ampia la
loro fascia (da 0° a 90°) e, se l'impianto ha altoparlanti sotto l'altezza
delle orecchie, passale in **sfera** (da −90° a 90°). Una zona con una fascia
sottile viene attraversata solo in due punti.

## Animare l'altezza: l'Elevation LFO

Apri **Elevation LFO**, porta **Enable** su **On**:

- **LFO Freq** imposta la velocità del movimento in altezza (indipendente dal
  Rate);
- **LFO Wave**: **Sine** per un su e giù morbido, **Up** o **Down** per una
  spirale che riparte dal basso o dall'alto, **Bin** per saltare fra due
  altezze;
- **LFO Depth** imposta quanto sale, partendo sempre dal fondo della fascia.

Insieme a una rotazione lenta, una sinusoide lenta sull'altezza dà una
spirale.

## Idee

- Tre zone strette a 0°, 120° e 240° con un **Rate** di circa 1 s: la rotazione
  diventa un salto ritmico fra tre punti, con dissolvenze lunghe quanto i
  vuoti.
- Un arco breve davanti e uno breve dietro: il suono spazza il davanti, salta
  dietro, spazza il dietro.
- **Decay** lungo con una rotazione veloce: il suono lascia una scia attorno
  alla sala.
