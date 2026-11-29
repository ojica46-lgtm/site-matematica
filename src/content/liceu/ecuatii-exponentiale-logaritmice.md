---
summary: Ecuații exponențiale și logaritmice, aducerea la aceeași bază, logaritmarea, substituții, condiții de existență și inecuații simple.
---

## Ecuații exponențiale

:::rule Aceeași bază
Pentru $a > 0$, $a \ne 1$: $\;a^{f(x)} = a^{g(x)} \iff f(x) = g(x)$.
:::

:::example
Rezolvă ecuația $2^{x^2 - 3x} = \dfrac{1}{4}$.
???
$\dfrac{1}{4} = 2^{-2}$, deci $x^2 - 3x = -2$, $x^2 - 3x + 2 = 0$, $x \in \{1, 2\}$.
:::

:::rule Logaritmare
Pentru $b > 0$: $\;a^{f(x)} = b \iff f(x) = \log_a b$. Pentru $b \le 0$ ecuația nu are soluții.
:::

:::example
Rezolvă ecuația $3^{x + 1} = 5$.
???
$x + 1 = \log_3 5$, deci $x = \log_3 5 - 1 = \log_3 \dfrac{5}{3}$.
:::

:::rule Substituție
Ecuațiile în care apar $a^{2x}$ și $a^x$ se rezolvă cu $t = a^x > 0$.
:::

:::example
Rezolvă ecuația $9^x - 4 \cdot 3^x + 3 = 0$.
???
$t = 3^x > 0$: $t^2 - 4t + 3 = 0$, $t \in \{1, 3\}$. Deci $x \in \{0, 1\}$.
:::

:::example
Rezolvă ecuația $2^{x + 1} + 2^{x - 1} = 20$.
???
Dăm factor comun $2^{x - 1}$: $2^{x - 1}(4 + 1) = 20$, deci $2^{x - 1} = 4$, $x - 1 = 2$, $x = 3$.
:::

## Ecuații logaritmice

:::rule
1. Punem **condițiile de existență**: argumentele strict pozitive, bazele pozitive și diferite de 1.
2. Aducem ecuația la forma $\log_a f(x) = \log_a g(x)$ (atunci $f(x) = g(x)$) sau $\log_a f(x) = b$ (atunci $f(x) = a^b$).
3. Păstrăm doar soluțiile care respectă condițiile.
:::

:::example
Rezolvă ecuația $\log_2 x + \log_2(x - 2) = 3$.
???
Condiții: $x > 0$ și $x > 2$, deci $x > 2$. $\;\log_2 x(x - 2) = 3 \iff x^2 - 2x = 8 \iff x \in \{4, -2\}$. Rămâne $x = 4$.
:::

:::example
Rezolvă ecuația $\lg(x + 1) = \lg(2x - 3)$.
???
Condiții: $x > -1$ și $x > \dfrac{3}{2}$. $\;x + 1 = 2x - 3 \iff x = 4$, care respectă condițiile.
:::

:::example
Rezolvă ecuația $\log_3^2 x - 3\log_3 x + 2 = 0$.
???
Condiție $x > 0$. $t = \log_3 x$: $t^2 - 3t + 2 = 0$, $t \in \{1, 2\}$. $\;x \in \{3, 9\}$.
:::

:::note
Proprietatea $\log_a f + \log_a g = \log_a(fg)$ se aplică doar după ce am impus $f > 0$ și $g > 0$. Altfel pot apărea soluții străine.
:::

## Inecuații simple

:::rule
- $a > 1$: $\;a^{f(x)} < a^{g(x)} \iff f(x) < g(x)$ și $\log_a f(x) < \log_a g(x) \iff 0 < f(x) < g(x)$.
- $0 < a < 1$: sensul inegalității se schimbă.
:::

:::example
Rezolvă inecuația $\log_{\frac{1}{2}}(x - 1) > -2$.
???
Condiție $x > 1$. $\;-2 = \log_{\frac{1}{2}} 4$, baza este subunitară, deci $x - 1 < 4$, $x < 5$. $\;S = (1, 5)$.
:::
