---
summary: Reuniunea, intersecția și diferența intervalelor de numere reale, determinate cu ajutorul axei.
---

## Metoda axei

:::tip
Cel mai sigur mod de a opera cu intervale: reprezinți ambele intervale pe **aceeași axă**, unul deasupra celuilalt, apoi citești rezultatul. Atenție la capete: verifică pentru fiecare dacă aparține sau nu rezultatului.
:::

## Intersecția

:::def
$A \cap B$ conține numerele care aparțin **ambelor** intervale (zona în care hașurile se suprapun).
:::

:::example
Calculează $[-2, 5) \cap (1, 7]$.
???
Numerele comune sunt cele mai mari decât 1 și mai mici decât 5: $(1, 5)$.
1 nu aparține celui de-al doilea interval, iar 5 nu aparține primului.
:::

:::example
Calculează $(-\infty, 3] \cap [3, 8)$.
???
Singurul număr comun este 3: rezultatul este $\{3\}$.
:::

:::example
Calculează $(0, 2) \cap (4, 6)$.
???
Intervalele nu au puncte comune: $\varnothing$.
:::

## Reuniunea

:::def
$A \cup B$ conține numerele care aparțin **cel puțin unuia** dintre intervale.
:::

:::example
Calculează $[-2, 5) \cup (1, 7]$.
???
$[-2, 7]$.
:::

:::example
Calculează $(-\infty, 0) \cup [0, 4]$.
???
$(-\infty, 4]$. (0 aparține celui de-al doilea interval, deci și reuniunii.)
:::

:::note
Reuniunea a două intervale disjuncte nu se poate scrie ca un singur interval: $(0, 2) \cup (4, 6)$ rămâne așa.
:::

## Diferența

:::def
$A \setminus B$ conține numerele din $A$ care **nu** aparțin lui $B$.
:::

:::example
Calculează $[-2, 5) \setminus (1, 7]$ și $(1, 7] \setminus [-2, 5)$.
???
$[-2, 5) \setminus (1, 7] = [-2, 1]$ (1 nu aparține lui $(1, 7]$, deci rămâne).
$(1, 7] \setminus [-2, 5) = [5, 7]$ (5 nu aparține lui $[-2, 5)$, deci rămâne).
:::

:::example
Calculează $\mathbb{R} \setminus [2, 5)$.
???
$(-\infty, 2) \cup [5, +\infty)$.
:::

## Exemplu cu numere întregi

:::example
Fie $A = [-3, 4)$ și $B = (0, 6]$. Determină $A \cap B \cap \mathbb{Z}$.
???
$A \cap B = (0, 4)$. Numerele întregi din acest interval: $\{1, 2, 3\}$.
:::
