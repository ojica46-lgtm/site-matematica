---
summary: Unghiuri adiacente, suma măsurilor a două unghiuri adiacente și bisectoarea unui unghi.
---

## Unghiuri adiacente

:::def
Două unghiuri se numesc **adiacente** dacă:
- au **același vârf**;
- au o **latură comună**;
- celelalte două laturi sunt situate **de o parte și de alta** a laturii comune (interioarele lor nu au puncte comune).
:::

:::example
Dacă semidreapta $[OB$ este în interiorul unghiului $\sphericalangle AOC$, atunci $\sphericalangle AOB$ și $\sphericalangle BOC$ sunt adiacente: au vârful $O$ și latura comună $[OB$.
:::

:::note
$\sphericalangle AOB$ și $\sphericalangle AOC$ (cu $[OB$ în interiorul lui $\sphericalangle AOC$) au același vârf și latura comună $[OA$, dar **nu** sunt adiacente: interioarele lor se suprapun.
:::

:::prop
Dacă $\sphericalangle AOB$ și $\sphericalangle BOC$ sunt adiacente, atunci
$$m(\sphericalangle AOC) = m(\sphericalangle AOB) + m(\sphericalangle BOC)$$
(când suma este cel mult $180^\circ$).
:::

:::example
$\sphericalangle AOB$ și $\sphericalangle BOC$ sunt adiacente, $m(\sphericalangle AOB) = 35^\circ$ și $m(\sphericalangle AOC) = 110^\circ$. Află $m(\sphericalangle BOC)$.
???
$m(\sphericalangle BOC) = 110^\circ - 35^\circ = 75^\circ$.
:::

## Bisectoarea unui unghi

:::def
**Bisectoarea** unui unghi este semidreapta cu originea în vârful unghiului, situată în interiorul lui, care formează cu laturile unghiului două unghiuri **congruente**.
:::

:::rule
Dacă $[OM$ este bisectoarea unghiului $\sphericalangle AOB$, atunci
$$m(\sphericalangle AOM) = m(\sphericalangle MOB) = \frac{m(\sphericalangle AOB)}{2}$$
:::

:::example
$[OM$ este bisectoarea unghiului $\sphericalangle AOB$, iar $m(\sphericalangle AOM) = 27^\circ 30'$. Află $m(\sphericalangle AOB)$.
???
$m(\sphericalangle AOB) = 2 \cdot 27^\circ 30' = 54^\circ 60' = 55^\circ$.
:::

:::tip Construcția bisectoarei cu compasul
1. Cu vârful compasului în $O$, trasează un arc care taie laturile în $P$ și $Q$.
2. Cu aceeași deschidere, din $P$ și apoi din $Q$, trasează două arce care se intersectează în $R$ (în interiorul unghiului).
3. Semidreapta $[OR$ este bisectoarea.
:::

## Probleme

:::example
Unghiurile $\sphericalangle AOB$ și $\sphericalangle BOC$ sunt adiacente, cu $m(\sphericalangle AOB) = 50^\circ$ și $m(\sphericalangle BOC) = 70^\circ$. Fie $[OM$ bisectoarea lui $\sphericalangle AOB$ și $[ON$ bisectoarea lui $\sphericalangle BOC$. Află $m(\sphericalangle MON)$.
???
$m(\sphericalangle MOB) = 25^\circ$ și $m(\sphericalangle BON) = 35^\circ$.
Unghiurile $\sphericalangle MOB$ și $\sphericalangle BON$ sunt adiacente, deci $m(\sphericalangle MON) = 25^\circ + 35^\circ = 60^\circ$.
Observă că $60^\circ$ este jumătate din $m(\sphericalangle AOC) = 120^\circ$.
:::

:::prop
Unghiul format de bisectoarele a două unghiuri adiacente are măsura egală cu **jumătate** din suma măsurilor celor două unghiuri.
:::
