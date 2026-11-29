---
summary: Inelul polinoamelor cu coeficienți într-un corp, împărțirea cu rest, divizibilitate, rădăcini, relațiile lui Viète, polinoame cu coeficienți reali, raționali și întregi, ecuații algebrice.
---

## Inelul polinoamelor

:::def
Pentru un corp comutativ $K$ ($\mathbb{Q}$, $\mathbb{R}$, $\mathbb{C}$ sau $\mathbb{Z}_p$), $K[X]$ este mulțimea polinoamelor $f = a_n X^n + \ldots + a_1 X + a_0$ cu coeficienți în $K$. Cu adunarea și înmulțirea polinoamelor, $(K[X], +, \cdot)$ este inel comutativ, fără divizori ai lui zero.
:::

:::prop
$\operatorname{grad}(fg) = \operatorname{grad} f + \operatorname{grad} g$ pentru $f, g \ne 0$. Polinoamele inversabile din $K[X]$ sunt doar constantele nenule.
:::

## Împărțirea cu rest

:::rule
Pentru $f, g \in K[X]$, $g \ne 0$, există și sunt unice $q, r \in K[X]$ cu
$$f = gq + r, \qquad \operatorname{grad} r < \operatorname{grad} g$$
Restul împărțirii la $X - a$ este $f(a)$ (teorema restului), iar câtul se obține cu **schema lui Horner**.
:::

:::example
Află restul împărțirii lui $f = X^{2026} + X + 1$ la $X^2 - 1$.
???
Restul are gradul cel mult 1: $r = aX + b$. Din $f = (X^2 - 1)q + aX + b$, pentru $X = 1$: $3 = a + b$; pentru $X = -1$: $1 = -a + b$. Deci $a = 1$, $b = 2$ și $r = X + 2$.
:::

## Divizibilitate

:::def
$g$ **divide** $f$ ($g \mid f$) dacă există $h$ cu $f = gh$, adică restul împărțirii lui $f$ la $g$ este 0.
:::

:::rule Teorema lui Bézout
$X - a$ divide $f$ $\iff f(a) = 0$.
:::

:::def
$a$ este **rădăcină multiplă de ordin $k$** a lui $f$ dacă $(X - a)^k \mid f$, dar $(X - a)^{k+1} \nmid f$. Echivalent (pentru $K = \mathbb{R}$ sau $\mathbb{C}$): $f(a) = f'(a) = \ldots = f^{(k-1)}(a) = 0$ și $f^{(k)}(a) \ne 0$.
:::

:::example
Află $a, b$ astfel încât $f = X^3 + aX + b$ să se dividă cu $(X - 1)^2$.
???
$f(1) = 1 + a + b = 0$ și $f'(1) = 3 + a = 0$. Deci $a = -3$, $b = 2$, iar $f = (X - 1)^2(X + 2)$.
:::

:::note
Cel mai mare divizor comun a două polinoame se află cu **algoritmul lui Euclid** (împărțiri succesive), la fel ca la numere.
:::

## Relațiile lui Viète

:::rule
Dacă $x_1, x_2, \ldots, x_n$ sunt rădăcinile polinomului $f = a_n X^n + a_{n-1} X^{n-1} + \ldots + a_0$, atunci $f = a_n (X - x_1) \ldots (X - x_n)$ și
$$x_1 + x_2 + \ldots + x_n = -\frac{a_{n-1}}{a_n}, \qquad \sum_{i < j} x_i x_j = \frac{a_{n-2}}{a_n}, \qquad \ldots, \qquad x_1 x_2 \ldots x_n = (-1)^n \frac{a_0}{a_n}$$
:::

:::rule Gradul 3
Pentru $aX^3 + bX^2 + cX + d$: $\;x_1 + x_2 + x_3 = -\dfrac{b}{a}$, $\;x_1x_2 + x_1x_3 + x_2x_3 = \dfrac{c}{a}$, $\;x_1x_2x_3 = -\dfrac{d}{a}$.
:::

:::example
Fie $x_1, x_2, x_3$ rădăcinile lui $X^3 - 2X^2 + 3X - 1$. Calculează $x_1^2 + x_2^2 + x_3^2$.
???
$S_1 = 2$, $S_2 = 3$. $\;x_1^2 + x_2^2 + x_3^2 = S_1^2 - 2S_2 = 4 - 6 = -2$. (Rezultatul negativ arată că nu toate rădăcinile sunt reale.)
:::

## Polinoame cu coeficienți reali, raționali, întregi

:::prop
- Dacă $f \in \mathbb{R}[X]$ și $z = a + bi$ ($b \ne 0$) este rădăcină, atunci și $\bar{z} = a - bi$ este rădăcină, cu același ordin de multiplicitate.
- Dacă $f \in \mathbb{Q}[X]$ și $a + b\sqrt{d}$ ($\sqrt{d} \notin \mathbb{Q}$) este rădăcină, atunci și $a - b\sqrt{d}$ este rădăcină.
- Dacă $f \in \mathbb{Z}[X]$ și $\dfrac{p}{q}$ (fracție ireductibilă) este rădăcină, atunci $p \mid a_0$ și $q \mid a_n$. În particular, rădăcinile întregi divid termenul liber.
:::

:::example
Află polinomul monic de grad minim cu coeficienți reali care are rădăcinile $1$ și $2 + i$.
???
Rădăcinile sunt $1$, $2 + i$, $2 - i$. $\;(X - 2 - i)(X - 2 + i) = X^2 - 4X + 5$, deci $f = (X - 1)(X^2 - 4X + 5) = X^3 - 5X^2 + 9X - 5$.
:::

:::prop
Orice polinom cu coeficienți reali de grad impar are cel puțin o rădăcină reală. Orice polinom cu coeficienți complecși de grad $n \ge 1$ are exact $n$ rădăcini complexe, numărate cu multiplicitate (teorema fundamentală a algebrei).
:::

## Ecuații algebrice

:::rule Ecuații reciproce
Ecuația $ax^4 + bx^3 + cx^2 + bx + a = 0$ ($a \ne 0$) se împarte la $x^2$ și se notează $y = x + \dfrac{1}{x}$, folosind $x^2 + \dfrac{1}{x^2} = y^2 - 2$.
:::

:::rule Ecuații bipătrate
$ax^4 + bx^2 + c = 0$ se rezolvă cu $t = x^2$.
:::

:::example
Rezolvă în $\mathbb{C}$ ecuația $x^4 - 5x^2 + 4 = 0$.
???
$t = x^2$: $t^2 - 5t + 4 = 0$, $t \in \{1, 4\}$. Deci $x \in \{-2, -1, 1, 2\}$.
:::
