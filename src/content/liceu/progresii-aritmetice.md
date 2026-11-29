---
summary: Progresia aritmetică, rația, termenul general, condiția ca trei numere să fie în progresie aritmetică și suma primilor n termeni.
---

## Definiție

:::def
Un șir $(a_n)_{n \ge 1}$ se numește **progresie aritmetică** dacă fiecare termen, începând cu al doilea, se obține din cel anterior adunând același număr $r$, numit **rația** progresiei:
$$a_{n+1} = a_n + r, \quad n \ge 1$$
:::

:::example
$2, 5, 8, 11, \ldots$ este o progresie aritmetică cu $a_1 = 2$ și $r = 3$. $\;10, 6, 2, -2, \ldots$ are $r = -4$.
:::

:::note
Dacă $r > 0$ progresia este strict crescătoare, dacă $r < 0$ strict descrescătoare, iar dacă $r = 0$ este constantă.
:::

## Termenul general

:::rule
$$a_n = a_1 + (n - 1)r$$
Mai general, $a_n = a_k + (n - k)r$.
:::

:::example
Într-o progresie aritmetică, $a_1 = 3$ și $r = 4$. Află $a_{20}$.
???
$a_{20} = 3 + 19 \cdot 4 = 79$.
:::

:::example
Într-o progresie aritmetică, $a_3 = 7$ și $a_8 = 22$. Află $a_1$ și $r$.
???
$a_8 - a_3 = 5r = 15$, deci $r = 3$. $\;a_1 = a_3 - 2r = 1$.
:::

## Proprietatea termenilor

:::prop
Trei numere $a, b, c$ (în această ordine) sunt termeni consecutivi ai unei progresii aritmetice dacă și numai dacă termenul din mijloc este **media aritmetică** a vecinilor:
$$b = \frac{a + c}{2} \iff 2b = a + c$$
:::

:::example
Află $x$ astfel încât numerele $x - 1$, $2x + 1$, $5x - 3$ să fie în progresie aritmetică.
???
$2(2x + 1) = (x - 1) + (5x - 3)$, deci $4x + 2 = 6x - 4$ și $x = 3$. Numerele sunt $2, 7, 12$.
:::

:::prop
Termenii egal depărtați de extremi au aceeași sumă: $a_1 + a_n = a_2 + a_{n-1} = a_k + a_{n-k+1}$.
:::

## Suma primilor n termeni

:::rule
$$S_n = a_1 + a_2 + \ldots + a_n = \frac{(a_1 + a_n) \cdot n}{2} = \frac{[2a_1 + (n - 1)r] \cdot n}{2}$$
:::

:::tip De unde vine
Scriem suma de două ori, o dată crescător și o dată descrescător, și adunăm: fiecare pereche are suma $a_1 + a_n$, iar perechile sunt $n$. Deci $2S_n = n(a_1 + a_n)$.
:::

:::example
Calculează suma $1 + 4 + 7 + \ldots + 100$.
???
Progresie cu $a_1 = 1$, $r = 3$. Din $1 + (n - 1) \cdot 3 = 100$ rezultă $n = 34$ termeni.
$S_{34} = \dfrac{(1 + 100) \cdot 34}{2} = 1\,717$.
:::

:::example
Câți termeni ai progresiei $5, 9, 13, \ldots$ trebuie adunați pentru a obține suma 230?
???
$S_n = \dfrac{[10 + 4(n - 1)]n}{2} = (2n + 3)n = 230$, deci $2n^2 + 3n - 230 = 0$.
$\Delta = 9 + 1\,840 = 1\,849 = 43^2$, $n = \dfrac{-3 + 43}{4} = 10$.
:::

:::rule Legătura dintre suma și termeni
$a_n = S_n - S_{n-1}$ pentru $n \ge 2$, iar $a_1 = S_1$.
:::
