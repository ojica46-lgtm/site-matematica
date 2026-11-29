---
summary: În ce ordine facem operațiile într-un exercițiu și cum lucrăm cu paranteze rotunde, drepte și acolade.
---

## Ordinea operațiilor

Într-un exercițiu cu mai multe operații nu calculăm pur și simplu de la stânga la dreapta. Operațiile au o **ordine** (o prioritate).

:::rule Ordinea efectuării operațiilor
1. **Ridicările la putere**.
2. **Înmulțirile și împărțirile**, în ordinea în care apar, de la stânga la dreapta.
3. **Adunările și scăderile**, în ordinea în care apar, de la stânga la dreapta.
:::

Operațiile de pe aceeași treaptă (de exemplu înmulțirea și împărțirea) au aceeași prioritate, așa că le facem **în ordinea în care apar**.

:::example
Calculează $50 - 3\cdot 2^3 + 12 : 4$.
???
1. Puterea: $2^3 = 8$.
2. Înmulțirea și împărțirea: $3\cdot 8 = 24$ și $12 : 4 = 3$.
3. Scăderea și adunarea, de la stânga la dreapta: $50 - 24 + 3 = 26 + 3 = 29$.
:::

:::note Atenție la împărțiri și înmulțiri consecutive
$24 : 4\cdot 2 = 6\cdot 2 = 12$ (de la stânga la dreapta), **nu** $24 : 8 = 3$.
:::

## Parantezele

Dacă vrem să schimbăm ordinea, folosim paranteze. Ce este în paranteză se calculează **primul**.

:::rule
- Există trei feluri de paranteze: **rotunde** $(\;)$, **drepte** $[\;]$ și **acolade** $\{\;\}$.
- Se calculează întâi parantezele rotunde, apoi cele drepte, apoi acoladele.
- În interiorul fiecărei paranteze se respectă ordinea operațiilor de mai sus.
:::

:::example
Calculează $\{2\cdot [45 - (3 + 4)\cdot 5] + 10\} : 5$.
???
1. Paranteza rotundă: $3 + 4 = 7$.
2. Paranteza dreaptă: $45 - 7\cdot 5 = 45 - 35 = 10$.
3. Acolada: $2\cdot 10 + 10 = 20 + 10 = 30$.
4. Împărțirea: $30 : 5 = 6$.
:::

:::example
Calculează $(2^4 - 6) : 5 + 3^2\cdot 2$.
???
1. Paranteza: $2^4 - 6 = 16 - 6 = 10$.
2. $10 : 5 = 2$ și $3^2\cdot 2 = 9\cdot 2 = 18$.
3. $2 + 18 = 20$.
:::

:::tip
Scrie fiecare pas pe un rând nou și subliniază operația pe care o faci. Așa nu mai sari peste nimic.
:::
