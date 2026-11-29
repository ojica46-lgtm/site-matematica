---
summary: Binomul lui Newton, coeficienții binomiali, termenul general al dezvoltării, triunghiul lui Pascal și sume de combinări.
---

## Formula binomului lui Newton

:::rule
Pentru orice $a, b \in \mathbb{C}$ și $n \in \mathbb{N}^*$:
$$(a + b)^n = C_n^0 a^n + C_n^1 a^{n-1} b + C_n^2 a^{n-2} b^2 + \ldots + C_n^n b^n$$
Numerele $C_n^k$ se numesc **coeficienți binomiali**.
:::

:::rule Termenul general
Termenul de rang $k + 1$ al dezvoltării este
$$T_{k+1} = C_n^k a^{n-k} b^k, \quad k = 0, 1, \ldots, n$$
Dezvoltarea are $n + 1$ termeni.
:::

:::example
Dezvoltă $(x + 2)^4$.
???
$x^4 + 4 \cdot x^3 \cdot 2 + 6 \cdot x^2 \cdot 4 + 4 \cdot x \cdot 8 + 16 = x^4 + 8x^3 + 24x^2 + 32x + 16$.
:::

:::note
Pentru $(a - b)^n$ semnele alternează: $T_{k+1} = (-1)^k C_n^k a^{n-k} b^k$.
:::

## Triunghiul lui Pascal

:::rule
Coeficienții binomiali se pot scrie pe rânduri: fiecare număr este suma celor două numere de deasupra lui (aceasta este relația $C_n^k = C_{n-1}^{k-1} + C_{n-1}^k$).
:::

| $n$ | coeficienți |
|---|---|
| 0 | 1 |
| 1 | 1, 1 |
| 2 | 1, 2, 1 |
| 3 | 1, 3, 3, 1 |
| 4 | 1, 4, 6, 4, 1 |
| 5 | 1, 5, 10, 10, 5, 1 |

## Termeni cu proprietăți date

:::example
Află termenul care nu conține pe $x$ din dezvoltarea $\left(x + \dfrac{1}{x^2}\right)^9$.
???
$T_{k+1} = C_9^k x^{9-k} x^{-2k} = C_9^k x^{9 - 3k}$. Din $9 - 3k = 0$ rezultă $k = 3$, deci termenul este $T_4 = C_9^3 = 84$.
:::

:::example
Câți termeni raționali are dezvoltarea $\left(\sqrt{2} + \sqrt[3]{3}\right)^{12}$?
???
$T_{k+1} = C_{12}^k \cdot 2^{\frac{12 - k}{2}} \cdot 3^{\frac{k}{3}}$. Termenul este rațional dacă $12 - k$ este par și $k$ este multiplu de 3, adică $k$ este multiplu de 6: $k \in \{0, 6, 12\}$. Sunt 3 termeni raționali.
:::

## Sume de combinări

:::prop
$$C_n^0 + C_n^1 + \ldots + C_n^n = 2^n$$
$$C_n^0 - C_n^1 + C_n^2 - \ldots + (-1)^n C_n^n = 0$$
$$C_n^0 + C_n^2 + C_n^4 + \ldots = C_n^1 + C_n^3 + C_n^5 + \ldots = 2^{n-1}$$
:::

:::tip De unde vin
Se pune $a = b = 1$, respectiv $a = 1$, $b = -1$ în formula binomului. Suma coeficienților unei dezvoltări se obține dând variabilei valoarea 1.
:::

:::example
Suma coeficienților binomiali ai dezvoltării $(x + 3)^n$ este 64. Află $n$ și termenul din mijloc.
???
$2^n = 64$, deci $n = 6$. Dezvoltarea are 7 termeni, iar cel din mijloc este $T_4 = C_6^3 x^3 \cdot 3^3 = 540x^3$.
:::
