---
summary: Mulțimea numerelor reale, operații și ordonare, modulul și proprietățile lui, aproximări, partea întreagă și partea fracționară a unui număr real.
---

## Mulțimea numerelor reale

:::rule
$$\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R}$$
Numerele reale care nu sunt raționale se numesc **iraționale** ($\mathbb{R} \setminus \mathbb{Q}$): $\sqrt{2}$, $\pi$, $e$ etc. Un număr rațional are scrierea zecimală finită sau periodică; unul irațional are o infinitate de zecimale neperiodice.
:::

## Modulul

:::def
$$|x| = \begin{cases} x, & x \ge 0 \\ -x, & x < 0 \end{cases}$$
:::

:::prop
Pentru orice $x, y \in \mathbb{R}$:
- $|x| \ge 0$; $\;|x| = 0 \iff x = 0$; $\;|-x| = |x|$; $\;\sqrt{x^2} = |x|$;
- $|xy| = |x| \cdot |y|$; $\;\left|\dfrac{x}{y}\right| = \dfrac{|x|}{|y|}$ ($y \ne 0$);
- $|x + y| \le |x| + |y|$ (inegalitatea triunghiului);
- pentru $a > 0$: $|x| \le a \iff -a \le x \le a$ și $|x| \ge a \iff x \le -a$ sau $x \ge a$.
:::

:::example
Rezolvă în $\mathbb{R}$: $|2x - 3| < 5$.
???
$-5 < 2x - 3 < 5 \iff -2 < 2x < 8 \iff -1 < x < 4$. $\;S = (-1, 4)$.
:::

:::tip
$|x - a|$ este distanța pe axă dintre punctele de coordonate $x$ și $a$. De exemplu, $|x - 2| \le 3$ înseamnă că $x$ este la cel mult 3 unități de 2, adică $x \in [-1, 5]$.
:::

## Aproximări

:::def
Pentru un număr real $x$, aproximarea **prin lipsă** cu o eroare mai mică de $10^{-n}$ este cel mai mare număr cu $n$ zecimale care nu îl depășește pe $x$, iar aproximarea **prin adaos** este cel mai mic număr cu $n$ zecimale mai mare decât $x$.
:::

:::example
$\sqrt{2} = 1{,}41421\ldots$: aproximările cu două zecimale sunt $1{,}41$ (prin lipsă) și $1{,}42$ (prin adaos).
:::

## Partea întreagă și partea fracționară

:::def
**Partea întreagă** a numărului real $x$, notată $[x]$, este cel mai mare număr întreg mai mic sau egal cu $x$:
$$[x] = k \in \mathbb{Z} \iff k \le x < k + 1$$
**Partea fracționară** este $\{x\} = x - [x]$, cu $0 \le \{x\} < 1$.
:::

:::example
$[3{,}7] = 3$, $\;\{3{,}7\} = 0{,}7$; $\;[-3{,}7] = -4$, $\;\{-3{,}7\} = 0{,}3$; $\;[5] = 5$, $\;\{5\} = 0$; $\;[\sqrt{10}] = 3$.
:::

:::note
La numere negative atenție: $[-3{,}7] = -4$, nu $-3$, pentru că $-4 \le -3{,}7 < -3$.
:::

:::prop
- $[x] \le x < [x] + 1$ și $x - 1 < [x] \le x$;
- $[x + k] = [x] + k$ pentru orice $k \in \mathbb{Z}$;
- $\{x + k\} = \{x\}$ pentru orice $k \in \mathbb{Z}$.
:::

:::example
Rezolvă în $\mathbb{R}$: $[2x + 1] = 3$.
???
$3 \le 2x + 1 < 4 \iff 2 \le 2x < 3 \iff 1 \le x < \dfrac{3}{2}$. $\;S = \left[1, \dfrac{3}{2}\right)$.
:::

## Inegalități utile

:::prop
- $x^2 \ge 0$ pentru orice $x \in \mathbb{R}$.
- Inegalitatea mediilor: pentru $a, b > 0$, $\;\dfrac{2}{\frac{1}{a} + \frac{1}{b}} \le \sqrt{ab} \le \dfrac{a + b}{2} \le \sqrt{\dfrac{a^2 + b^2}{2}}$, cu egalitate doar dacă $a = b$.
:::
