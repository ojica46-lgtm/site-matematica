---
summary: Reuniunea, intersecția și diferența a două mulțimi, mulțimi disjuncte și reprezentarea operațiilor cu diagrame.
---

## Reuniunea

:::def
**Reuniunea** mulțimilor $A$ și $B$ este mulțimea elementelor care aparțin **cel puțin uneia** dintre ele:
$$A \cup B = \{x \mid x \in A \text{ sau } x \in B\}$$
:::

:::example
$A = \{1, 2, 3, 4\}$, $B = \{3, 4, 5\}$. Află $A \cup B$.
???
Scriem toate elementele, fiecare o singură dată: $A \cup B = \{1, 2, 3, 4, 5\}$.
:::

## Intersecția

:::def
**Intersecția** mulțimilor $A$ și $B$ este mulțimea elementelor **comune**:
$$A \cap B = \{x \mid x \in A \text{ și } x \in B\}$$
Dacă $A \cap B = \varnothing$, mulțimile se numesc **disjuncte**.
:::

:::example
Pentru $A = \{1, 2, 3, 4\}$ și $B = \{3, 4, 5\}$: $A \cap B = \{3, 4\}$.
Mulțimile $\{1, 3, 5\}$ și $\{2, 4\}$ sunt disjuncte.
:::

## Diferența

:::def
**Diferența** mulțimilor $A$ și $B$ este mulțimea elementelor care aparțin lui $A$ și **nu** aparțin lui $B$:
$$A \setminus B = \{x \mid x \in A \text{ și } x \notin B\}$$
:::

:::example
Pentru $A = \{1, 2, 3, 4\}$ și $B = \{3, 4, 5\}$, află $A \setminus B$ și $B \setminus A$.
???
$A \setminus B = \{1, 2\}$ (elementele lui $A$ care nu sunt în $B$).
$B \setminus A = \{5\}$.
:::

:::note
În general $A \setminus B \ne B \setminus A$: ordinea contează la diferență. La reuniune și intersecție ordinea nu contează: $A \cup B = B \cup A$ și $A \cap B = B \cap A$.
:::

## Proprietăți

:::prop
- $A \cup A = A$, $\;A \cap A = A$, $\;A \setminus A = \varnothing$.
- $A \cup \varnothing = A$, $\;A \cap \varnothing = \varnothing$.
- Dacă $A \subset B$, atunci $A \cup B = B$ și $A \cap B = A$.
- $A \cap B \subset A \subset A \cup B$.
:::

:::rule Numărul elementelor reuniunii
Pentru două mulțimi finite:
$$\text{card}(A \cup B) = \text{card}\,A + \text{card}\,B - \text{card}(A \cap B)$$
Scădem elementele comune pentru că le-am numărat de două ori.
:::

:::example
Într-o clasă, 18 elevi fac înot, 12 fac fotbal, iar 5 fac ambele sporturi. Câți elevi fac cel puțin un sport?
???
$18 + 12 - 5 = 25$ de elevi.
:::

## Exemplu complet

:::example
Fie $A = \{x \in \mathbb{N} \mid x \le 6\}$ și $B = \{x \in \mathbb{N} \mid x \text{ este par}, x \le 10\}$. Determină $A \cup B$, $A \cap B$, $A \setminus B$, $B \setminus A$.
???
$A = \{0, 1, 2, 3, 4, 5, 6\}$, $B = \{0, 2, 4, 6, 8, 10\}$.
$A \cup B = \{0, 1, 2, 3, 4, 5, 6, 8, 10\}$.
$A \cap B = \{0, 2, 4, 6\}$.
$A \setminus B = \{1, 3, 5\}$.
$B \setminus A = \{8, 10\}$.
:::

:::tip
Diagrama Venn-Euler ajută mult: desenează două „bule” care se suprapun. În zona comună pui $A \cap B$, în rest câte o bucată din $A \setminus B$ și din $B \setminus A$.
:::
