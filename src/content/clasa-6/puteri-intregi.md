---
summary: Puterea cu exponent natural a unui număr întreg, semnul puterii, regulile de calcul cu puteri și ordinea efectuării operațiilor în ℤ.
---

## Puterea unui număr întreg

:::def
Pentru $a \in \mathbb{Z}$ și $n \in \mathbb{N}$, $n \ge 2$:
$$a^n = \underbrace{a \cdot a \cdot \ldots \cdot a}_{n \text{ factori}}$$
Prin convenție, $a^1 = a$ și $a^0 = 1$ (pentru $a \ne 0$).
:::

:::rule Semnul puterii unui număr negativ
- Un număr negativ ridicat la o putere **pară** dă un rezultat **pozitiv**.
- Un număr negativ ridicat la o putere **impară** dă un rezultat **negativ**.
:::

:::example
$(-2)^4 = 16$, $\quad (-2)^3 = -8$, $\quad (-1)^{100} = 1$, $\quad (-1)^{101} = -1$.
:::

:::note
$(-3)^2 = 9$, dar $-3^2 = -9$! În $-3^2$, puterea se aplică doar lui 3, iar minusul rămâne în față.
:::

## Reguli de calcul cu puteri

:::prop
Pentru $a, b \in \mathbb{Z}$ și $m, n \in \mathbb{N}$:
- $a^m \cdot a^n = a^{m + n}$
- $a^m : a^n = a^{m - n}$ (pentru $a \ne 0$, $m \ge n$)
- $(a^m)^n = a^{m \cdot n}$
- $(a \cdot b)^n = a^n \cdot b^n$
- $(a : b)^n = a^n : b^n$ (când împărțirea se face exact)
:::

:::example
Calculează $(-2)^5 \cdot (-2)^3 : (-2)^6$.
???
$(-2)^{5 + 3 - 6} = (-2)^2 = 4$.
:::

:::example
Compară $(-2)^{30}$ și $(-3)^{20}$.
???
Ambele sunt pozitive (exponenți pari). $(-2)^{30} = 2^{30} = (2^3)^{10} = 8^{10}$ și $(-3)^{20} = 3^{20} = (3^2)^{10} = 9^{10}$.
Cum $8^{10} < 9^{10}$, avem $(-2)^{30} < (-3)^{20}$.
:::

## Ordinea efectuării operațiilor

:::rule
1. Ridicările la putere.
2. Înmulțirile și împărțirile, în ordinea în care apar, de la stânga la dreapta.
3. Adunările și scăderile, în ordinea în care apar.

Dacă există paranteze, se calculează întâi cele rotunde, apoi cele pătrate, apoi acoladele.
:::

:::example
Calculează $-2^3 + (-3)^2 \cdot 2 - 18 : (-6)$.
???
Puterile: $-2^3 = -8$, $(-3)^2 = 9$.
Înmulțirea și împărțirea: $9 \cdot 2 = 18$, $18 : (-6) = -3$.
Rezultatul: $-8 + 18 - (-3) = -8 + 18 + 3 = 13$.
:::

:::example
Calculează $\{[(-4) + 7 \cdot (-2)] : (-3) - 2^2\} \cdot (-1)^7$.
???
$7 \cdot (-2) = -14$, $\;-4 + (-14) = -18$, $\;-18 : (-3) = 6$.
$6 - 4 = 2$, iar $(-1)^7 = -1$.
Rezultatul: $2 \cdot (-1) = -2$.
:::
