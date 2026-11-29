---
summary: Compunerea funcțiilor, condiția de existență, calculul lui f∘g și g∘f, asociativitatea și funcția identică.
---

## Definiție

:::def
Fie $f: A \to B$ și $g: B \to C$. **Compusa** lui $g$ cu $f$ este funcția $g \circ f: A \to C$,
$$(g \circ f)(x) = g\big(f(x)\big)$$
Se citește „$g$ compus cu $f$”: întâi se aplică $f$, apoi $g$.
:::

:::note
Compunerea $g \circ f$ are sens doar dacă valorile lui $f$ se află în domeniul lui $g$.
:::

:::example
Fie $f, g: \mathbb{R} \to \mathbb{R}$, $f(x) = 2x + 1$, $g(x) = x^2$. Calculează $f \circ g$ și $g \circ f$.
???
$(f \circ g)(x) = f(x^2) = 2x^2 + 1$.
$(g \circ f)(x) = g(2x + 1) = (2x + 1)^2 = 4x^2 + 4x + 1$.
Se vede că $f \circ g \ne g \circ f$.
:::

## Proprietăți

:::prop
- Compunerea **nu este comutativă** în general: $f \circ g \ne g \circ f$.
- Compunerea este **asociativă**: $h \circ (g \circ f) = (h \circ g) \circ f$.
- Funcția identică $1_A: A \to A$, $1_A(x) = x$, este element neutru: $f \circ 1_A = f$ și $1_B \circ f = f$ pentru $f: A \to B$.
:::

:::prop
- Compusa a două funcții cu același tip de monotonie este crescătoare; compusa unei funcții crescătoare cu una descrescătoare este descrescătoare.
- Compusa a două funcții impare este impară; dacă funcția aplicată prima este pară, compusa este pară.
:::

:::example
Fie $f: \mathbb{R} \to \mathbb{R}$, $f(x) = 3x - 2$. Calculează $f \circ f$ și rezolvă ecuația $(f \circ f)(x) = 7$.
???
$(f \circ f)(x) = 3(3x - 2) - 2 = 9x - 8$. $\;9x - 8 = 7 \iff x = \dfrac{5}{3}$.
:::

## Compunerea funcțiilor definite pe ramuri

:::example
Fie $f: \mathbb{R} \to \mathbb{R}$, $f(x) = \begin{cases} x + 1, & x < 0 \\ 2x, & x \ge 0 \end{cases}$ și $g(x) = x - 1$. Calculează $f \circ g$.
???
$(f \circ g)(x) = f(x - 1)$. Ramura se alege după semnul lui $x - 1$:
dacă $x - 1 < 0$, adică $x < 1$: $f(x - 1) = x$;
dacă $x \ge 1$: $f(x - 1) = 2x - 2$.
Deci $(f \circ g)(x) = \begin{cases} x, & x < 1 \\ 2x - 2, & x \ge 1 \end{cases}$.
:::

:::tip
La funcții pe ramuri, condiția de alegere a ramurii se pune pentru **argumentul** funcției exterioare, nu pentru $x$.
:::
