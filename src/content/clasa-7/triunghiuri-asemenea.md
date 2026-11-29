---
summary: Triunghiuri asemenea, raportul de asemănare, teorema fundamentală a asemănării și raportul perimetrelor și al ariilor.
---

## Triunghiuri asemenea

:::def
Triunghiurile $ABC$ și $A'B'C'$ sunt **asemenea** dacă au unghiurile respectiv congruente și laturile omoloage proporționale:
$$\sphericalangle A \equiv \sphericalangle A',\ \sphericalangle B \equiv \sphericalangle B',\ \sphericalangle C \equiv \sphericalangle C' \quad \text{și} \quad \frac{AB}{A'B'} = \frac{BC}{B'C'} = \frac{CA}{C'A'} = k$$
Scriem $\triangle ABC \sim \triangle A'B'C'$. Numărul $k$ se numește **raport de asemănare**.
:::

:::note
Ordinea vârfurilor contează, ca la congruență. Triunghiurile congruente sunt asemenea cu raportul $k = 1$.
:::

## Teorema fundamentală a asemănării

:::prop
O paralelă dusă la una dintre laturile unui triunghi formează cu celelalte două laturi (sau cu prelungirile lor) un triunghi **asemenea** cu cel dat:
$$DE \parallel BC,\ D \in AB,\ E \in AC \implies \triangle ADE \sim \triangle ABC$$
$$\frac{AD}{AB} = \frac{AE}{AC} = \frac{DE}{BC}$$
:::

:::example
În $\triangle ABC$, $D \in [AB]$, $E \in [AC]$, $DE \parallel BC$, $AD = 4$ cm, $AB = 10$ cm, $BC = 15$ cm. Află $DE$.
???
$\triangle ADE \sim \triangle ABC$, deci $\dfrac{DE}{BC} = \dfrac{AD}{AB} = \dfrac{4}{10}$.
$DE = \dfrac{4 \cdot 15}{10} = 6$ cm.
:::

:::tip Diferența față de Thales
Teorema lui Thales leagă doar segmentele de pe laturile tăiate ($\dfrac{AD}{DB} = \dfrac{AE}{EC}$). Teorema fundamentală a asemănării adaugă și paralela: $\dfrac{DE}{BC}$, dar raportul se face cu **laturile întregi** $AB$, $AC$, nu cu $DB$, $EC$.
:::

## Perimetre și arii

:::prop
Dacă $\triangle ABC \sim \triangle A'B'C'$ cu raportul $k$:
- raportul perimetrelor este $k$: $\;\dfrac{P}{P'} = k$;
- raportul înălțimilor (medianelor, bisectoarelor) omoloage este $k$;
- raportul ariilor este $k^2$: $\;\dfrac{\mathcal{A}}{\mathcal{A}'} = k^2$.
:::

:::example
Două triunghiuri asemenea au raportul de asemănare $\dfrac{2}{3}$, iar aria celui mic este $20\ \text{cm}^2$. Află aria celui mare.
???
$\dfrac{20}{\mathcal{A}'} = \left(\dfrac{2}{3}\right)^2 = \dfrac{4}{9}$, deci $\mathcal{A}' = \dfrac{20 \cdot 9}{4} = 45\ \text{cm}^2$.
:::

:::note
Dacă dublezi laturile unui triunghi, perimetrul se dublează, dar aria **se înmulțește cu 4**.
:::
