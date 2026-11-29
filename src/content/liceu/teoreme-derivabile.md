---
summary: Puncte de extrem, teorema lui Fermat, teorema lui Rolle, teorema lui Lagrange și consecințele ei, șirul lui Rolle.
---

## Puncte de extrem

:::def
$x_0$ este punct de **maxim local** pentru $f$ dacă există o vecinătate $V$ a lui $x_0$ cu $f(x) \le f(x_0)$ pentru orice $x \in V \cap D$ (analog **minim local**, cu $\ge$). Punctele de maxim și minim se numesc **puncte de extrem**.
:::

## Teorema lui Fermat

:::rule
Dacă $f$ este derivabilă într-un punct de extrem $x_0$ aflat **în interiorul** unui interval din domeniu, atunci $f'(x_0) = 0$.
:::

:::note
Reciproca este falsă: pentru $f(x) = x^3$, $f'(0) = 0$, dar 0 nu este punct de extrem. Rădăcinile derivatei se numesc **puncte critice** și sunt doar „candidați” la extrem.
:::

## Teorema lui Rolle

:::rule
Dacă $f: [a, b] \to \mathbb{R}$ este continuă pe $[a, b]$, derivabilă pe $(a, b)$ și $f(a) = f(b)$, atunci există $c \in (a, b)$ cu $f'(c) = 0$.
:::

:::note
Geometric: dacă graficul pornește și ajunge la aceeași înălțime, undeva între capete are o tangentă orizontală.
:::

:::rule Consecință
Între două rădăcini ale unei funcții derivabile există cel puțin o rădăcină a derivatei.
:::

## Teorema lui Lagrange

:::rule
Dacă $f: [a, b] \to \mathbb{R}$ este continuă pe $[a, b]$ și derivabilă pe $(a, b)$, atunci există $c \in (a, b)$ cu
$$f'(c) = \frac{f(b) - f(a)}{b - a}$$
:::

:::note
Geometric: există un punct în care tangenta este paralelă cu coarda care unește capetele graficului.
:::

:::example
Aplică teorema lui Lagrange funcției $f(x) = x^2$ pe $[1, 3]$ și află $c$.
???
$f$ este continuă și derivabilă. $\;\dfrac{f(3) - f(1)}{3 - 1} = \dfrac{8}{2} = 4 = f'(c) = 2c$, deci $c = 2$.
:::

## Consecințe ale teoremei lui Lagrange

:::prop
Fie $f$ derivabilă pe un interval $I$.
- Dacă $f' = 0$ pe $I$, atunci $f$ este constantă pe $I$.
- Dacă $f' > 0$ pe $I$, $f$ este strict crescătoare pe $I$; dacă $f' < 0$, strict descrescătoare.
- Dacă $f' = g'$ pe $I$, atunci $f - g$ este constantă pe $I$.
:::

:::prop Derivata într-un punct de racord
Dacă $f$ este continuă în $x_0$, derivabilă pe o vecinătate a lui $x_0$ (fără $x_0$) și $\lim\limits_{x \to x_0} f'(x) = \ell$, atunci $f'(x_0) = \ell$.
:::

## Șirul lui Rolle

:::rule
Pentru a afla câte soluții reale are ecuația $f(x) = 0$ pe un interval $I$:
1. Rezolvăm $f'(x) = 0$, cu soluțiile $x_1 < x_2 < \ldots < x_k$.
2. Calculăm $f$ la capetele lui $I$ (ca limite) și în $x_1, \ldots, x_k$.
3. Fiecare schimbare de semn între doi termeni consecutivi ai acestui șir dă exact o soluție în intervalul respectiv.
:::

:::example
Câte soluții reale are ecuația $x^3 - 3x + 1 = 0$?
???
$f'(x) = 3x^2 - 3 = 0 \iff x = \pm 1$. Șirul: $f(-\infty) = -\infty$, $f(-1) = 3$, $f(1) = -1$, $f(+\infty) = +\infty$. Semnele: $-, +, -, +$, adică trei schimbări de semn. Ecuația are 3 soluții reale, câte una în $(-\infty, -1)$, $(-1, 1)$ și $(1, \infty)$.
:::
