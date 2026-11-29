---
summary: Matrice inversabile, condiția de inversabilitate, calculul inversei pentru ordinele 2 și 3, ecuații matriceale.
---

## Matrice inversabile

:::def
O matrice $A \in \mathcal{M}_n(\mathbb{R})$ este **inversabilă** dacă există $A^{-1} \in \mathcal{M}_n(\mathbb{R})$ astfel încât
$$A \cdot A^{-1} = A^{-1} \cdot A = I_n$$
:::

:::rule
$A$ este inversabilă $\iff \det A \ne 0$.
:::

## Inversa unei matrice de ordin 2

:::rule
$$A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}, \; ad - bc \ne 0 \quad \Rightarrow \quad A^{-1} = \frac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$$
:::

:::example
Calculează inversa matricei $A = \begin{pmatrix} 3 & 1 \\ 5 & 2 \end{pmatrix}$.
???
$\det A = 6 - 5 = 1$, deci $A^{-1} = \begin{pmatrix} 2 & -1 \\ -5 & 3 \end{pmatrix}$.
:::

## Inversa unei matrice de ordin 3

:::rule Algoritm
1. Calculăm $\det A$ și verificăm că este nenul.
2. Scriem transpusa $A^t$.
3. Formăm **adjuncta** $A^*$, înlocuind fiecare element al lui $A^t$ cu complementul său algebric (calculat în $A^t$).
4. $A^{-1} = \dfrac{1}{\det A} \cdot A^*$.
:::

:::example
Calculează inversa matricei $A = \begin{pmatrix} 1 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 0 & 2 \end{pmatrix}$.
???
$\det A = 2 - 1 = 1$. $\;A^t = A$ (matricea este simetrică).
Complemenții algebrici: $\Gamma_{11} = 2$, $\Gamma_{12} = 0$, $\Gamma_{13} = -1$, $\Gamma_{21} = 0$, $\Gamma_{22} = 1$, $\Gamma_{23} = 0$, $\Gamma_{31} = -1$, $\Gamma_{32} = 0$, $\Gamma_{33} = 1$.
$A^{-1} = \begin{pmatrix} 2 & 0 & -1 \\ 0 & 1 & 0 \\ -1 & 0 & 1 \end{pmatrix}$. Verificare: $A \cdot A^{-1} = I_3$.
:::

:::prop
- $(A^{-1})^{-1} = A$, $\;(AB)^{-1} = B^{-1}A^{-1}$, $\;(A^t)^{-1} = (A^{-1})^t$;
- $\det(A^{-1}) = \dfrac{1}{\det A}$.
:::

## Ecuații matriceale

:::rule
Dacă $A$ și $B$ sunt inversabile:
$$AX = C \iff X = A^{-1}C, \qquad XA = C \iff X = CA^{-1}, \qquad AXB = C \iff X = A^{-1}CB^{-1}$$
:::

:::note
Ordinea contează: la $AX = C$ înmulțim **la stânga** cu $A^{-1}$, iar la $XA = C$ înmulțim **la dreapta**.
:::

:::example
Rezolvă ecuația $\begin{pmatrix} 3 & 1 \\ 5 & 2 \end{pmatrix} X = \begin{pmatrix} 1 & 0 \\ 2 & 1 \end{pmatrix}$.
???
$X = A^{-1}C = \begin{pmatrix} 2 & -1 \\ -5 & 3 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 2 & 1 \end{pmatrix} = \begin{pmatrix} 0 & -1 \\ 1 & 3 \end{pmatrix}$.
:::

:::tip
Inversa se poate afla și din relația Hamilton–Cayley: din $A^2 - tA + dI_2 = O_2$, cu $d \ne 0$, rezultă $A^{-1} = \dfrac{1}{d}(tI_2 - A)$.
:::
