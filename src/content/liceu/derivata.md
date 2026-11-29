---
summary: Derivata unei funcții într-un punct, interpretarea geometrică, ecuația tangentei, derivate laterale, legătura dintre derivabilitate și continuitate.
---

## Derivata într-un punct

:::def
Funcția $f: D \to \mathbb{R}$ are **derivată** în $x_0 \in D$ dacă există limita
$$f'(x_0) = \lim_{x \to x_0} \frac{f(x) - f(x_0)}{x - x_0}$$
Dacă această limită este finită, $f$ este **derivabilă** în $x_0$.
:::

:::note
Raportul $\dfrac{f(x) - f(x_0)}{x - x_0}$ este panta coardei dintre punctele $(x_0, f(x_0))$ și $(x, f(x))$. Când $x \to x_0$, coarda devine tangentă la grafic.
:::

:::example
Calculează, cu definiția, derivata funcției $f(x) = x^2$ în $x_0 = 3$.
???
$\lim\limits_{x \to 3} \dfrac{x^2 - 9}{x - 3} = \lim\limits_{x \to 3} (x + 3) = 6$. Deci $f'(3) = 6$.
:::

## Interpretarea geometrică

:::rule Ecuația tangentei
Dacă $f$ este derivabilă în $x_0$, tangenta la graficul lui $f$ în punctul $(x_0, f(x_0))$ are panta $f'(x_0)$ și ecuația
$$y - f(x_0) = f'(x_0)(x - x_0)$$
:::

:::example
Scrie ecuația tangentei la graficul funcției $f(x) = x^2$ în punctul de abscisă 3.
???
$f(3) = 9$, $f'(3) = 6$. $\;y - 9 = 6(x - 3)$, adică $y = 6x - 9$.
:::

:::note
Dacă $f'(x_0) = \pm\infty$ (iar $f$ este continuă în $x_0$), tangenta în acel punct este verticală, $x = x_0$.
:::

## Derivate laterale

:::def
$$f'_s(x_0) = \lim_{x \nearrow x_0} \frac{f(x) - f(x_0)}{x - x_0}, \qquad f'_d(x_0) = \lim_{x \searrow x_0} \frac{f(x) - f(x_0)}{x - x_0}$$
$f$ este derivabilă în $x_0$ $\iff$ derivatele laterale există, sunt finite și egale.
:::

:::def Puncte speciale
- **Punct unghiular**: derivatele laterale sunt diferite și cel puțin una este finită (graficul are un „colț”).
- **Punct de întoarcere**: derivatele laterale sunt infinite, de semne contrare.
:::

:::example
Studiază derivabilitatea funcției $f(x) = \left|x\right|$ în 0.
???
$f'_s(0) = \lim\limits_{x \nearrow 0} \dfrac{-x}{x} = -1$ și $f'_d(0) = \lim\limits_{x \searrow 0} \dfrac{x}{x} = 1$. Diferite, deci $f$ nu este derivabilă în 0. Originea este punct unghiular.
:::

## Derivabilitate și continuitate

:::prop
Orice funcție derivabilă într-un punct este continuă în acel punct. Reciproca este falsă: $\left|x\right|$ este continuă în 0, dar nu derivabilă.
:::

:::example
Află $a, b$ astfel încât $f(x) = \begin{cases} x^2, & x \le 1 \\ ax + b, & x > 1 \end{cases}$ să fie derivabilă pe $\mathbb{R}$.
???
Continuitatea în 1: $a + b = 1$. Derivatele laterale: $f'_s(1) = 2 \cdot 1 = 2$ și $f'_d(1) = a$. Deci $a = 2$, $b = -1$.
:::

:::fun
Viteza instantanee este derivata poziției în raport cu timpul: dacă un corp parcurge $s(t) = 5t^2$ metri în $t$ secunde, la momentul $t = 2$ are viteza $s'(2) = 20$ m/s.
:::
