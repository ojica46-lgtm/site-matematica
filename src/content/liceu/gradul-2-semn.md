---
summary: Relațiile lui Viète, semnul funcției de gradul al II-lea, inecuații de gradul al II-lea, sisteme de tip sumă și produs, poziția dreptei față de parabolă.
---

## Relațiile lui Viète

:::rule
Dacă $x_1, x_2$ sunt soluțiile ecuației $ax^2 + bx + c = 0$, $a \ne 0$, atunci
$$S = x_1 + x_2 = -\frac{b}{a}, \qquad P = x_1 x_2 = \frac{c}{a}$$
:::

:::rule Expresii simetrice
$x_1^2 + x_2^2 = S^2 - 2P$, $\quad \dfrac{1}{x_1} + \dfrac{1}{x_2} = \dfrac{S}{P}$, $\quad x_1^3 + x_2^3 = S^3 - 3PS$.
:::

:::example
Fără a rezolva ecuația $x^2 - 5x + 3 = 0$, calculează $x_1^2 + x_2^2$.
???
$S = 5$, $P = 3$, deci $x_1^2 + x_2^2 = 25 - 6 = 19$.
:::

:::rule Ecuația cu soluțiile date
Numerele $x_1, x_2$ sunt soluțiile ecuației $x^2 - Sx + P = 0$.
:::

## Sisteme de tip sumă și produs

:::example
Rezolvă sistemul $\begin{cases} x + y = 7 \\ xy = 12 \end{cases}$.
???
$x$ și $y$ sunt soluțiile ecuației $t^2 - 7t + 12 = 0$, adică $t \in \{3, 4\}$. Soluțiile sistemului sunt $(3, 4)$ și $(4, 3)$.
:::

## Semnul funcției de gradul al II-lea

:::rule
Fie $f(x) = ax^2 + bx + c$, $a \ne 0$.
- $\Delta < 0$: $f(x)$ are **semnul lui $a$** pentru orice $x \in \mathbb{R}$.
- $\Delta = 0$: $f(x)$ are semnul lui $a$ pentru $x \ne x_1$ și se anulează în $x_1 = -\dfrac{b}{2a}$.
- $\Delta > 0$, $x_1 < x_2$: $f(x)$ are semnul lui $a$ **în afara** rădăcinilor și semn contrar lui $a$ **între** rădăcini.
:::

:::tip Cum se ține minte
„Între rădăcini, semn contrar lui $a$.” Se vede din grafic: dacă $a > 0$, parabola este sub $Ox$ doar între punctele în care taie axa.
:::

:::example
Rezolvă inecuația $x^2 - x - 6 < 0$.
???
Rădăcinile: $x_1 = -2$, $x_2 = 3$. Cum $a = 1 > 0$, expresia este negativă între rădăcini. $\;S = (-2, 3)$.
:::

:::example
Rezolvă inecuația $-x^2 + 4x - 4 \ge 0$.
???
$\Delta = 16 - 16 = 0$, $-x^2 + 4x - 4 = -(x - 2)^2 \le 0$, cu egalitate doar pentru $x = 2$. $\;S = \{2\}$.
:::

:::rule Semn constant
- $ax^2 + bx + c > 0$ pentru orice $x \in \mathbb{R}$ $\iff a > 0$ și $\Delta < 0$;
- $ax^2 + bx + c < 0$ pentru orice $x \in \mathbb{R}$ $\iff a < 0$ și $\Delta < 0$.
:::

:::example
Află $m \in \mathbb{R}$ astfel încât $x^2 + 2x + m > 0$ pentru orice $x \in \mathbb{R}$.
???
$a = 1 > 0$, iar condiția este $\Delta = 4 - 4m < 0$, adică $m > 1$.
:::

## Semnul soluțiilor

:::prop
Dacă $\Delta \ge 0$:
- ambele soluții sunt pozitive $\iff P > 0$ și $S > 0$;
- ambele soluții sunt negative $\iff P > 0$ și $S < 0$;
- soluțiile au semne contrare $\iff P < 0$ (atunci $\Delta > 0$ automat).
:::

## Poziția unei drepte față de parabolă

:::rule
Pentru a afla poziția dreptei $y = mx + n$ față de parabola $y = ax^2 + bx + c$, egalăm: $ax^2 + bx + c = mx + n$ și calculăm $\Delta$ ecuației obținute.
- $\Delta > 0$: dreapta este **secantă** (două puncte comune);
- $\Delta = 0$: dreapta este **tangentă** (un punct comun);
- $\Delta < 0$: dreapta este **exterioară** (niciun punct comun).
:::

:::example
Află $m$ astfel încât dreapta $y = 2x + m$ să fie tangentă la parabola $y = x^2$.
???
$x^2 = 2x + m \iff x^2 - 2x - m = 0$. $\;\Delta = 4 + 4m = 0 \iff m = -1$. Punctul de tangență este $(1, 1)$.
:::
