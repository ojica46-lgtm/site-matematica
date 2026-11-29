---
summary: Funcția modul, funcția parte întreagă și funcția parte fracționară, graficele și proprietățile lor, funcții definite pe ramuri.
---

## Funcția modul

:::def
$f: \mathbb{R} \to \mathbb{R}$, $f(x) = |x| = \begin{cases} x, & x \ge 0 \\ -x, & x < 0 \end{cases}$
:::

:::prop
Funcția modul este pară, strict descrescătoare pe $(-\infty, 0]$, strict crescătoare pe $[0, \infty)$ și are imaginea $[0, \infty)$. Graficul are forma literei V, cu vârful în origine.
:::

:::example
Explicitează funcția $f(x) = |x - 2| + |x + 1|$.
???
Expresiile din module se anulează în $-1$ și $2$.
Pentru $x < -1$: $f(x) = -(x - 2) - (x + 1) = -2x + 1$.
Pentru $-1 \le x < 2$: $f(x) = -(x - 2) + (x + 1) = 3$.
Pentru $x \ge 2$: $f(x) = (x - 2) + (x + 1) = 2x - 1$.
Minimul funcției este 3, atins pe tot intervalul $[-1, 2]$.
:::

:::tip
Graficul lui $|f(x)|$ se obține din graficul lui $f$ păstrând partea de deasupra lui $Ox$ și reflectând față de $Ox$ partea de dedesubt.
:::

## Funcția parte întreagă

:::def
$f: \mathbb{R} \to \mathbb{R}$, $f(x) = [x]$, unde $[x]$ este cel mai mare număr întreg mai mic sau egal cu $x$.
:::

:::prop
Funcția parte întreagă este crescătoare (dar nu strict), are imaginea $\mathbb{Z}$, iar pe fiecare interval $[k, k + 1)$, $k \in \mathbb{Z}$, este constantă egală cu $k$. Graficul este format din „trepte”.
:::

## Funcția parte fracționară

:::def
$f: \mathbb{R} \to \mathbb{R}$, $f(x) = \{x\} = x - [x]$.
:::

:::prop
Funcția parte fracționară are imaginea $[0, 1)$, este periodică cu perioada principală 1, iar pe fiecare interval $[k, k + 1)$ are expresia $f(x) = x - k$. Graficul este format din segmente paralele cu prima bisectoare, închise la stânga și deschise la dreapta.
:::

:::example
Rezolvă ecuația $[x] = 2\{x\}$.
???
Notăm $[x] = k \in \mathbb{Z}$, deci $\{x\} = \dfrac{k}{2}$. Din $0 \le \dfrac{k}{2} < 1$ rezultă $k \in \{0, 1\}$.
$k = 0$: $x = 0$. $\;k = 1$: $\{x\} = \dfrac{1}{2}$, deci $x = \dfrac{3}{2}$.
$S = \left\{0, \dfrac{3}{2}\right\}$.
:::

:::tip
La ecuațiile cu parte întreagă se notează $[x] = k \in \mathbb{Z}$ și se folosește $k \le x < k + 1$ sau $0 \le \{x\} < 1$.
:::

## Funcții definite pe ramuri

:::example
Studiază monotonia funcției $f: \mathbb{R} \to \mathbb{R}$, $f(x) = \begin{cases} x + 3, & x \le 1 \\ 2x + 2, & x > 1 \end{cases}$.
???
Ambele ramuri sunt strict crescătoare. Prima ramură ajunge la $f(1) = 4$, iar a doua ia doar valori mai mari decât $2 \cdot 1 + 2 = 4$. Deci $f$ este strict crescătoare pe $\mathbb{R}$, așadar și injectivă.
:::

:::note
O funcție pe ramuri cu toate ramurile crescătoare **nu este** neapărat crescătoare: trebuie verificat și ce se întâmplă în punctul de racord.
:::
