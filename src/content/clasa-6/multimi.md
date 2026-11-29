---
summary: Ce este o mulțime, cum o descriem, relația de apartenență, incluziunea, egalitatea mulțimilor și cardinalul unei mulțimi finite.
---

## Ce este o mulțime

:::def
O **mulțime** este o colecție de obiecte bine determinate și distincte, numite **elementele** mulțimii.
:::

Mulțimile se notează de obicei cu litere mari: $A$, $B$, $M$. Elementele se scriu între acolade: $A = \{1, 3, 5\}$.

:::note
Într-o mulțime fiecare element apare **o singură dată**, iar ordinea în care scriem elementele **nu contează**: $\{1, 3, 5\} = \{5, 1, 3\}$.
:::

## Moduri de a descrie o mulțime

:::rule
- **Prin enumerarea elementelor**: $A = \{0, 2, 4, 6, 8\}$.
- **Printr-o proprietate caracteristică** a elementelor: $A = \{x \in \mathbb{N} \mid x \text{ este par și } x < 10\}$.
- **Prin diagrama Venn-Euler**: elementele se scriu în interiorul unei linii curbe închise.
:::

:::example
Scrie prin enumerare mulțimea $B = \{x \in \mathbb{N} \mid 3 \le x < 7\}$.
???
Numerele naturale cel puțin egale cu 3 și mai mici decât 7 sunt 3, 4, 5, 6. Deci $B = \{3, 4, 5, 6\}$.
:::

:::example
Scrie printr-o proprietate caracteristică mulțimea $C = \{1, 4, 9, 16, 25\}$.
???
Elementele sunt pătratele numerelor 1, 2, 3, 4, 5: $C = \{n^2 \mid n \in \mathbb{N},\ 1 \le n \le 5\}$.
:::

## Relația de apartenență

:::def
Dacă $x$ este element al mulțimii $A$, scriem $x \in A$ (citim „$x$ aparține lui $A$”). Dacă nu este, scriem $x \notin A$.
:::

:::example
Pentru $A = \{2, 3, 5, 7\}$: $\;3 \in A$, $\;4 \notin A$, $\;7 \in A$.
:::

## Mulțimi finite și infinite. Cardinalul

:::def
O mulțime este **finită** dacă are un număr finit de elemente. Numărul elementelor ei se numește **cardinalul** mulțimii și se notează $\text{card}\,A$.
O mulțime care nu este finită se numește **infinită**.
:::

:::def
Mulțimea care nu are niciun element se numește **mulțimea vidă** și se notează $\varnothing$. Avem $\text{card}\,\varnothing = 0$.
:::

:::example
$\text{card}\,\{a, b, c, d\} = 4$. Mulțimea numerelor naturale $\mathbb{N} = \{0, 1, 2, 3, \ldots\}$ este infinită. Mulțimea $\{x \in \mathbb{N} \mid x < 0\}$ este vidă.
:::

:::note
$\{0\}$ **nu** este mulțimea vidă: are un element, numărul 0. La fel, $\{\varnothing\}$ are un element.
:::

## Incluziune. Submulțimi

:::def
Mulțimea $A$ este **inclusă** în mulțimea $B$ dacă orice element al lui $A$ este și element al lui $B$. Scriem $A \subset B$ și spunem că $A$ este o **submulțime** a lui $B$.
Dacă există un element al lui $A$ care nu aparține lui $B$, scriem $A \not\subset B$.
:::

:::prop
- Orice mulțime este submulțime a ei însăși: $A \subset A$.
- Mulțimea vidă este submulțime a oricărei mulțimi: $\varnothing \subset A$.
- O mulțime cu $n$ elemente are $2^n$ submulțimi.
:::

:::example
Scrie toate submulțimile mulțimii $A = \{1, 2, 3\}$.
???
$\varnothing$; $\{1\}$, $\{2\}$, $\{3\}$; $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$; $\{1, 2, 3\}$.
Sunt $8 = 2^3$ submulțimi.
:::

:::note
Nu confunda simbolurile: $\in$ leagă un **element** de o mulțime ($2 \in \{1, 2\}$), iar $\subset$ leagă **două mulțimi** ($\{2\} \subset \{1, 2\}$).
:::

## Egalitatea mulțimilor

:::def
Două mulțimi $A$ și $B$ sunt **egale** dacă au exact aceleași elemente, adică $A \subset B$ și $B \subset A$.
:::

:::example
$\{x \in \mathbb{N} \mid x \text{ divide } 6\} = \{1, 2, 3, 6\}$.
:::

## Mulțimi de numere cunoscute

:::rule
- $\mathbb{N} = \{0, 1, 2, 3, \ldots\}$, mulțimea numerelor naturale.
- $\mathbb{N}^* = \{1, 2, 3, \ldots\}$, mulțimea numerelor naturale nenule.
- $D_n$, mulțimea divizorilor naturali ai lui $n$; de exemplu $D_{12} = \{1, 2, 3, 4, 6, 12\}$.
- $M_n$, mulțimea multiplilor naturali ai lui $n$; de exemplu $M_5 = \{0, 5, 10, 15, \ldots\}$.
:::
