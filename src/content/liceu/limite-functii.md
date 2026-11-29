---
summary: Limita unei funcții într-un punct, limite laterale, operații cu limite, limite remarcabile, cazuri de nedeterminare și calculul limitelor.
---

## Limita într-un punct

:::def
Funcția $f$ are **limita** $\ell$ în punctul $x_0$ dacă valorile $f(x)$ se apropie oricât de mult de $\ell$ atunci când $x$ se apropie de $x_0$ (cu $x \ne x_0$). Scriem $\lim\limits_{x \to x_0} f(x) = \ell$.
Formal: pentru orice șir $x_n \to x_0$, $x_n \ne x_0$, din domeniu, avem $f(x_n) \to \ell$.
:::

:::def
**Limitele laterale**: $\ell_s = \lim\limits_{x \nearrow x_0} f(x)$ (cu $x < x_0$) și $\ell_d = \lim\limits_{x \searrow x_0} f(x)$ (cu $x > x_0$).
:::

:::rule
$f$ are limită în $x_0$ $\iff$ limitele laterale există și sunt egale; atunci limita este valoarea lor comună.
:::

:::example
Are limită în 0 funcția $f(x) = \dfrac{\left|x\right|}{x}$?
???
Pentru $x < 0$, $f(x) = -1$, deci $\ell_s = -1$. Pentru $x > 0$, $f(x) = 1$, deci $\ell_d = 1$. Limitele laterale diferă, deci $f$ nu are limită în 0.
:::

## Calculul limitelor

:::rule
Pentru funcțiile elementare (polinoame, raționale, radicali, exponențiale, logaritmice, trigonometrice), dacă $x_0$ aparține domeniului, $\lim\limits_{x \to x_0} f(x) = f(x_0)$.
:::

:::rule Limite la infinit
$$\lim_{x \to \infty} \frac{1}{x} = 0, \quad \lim_{x \to \infty} a^x = \begin{cases} +\infty, & a > 1 \\ 0, & 0 < a < 1 \end{cases}, \quad \lim_{x \to \infty} \ln x = +\infty, \quad \lim_{x \searrow 0} \ln x = -\infty$$
$$\lim_{x \searrow 0} \frac{1}{x} = +\infty, \qquad \lim_{x \nearrow 0} \frac{1}{x} = -\infty$$
:::

:::example
Calculează $\lim\limits_{x \to 2} \dfrac{x^2 - 4}{x - 2}$.
???
Caz $\dfrac{0}{0}$. Simplificăm: $\dfrac{(x - 2)(x + 2)}{x - 2} = x + 2 \to 4$.
:::

:::example
Calculează $\lim\limits_{x \to \infty} \dfrac{2x^3 - x}{x^3 + 5}$ și $\lim\limits_{x \to -\infty} \dfrac{x^2 + 1}{x - 3}$.
???
Prima: grade egale, limita este 2. A doua: gradul numărătorului este mai mare, $\dfrac{x^2 + 1}{x - 3} \approx x \to -\infty$.
:::

## Limite remarcabile

:::rule
$$\lim_{x \to 0} \frac{\sin x}{x} = 1, \qquad \lim_{x \to 0} \frac{\operatorname{tg} x}{x} = 1, \qquad \lim_{x \to 0} \frac{\arcsin x}{x} = 1$$
$$\lim_{x \to 0} \frac{\ln(1 + x)}{x} = 1, \qquad \lim_{x \to 0} \frac{e^x - 1}{x} = 1, \qquad \lim_{x \to 0} \frac{a^x - 1}{x} = \ln a$$
$$\lim_{x \to 0} (1 + x)^{\frac{1}{x}} = e, \qquad \lim_{x \to 0} \frac{(1 + x)^r - 1}{x} = r$$
Ele rămân valabile dacă înlocuim $x$ cu o funcție $u(x) \to 0$.
:::

:::example
Calculează $\lim\limits_{x \to 0} \dfrac{\sin 3x}{x}$ și $\lim\limits_{x \to 0} \dfrac{e^{2x} - 1}{\sin x}$.
???
$\dfrac{\sin 3x}{x} = 3 \cdot \dfrac{\sin 3x}{3x} \to 3$.
$\dfrac{e^{2x} - 1}{\sin x} = \dfrac{e^{2x} - 1}{2x} \cdot \dfrac{x}{\sin x} \cdot 2 \to 2$.
:::

:::rule Comparații la infinit
Pentru $x \to \infty$, exponențiala crește mai repede decât orice putere, iar orice putere pozitivă crește mai repede decât logaritmul:
$$\lim_{x \to \infty} \frac{x^n}{e^x} = 0, \qquad \lim_{x \to \infty} \frac{\ln x}{x^k} = 0 \;(k > 0)$$
:::

:::example
Calculează $\lim\limits_{x \to \infty} \left(\sqrt{x^2 + x} - x\right)$.
???
Amplificăm cu conjugata: $\dfrac{x}{\sqrt{x^2 + x} + x} = \dfrac{1}{\sqrt{1 + \frac{1}{x}} + 1} \to \dfrac{1}{2}$.
:::
