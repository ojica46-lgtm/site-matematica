---
summary: Triunghiuri congruente, elemente omoloage și criteriile de congruență LUL, ULU și LLL.
---

## Triunghiuri congruente

:::def
Triunghiurile $ABC$ și $A'B'C'$ sunt **congruente** dacă au laturile și unghiurile respectiv congruente:
$$[AB] \equiv [A'B'],\ [BC] \equiv [B'C'],\ [CA] \equiv [C'A'],\ \sphericalangle A \equiv \sphericalangle A',\ \sphericalangle B \equiv \sphericalangle B',\ \sphericalangle C \equiv \sphericalangle C'$$
Scriem $\triangle ABC \equiv \triangle A'B'C'$.
:::

:::note
Ordinea literelor contează! $\triangle ABC \equiv \triangle A'B'C'$ înseamnă că $A$ corespunde lui $A'$, $B$ lui $B'$, $C$ lui $C'$. Elementele care se corespund se numesc **omoloage**.
:::

:::rule
În două triunghiuri congruente, **laturile omoloage se opun unghiurilor omoloage**.
:::

Nu trebuie să verificăm toate cele 6 congruențe: sunt suficiente trei elemente potrivit alese. Acestea sunt **criteriile de congruență**.

## Criteriul LUL (latură-unghi-latură)

:::prop
Dacă două triunghiuri au **două laturi** și **unghiul cuprins între ele** respectiv congruente, atunci triunghiurile sunt congruente.
:::

:::example
$AB = A'B' = 5$ cm, $AC = A'C' = 7$ cm și $m(\sphericalangle A) = m(\sphericalangle A') = 40^\circ$. Atunci $\triangle ABC \equiv \triangle A'B'C'$ (LUL).
:::

## Criteriul ULU (unghi-latură-unghi)

:::prop
Dacă două triunghiuri au **o latură** și **cele două unghiuri alăturate ei** respectiv congruente, atunci triunghiurile sunt congruente.
:::

## Criteriul LLL (latură-latură-latură)

:::prop
Dacă două triunghiuri au **toate cele trei laturi** respectiv congruente, atunci triunghiurile sunt congruente.
:::

:::note
**Nu** există un criteriu „LLU” general: două laturi și un unghi care **nu** este cuprins între ele nu garantează congruența. Nici „UUU”: triunghiurile cu aceleași unghiuri pot avea mărimi diferite.
:::

## Aplicare

:::example
Segmentele $[AB]$ și $[CD]$ se intersectează în $O$, mijlocul fiecăruia. Arată că $\triangle AOC \equiv \triangle BOD$.
???
- $[OA] \equiv [OB]$ ($O$ este mijlocul lui $[AB]$);
- $\sphericalangle AOC \equiv \sphericalangle BOD$ (unghiuri opuse la vârf);
- $[OC] \equiv [OD]$ ($O$ este mijlocul lui $[CD]$).

Din LUL rezultă $\triangle AOC \equiv \triangle BOD$.
:::

:::example
În patrulaterul $ABCD$ avem $AB = CD$ și $BC = DA$. Arată că $\triangle ABC \equiv \triangle CDA$.
???
- $[AB] \equiv [CD]$ (ipoteză);
- $[BC] \equiv [DA]$ (ipoteză);
- $[AC] \equiv [CA]$ (latură comună).

Din LLL rezultă $\triangle ABC \equiv \triangle CDA$.
:::

:::tip Cum scrii o demonstrație
Pentru fiecare congruență scrie și **motivul**: ipoteza, latură comună, unghiuri opuse la vârf, unghiuri alterne interne etc. La final numește criteriul folosit.
:::
