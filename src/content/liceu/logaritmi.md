---
summary: Logaritmul unui număr pozitiv, proprietățile logaritmilor, formula de schimbare a bazei, logaritmi zecimali și naturali, compararea logaritmilor.
---

## Definiție

:::def
Fie $a > 0$, $a \ne 1$ și $x > 0$. **Logaritmul** lui $x$ în baza $a$ este exponentul la care trebuie ridicat $a$ pentru a obține $x$:
$$\log_a x = y \iff a^y = x$$
:::

:::note
Condițiile de existență: **baza** este pozitivă și diferită de 1, iar **argumentul** este strict pozitiv.
:::

:::example
$\log_2 32 = 5$, $\;\log_3 \dfrac{1}{27} = -3$, $\;\log_4 2 = \dfrac{1}{2}$, $\;\log_{\frac{1}{2}} 8 = -3$, $\;\log_9 1 = 0$.
:::

:::def
$\lg x = \log_{10} x$ (logaritmul **zecimal**) și $\ln x = \log_e x$ (logaritmul **natural**), unde $e \approx 2{,}718$.
:::

## Proprietăți

:::rule
Pentru $a > 0$, $a \ne 1$, $x, y > 0$ și $r \in \mathbb{R}$:
$$\log_a 1 = 0, \qquad \log_a a = 1, \qquad a^{\log_a x} = x, \qquad \log_a a^r = r$$
$$\log_a(xy) = \log_a x + \log_a y, \qquad \log_a \frac{x}{y} = \log_a x - \log_a y$$
$$\log_a x^r = r \log_a x, \qquad \log_a \sqrt[n]{x} = \frac{1}{n} \log_a x$$
:::

:::example
Calculează $\log_6 4 + \log_6 9$ și $\log_3 54 - \log_3 2$.
???
$\log_6 4 + \log_6 9 = \log_6 36 = 2$. $\;\log_3 54 - \log_3 2 = \log_3 27 = 3$.
:::

:::note
$\log_a(x + y)$ **nu** este egal cu $\log_a x + \log_a y$. Logaritmul transformă produsele în sume, nu sumele în produse.
:::

## Schimbarea bazei

:::rule
Pentru $a, b > 0$, $a, b \ne 1$ și $x > 0$:
$$\log_a x = \frac{\log_b x}{\log_b a}, \qquad \log_a b = \frac{1}{\log_b a}, \qquad \log_{a^k} x = \frac{1}{k} \log_a x$$
:::

:::example
Calculează $\log_2 3 \cdot \log_3 4 \cdot \log_4 8$.
???
Trecem în baza 2: $\log_2 3 \cdot \dfrac{\log_2 4}{\log_2 3} \cdot \dfrac{\log_2 8}{\log_2 4} = \log_2 8 = 3$.
:::

:::example
Știind că $\log_2 3 = a$, exprimă $\log_2 18$ și $\log_{12} 9$ în funcție de $a$.
???
$\log_2 18 = \log_2(2 \cdot 9) = 1 + 2a$.
$\log_{12} 9 = \dfrac{\log_2 9}{\log_2 12} = \dfrac{2a}{2 + a}$.
:::

## Compararea logaritmilor

:::rule
- Dacă $a > 1$: $\log_a x < \log_a y \iff x < y$.
- Dacă $0 < a < 1$: $\log_a x < \log_a y \iff x > y$.
- Pentru $a > 1$: $\log_a x > 0 \iff x > 1$. Pentru $0 < a < 1$: $\log_a x > 0 \iff 0 < x < 1$.
:::

:::example
Compară $\log_3 10$ și $2$.
???
$2 = \log_3 9$, iar $10 > 9$ și baza $3 > 1$, deci $\log_3 10 > 2$.
:::

:::tip Câte cifre are un număr
Un număr natural $N \ge 1$ are $[\lg N] + 1$ cifre. De exemplu, $\lg 2^{100} = 100 \lg 2 \approx 30{,}1$, deci $2^{100}$ are 31 de cifre.
:::
