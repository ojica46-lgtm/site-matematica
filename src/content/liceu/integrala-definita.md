---
summary: Integrala definită, sume Riemann, formula Leibniz–Newton, proprietățile integralei definite, integrarea funcțiilor pare, impare și periodice.
---

## Definiție

:::def
Fie $f: [a, b] \to \mathbb{R}$. Împărțim $[a, b]$ în $n$ intervale prin punctele $a = x_0 < x_1 < \ldots < x_n = b$ și alegem în fiecare interval un punct $\xi_i$. **Suma Riemann** este
$$\sigma = \sum_{i=1}^{n} f(\xi_i)(x_i - x_{i-1})$$
Dacă, atunci când lungimea celui mai mare interval tinde la 0, sumele Riemann au o limită finită (aceeași pentru orice alegere), $f$ este **integrabilă**, iar limita este $\displaystyle\int_a^b f(x)\,dx$.
:::

:::note
Pentru $f \ge 0$, suma Riemann este suma ariilor unor dreptunghiuri, iar integrala este aria de sub grafic. Orice funcție continuă (și orice funcție monotonă) pe $[a, b]$ este integrabilă.
:::

## Formula Leibniz–Newton

:::rule
Dacă $f: [a, b] \to \mathbb{R}$ este integrabilă și are o primitivă $F$, atunci
$$\int_a^b f(x)\,dx = F(b) - F(a) = F(x)\Big|_a^b$$
:::

:::example
Calculează $\displaystyle\int_1^2 (3x^2 + 1)\,dx$ și $\displaystyle\int_0^{\pi} \sin x\,dx$.
???
$(x^3 + x)\Big|_1^2 = 10 - 2 = 8$.
$-\cos x\Big|_0^{\pi} = 1 - (-1) = 2$.
:::

## Proprietăți

:::prop
- $\displaystyle\int_a^b (\alpha f + \beta g) = \alpha \int_a^b f + \beta \int_a^b g$ (liniaritate);
- $\displaystyle\int_a^b f = \int_a^c f + \int_c^b f$ (aditivitate la interval);
- $\displaystyle\int_a^a f = 0$ și $\displaystyle\int_b^a f = -\int_a^b f$;
- dacă $f \ge 0$ pe $[a, b]$, atunci $\displaystyle\int_a^b f \ge 0$; dacă $f \le g$, atunci $\displaystyle\int_a^b f \le \int_a^b g$ (monotonie);
- dacă $m \le f \le M$ pe $[a, b]$, atunci $m(b - a) \le \displaystyle\int_a^b f \le M(b - a)$.
:::

:::example
Calculează $\displaystyle\int_{-1}^{2} \left|x\right|\,dx$.
???
$\displaystyle\int_{-1}^{0} (-x)\,dx + \int_0^2 x\,dx = \dfrac{1}{2} + 2 = \dfrac{5}{2}$.
:::

## Funcții pare, impare, periodice

:::prop
Pentru $f$ continuă pe $[-a, a]$:
- dacă $f$ este **impară**, $\displaystyle\int_{-a}^{a} f(x)\,dx = 0$;
- dacă $f$ este **pară**, $\displaystyle\int_{-a}^{a} f(x)\,dx = 2\int_0^a f(x)\,dx$.
Dacă $f$ este periodică de perioadă $T$, $\displaystyle\int_a^{a + T} f(x)\,dx$ nu depinde de $a$.
:::

:::example
Calculează $\displaystyle\int_{-1}^{1} x^3 \cos x\,dx$.
???
Funcția $x^3 \cos x$ este impară (produs dintre o funcție impară și una pară), iar intervalul este simetric, deci integrala este 0.
:::

## Funcția integrală

:::rule
Dacă $f$ este continuă pe $I$ și $a \in I$, funcția $F(x) = \displaystyle\int_a^x f(t)\,dt$ este derivabilă și $F'(x) = f(x)$. Deci $F$ este primitiva lui $f$ care se anulează în $a$.
:::

:::example
Calculează $\lim\limits_{x \to 0} \dfrac{1}{x}\displaystyle\int_0^x e^{t^2}\,dt$.
???
Caz $\dfrac{0}{0}$. Cu l'Hospital: $\lim\limits_{x \to 0} \dfrac{e^{x^2}}{1} = 1$.
:::

:::rule Limite de șiruri cu sume Riemann
Dacă $f$ este continuă pe $[0, 1]$:
$$\lim_{n \to \infty} \frac{1}{n}\sum_{k=1}^{n} f\left(\frac{k}{n}\right) = \int_0^1 f(x)\,dx$$
:::

:::example
Calculează $\lim\limits_{n \to \infty} \dfrac{1^2 + 2^2 + \ldots + n^2}{n^3}$.
???
$\dfrac{1}{n}\displaystyle\sum_{k=1}^{n} \left(\dfrac{k}{n}\right)^2 \to \int_0^1 x^2\,dx = \dfrac{1}{3}$.
:::
