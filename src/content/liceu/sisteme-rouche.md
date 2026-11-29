---
summary: Studiul compatibilității sistemelor liniare, teorema Kronecker–Capelli, teorema lui Rouché, determinantul principal și metoda lui Gauss.
---

## Teorema Kronecker–Capelli

:::def
**Matricea extinsă** $\bar{A}$ a sistemului $AX = B$ se obține adăugând la $A$ coloana termenilor liberi.
:::

:::rule
Sistemul $AX = B$ este compatibil $\iff \operatorname{rang} A = \operatorname{rang} \bar{A}$.
:::

## Teorema lui Rouché

:::def
Fie $\operatorname{rang} A = r$ și $\Delta_p$ un minor nenul de ordin $r$ al lui $A$, numit **determinant principal**. Necunoscutele ale căror coloane intră în $\Delta_p$ sunt **principale**, celelalte sunt **secundare**; ecuațiile ale căror linii intră în $\Delta_p$ sunt **principale**. Un **determinant caracteristic** se obține bordând $\Delta_p$ cu coloana termenilor liberi și cu linia unei ecuații secundare.
:::

:::rule
Sistemul este compatibil $\iff$ toți determinanții caracteristici sunt nuli. Dacă nu există ecuații secundare, sistemul este compatibil.
:::

:::rule Rezolvarea unui sistem compatibil
- Dacă $r = n$ (numărul necunoscutelor), sistemul este **compatibil determinat**.
- Dacă $r < n$, sistemul este **compatibil nedeterminat**: necunoscutele secundare devin parametri, iar ecuațiile principale se rezolvă cu Cramer în necunoscutele principale.
:::

:::example
Rezolvă sistemul $\begin{cases} x + y + z = 3 \\ x - y + z = 1 \\ 2x + 2z = 4 \end{cases}$.
???
$\det A = 0$ (linia 3 este suma primelor două). $\Delta_p = \begin{vmatrix} 1 & 1 \\ 1 & -1 \end{vmatrix} = -2 \ne 0$, deci $r = 2$; necunoscute principale $x, y$, iar $z$ este secundară.
Determinantul caracteristic $\begin{vmatrix} 1 & 1 & 3 \\ 1 & -1 & 1 \\ 2 & 0 & 4 \end{vmatrix} = 0$ (linia 3 este tot suma primelor două), deci sistemul este compatibil nedeterminat.
Cu $z = \alpha$: $x + y = 3 - \alpha$, $x - y = 1 - \alpha$, deci $x = 2 - \alpha$, $y = 1$.
Soluțiile: $(2 - \alpha, 1, \alpha)$, $\alpha \in \mathbb{R}$.
:::

## Discuția unui sistem cu parametru

:::example
Discută după $m$ sistemul $\begin{cases} x + y = 1 \\ x + my = 2 \end{cases}$.
???
$\Delta = m - 1$.
Pentru $m \ne 1$: sistem Cramer, $y = \dfrac{1}{m - 1}$, $x = \dfrac{m - 2}{m - 1}$.
Pentru $m = 1$: ecuațiile devin $x + y = 1$ și $x + y = 2$, deci sistemul este incompatibil (determinantul caracteristic $\begin{vmatrix} 1 & 1 \\ 1 & 2 \end{vmatrix} = 1 \ne 0$).
:::

## Metoda lui Gauss

:::rule
Prin transformări elementare pe **liniile** matricei extinse (schimbarea a două linii, înmulțirea unei linii cu un număr nenul, adunarea la o linie a unei alte linii înmulțite cu un număr) sistemul se aduce la o formă triunghiulară („în trepte”), care se rezolvă de jos în sus.
:::

:::example
Rezolvă prin metoda lui Gauss sistemul $\begin{cases} x + 2y + z = 4 \\ 2x + y - z = 1 \\ x - y + 2z = 3 \end{cases}$.
???
$L_2 - 2L_1$: $-3y - 3z = -7$. $\;L_3 - L_1$: $-3y + z = -1$.
Scăzând cele două: $-4z = -6$, $z = \dfrac{3}{2}$. Apoi $-3y = -1 - \dfrac{3}{2}$, $y = \dfrac{5}{6}$, iar $x = 4 - \dfrac{5}{3} - \dfrac{3}{2} = \dfrac{5}{6}$.
Soluția: $\left(\dfrac{5}{6}, \dfrac{5}{6}, \dfrac{3}{2}\right)$.
:::

:::tip
Metoda lui Gauss funcționează pentru orice sistem. Dacă apare o linie de forma $0 = c$ cu $c \ne 0$, sistemul este incompatibil.
:::
