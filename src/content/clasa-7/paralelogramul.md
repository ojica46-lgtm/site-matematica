---
summary: Definiția paralelogramului, proprietățile laturilor, unghiurilor și diagonalelor și condițiile prin care arătăm că un patrulater este paralelogram.
---

## Definiție

:::def
**Paralelogramul** este patrulaterul convex care are laturile opuse **paralele** două câte două: $AB \parallel CD$ și $AD \parallel BC$.
:::

## Proprietăți

:::prop Într-un paralelogram ABCD
- laturile opuse sunt **congruente**: $AB = CD$, $AD = BC$;
- unghiurile opuse sunt **congruente**: $\sphericalangle A \equiv \sphericalangle C$, $\sphericalangle B \equiv \sphericalangle D$;
- două unghiuri consecutive sunt **suplementare**: $m(\sphericalangle A) + m(\sphericalangle B) = 180^\circ$;
- diagonalele **se înjumătățesc**: au același mijloc $O$, adică $OA = OC$ și $OB = OD$.
:::

:::note
Diagonalele unui paralelogram **nu** sunt, în general, congruente și nici perpendiculare. Acestea sunt proprietăți ale dreptunghiului, respectiv ale rombului.
:::

:::example
În paralelogramul $ABCD$, $m(\sphericalangle A) = 65^\circ$. Află celelalte unghiuri.
???
$m(\sphericalangle C) = 65^\circ$ (opus), $m(\sphericalangle B) = m(\sphericalangle D) = 180^\circ - 65^\circ = 115^\circ$.
:::

:::example
Perimetrul paralelogramului $ABCD$ este 40 cm, iar $AB = 12$ cm. Află $BC$.
???
$P = 2(AB + BC) = 40$, deci $AB + BC = 20$ și $BC = 8$ cm.
:::

## Cum arătăm că un patrulater este paralelogram

:::prop Condiții suficiente
Un patrulater convex este paralelogram dacă îndeplinește **una** dintre condițiile:
1. laturile opuse sunt paralele două câte două (definiția);
2. laturile opuse sunt congruente două câte două;
3. **două laturi opuse sunt paralele și congruente**;
4. unghiurile opuse sunt congruente două câte două;
5. diagonalele au același mijloc.
:::

:::example
Punctul $O$ este mijlocul segmentelor $[AC]$ și $[BD]$ (care nu sunt pe aceeași dreaptă). Ce fel de patrulater este $ABCD$?
???
Diagonalele $[AC]$ și $[BD]$ au același mijloc, deci $ABCD$ este **paralelogram** (condiția 5).
:::

:::example
În triunghiul $ABC$, $M$ este mijlocul lui $[BC]$. Pe semidreapta $[AM$ se ia punctul $D$ astfel încât $M$ să fie mijlocul lui $[AD]$. Arată că $ABDC$ este paralelogram.
???
Segmentele $[AD]$ și $[BC]$ au același mijloc $M$. Ele sunt diagonalele patrulaterului $ABDC$, deci acesta este paralelogram.
:::

:::tip
Condiția 3 este foarte utilă: e suficient să arăți că **o singură pereche** de laturi opuse este și paralelă, și congruentă.
:::
