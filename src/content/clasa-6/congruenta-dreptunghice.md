---
summary: Criteriile de congruență a triunghiurilor dreptunghice, catetă-catetă, catetă-unghi, ipotenuză-unghi și ipotenuză-catetă.
---

## De ce criterii speciale

Două triunghiuri dreptunghice au deja o pereche de unghiuri congruente: unghiurile drepte. De aceea sunt suficiente **două** elemente potrivite pentru a stabili congruența.

În cele ce urmează, $\triangle ABC$ și $\triangle A'B'C'$ sunt dreptunghice în $A$, respectiv $A'$.

## Cele patru criterii

:::prop Catetă-catetă (C.C.)
Dacă două triunghiuri dreptunghice au **catetele** respectiv congruente, atunci ele sunt congruente.
:::

:::prop Catetă-unghi (C.U.)
Dacă două triunghiuri dreptunghice au **câte o catetă și unghiul ascuțit alăturat ei** (sau opus ei) respectiv congruente, atunci ele sunt congruente.
:::

:::prop Ipotenuză-unghi (I.U.)
Dacă două triunghiuri dreptunghice au **ipotenuzele** congruente și **câte un unghi ascuțit** congruent, atunci ele sunt congruente.
:::

:::prop Ipotenuză-catetă (I.C.)
Dacă două triunghiuri dreptunghice au **ipotenuzele** congruente și **câte o catetă** congruentă, atunci ele sunt congruente.
:::

:::tip Legătura cu criteriile generale
C.C. este de fapt LUL (unghiul drept este cuprins între catete). C.U. cu unghiul alăturat este ULU. I.U. se reduce la ULU, deoarece și celălalt unghi ascuțit este congruent (complementul aceluiași unghi). I.C. este singurul criteriu cu adevărat nou.
:::

## Aplicare

:::example
Punctul $M$ este pe bisectoarea unghiului $\sphericalangle xOy$. Fie $A$ și $B$ picioarele perpendicularelor din $M$ pe $Ox$, respectiv $Oy$. Arată că $MA = MB$.
???
Triunghiurile $MAO$ și $MBO$ sunt dreptunghice în $A$, respectiv $B$.
- $[OM]$ este ipotenuză comună;
- $\sphericalangle AOM \equiv \sphericalangle BOM$ ($[OM$ este bisectoare).

Din I.U. rezultă $\triangle MAO \equiv \triangle MBO$, deci $[MA] \equiv [MB]$.
:::

:::prop Proprietatea bisectoarei
Orice punct de pe bisectoarea unui unghi este **egal depărtat** de laturile unghiului. (Reciproc, un punct din interiorul unghiului egal depărtat de laturi se află pe bisectoare.)
:::

:::example
În triunghiul isoscel $ABC$ cu $AB = AC$, fie $D$ piciorul perpendicularei din $A$ pe $BC$. Arată că $D$ este mijlocul lui $[BC]$.
???
$\triangle ADB$ și $\triangle ADC$ sunt dreptunghice în $D$.
- $[AB] \equiv [AC]$ (ipotenuze, din ipoteză);
- $[AD]$ este catetă comună.

Din I.C. rezultă $\triangle ADB \equiv \triangle ADC$, deci $[BD] \equiv [DC]$.
:::
