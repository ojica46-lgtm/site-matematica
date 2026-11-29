---
summary: Sisteme de ecuații liniare, forma matriceală, sisteme Cramer, regula lui Cramer, metoda matriceală și sisteme omogene.
---

## Sisteme liniare

:::def
Un **sistem de $m$ ecuații liniare cu $n$ necunoscute** are forma
$$\begin{cases} a_{11}x_1 + a_{12}x_2 + \ldots + a_{1n}x_n = b_1 \\ \quad\vdots \\ a_{m1}x_1 + a_{m2}x_2 + \ldots + a_{mn}x_n = b_m \end{cases}$$
Matricea $A = (a_{ij})$ este **matricea sistemului**, iar $B = (b_i)$ este coloana termenilor liberi. Forma matriceală este $AX = B$.
:::

:::def
Un sistem este **compatibil determinat** dacă are soluție unică, **compatibil nedeterminat** dacă are o infinitate de soluții și **incompatibil** dacă nu are soluții.
:::

## Regula lui Cramer

:::def
Un sistem cu $n$ ecuații și $n$ necunoscute este **sistem Cramer** dacă $\Delta = \det A \ne 0$.
:::

:::rule
Un sistem Cramer este compatibil determinat, iar soluția este
$$x_k = \frac{\Delta_{x_k}}{\Delta}$$
unde $\Delta_{x_k}$ se obține din $\Delta$ înlocuind coloana necunoscutei $x_k$ cu coloana termenilor liberi.
:::

:::example
Rezolvă sistemul $\begin{cases} 2x + y = 5 \\ x - 3y = -1 \end{cases}$.
???
$\Delta = \begin{vmatrix} 2 & 1 \\ 1 & -3 \end{vmatrix} = -7$, $\;\Delta_x = \begin{vmatrix} 5 & 1 \\ -1 & -3 \end{vmatrix} = -14$, $\;\Delta_y = \begin{vmatrix} 2 & 5 \\ 1 & -1 \end{vmatrix} = -7$.
$x = 2$, $y = 1$.
:::

:::example
Rezolvă sistemul $\begin{cases} x + y + z = 6 \\ x - y + z = 2 \\ 2x + y - z = 1 \end{cases}$.
???
$\Delta = \begin{vmatrix} 1 & 1 & 1 \\ 1 & -1 & 1 \\ 2 & 1 & -1 \end{vmatrix} = 1 + 2 + 1 + 2 - 1 + 1 = 6$.
$\Delta_x = \begin{vmatrix} 6 & 1 & 1 \\ 2 & -1 & 1 \\ 1 & 1 & -1 \end{vmatrix} = 6 + 1 + 2 + 1 - 6 + 2 = 6$, deci $x = 1$.
Din primele două ecuații, prin scădere, $2y = 4$, $y = 2$, iar apoi $z = 3$. Soluția este $(1, 2, 3)$.
:::

## Metoda matriceală

:::rule
Dacă $\det A \ne 0$, din $AX = B$ rezultă $X = A^{-1}B$.
:::

## Sisteme omogene

:::def
Un sistem este **omogen** dacă toți termenii liberi sunt 0. El are întotdeauna soluția banală $(0, 0, \ldots, 0)$.
:::

:::prop
Un sistem omogen cu $n$ ecuații și $n$ necunoscute are și soluții nebanale dacă și numai dacă $\det A = 0$.
:::

:::example
Află $m$ astfel încât sistemul $\begin{cases} x + my = 0 \\ 2x + 4y = 0 \end{cases}$ să aibă și soluții nenule.
???
$\Delta = 4 - 2m = 0 \iff m = 2$. Atunci sistemul se reduce la $x + 2y = 0$, cu soluțiile $(-2t, t)$, $t \in \mathbb{R}$.
:::

:::note
Dacă $\det A = 0$, regula lui Cramer nu se aplică. Sistemul poate fi atunci nedeterminat sau incompatibil și se studiază cu rangul (teorema lui Rouché) sau cu metoda lui Gauss.
:::
