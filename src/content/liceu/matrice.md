---
summary: Matrice, tipuri de matrice, egalitatea, adunarea, înmulțirea cu un scalar, înmulțirea matricelor, transpusa și puterile unei matrice.
---

## Noțiunea de matrice

:::def
O **matrice** cu $m$ linii și $n$ coloane este un tablou de numere
$$A = \begin{pmatrix} a_{11} & a_{12} & \cdots & a_{1n} \\ a_{21} & a_{22} & \cdots & a_{2n} \\ \vdots & & & \vdots \\ a_{m1} & a_{m2} & \cdots & a_{mn} \end{pmatrix}$$
$a_{ij}$ este elementul de pe linia $i$ și coloana $j$. Mulțimea acestor matrice cu elemente reale se notează $\mathcal{M}_{m,n}(\mathbb{R})$. Dacă $m = n$, matricea este **pătratică** de ordin $n$, iar mulțimea lor se notează $\mathcal{M}_n(\mathbb{R})$.
:::

:::def
- **Diagonala principală** a unei matrice pătratice: elementele $a_{11}, a_{22}, \ldots, a_{nn}$. **Urma** este suma lor: $\operatorname{tr} A = a_{11} + \ldots + a_{nn}$.
- **Matricea unitate** $I_n$: 1 pe diagonala principală și 0 în rest.
- **Matricea nulă** $O_{m,n}$: toate elementele 0.
:::

## Operații

:::rule
- **Egalitate**: $A = B$ dacă au aceleași dimensiuni și $a_{ij} = b_{ij}$ pentru orice $i, j$.
- **Adunare** (aceleași dimensiuni): $(A + B)_{ij} = a_{ij} + b_{ij}$.
- **Înmulțirea cu un scalar**: $(\lambda A)_{ij} = \lambda a_{ij}$.
- **Transpusa**: $A^t$ are liniile lui $A$ drept coloane, $(A^t)_{ij} = a_{ji}$.
:::

## Înmulțirea matricelor

:::rule
Produsul $A \cdot B$ există dacă numărul de coloane al lui $A$ este egal cu numărul de linii al lui $B$. Pentru $A \in \mathcal{M}_{m,n}$ și $B \in \mathcal{M}_{n,p}$, $AB \in \mathcal{M}_{m,p}$ și
$$(AB)_{ij} = a_{i1} b_{1j} + a_{i2} b_{2j} + \ldots + a_{in} b_{nj}$$
adică elementul de pe poziția $(i, j)$ se obține înmulțind linia $i$ a lui $A$ cu coloana $j$ a lui $B$.
:::

:::example
Calculează $AB$ și $BA$ pentru $A = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$ și $B = \begin{pmatrix} 3 & 0 \\ 1 & 2 \end{pmatrix}$.
???
$AB = \begin{pmatrix} 1 \cdot 3 + 2 \cdot 1 & 1 \cdot 0 + 2 \cdot 2 \\ 0 \cdot 3 + 1 \cdot 1 & 0 \cdot 0 + 1 \cdot 2 \end{pmatrix} = \begin{pmatrix} 5 & 4 \\ 1 & 2 \end{pmatrix}$.
$BA = \begin{pmatrix} 3 & 6 \\ 1 & 4 \end{pmatrix}$. Se vede că $AB \ne BA$.
:::

:::prop
- Înmulțirea matricelor este **asociativă** și distributivă față de adunare, dar **nu este comutativă**.
- $A \cdot I_n = I_n \cdot A = A$ pentru $A \in \mathcal{M}_n$.
- $(AB)^t = B^t A^t$.
- Din $AB = O$ **nu** rezultă neapărat $A = O$ sau $B = O$.
:::

## Puterile unei matrice

:::def
Pentru $A \in \mathcal{M}_n$: $A^0 = I_n$, $A^1 = A$, $A^{k+1} = A^k \cdot A$.
:::

:::example
Calculează $A^n$ pentru $A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$.
???
$A^2 = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$, $A^3 = \begin{pmatrix} 1 & 3 \\ 0 & 1 \end{pmatrix}$. Bănuim $A^n = \begin{pmatrix} 1 & n \\ 0 & 1 \end{pmatrix}$ și demonstrăm prin inducție: $A^{n+1} = A^n A = \begin{pmatrix} 1 & n + 1 \\ 0 & 1 \end{pmatrix}$.
:::

:::rule Relația Hamilton–Cayley (ordinul 2)
Pentru $A \in \mathcal{M}_2(\mathbb{R})$:
$$A^2 - (\operatorname{tr} A) \cdot A + (\det A) \cdot I_2 = O_2$$
unde $\det A = a_{11} a_{22} - a_{12} a_{21}$.
:::

:::example
Pentru $A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$, exprimă $A^2$ în funcție de $A$ și $I_2$.
???
$\operatorname{tr} A = 4$, $\det A = 3$, deci $A^2 = 4A - 3I_2$.
:::

:::tip
Dacă o matrice se scrie $A = I_n + B$ cu $B^2 = O$, atunci $A^n = I_n + nB$ (binomul lui Newton, pentru că $I_n$ comută cu $B$).
:::
