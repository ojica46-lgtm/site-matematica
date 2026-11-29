---
summary: Determinantul unei matrice pătratice de ordin 2 și 3, regula lui Sarrus, proprietățile determinanților, dezvoltarea după o linie și aplicații în geometrie.
---

## Determinantul de ordin 2

:::def
$$\begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc$$
:::

## Determinantul de ordin 3

:::rule Regula lui Sarrus
$$\begin{vmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{vmatrix} = a_{11}a_{22}a_{33} + a_{12}a_{23}a_{31} + a_{13}a_{21}a_{32} - a_{13}a_{22}a_{31} - a_{11}a_{23}a_{32} - a_{12}a_{21}a_{33}$$
Se copiază primele două linii sub determinant; produsele pe diagonalele „în jos” se adună, iar cele pe diagonalele „în sus” se scad.
:::

:::example
Calculează $\begin{vmatrix} 1 & 2 & 0 \\ 3 & 1 & 2 \\ 0 & 1 & 1 \end{vmatrix}$.
???
$1 \cdot 1 \cdot 1 + 2 \cdot 2 \cdot 0 + 0 \cdot 3 \cdot 1 - 0 \cdot 1 \cdot 0 - 1 \cdot 2 \cdot 1 - 2 \cdot 3 \cdot 1 = 1 - 2 - 6 = -7$.
:::

## Dezvoltarea după o linie sau o coloană

:::def
**Complementul algebric** al elementului $a_{ij}$ este $\Gamma_{ij} = (-1)^{i+j} d_{ij}$, unde $d_{ij}$ este determinantul obținut eliminând linia $i$ și coloana $j$.
:::

:::rule
$$\det A = a_{i1}\Gamma_{i1} + a_{i2}\Gamma_{i2} + \ldots + a_{in}\Gamma_{in}$$
pentru orice linie $i$ (analog pentru coloane). Se alege linia sau coloana cu cele mai multe zerouri.
:::

## Proprietăți

:::prop
- $\det A^t = \det A$.
- Dacă o linie (coloană) are numai zerouri, determinantul este 0.
- Dacă două linii (coloane) sunt egale sau proporționale, determinantul este 0.
- Schimbând între ele două linii, determinantul își schimbă semnul.
- Un factor comun al unei linii iese în fața determinantului.
- Adunând la o linie o altă linie înmulțită cu un număr, determinantul nu se schimbă.
- $\det(AB) = \det A \cdot \det B$ și $\det(\lambda A) = \lambda^n \det A$ pentru $A \in \mathcal{M}_n$.
:::

:::example
Calculează $\begin{vmatrix} 1 & 1 & 1 \\ a & b & c \\ a^2 & b^2 & c^2 \end{vmatrix}$ (determinantul Vandermonde).
???
Scădem prima coloană din celelalte două și dezvoltăm după prima linie:
$\begin{vmatrix} b - a & c - a \\ b^2 - a^2 & c^2 - a^2 \end{vmatrix} = (b - a)(c - a)\begin{vmatrix} 1 & 1 \\ b + a & c + a \end{vmatrix} = (b - a)(c - a)(c - b)$.
:::

:::tip
Ecuațiile cu determinanți se rezolvă adesea mai ușor cu proprietățile (factor comun, scăderi de linii) decât cu regula lui Sarrus.
:::

## Aplicații în geometrie

:::rule
Pentru punctele $A(x_1, y_1)$, $B(x_2, y_2)$, $C(x_3, y_3)$, fie
$$\Delta = \begin{vmatrix} x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \\ x_3 & y_3 & 1 \end{vmatrix}$$
- $A$, $B$, $C$ sunt **coliniare** $\iff \Delta = 0$;
- **aria** triunghiului $ABC$ este $\mathcal{A} = \dfrac{1}{2}\left|\Delta\right|$;
- **ecuația dreptei** $AB$: $\begin{vmatrix} x & y & 1 \\ x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \end{vmatrix} = 0$.
:::

:::example
Calculează aria triunghiului cu vârfurile $A(1, 1)$, $B(4, 2)$, $C(2, 5)$.
???
$\Delta = \begin{vmatrix} 1 & 1 & 1 \\ 4 & 2 & 1 \\ 2 & 5 & 1 \end{vmatrix} = 2 + 2 + 20 - 4 - 5 - 4 = 11$. $\;\mathcal{A} = \dfrac{11}{2}$.
:::
