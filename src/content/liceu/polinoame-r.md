---
summary: Polinoame cu coeficienți reali, gradul, valoarea unui polinom, operații, împărțirea cu rest, schema lui Horner, teorema lui Bézout și rădăcini.
---

## Noțiunea de polinom

:::def
Un **polinom** cu coeficienți reali în nedeterminata $X$ este o expresie
$$f = a_n X^n + a_{n-1} X^{n-1} + \ldots + a_1 X + a_0, \quad a_0, \ldots, a_n \in \mathbb{R}$$
Dacă $a_n \ne 0$, **gradul** polinomului este $n$ ($\operatorname{grad} f = n$), $a_n$ este **coeficientul dominant**, iar $a_0$ este **termenul liber**. Mulțimea polinoamelor cu coeficienți reali se notează $\mathbb{R}[X]$.
:::

:::def
**Valoarea** polinomului $f$ în $\alpha \in \mathbb{R}$ este numărul $f(\alpha) = a_n \alpha^n + \ldots + a_1 \alpha + a_0$. Numărul $\alpha$ este **rădăcină** a lui $f$ dacă $f(\alpha) = 0$.
:::

:::rule Valori utile
Suma coeficienților este $f(1)$, iar termenul liber este $f(0)$.
:::

:::example
Fie $f = 2X^3 - X^2 + 3X - 4$. Află gradul, $f(1)$, $f(-1)$ și $f(0)$.
???
$\operatorname{grad} f = 3$. $\;f(1) = 2 - 1 + 3 - 4 = 0$ (deci 1 este rădăcină). $\;f(-1) = -2 - 1 - 3 - 4 = -10$. $\;f(0) = -4$.
:::

:::def
Două polinoame sunt **egale** dacă au același grad și coeficienții termenilor de același grad sunt egali.
:::

## Operații

:::prop
- $\operatorname{grad}(f + g) \le \max(\operatorname{grad} f, \operatorname{grad} g)$;
- $\operatorname{grad}(f \cdot g) = \operatorname{grad} f + \operatorname{grad} g$ pentru $f, g$ nenule.
:::

## Împărțirea cu rest

:::rule Teorema împărțirii cu rest
Pentru orice $f, g \in \mathbb{R}[X]$, $g \ne 0$, există și sunt unice polinoamele $q$ (câtul) și $r$ (restul) astfel încât
$$f = g \cdot q + r, \qquad \operatorname{grad} r < \operatorname{grad} g$$
:::

:::example
Împarte $f = X^3 - 2X^2 + 4$ la $g = X^2 + 1$.
???
$X^3 : X^2 = X$; scădem $X(X^2 + 1) = X^3 + X$ și rămâne $-2X^2 - X + 4$.
$-2X^2 : X^2 = -2$; scădem $-2(X^2 + 1)$ și rămâne $-X + 6$.
Câtul este $q = X - 2$, iar restul $r = -X + 6$.
:::

## Împărțirea la X − a și schema lui Horner

:::rule Teorema restului
Restul împărțirii lui $f$ la $X - a$ este $f(a)$.
:::

:::rule Teorema lui Bézout
$f$ se divide cu $X - a$ dacă și numai dacă $f(a) = 0$, adică $a$ este rădăcină a lui $f$.
:::

:::rule Schema lui Horner
Pentru a împărți $f = a_n X^n + \ldots + a_0$ la $X - a$, scriem coeficienții pe un rând. Primul coeficient al câtului este $a_n$; fiecare coeficient următor se obține înmulțind precedentul cu $a$ și adunând coeficientul de deasupra. Ultimul număr obținut este restul.
:::

:::example
Împarte $f = 2X^3 - 3X^2 + X + 5$ la $X - 2$ folosind schema lui Horner.
???
Coeficienții: $2, -3, 1, 5$, iar $a = 2$.
$b_2 = 2$; $\;b_1 = 2 \cdot 2 - 3 = 1$; $\;b_0 = 1 \cdot 2 + 1 = 3$; $\;r = 3 \cdot 2 + 5 = 11$.
Câtul este $2X^2 + X + 3$, iar restul este $11 = f(2)$.
:::

| | $X^3$ | $X^2$ | $X^1$ | $X^0$ |
|---|---|---|---|---|
| coeficienții lui $f$ | 2 | −3 | 1 | 5 |
| $a = 2$ | 2 | 1 | 3 | **11** |

:::example
Află $m$ astfel încât $f = X^3 + mX^2 - 4X + 4$ să se dividă cu $X - 1$.
???
$f(1) = 1 + m - 4 + 4 = m + 1 = 0$, deci $m = -1$.
:::

## Descompunere în factori

:::example
Descompune $f = X^3 - 6X^2 + 11X - 6$ în factori.
???
$f(1) = 1 - 6 + 11 - 6 = 0$, deci $X - 1$ divide $f$. Prin Horner: $f = (X - 1)(X^2 - 5X + 6) = (X - 1)(X - 2)(X - 3)$.
:::

:::tip
Rădăcinile întregi ale unui polinom cu coeficienți întregi se caută printre divizorii termenului liber.
:::
