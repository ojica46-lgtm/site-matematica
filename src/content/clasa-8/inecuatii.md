---
summary: Proprietățile inegalităților și rezolvarea inecuațiilor de forma ax + b mai mare, mai mic sau egal cu 0 în mulțimea numerelor reale, cu soluția scrisă ca interval.
---

## Proprietățile inegalităților

:::prop
Pentru orice numere reale $a, b, c$:
- dacă $a < b$, atunci $a + c < b + c$ (adunarea păstrează sensul);
- dacă $a < b$ și $c > 0$, atunci $ac < bc$ (înmulțirea cu un număr **pozitiv** păstrează sensul);
- dacă $a < b$ și $c < 0$, atunci $ac > bc$ (înmulțirea cu un număr **negativ** schimbă sensul).
:::

:::note
Cea mai frecventă greșeală: împarți la un număr negativ și uiți să schimbi sensul inegalității.
:::

## Inecuații de gradul I

:::def
O inecuație de forma $ax + b > 0$ (sau cu $<$, $\ge$, $\le$), cu $a \ne 0$, se numește **inecuație de gradul I** cu o necunoscută.
:::

:::rule Rezolvare
1. Trecem termenul liber în membrul drept: $ax > -b$.
2. Împărțim la $a$: dacă $a > 0$, sensul se păstrează; dacă $a < 0$, sensul se schimbă.
3. Scriem soluția sub formă de interval.
:::

:::example
Rezolvă în $\mathbb{R}$: $3x - 6 > 0$.
???
$3x > 6$, deci $x > 2$. $\;S = (2, +\infty)$.
:::

:::example
Rezolvă în $\mathbb{R}$: $-2x + 5 \ge 11$.
???
$-2x \ge 6$. Împărțim la $-2$ și schimbăm sensul: $x \le -3$. $\;S = (-\infty, -3]$.
:::

:::example
Rezolvă în $\mathbb{R}$: $\dfrac{x - 1}{2} - \dfrac{x}{3} < 1$.
???
Înmulțim cu 6 (pozitiv): $3(x - 1) - 2x < 6$, deci $x - 3 < 6$ și $x < 9$. $\;S = (-\infty, 9)$.
:::

## Inecuații duble

:::example
Rezolvă în $\mathbb{R}$: $-1 \le 2x + 3 < 7$.
???
Scădem 3 în toți membrii: $-4 \le 2x < 4$. Împărțim la 2: $-2 \le x < 2$. $\;S = [-2, 2)$.
:::

## Inecuații cu modul

:::example
Rezolvă în $\mathbb{R}$: $|x - 1| \le 4$.
???
$-4 \le x - 1 \le 4$, deci $-3 \le x \le 5$. $\;S = [-3, 5]$.
:::

:::example
Rezolvă în $\mathbb{R}$: $|2x| > 6$.
???
$2x > 6$ sau $2x < -6$, deci $x > 3$ sau $x < -3$. $\;S = (-\infty, -3) \cup (3, +\infty)$.
:::

## Sisteme de inecuații

:::example
Rezolvă în $\mathbb{R}$ sistemul: $\begin{cases} 2x - 1 > 3 \\ x + 4 \le 10 \end{cases}$
???
Prima: $x > 2$, adică $x \in (2, +\infty)$. A doua: $x \le 6$, adică $x \in (-\infty, 6]$.
Soluția sistemului este intersecția: $S = (2, 6]$.
:::

:::example
Află numerele naturale care verifică inecuația $5 - 2x > -3$.
???
$-2x > -8$, deci $x < 4$. Numerele naturale: $\{0, 1, 2, 3\}$.
:::
