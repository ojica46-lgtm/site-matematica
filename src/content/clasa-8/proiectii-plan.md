---
summary: Proiecția unui punct, a unui segment și a unei drepte pe un plan, unghiul dintre o dreaptă și un plan și teorema celor trei perpendiculare.
---

## Proiecții pe un plan

:::def
- **Proiecția unui punct** $A$ pe planul $\alpha$ este piciorul perpendicularei din $A$ pe $\alpha$.
- **Proiecția unui segment** (a unei drepte) pe $\alpha$ se obține proiectând toate punctele lui. Proiecția unei drepte neperpendiculare pe plan este o dreaptă; proiecția unei drepte perpendiculare pe plan este un punct.
:::

:::rule
Pentru a proiecta un segment $[AB]$, proiectăm capetele: dacă $A'$ și $B'$ sunt proiecțiile lui $A$ și $B$, atunci proiecția lui $[AB]$ este $[A'B']$. Dacă $B \in \alpha$, proiecția lui $B$ este chiar $B$.
:::

:::prop
Lungimea proiecției unui segment este cel mult egală cu lungimea segmentului: $A'B' \le AB$.
:::

## Unghiul dintre o dreaptă și un plan

:::def
**Unghiul dintre o dreaptă și un plan** (dreapta neperpendiculară pe plan) este unghiul dintre dreaptă și **proiecția** ei pe plan.
- Dacă dreapta este perpendiculară pe plan, unghiul are $90^\circ$.
- Dacă dreapta este paralelă cu planul sau inclusă în el, unghiul are $0^\circ$.
:::

:::example
În cubul $ABCDA'B'C'D'$ cu muchia $a$, află tangenta unghiului dintre diagonala $A'C$ și planul bazei $(ABC)$.
???
Proiecția lui $A'$ pe $(ABC)$ este $A$, iar $C$ este în plan. Proiecția lui $A'C$ este $AC$, deci unghiul cerut este $\sphericalangle A'CA$.
În triunghiul dreptunghic $A'AC$: $AA' = a$, $AC = a\sqrt{2}$.
$\text{tg}\,\sphericalangle A'CA = \dfrac{a}{a\sqrt{2}} = \dfrac{\sqrt{2}}{2}$.
:::

## Teorema celor trei perpendiculare

:::prop Teorema celor trei perpendiculare (T3⊥)
Dacă $AO \perp \alpha$, $O \in \alpha$, iar din $O$ ducem $OM \perp d$, unde $d \subset \alpha$ și $M \in d$, atunci $AM \perp d$.
:::

:::tip Cum o folosești
T3⊥ ajută la aflarea distanței de la un punct $A$ (din afara planului) la o dreaptă $d$ din plan: duci perpendiculara din $A$ pe plan (piciorul $O$), apoi perpendiculara din $O$ pe $d$ (piciorul $M$). Distanța cerută este $AM$, calculată cu Pitagora în triunghiul dreptunghic $AOM$.
:::

:::example
Pe planul pătratului $ABCD$ cu latura 6 cm se ridică perpendiculara $AP$, cu $AP = 8$ cm. Află distanța de la $P$ la dreapta $BC$.
???
$PA \perp (ABC)$, $AB \perp BC$, cu $AB, BC \subset (ABC)$. Din T3⊥, $PB \perp BC$, deci $d(P, BC) = PB$.
$PB = \sqrt{PA^2 + AB^2} = \sqrt{64 + 36} = 10$ cm.
:::

:::example
Piramida patrulateră regulată $VABCD$ are înălțimea $VO = 4$ cm și latura bazei 6 cm. Află apotema piramidei.
???
Fie $M$ mijlocul lui $[BC]$. $VO \perp (ABC)$ și $OM \perp BC$, deci (T3⊥) $VM \perp BC$: $VM$ este apotema.
$OM = 3$ cm (apotema bazei), iar $VM = \sqrt{16 + 9} = 5$ cm.
:::

:::prop Reciproce
Există și reciproce ale teoremei: de exemplu, dacă $AO \perp \alpha$ și $AM \perp d$ (cu $M \in d \subset \alpha$), atunci $OM \perp d$.
:::
