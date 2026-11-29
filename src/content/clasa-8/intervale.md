---
summary: Intervale mărginite și nemărginite de numere reale, notații, reprezentare pe axă și scrierea mulțimilor definite prin inegalități.
---

## Intervale mărginite

Fie $a, b \in \mathbb{R}$, cu $a < b$.

:::rule
| Intervalul | Mulțimea | Numele |
|---|---|---|
| $[a, b]$ | $\{x \in \mathbb{R} \mid a \le x \le b\}$ | închis |
| $(a, b)$ | $\{x \in \mathbb{R} \mid a < x < b\}$ | deschis |
| $[a, b)$ | $\{x \in \mathbb{R} \mid a \le x < b\}$ | închis la stânga, deschis la dreapta |
| $(a, b]$ | $\{x \in \mathbb{R} \mid a < x \le b\}$ | deschis la stânga, închis la dreapta |
:::

$a$ și $b$ se numesc **capetele** intervalului. Paranteza pătrată arată că un capăt **aparține** intervalului, iar cea rotundă că **nu** aparține.

:::example
$2 \in [2, 5)$, dar $5 \notin [2, 5)$. $\;3{,}9 \in (1, 4)$, dar $4 \notin (1, 4)$.
:::

:::tip Reprezentare pe axă
Pe axă, un capăt inclus se marchează cu un **punct plin** (sau cu paranteza pătrată), iar unul exclus cu un **cerc gol** (sau cu paranteza rotundă). Intervalul se hașurează între capete.
:::

## Intervale nemărginite

:::rule
| Intervalul | Mulțimea |
|---|---|
| $[a, +\infty)$ | $\{x \in \mathbb{R} \mid x \ge a\}$ |
| $(a, +\infty)$ | $\{x \in \mathbb{R} \mid x > a\}$ |
| $(-\infty, b]$ | $\{x \in \mathbb{R} \mid x \le b\}$ |
| $(-\infty, b)$ | $\{x \in \mathbb{R} \mid x < b\}$ |
| $(-\infty, +\infty)$ | $\mathbb{R}$ |
:::

:::note
La $+\infty$ și $-\infty$ se pune întotdeauna paranteză **rotundă**: infinitul nu este număr real, deci nu poate aparține intervalului.
:::

## Scrierea ca interval

:::example
Scrie sub formă de interval: $A = \{x \in \mathbb{R} \mid -3 < x \le 2\}$, $\;B = \{x \in \mathbb{R} \mid x \ge \sqrt{5}\}$.
???
$A = (-3, 2]$ și $B = [\sqrt{5}, +\infty)$.
:::

:::example
Scrie ca interval mulțimea $C = \{x \in \mathbb{R} \mid |x| \le 3\}$.
???
$|x| \le 3$ înseamnă $-3 \le x \le 3$, deci $C = [-3, 3]$.
:::

:::rule Intervale cu modul
Pentru $a > 0$:
- $|x| \le a \iff x \in [-a, a]$;
- $|x| < a \iff x \in (-a, a)$;
- $|x| \ge a \iff x \in (-\infty, -a] \cup [a, +\infty)$.
:::

:::example
Câte numere întregi conține intervalul $[-2{,}5;\ 3)$?
???
Numerele întregi $x$ cu $-2{,}5 \le x < 3$ sunt $-2, -1, 0, 1, 2$, adică 5 numere.
:::

:::note
Un interval cu capete diferite conține o **infinitate** de numere reale, dar poate conține un număr finit de numere întregi.
:::
