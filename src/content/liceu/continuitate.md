---
summary: Funcții continue, continuitatea într-un punct, continuitatea laterală, puncte de discontinuitate, proprietatea lui Darboux și semnul unei funcții continue.
---

## Continuitatea într-un punct

:::def
Funcția $f: D \to \mathbb{R}$ este **continuă** în $x_0 \in D$ dacă
$$\lim_{x \to x_0} f(x) = f(x_0)$$
Intuitiv: graficul „nu se rupe” în $x_0$. $f$ este continuă pe $D$ dacă este continuă în fiecare punct al lui $D$.
:::

:::rule
$f$ este continuă în $x_0$ $\iff \ell_s(x_0) = \ell_d(x_0) = f(x_0)$.
:::

:::prop
Funcțiile elementare sunt continue pe domeniile lor. Suma, produsul, câtul (unde numitorul nu se anulează) și compunerea funcțiilor continue sunt funcții continue.
:::

## Funcții definite pe ramuri

:::example
Află $a \in \mathbb{R}$ astfel încât $f(x) = \begin{cases} x^2 + a, & x \le 1 \\ 3x - 1, & x > 1 \end{cases}$ să fie continuă pe $\mathbb{R}$.
???
Pe fiecare ramură $f$ este continuă. În $x_0 = 1$: $\ell_s = f(1) = 1 + a$ și $\ell_d = 3 - 1 = 2$. Condiția este $1 + a = 2$, deci $a = 1$.
:::

:::def
Un punct $x_0 \in D$ în care $f$ nu este continuă este **punct de discontinuitate**. Este **de prima speță** dacă limitele laterale există și sunt finite (dar nu sunt egale cu $f(x_0)$ sau între ele), altfel este **de speța a doua**.
:::

:::example
Funcția parte întreagă $f(x) = [x]$ este discontinuă în fiecare $k \in \mathbb{Z}$: $\ell_s(k) = k - 1$, iar $\ell_d(k) = f(k) = k$. Discontinuitatea este de prima speță.
:::

## Proprietatea lui Darboux

:::rule Teorema valorilor intermediare
Dacă $f: [a, b] \to \mathbb{R}$ este continuă și $f(a) \cdot f(b) < 0$, atunci există $c \in (a, b)$ cu $f(c) = 0$.
Mai general, o funcție continuă pe un interval ia toate valorile dintre oricare două valori ale sale (are **proprietatea lui Darboux**).
:::

:::example
Arată că ecuația $x^3 + x - 1 = 0$ are o soluție în intervalul $(0, 1)$.
???
$f(x) = x^3 + x - 1$ este continuă, $f(0) = -1 < 0$ și $f(1) = 1 > 0$. Deci există $c \in (0, 1)$ cu $f(c) = 0$.
:::

:::prop
O funcție continuă pe un interval care nu se anulează pe acel interval are **semn constant** pe el.
:::

:::rule Studiul semnului
Pentru a afla semnul unei funcții continue, găsim rădăcinile ei. Între două rădăcini consecutive semnul este constant, deci este suficient să calculăm valoarea într-un singur punct din fiecare interval.
:::

:::tip Metoda înjumătățirii
Dacă $f(a) f(b) < 0$, calculăm $f$ în mijlocul intervalului și păstrăm jumătatea la capetele căreia $f$ are semne contrare. Repetând, aproximăm soluția oricât de bine.
:::
