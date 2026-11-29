---
summary: Adunarea, scăderea, înmulțirea, împărțirea și ridicarea la putere a rapoartelor algebrice, cu aducerea la numitor comun.
---

## Adunarea și scăderea

:::rule
1. Descompunem numitorii în factori.
2. Aflăm **numitorul comun**: produsul tuturor factorilor, comuni și necomuni, fiecare luat o dată, cu puterea cea mai mare.
3. Amplificăm fiecare raport și adunăm (scădem) numărătorii.
4. Simplificăm, dacă se poate.
:::

:::example
Calculează $\dfrac{2}{x} + \dfrac{3}{x + 1}$.
???
Numitorul comun: $x(x + 1)$.
$\dfrac{2(x + 1) + 3x}{x(x + 1)} = \dfrac{5x + 2}{x(x + 1)}$.
:::

:::example
Calculează $\dfrac{x}{x - 2} - \dfrac{4}{x^2 - 4}$.
???
$x^2 - 4 = (x - 2)(x + 2)$, deci numitorul comun este $(x - 2)(x + 2)$.
$\dfrac{x(x + 2) - 4}{(x - 2)(x + 2)} = \dfrac{x^2 + 2x - 4}{(x - 2)(x + 2)}$.
:::

:::example
Calculează $\dfrac{1}{x - 1} - \dfrac{1}{x + 1}$.
???
$\dfrac{(x + 1) - (x - 1)}{(x - 1)(x + 1)} = \dfrac{2}{x^2 - 1}$.
:::

:::note
La scădere, pune numărătorul celui de-al doilea raport **în paranteză**: $-(x - 1) = -x + 1$.
:::

## Înmulțirea

:::rule
$$\frac{A}{B} \cdot \frac{C}{D} = \frac{A \cdot C}{B \cdot D}$$
Descompune totul în factori și **simplifică înainte** de a înmulți.
:::

:::example
Calculează $\dfrac{x^2 - 1}{x} \cdot \dfrac{x^2}{x + 1}$.
???
$\dfrac{(x - 1)(x + 1)}{x} \cdot \dfrac{x^2}{x + 1} = x(x - 1)$.
:::

## Împărțirea

:::rule
$$\frac{A}{B} : \frac{C}{D} = \frac{A}{B} \cdot \frac{D}{C} \qquad (C \ne 0)$$
:::

:::example
Calculează $\dfrac{x^2 - 9}{2x} : \dfrac{x + 3}{4x^2}$.
???
$\dfrac{(x - 3)(x + 3)}{2x} \cdot \dfrac{4x^2}{x + 3} = 2x(x - 3)$.
:::

## Ridicarea la putere

:::rule
$$\left(\frac{A}{B}\right)^n = \frac{A^n}{B^n}$$
:::

## Exercițiu complet

:::example
Arată că $E(x) = \left(\dfrac{x}{x - 1} - \dfrac{1}{x + 1}\right) : \dfrac{x^2 + 1}{x^2 - 1} = 1$, pentru $x \in \mathbb{R} \setminus \{-1, 1\}$.
???
Paranteza: $\dfrac{x(x + 1) - (x - 1)}{(x - 1)(x + 1)} = \dfrac{x^2 + x - x + 1}{x^2 - 1} = \dfrac{x^2 + 1}{x^2 - 1}$.
Împărțirea: $\dfrac{x^2 + 1}{x^2 - 1} \cdot \dfrac{x^2 - 1}{x^2 + 1} = 1$.
($x^2 + 1 > 0$ pentru orice $x$, deci împărțirea este permisă.)
:::

:::tip
Astfel de exerciții apar des la Evaluarea Națională: de obicei expresia se simplifică la un număr sau la o expresie foarte simplă. Dacă rezultatul tău e complicat, verifică din nou calculele.
:::
