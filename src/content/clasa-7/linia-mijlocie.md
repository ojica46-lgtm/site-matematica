---
summary: Linia mijlocie în triunghi și în trapez, proprietățile ei și centrul de greutate al unui triunghi.
---

## Linia mijlocie în triunghi

:::def
Segmentul care unește mijloacele a două laturi ale unui triunghi se numește **linie mijlocie**.
:::

:::prop
Linia mijlocie a unui triunghi este **paralelă** cu a treia latură și are lungimea egală cu **jumătate** din lungimea acesteia:
$$M \text{ mijlocul lui } [AB],\ N \text{ mijlocul lui } [AC] \implies MN \parallel BC,\ MN = \frac{BC}{2}$$
:::

:::example
Un triunghi are laturile de 8 cm, 10 cm și 12 cm. Află perimetrul triunghiului format de liniile lui mijlocii.
???
Liniile mijlocii au 4 cm, 5 cm și 6 cm, deci perimetrul este 15 cm (jumătate din perimetrul triunghiului inițial).
:::

:::prop Reciproca
Paralela dusă prin mijlocul unei laturi a triunghiului la o altă latură trece prin **mijlocul** celei de-a treia laturi.
:::

:::tip
Cele trei linii mijlocii împart triunghiul în **patru triunghiuri congruente**, fiecare cu aria egală cu un sfert din aria triunghiului.
:::

## Linia mijlocie în trapez

:::def
Segmentul care unește mijloacele laturilor neparalele ale unui trapez se numește **linia mijlocie** a trapezului.
:::

:::prop
Linia mijlocie a trapezului este **paralelă cu bazele** și are lungimea egală cu **semisuma** bazelor:
$$MN = \frac{B + b}{2}$$
:::

:::prop
Segmentul determinat pe linia mijlocie de diagonalele trapezului are lungimea egală cu **semidiferența** bazelor: $\dfrac{B - b}{2}$.
:::

:::example
Un trapez are bazele de 18 cm și 10 cm. Află lungimea liniei mijlocii și a segmentului determinat de diagonale pe ea.
???
Linia mijlocie: $\dfrac{18 + 10}{2} = 14$ cm. Segmentul dintre diagonale: $\dfrac{18 - 10}{2} = 4$ cm.
:::

:::tip
Aria trapezului se poate scrie și ca $\mathcal{A} = \text{linia mijlocie} \cdot h$.
:::

## Centrul de greutate

:::prop
Medianele unui triunghi sunt concurente în punctul $G$, numit **centrul de greutate**, situat pe fiecare mediană la două treimi de vârf și o treime de bază:
$$AG = \frac{2}{3}AM,\quad GM = \frac{1}{3}AM,\quad AG = 2 \cdot GM$$
:::

:::tip De ce?
Fie $M$, $N$ mijloacele lui $[BC]$, $[AC]$ și $G = AM \cap BN$. Dacă $P$, $Q$ sunt mijloacele lui $[AG]$, $[BG]$, atunci $MN$ și $PQ$ sunt linii mijlocii (în $\triangle ABC$, respectiv $\triangle ABG$), deci $MN \parallel PQ$ și $MN = PQ = \dfrac{AB}{2}$. Patrulaterul $PQMN$ este paralelogram, iar diagonalele lui se înjumătățesc: $PG = GM$. Cum $AP = PG$, rezultă $AG = 2 \cdot GM$.
:::

:::example
În $\triangle ABC$, $G$ este centrul de greutate și $GM = 3$ cm, unde $[AM]$ este mediană. Află $AM$.
???
$AM = 3 \cdot GM = 9$ cm.
:::
