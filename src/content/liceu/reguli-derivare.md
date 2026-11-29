---
summary: Derivatele funcțiilor elementare, regulile de derivare pentru sumă, produs, cât, derivata funcției compuse și derivata de ordinul al doilea.
---

## Derivatele funcțiilor elementare

| $f(x)$ | $f'(x)$ | domeniu de derivabilitate |
|---|---|---|
| $c$ (constantă) | $0$ | $\mathbb{R}$ |
| $x$ | $1$ | $\mathbb{R}$ |
| $x^n$ | $nx^{n-1}$ | $\mathbb{R}$ |
| $x^r$, $r \in \mathbb{R}$ | $rx^{r-1}$ | $(0, \infty)$ |
| $\sqrt{x}$ | $\frac{1}{2\sqrt{x}}$ | $(0, \infty)$ |
| $\sqrt[3]{x}$ | $\frac{1}{3\sqrt[3]{x^2}}$ | $\mathbb{R}^*$ |
| $\frac{1}{x}$ | $-\frac{1}{x^2}$ | $\mathbb{R}^*$ |
| $e^x$ | $e^x$ | $\mathbb{R}$ |
| $a^x$ | $a^x \ln a$ | $\mathbb{R}$ |
| $\ln x$ | $\frac{1}{x}$ | $(0, \infty)$ |
| $\log_a x$ | $\frac{1}{x \ln a}$ | $(0, \infty)$ |
| $\sin x$ | $\cos x$ | $\mathbb{R}$ |
| $\cos x$ | $-\sin x$ | $\mathbb{R}$ |
| $\operatorname{tg} x$ | $\frac{1}{\cos^2 x}$ | $\cos x \ne 0$ |
| $\operatorname{ctg} x$ | $-\frac{1}{\sin^2 x}$ | $\sin x \ne 0$ |
| $\arcsin x$ | $\frac{1}{\sqrt{1 - x^2}}$ | $(-1, 1)$ |
| $\arccos x$ | $-\frac{1}{\sqrt{1 - x^2}}$ | $(-1, 1)$ |
| $\operatorname{arctg} x$ | $\frac{1}{1 + x^2}$ | $\mathbb{R}$ |
| $\operatorname{arcctg} x$ | $-\frac{1}{1 + x^2}$ | $\mathbb{R}$ |

## Reguli de derivare

:::rule
$$(f \pm g)' = f' \pm g', \qquad (cf)' = cf'$$
$$(fg)' = f'g + fg', \qquad \left(\frac{f}{g}\right)' = \frac{f'g - fg'}{g^2}$$
:::

:::example
Derivează $f(x) = x^2 e^x$ și $g(x) = \dfrac{x + 1}{x - 1}$.
???
$f'(x) = 2x e^x + x^2 e^x = e^x(x^2 + 2x)$.
$g'(x) = \dfrac{(x - 1) - (x + 1)}{(x - 1)^2} = -\dfrac{2}{(x - 1)^2}$.
:::

## Derivata funcției compuse

:::rule
$$(f \circ u)'(x) = f'\big(u(x)\big) \cdot u'(x)$$
De exemplu: $(u^n)' = nu^{n-1}u'$, $\;(e^u)' = e^u u'$, $\;(\ln u)' = \dfrac{u'}{u}$, $\;(\sqrt{u})' = \dfrac{u'}{2\sqrt{u}}$, $\;(\sin u)' = u' \cos u$, $\;(\cos u)' = -u' \sin u$.
:::

:::example
Derivează $f(x) = \ln(x^2 + 1)$, $g(x) = \sin^3 x$ și $h(x) = e^{-x^2}$.
???
$f'(x) = \dfrac{2x}{x^2 + 1}$. $\;g'(x) = 3\sin^2 x \cos x$. $\;h'(x) = -2x e^{-x^2}$.
:::

:::tip
Derivezi „din afară spre înăuntru”: derivata funcției exterioare, calculată în funcția interioară, înmulțită cu derivata funcției interioare.
:::

## Derivata de ordinul al doilea

:::def
Dacă $f'$ este derivabilă, derivata ei se numește **derivata a doua**: $f'' = (f')'$. Analog se definesc derivatele de ordin superior $f^{(n)}$.
:::

:::example
Calculează $f''$ pentru $f(x) = x^3 - 3x^2 + 2$ și $f^{(n)}$ pentru $g(x) = e^{2x}$.
???
$f'(x) = 3x^2 - 6x$, $f''(x) = 6x - 6$.
$g'(x) = 2e^{2x}$, $g''(x) = 4e^{2x}$, deci $g^{(n)}(x) = 2^n e^{2x}$.
:::

:::note
Derivata a doua dă informații despre **convexitate**: dacă $f'' > 0$ pe un interval, graficul este convex („ține apa”); dacă $f'' < 0$, este concav.
:::
