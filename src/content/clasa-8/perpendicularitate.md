---
summary: Dreaptă perpendiculară pe un plan, criteriul de perpendicularitate, distanța de la un punct la un plan, înălțimea piramidei și distanța dintre plane paralele.
---

## Dreaptă perpendiculară pe un plan

:::def
O dreaptă este **perpendiculară pe un plan** dacă este perpendiculară pe **orice** dreaptă din acel plan. Scriem $d \perp \alpha$.
:::

:::prop Criteriul de perpendicularitate
Dacă o dreaptă este perpendiculară pe **două drepte concurente** dintr-un plan, atunci ea este perpendiculară pe plan.
:::

:::note
Nu este suficient ca dreapta să fie perpendiculară pe o singură dreaptă din plan, nici pe două drepte paralele din plan.
:::

:::example
În cubul $ABCDA'B'C'D'$, arată că $AA' \perp (ABC)$.
???
$AA' \perp AB$ (fața $ABB'A'$ este pătrat) și $AA' \perp AD$ (fața $ADD'A'$ este pătrat). $AB$ și $AD$ sunt concurente și incluse în $(ABC)$, deci $AA' \perp (ABC)$.
:::

:::prop
- Printr-un punct dat trece o singură dreaptă perpendiculară pe un plan dat.
- Două drepte perpendiculare pe același plan sunt paralele.
- Dacă $d \perp \alpha$ și $d \parallel d'$, atunci $d' \perp \alpha$.
:::

## Distanța de la un punct la un plan

:::def
Fie $A$ un punct exterior planului $\alpha$ și $A'$ piciorul perpendicularei din $A$ pe $\alpha$. Lungimea segmentului $[AA']$ este **distanța de la punctul $A$ la planul $\alpha$**: $d(A, \alpha) = AA'$.
:::

:::prop
Segmentul perpendicular $[AA']$ este cel mai scurt dintre segmentele care unesc $A$ cu puncte ale planului $\alpha$.
:::

## Înălțimea piramidei

:::rule
Înălțimea piramidei este distanța de la vârf la planul bazei. La **piramida regulată**, piciorul înălțimii este **centrul bazei**:
- baza triunghi echilateral: centrul de greutate (intersecția medianelor);
- baza pătrat: intersecția diagonalelor;
- baza hexagon regulat: centrul cercului circumscris.
:::

:::example
O piramidă patrulateră regulată $VABCD$ are latura bazei $AB = 6$ cm și muchia laterală $VA = 5\sqrt{2}$ cm. Află înălțimea $VO$.
???
$O$ este centrul pătratului: $AO = \dfrac{AC}{2} = \dfrac{6\sqrt{2}}{2} = 3\sqrt{2}$ cm.
$VO \perp (ABC)$, deci $VO \perp AO$. În triunghiul dreptunghic $VOA$: $VO = \sqrt{50 - 18} = \sqrt{32} = 4\sqrt{2}$ cm.
:::

## Distanța dintre două plane paralele

:::def
Distanța dintre două plane paralele este distanța de la un punct oarecare al unuia la celălalt plan (este aceeași pentru orice punct).
:::

:::example
Distanța dintre bazele unei prisme drepte este egală cu lungimea muchiei laterale, adică înălțimea prismei.
:::

## Distanța de la un punct la o dreaptă în spațiu

:::tip
Distanța de la un punct $P$ la o dreaptă $d$ este lungimea perpendicularei din $P$ pe $d$, calculată în planul determinat de $P$ și $d$. De multe ori ajută teorema celor trei perpendiculare (lecția următoare).
:::
