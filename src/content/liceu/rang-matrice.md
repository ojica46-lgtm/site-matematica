---
summary: Minorii unei matrice, rangul unei matrice, metoda bordării minorilor și proprietățile rangului.
---

## Minori

:::def
Fie $A \in \mathcal{M}_{m,n}(\mathbb{R})$. Alegând $k$ linii și $k$ coloane ale lui $A$, elementele aflate la intersecția lor formează un determinant de ordin $k$, numit **minor de ordin $k$** al lui $A$.
:::

## Rangul unei matrice

:::def
**Rangul** unei matrice nenule $A$ este cel mai mare număr $r$ pentru care $A$ are un minor nenul de ordin $r$. Notăm $\operatorname{rang} A = r$. Prin convenție, rangul matricei nule este 0.
:::

:::prop
$\operatorname{rang} A = r$ dacă și numai dacă $A$ are un minor nenul de ordin $r$, iar toți minorii de ordin $r + 1$ (dacă există) sunt nuli.
:::

:::note
- $\operatorname{rang} A \le \min(m, n)$.
- Pentru $A \in \mathcal{M}_n$: $\operatorname{rang} A = n \iff \det A \ne 0$.
- $\operatorname{rang} A = \operatorname{rang} A^t$.
:::

## Metoda bordării

:::rule
Dacă am găsit un minor nenul $\Delta$ de ordin $r$, este suficient să verificăm doar minorii de ordin $r + 1$ obținuți **bordând** pe $\Delta$ (adăugându-i o linie și o coloană dintre cele rămase). Dacă toți aceștia sunt nuli, atunci $\operatorname{rang} A = r$.
:::

:::example
Află rangul matricei $A = \begin{pmatrix} 1 & 2 & 3 \\ 2 & 4 & 6 \\ 1 & 0 & 1 \end{pmatrix}$.
???
Minorul $\begin{vmatrix} 1 & 2 \\ 1 & 0 \end{vmatrix} = -2 \ne 0$ (liniile 1, 3 și coloanele 1, 2), deci rangul este cel puțin 2.
Singurul minor de ordin 3 este $\det A$, care este 0 pentru că linia 2 este dublul liniei 1. Deci $\operatorname{rang} A = 2$.
:::

:::example
Discută după $m$ rangul matricei $A = \begin{pmatrix} 1 & 1 & 1 \\ 1 & m & 1 \\ 1 & 1 & m \end{pmatrix}$.
???
$\det A = (m - 1)^2$ (scădem linia 1 din celelalte și obținem o matrice triunghiulară).
Dacă $m \ne 1$, $\det A \ne 0$ și $\operatorname{rang} A = 3$.
Dacă $m = 1$, toate liniile sunt egale cu $(1, 1, 1)$, deci $\operatorname{rang} A = 1$.
:::

:::prop
- Rangul nu se schimbă dacă schimbăm două linii între ele, înmulțim o linie cu un număr nenul sau adunăm la o linie o altă linie înmulțită cu un număr.
- $\operatorname{rang}(AB) \le \min(\operatorname{rang} A, \operatorname{rang} B)$.
:::

:::tip
Transformările elementare pe linii permit aducerea matricei la o formă „în trepte”. Rangul este numărul de linii nenule rămase.
:::
