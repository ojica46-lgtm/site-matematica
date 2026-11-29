---
summary: Primitivele unei funcții, integrala nedefinită, tabelul primitivelor uzuale, proprietăți și existența primitivelor pentru funcțiile continue.
---

## Primitive

:::def
Fie $I$ un interval și $f: I \to \mathbb{R}$. O funcție $F: I \to \mathbb{R}$ este o **primitivă** a lui $f$ dacă $F$ este derivabilă și
$$F'(x) = f(x) \quad \text{pentru orice } x \in I$$
:::

:::prop
Dacă $F$ este o primitivă a lui $f$ pe interval, atunci toate primitivele lui $f$ sunt $F + c$, $c \in \mathbb{R}$. Mulțimea lor se notează
$$\int f(x)\,dx = F(x) + \mathcal{C}$$
și se numește **integrala nedefinită** a lui $f$.
:::

:::rule Existență
Orice funcție **continuă** pe un interval are primitive. O funcție care are primitive are proprietatea lui Darboux; de aceea o funcție cu o discontinuitate de prima speță (un „salt”) **nu** are primitive.
:::

:::example
Arată că $F(x) = x \ln x - x$ este o primitivă a funcției $f(x) = \ln x$ pe $(0, \infty)$.
???
$F'(x) = \ln x + x \cdot \dfrac{1}{x} - 1 = \ln x = f(x)$.
:::

## Primitive uzuale

| $f(x)$ | $\int f(x)\,dx$ |
|---|---|
| $x^n$, $n \in \mathbb{N}$ | $\frac{x^{n+1}}{n + 1} + \mathcal{C}$ |
| $x^r$, $r \ne -1$, $x > 0$ | $\frac{x^{r+1}}{r + 1} + \mathcal{C}$ |
| $\frac{1}{x}$ | $\ln\left\lvert x\right\rvert + \mathcal{C}$ |
| $e^x$ | $e^x + \mathcal{C}$ |
| $a^x$ | $\frac{a^x}{\ln a} + \mathcal{C}$ |
| $\sin x$ | $-\cos x + \mathcal{C}$ |
| $\cos x$ | $\sin x + \mathcal{C}$ |
| $\frac{1}{\cos^2 x}$ | $\operatorname{tg} x + \mathcal{C}$ |
| $\frac{1}{\sin^2 x}$ | $-\operatorname{ctg} x + \mathcal{C}$ |
| $\frac{1}{x^2 + a^2}$ | $\frac{1}{a}\operatorname{arctg}\frac{x}{a} + \mathcal{C}$ |
| $\frac{1}{x^2 - a^2}$ | $\frac{1}{2a}\ln\left\lvert\frac{x - a}{x + a}\right\rvert + \mathcal{C}$ |
| $\frac{1}{\sqrt{a^2 - x^2}}$ | $\arcsin\frac{x}{a} + \mathcal{C}$ |
| $\frac{1}{\sqrt{x^2 + a^2}}$ | $\ln\left(x + \sqrt{x^2 + a^2}\right) + \mathcal{C}$ |

:::note
Primitivele se scriu pe intervale. De exemplu, $\ln\left\lvert x\right\rvert$ înseamnă $\ln x$ pe $(0, \infty)$ și $\ln(-x)$ pe $(-\infty, 0)$.
:::

## Proprietăți

:::rule
$$\int \big(f(x) + g(x)\big)\,dx = \int f(x)\,dx + \int g(x)\,dx, \qquad \int k f(x)\,dx = k\int f(x)\,dx$$
:::

:::example
Calculează $\int \left(3x^2 - \dfrac{2}{x} + e^x\right)dx$ pe $(0, \infty)$.
???
$x^3 - 2\ln x + e^x + \mathcal{C}$.
:::

:::rule Primitive pentru funcții compuse
Dacă $u$ este derivabilă: $\int u'(x) e^{u(x)}\,dx = e^{u(x)} + \mathcal{C}$, $\;\int \dfrac{u'(x)}{u(x)}\,dx = \ln\left\lvert u(x)\right\rvert + \mathcal{C}$, $\;\int u'(x) u(x)^n\,dx = \dfrac{u(x)^{n+1}}{n + 1} + \mathcal{C}$, $\;\int u'(x) \cos u(x)\,dx = \sin u(x) + \mathcal{C}$.
:::

:::example
Calculează $\int \dfrac{2x}{x^2 + 1}\,dx$ și $\int x e^{x^2}\,dx$.
???
$\int \dfrac{(x^2 + 1)'}{x^2 + 1}\,dx = \ln(x^2 + 1) + \mathcal{C}$.
$\int x e^{x^2}\,dx = \dfrac{1}{2}\int (x^2)' e^{x^2}\,dx = \dfrac{1}{2}e^{x^2} + \mathcal{C}$.
:::

:::example
Află primitiva $F$ a funcției $f(x) = 2x + 1$ cu $F(1) = 5$.
???
$F(x) = x^2 + x + c$, iar $F(1) = 2 + c = 5$, deci $c = 3$: $F(x) = x^2 + x + 3$.
:::
