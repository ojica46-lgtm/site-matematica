---
summary: Rezolvarea ecuației de gradul al II-lea prin descompunere în factori și cu formula rădăcinilor, discriminantul și numărul soluțiilor.
---

## Ecuația de gradul al II-lea

:::def
O ecuație de forma $ax^2 + bx + c = 0$, cu $a, b, c \in \mathbb{R}$ și $a \ne 0$, se numește **ecuație de gradul al II-lea**. $a$, $b$, $c$ se numesc **coeficienți**.
:::

## Metoda 1: descompunerea în factori

:::prop
Un produs este 0 dacă și numai dacă **cel puțin un factor** este 0:
$$A \cdot B = 0 \iff A = 0 \text{ sau } B = 0$$
:::

:::example
Rezolvă: $x^2 - 5x = 0$.
???
$x(x - 5) = 0$, deci $x = 0$ sau $x = 5$. $\;S = \{0, 5\}$.
:::

:::example
Rezolvă: $x^2 - 7x + 12 = 0$.
???
$(x - 3)(x - 4) = 0$, deci $x \in \{3, 4\}$.
:::

:::note
Nu împărți ambii membri la $x$ în ecuația $x^2 = 5x$! Pierzi soluția $x = 0$. Corect: $x^2 - 5x = 0$, apoi factor comun.
:::

## Metoda 2: formula rădăcinilor

:::def
Numărul $\Delta = b^2 - 4ac$ se numește **discriminantul** ecuației.
:::

:::rule
- Dacă $\Delta > 0$: ecuația are două soluții reale diferite
$$x_{1,2} = \frac{-b \pm \sqrt{\Delta}}{2a}$$
- Dacă $\Delta = 0$: ecuația are o soluție reală (dublă): $x = -\dfrac{b}{2a}$.
- Dacă $\Delta < 0$: ecuația **nu are** soluții reale.
:::

:::example
Rezolvă: $2x^2 - 3x - 2 = 0$.
???
$a = 2$, $b = -3$, $c = -2$. $\;\Delta = 9 + 16 = 25$.
$x_{1,2} = \dfrac{3 \pm 5}{4}$, deci $x_1 = 2$, $x_2 = -\dfrac{1}{2}$.
:::

:::example
Rezolvă: $x^2 - 6x + 9 = 0$.
???
$\Delta = 36 - 36 = 0$, deci $x = \dfrac{6}{2} = 3$. (Se vede și din $(x - 3)^2 = 0$.)
:::

:::example
Rezolvă: $x^2 + x + 1 = 0$.
???
$\Delta = 1 - 4 = -3 < 0$. Ecuația nu are soluții reale: $S = \varnothing$.
:::

:::example
Rezolvă: $x^2 - 2x - 1 = 0$.
???
$\Delta = 4 + 4 = 8$, $\sqrt{8} = 2\sqrt{2}$.
$x_{1,2} = \dfrac{2 \pm 2\sqrt{2}}{2} = 1 \pm \sqrt{2}$.
:::

## Cazuri particulare

:::rule
- $ax^2 + c = 0$ ($b = 0$): $x^2 = -\dfrac{c}{a}$ (vezi ecuațiile $x^2 = a$).
- $ax^2 + bx = 0$ ($c = 0$): factor comun $x(ax + b) = 0$.
:::

## Probleme

:::example
Produsul a două numere naturale consecutive este 132. Află numerele.
???
$n(n + 1) = 132$, deci $n^2 + n - 132 = 0$. $\;\Delta = 1 + 528 = 529 = 23^2$.
$n = \dfrac{-1 + 23}{2} = 11$ (soluția negativă $-12$ nu e naturală). Numerele sunt 11 și 12.
:::

:::example
Un dreptunghi are aria $60\ \text{cm}^2$, iar lungimea este cu 4 cm mai mare decât lățimea. Află dimensiunile.
???
$l(l + 4) = 60$, deci $l^2 + 4l - 60 = 0$, adică $(l + 10)(l - 6) = 0$.
$l = 6$ cm (lungimile sunt pozitive), $L = 10$ cm.
:::
