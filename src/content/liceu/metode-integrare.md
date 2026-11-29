---
summary: Metode de calcul al integralelor, integrarea prin părți, schimbarea de variabilă și integrarea funcțiilor raționale simple.
---

## Integrarea prin părți

:::rule
Dacă $f, g$ sunt derivabile cu derivatele continue:
$$\int f(x) g'(x)\,dx = f(x)g(x) - \int f'(x) g(x)\,dx$$
$$\int_a^b f(x) g'(x)\,dx = f(x)g(x)\Big|_a^b - \int_a^b f'(x) g(x)\,dx$$
:::

:::tip Ce alegem drept f
Alegem drept $f$ funcția care se simplifică prin derivare (polinoame, $\ln x$, $\operatorname{arctg} x$), iar drept $g'$ funcția ușor de integrat ($e^x$, $\sin x$, $\cos x$, puteri).
:::

:::example
Calculează $\displaystyle\int_0^1 x e^x\,dx$.
???
$f(x) = x$, $g'(x) = e^x$, deci $f'(x) = 1$, $g(x) = e^x$.
$x e^x\Big|_0^1 - \displaystyle\int_0^1 e^x\,dx = e - (e - 1) = 1$.
:::

:::example
Calculează $\displaystyle\int_1^e \ln x\,dx$.
???
$f(x) = \ln x$, $g'(x) = 1$, deci $g(x) = x$.
$x \ln x\Big|_1^e - \displaystyle\int_1^e x \cdot \dfrac{1}{x}\,dx = e - (e - 1) = 1$.
:::

:::example
Calculează $\displaystyle\int x \sin x\,dx$.
???
$f = x$, $g' = \sin x$, $g = -\cos x$: $\;-x\cos x + \displaystyle\int \cos x\,dx = -x \cos x + \sin x + \mathcal{C}$.
:::

## Schimbarea de variabilă

:::rule
Dacă $u: [a, b] \to J$ are derivata continuă și $f$ este continuă pe $J$:
$$\int_a^b f\big(u(x)\big) u'(x)\,dx = \int_{u(a)}^{u(b)} f(t)\,dt$$
Notăm $t = u(x)$, $dt = u'(x)\,dx$ și **schimbăm și capetele**.
:::

:::example
Calculează $\displaystyle\int_0^1 \dfrac{x}{x^2 + 1}\,dx$.
???
$t = x^2 + 1$, $dt = 2x\,dx$; capetele devin 1 și 2.
$\dfrac{1}{2}\displaystyle\int_1^2 \dfrac{dt}{t} = \dfrac{1}{2}\ln 2$.
:::

:::example
Calculează $\displaystyle\int_0^{\frac{\pi}{2}} \sin^2 x \cos x\,dx$.
???
$t = \sin x$, $dt = \cos x\,dx$; capetele devin 0 și 1. $\;\displaystyle\int_0^1 t^2\,dt = \dfrac{1}{3}$.
:::

:::example
Calculează $\displaystyle\int_1^e \dfrac{\ln x}{x}\,dx$.
???
$t = \ln x$, $dt = \dfrac{dx}{x}$; capetele devin 0 și 1. $\;\displaystyle\int_0^1 t\,dt = \dfrac{1}{2}$.
:::

## Integrarea funcțiilor raționale

:::rule
- Dacă gradul numărătorului este cel puțin gradul numitorului, împărțim întâi polinoamele.
- Fracțiile cu numitor descompus în factori de gradul I se descompun în **fracții simple**: $\dfrac{1}{(x - a)(x - b)} = \dfrac{1}{a - b}\left(\dfrac{1}{x - a} - \dfrac{1}{x - b}\right)$.
- Pentru numitor $x^2 + px + q$ cu $\Delta < 0$ restrângem pătratul și folosim $\displaystyle\int \frac{dx}{x^2 + a^2}$.
:::

:::example
Calculează $\displaystyle\int_1^2 \dfrac{dx}{x(x + 1)}$.
???
$\dfrac{1}{x(x + 1)} = \dfrac{1}{x} - \dfrac{1}{x + 1}$. $\;\left(\ln x - \ln(x + 1)\right)\Big|_1^2 = \ln \dfrac{2}{3} - \ln \dfrac{1}{2} = \ln \dfrac{4}{3}$.
:::

:::example
Calculează $\displaystyle\int_0^1 \dfrac{dx}{x^2 + 2x + 2}$.
???
$x^2 + 2x + 2 = (x + 1)^2 + 1$. $\;\operatorname{arctg}(x + 1)\Big|_0^1 = \operatorname{arctg} 2 - \dfrac{\pi}{4}$.
:::
