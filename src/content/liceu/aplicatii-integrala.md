---
summary: Aplicații ale integralei definite, aria unei suprafețe plane, aria dintre două grafice, volumul corpurilor de rotație.
---

## Aria subgraficului

:::rule
Dacă $f: [a, b] \to \mathbb{R}$ este continuă și $f \ge 0$, aria mulțimii $\Gamma_f = \{(x, y) \mid a \le x \le b,\ 0 \le y \le f(x)\}$ este
$$\mathcal{A}(\Gamma_f) = \int_a^b f(x)\,dx$$
:::

:::example
Calculează aria suprafeței cuprinse între graficul funcției $f(x) = x^2$, axa $Ox$ și dreptele $x = 0$, $x = 3$.
???
$\displaystyle\int_0^3 x^2\,dx = \dfrac{x^3}{3}\Big|_0^3 = 9$.
:::

:::rule Funcții care schimbă semnul
În general, aria dintre grafic și $Ox$ este
$$\mathcal{A} = \int_a^b \left|f(x)\right|\,dx$$
Pe porțiunile unde $f < 0$, integrala se ia cu semn schimbat.
:::

:::example
Calculează aria cuprinsă între graficul funcției $f(x) = \sin x$ și axa $Ox$, pentru $x \in [0, 2\pi]$.
???
$\displaystyle\int_0^{\pi} \sin x\,dx - \int_{\pi}^{2\pi} \sin x\,dx = 2 + 2 = 4$. (Fără modul, integrala pe $[0, 2\pi]$ ar fi 0.)
:::

## Aria dintre două grafice

:::rule
Dacă $f$ și $g$ sunt continue și $g(x) \le f(x)$ pe $[a, b]$:
$$\mathcal{A} = \int_a^b \big(f(x) - g(x)\big)\,dx$$
:::

:::example
Calculează aria cuprinsă între parabola $y = x^2$ și dreapta $y = x + 2$.
???
Intersecțiile: $x^2 = x + 2 \iff x \in \{-1, 2\}$. Pe $[-1, 2]$ dreapta este deasupra parabolei.
$\mathcal{A} = \displaystyle\int_{-1}^{2} (x + 2 - x^2)\,dx = \left(\dfrac{x^2}{2} + 2x - \dfrac{x^3}{3}\right)\Big|_{-1}^{2} = \dfrac{10}{3} + \dfrac{7}{6} = \dfrac{9}{2}$.
:::

:::tip
Desenează întâi graficele pentru a vedea care funcție este „deasupra” și unde se intersectează.
:::

## Volumul corpurilor de rotație

:::rule
Dacă $f: [a, b] \to \mathbb{R}$ este continuă, prin rotirea subgraficului lui $f$ în jurul axei $Ox$ se obține un corp cu volumul
$$\mathcal{V} = \pi \int_a^b f^2(x)\,dx$$
:::

:::example
Calculează volumul corpului obținut prin rotirea graficului funcției $f(x) = \sqrt{x}$, $x \in [0, 4]$, în jurul axei $Ox$.
???
$\mathcal{V} = \pi \displaystyle\int_0^4 x\,dx = \pi \cdot \dfrac{x^2}{2}\Big|_0^4 = 8\pi$.
:::

:::example
Demonstrează formula volumului conului cu raza $R$ și înălțimea $h$.
???
Conul se obține rotind graficul funcției $f(x) = \dfrac{R}{h}x$, $x \in [0, h]$.
$\mathcal{V} = \pi \displaystyle\int_0^h \dfrac{R^2}{h^2}x^2\,dx = \pi \dfrac{R^2}{h^2} \cdot \dfrac{h^3}{3} = \dfrac{\pi R^2 h}{3}$.
:::

:::fun
La fel se obține și volumul sferei: rotind semicercul $f(x) = \sqrt{R^2 - x^2}$, $x \in [-R, R]$, rezultă $\pi\displaystyle\int_{-R}^{R}(R^2 - x^2)\,dx = \dfrac{4\pi R^3}{3}$, formula pe care Arhimede a găsit-o fără integrale, cu peste 2 000 de ani în urmă.
:::
