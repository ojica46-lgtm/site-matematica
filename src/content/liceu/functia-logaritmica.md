---
summary: Logaritmul unui număr pozitiv, logaritmul natural ln și zecimal lg, funcția logaritmică, graficul, monotonia și legătura cu funcția exponențială.
---

## Logaritmul

:::def
Fie $a > 0$, $a \ne 1$ și $x > 0$. **Logaritmul** lui $x$ în baza $a$ este exponentul la care trebuie ridicat $a$ pentru a obține $x$:
$$\log_a x = y \iff a^y = x$$
:::

:::example
$\log_2 8 = 3$ pentru că $2^3 = 8$. $\;\log_3 \dfrac{1}{9} = -2$. $\;\log_5 1 = 0$. $\;\log_7 7 = 1$.
:::

:::def
- **Logaritmul natural**: $\ln x = \log_e x$.
- **Logaritmul zecimal**: $\lg x = \log_{10} x$.
:::

:::example
$\lg 1000 = 3$, $\;\lg 0{,}01 = -2$, $\;\ln e^5 = 5$, $\;\ln 1 = 0$.
:::

:::rule Proprietăți de bază
Pentru $a > 0$, $a \ne 1$ și $x, y > 0$:
$$a^{\log_a x} = x, \quad \log_a a^y = y, \quad \log_a(xy) = \log_a x + \log_a y, \quad \log_a \frac{x}{y} = \log_a x - \log_a y, \quad \log_a x^n = n \log_a x$$
:::

## Funcția logaritmică

:::def
Funcția $f: (0, \infty) \to \mathbb{R}$, $f(x) = \log_a x$ ($a > 0$, $a \ne 1$) se numește **funcția logaritmică**. Ea este inversa funcției exponențiale $g: \mathbb{R} \to (0, \infty)$, $g(x) = a^x$.
:::

:::prop
- Graficul trece prin $(1, 0)$ și este situat la dreapta axei $Oy$.
- Dacă $a > 1$ (de exemplu $\ln x$, $\lg x$), funcția este **strict crescătoare**: negativă pe $(0, 1)$ și pozitivă pe $(1, \infty)$.
- Dacă $0 < a < 1$, funcția este **strict descrescătoare**: pozitivă pe $(0, 1)$ și negativă pe $(1, \infty)$.
- Funcția este bijectivă de la $(0, \infty)$ la $\mathbb{R}$.
- Graficele lui $\log_a x$ și $a^x$ sunt simetrice față de dreapta $y = x$.
:::

:::rule Domeniul
Expresia $\log_{a} f(x)$ are sens doar dacă $f(x) > 0$ (iar baza este pozitivă și diferită de 1).
:::

:::example
Află domeniul maxim de definiție al funcției $f(x) = \ln(x^2 - 4)$.
???
$x^2 - 4 > 0 \iff x \in (-\infty, -2) \cup (2, \infty)$.
:::

## Ecuații logaritmice simple

:::rule
$\log_a f(x) = b \iff f(x) = a^b$ (și atunci automat $f(x) > 0$).
:::

:::example
Rezolvă ecuația $\log_2(x + 3) = 4$.
???
$x + 3 = 2^4 = 16$, deci $x = 13$.
:::

:::example
Rezolvă ecuația $\ln(2x - 1) = 0$.
???
$2x - 1 = e^0 = 1$, deci $x = 1$.
:::

:::example
Rezolvă ecuația $e^x = 5$.
???
Logaritmăm în baza $e$: $x = \ln 5$.
:::

:::tip
Logaritmul „aduce exponentul jos”. De aceea ecuațiile de forma $a^x = b$ se rezolvă cu $x = \log_a b$.
:::
