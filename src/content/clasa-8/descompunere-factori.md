---
summary: Descompunerea expresiilor algebrice în factori prin factor comun, grupare și formule de calcul prescurtat, cu metode combinate.
---

## Ce înseamnă descompunerea în factori

:::def
A **descompune în factori** o expresie înseamnă a o scrie ca **produs** de expresii mai simple. Este operația inversă înmulțirii.
:::

## 1. Factor comun

:::rule
$$ab + ac = a(b + c) \qquad ab - ac = a(b - c)$$
Scoatem factorul comun cu **cel mai mare coeficient** posibil și cu **cea mai mică putere** a fiecărei litere comune.
:::

:::example
Descompune: $6x^2 - 9x$, $\;4x^3y - 8x^2y^2$.
???
$6x^2 - 9x = 3x(2x - 3)$.
$4x^3y - 8x^2y^2 = 4x^2y(x - 2y)$.
:::

:::example
Descompune: $x(a - b) + 2(a - b)$.
???
Factorul comun este $(a - b)$: $(a - b)(x + 2)$.
:::

## 2. Gruparea termenilor

:::rule
Grupăm termenii astfel încât fiecare grupă să aibă un factor comun, iar după scoaterea lui să apară o paranteză comună.
:::

:::example
Descompune: $ax + ay + bx + by$.
???
$a(x + y) + b(x + y) = (x + y)(a + b)$.
:::

:::example
Descompune: $x^3 - 2x^2 + 3x - 6$.
???
$x^2(x - 2) + 3(x - 2) = (x - 2)(x^2 + 3)$.
:::

## 3. Formule de calcul prescurtat

:::rule
$$a^2 - b^2 = (a - b)(a + b)$$
$$a^2 + 2ab + b^2 = (a + b)^2 \qquad a^2 - 2ab + b^2 = (a - b)^2$$
:::

:::example
Descompune: $x^2 - 25$, $\;4x^2 - 9y^2$, $\;x^2 - 3$.
???
$(x - 5)(x + 5)$; $\;(2x - 3y)(2x + 3y)$; $\;(x - \sqrt{3})(x + \sqrt{3})$.
:::

:::example
Descompune: $x^2 + 10x + 25$, $\;9x^2 - 12x + 4$.
???
$x^2 + 10x + 25 = (x + 5)^2$, pentru că $2 \cdot x \cdot 5 = 10x$.
$9x^2 - 12x + 4 = (3x - 2)^2$, pentru că $2 \cdot 3x \cdot 2 = 12x$.
:::

## Metode combinate

:::tip Ordinea în care încerci
1. Factor comun (întotdeauna primul).
2. Formule (diferență de pătrate, pătrat perfect).
3. Grupare.
Repetă până când factorii nu se mai pot descompune.
:::

:::example
Descompune: $2x^3 - 8x$.
???
Factor comun: $2x(x^2 - 4)$. Apoi diferența de pătrate: $2x(x - 2)(x + 2)$.
:::

:::example
Descompune: $x^2 - 6x + 9 - y^2$.
???
$(x^2 - 6x + 9) - y^2 = (x - 3)^2 - y^2 = (x - 3 - y)(x - 3 + y)$.
:::

:::example
Descompune: $3x^3 + 12x^2 + 12x$.
???
$3x(x^2 + 4x + 4) = 3x(x + 2)^2$.
:::
