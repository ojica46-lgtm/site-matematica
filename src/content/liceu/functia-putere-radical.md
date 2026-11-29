---
summary: Funcția putere cu exponent natural, funcția radical de ordin 2 și de ordin 3, graficele, proprietățile și legătura dintre ele.
---

## Funcția putere

:::def
Funcția $f: \mathbb{R} \to \mathbb{R}$, $f(x) = x^n$, cu $n \in \mathbb{N}$, $n \ge 2$, se numește **funcția putere**.
:::

:::prop
- Pentru $n$ **par**: $f$ este pară, strict descrescătoare pe $(-\infty, 0]$, strict crescătoare pe $[0, \infty)$, cu imaginea $[0, \infty)$. Graficul seamănă cu parabola $y = x^2$.
- Pentru $n$ **impar**: $f$ este impară, strict crescătoare pe $\mathbb{R}$, bijectivă, cu imaginea $\mathbb{R}$. Graficul seamănă cu $y = x^3$.
:::

:::note
Toate graficele $y = x^n$ trec prin $(0, 0)$ și $(1, 1)$. Pentru $x \in (0, 1)$, cu cât $n$ este mai mare, cu atât $x^n$ este mai mic; pentru $x > 1$ invers.
:::

## Funcția radical de ordin 2

:::def
Funcția $f: [0, \infty) \to [0, \infty)$, $f(x) = \sqrt{x}$ este inversa funcției $g: [0, \infty) \to [0, \infty)$, $g(x) = x^2$.
:::

:::prop
Funcția radical de ordin 2 este strict crescătoare, bijectivă, cu $\sqrt{0} = 0$ și $\sqrt{1} = 1$. Graficul este simetricul ramurii din dreapta a parabolei $y = x^2$ față de dreapta $y = x$.
:::

:::rule
Pentru $a, b \ge 0$: $\sqrt{ab} = \sqrt{a}\sqrt{b}$, $\;\sqrt{\dfrac{a}{b}} = \dfrac{\sqrt{a}}{\sqrt{b}}$ ($b > 0$), $\;\sqrt{a^2} = a$. Pentru orice $x \in \mathbb{R}$: $\sqrt{x^2} = |x|$.
:::

## Funcția radical de ordin 3

:::def
Funcția $f: \mathbb{R} \to \mathbb{R}$, $f(x) = \sqrt[3]{x}$ este inversa funcției $g(x) = x^3$. $\;\sqrt[3]{a} = b \iff b^3 = a$.
:::

:::prop
Funcția radical de ordin 3 este definită pe tot $\mathbb{R}$, este impară, strict crescătoare și bijectivă. De exemplu, $\sqrt[3]{-8} = -2$.
:::

## Ecuații iraționale simple

:::rule
$\sqrt{f(x)} = g(x) \iff f(x) = g(x)^2$ și $g(x) \ge 0$.
:::

:::example
Rezolvă ecuația $\sqrt{x + 7} = x + 1$.
???
Condiție: $x + 1 \ge 0$, adică $x \ge -1$. Ridicăm la pătrat: $x + 7 = x^2 + 2x + 1$, deci $x^2 + x - 6 = 0$, $x \in \{-3, 2\}$. Doar $x = 2$ verifică $x \ge -1$. $\;S = \{2\}$.
:::

:::note
La ridicarea la pătrat pot apărea soluții străine. Se verifică întotdeauna condițiile (sau soluțiile, direct în ecuație).
:::

:::example
Rezolvă ecuația $\sqrt[3]{x - 1} = 2$.
???
Ridicăm la puterea a treia (fără condiții): $x - 1 = 8$, $x = 9$.
:::

:::example
Află domeniul maxim de definiție al funcției $f(x) = \sqrt{6 - x - x^2}$.
???
$6 - x - x^2 \ge 0 \iff x^2 + x - 6 \le 0 \iff x \in [-3, 2]$ (între rădăcinile $-3$ și $2$). $\;D = [-3, 2]$.
:::
