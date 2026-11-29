---
summary: Puncte, drepte și plane în spațiu, axiomele de determinare a planului și pozițiile relative ale dreptelor și planelor.
---

## Noțiunile de bază

În spațiu lucrăm cu **puncte** (notate $A, B, \ldots$), **drepte** ($a, b, AB, \ldots$) și **plane** (notate cu litere grecești $\alpha, \beta, \gamma$ sau prin trei puncte ale lor, $(ABC)$). Un plan se desenează de obicei ca un paralelogram.

:::prop Axiome
- Prin două puncte distincte trece o dreaptă și numai una.
- Prin trei puncte necoliniare trece un plan și numai unul.
- Dacă două puncte distincte ale unei drepte aparțin unui plan, atunci întreaga dreaptă este inclusă în plan.
- Dacă două plane distincte au un punct comun, atunci intersecția lor este o dreaptă.
- Există patru puncte care nu sunt în același plan (puncte necoplanare).
:::

## Determinarea planului

:::rule Un plan este determinat de:
1. trei puncte necoliniare;
2. o dreaptă și un punct exterior ei;
3. două drepte concurente;
4. două drepte paralele.
:::

:::example
Câte plane determină patru puncte necoplanare $A, B, C, D$?
???
Oricare trei dintre ele sunt necoliniare și determină un plan: $(ABC)$, $(ABD)$, $(ACD)$, $(BCD)$. Sunt 4 plane (fețele unui tetraedru).
:::

## Pozițiile relative a două drepte

:::rule
- **concurente**: au un singur punct comun (sunt coplanare);
- **paralele**: sunt coplanare și nu au puncte comune;
- **necoplanare**: nu există un plan care să le conțină pe amândouă (nu au puncte comune și nu sunt paralele);
- **confundate**: coincid.
:::

:::example
În cubul $ABCDA'B'C'D'$, dreptele $AB$ și $CC'$ sunt necoplanare, $AB$ și $D'C'$ sunt paralele, iar $AB$ și $BB'$ sunt concurente.
:::

:::note
În plan, două drepte fără puncte comune sunt neapărat paralele. În spațiu mai există o posibilitate: dreptele **necoplanare**.
:::

## Pozițiile unei drepte față de un plan

:::rule
- **dreapta este inclusă în plan** ($d \subset \alpha$): toate punctele ei sunt în plan;
- **dreapta este secantă planului** ($d \cap \alpha = \{P\}$): au un singur punct comun;
- **dreapta este paralelă cu planul** ($d \parallel \alpha$): nu au puncte comune.
:::

## Pozițiile relative a două plane

:::rule
- **plane secante**: se intersectează după o dreaptă;
- **plane paralele** ($\alpha \parallel \beta$): nu au puncte comune;
- **plane confundate**.
:::

:::example
În paralelipipedul dreptunghic $ABCDA'B'C'D'$, planele $(ABC)$ și $(A'B'C')$ sunt paralele, iar planele $(ABC)$ și $(ABB')$ sunt secante, cu dreapta comună $AB$.
:::
