---
summary: Noțiunea de funcție, domeniu, codomeniu, imagine, graficul unei funcții, egalitatea funcțiilor, monotonie, paritate și periodicitate.
---

## Noțiunea de funcție

:::def
Fie $A$ și $B$ două mulțimi nevide. O **funcție** $f: A \to B$ este o corespondență prin care **fiecărui** element $x \in A$ i se asociază **un unic** element $f(x) \in B$. $A$ este **domeniul**, $B$ este **codomeniul**, iar $f(x)$ este **valoarea** funcției în $x$.
:::

:::def
**Imaginea** funcției este mulțimea valorilor ei: $\operatorname{Im} f = f(A) = \{f(x) \mid x \in A\} \subseteq B$.
:::

:::def
**Graficul** funcției $f: A \to B$ este mulțimea $G_f = \{(x, f(x)) \mid x \in A\}$. Pentru funcții numerice, graficul se reprezintă în reperul cartezian. Punctul $M(a, b) \in G_f \iff f(a) = b$.
:::

:::example
Fie $f: \mathbb{R} \to \mathbb{R}$, $f(x) = x^2 - 3x$. Aparține punctul $A(2, -2)$ graficului? Află intersecțiile graficului cu axele.
???
$f(2) = 4 - 6 = -2$, deci $A \in G_f$.
Cu $Oy$: $f(0) = 0$, punctul $(0, 0)$. Cu $Ox$: $x^2 - 3x = 0 \iff x \in \{0, 3\}$, punctele $(0, 0)$ și $(3, 0)$.
:::

:::def
Două funcții $f: A \to B$ și $g: C \to D$ sunt **egale** dacă $A = C$, $B = D$ și $f(x) = g(x)$ pentru orice $x \in A$.
:::

## Monotonie

:::def
Funcția $f: D \to \mathbb{R}$ este:
- **crescătoare** pe $I \subseteq D$ dacă pentru orice $x_1 < x_2$ din $I$ avem $f(x_1) \le f(x_2)$ (**strict** crescătoare dacă $f(x_1) < f(x_2)$);
- **descrescătoare** pe $I$ dacă pentru orice $x_1 < x_2$ din $I$ avem $f(x_1) \ge f(x_2)$ (**strict** descrescătoare dacă $f(x_1) > f(x_2)$).
:::

:::rule Raportul de variație
Pentru $x_1 \ne x_2$ din $I$, studiem semnul lui $R = \dfrac{f(x_1) - f(x_2)}{x_1 - x_2}$. Dacă $R > 0$ pentru orice $x_1 \ne x_2$, $f$ este strict crescătoare pe $I$; dacă $R < 0$, strict descrescătoare.
:::

:::example
Studiază monotonia funcției $f: (0, \infty) \to \mathbb{R}$, $f(x) = \dfrac{1}{x}$.
???
$R = \dfrac{\frac{1}{x_1} - \frac{1}{x_2}}{x_1 - x_2} = \dfrac{\frac{x_2 - x_1}{x_1 x_2}}{x_1 - x_2} = -\dfrac{1}{x_1 x_2} < 0$. Funcția este strict descrescătoare.
:::

## Paritate

:::def
Fie $D \subseteq \mathbb{R}$ simetrică față de 0 (dacă $x \in D$, atunci $-x \in D$). Funcția $f: D \to \mathbb{R}$ este:
- **pară** dacă $f(-x) = f(x)$ pentru orice $x \in D$ (graficul este simetric față de $Oy$);
- **impară** dacă $f(-x) = -f(x)$ pentru orice $x \in D$ (graficul este simetric față de origine).
:::

:::example
$f(x) = x^4 - 2x^2$ este pară, $g(x) = x^3 + x$ este impară, iar $h(x) = x^2 + x$ nu este nici pară, nici impară ($h(1) = 2$, $h(-1) = 0$).
:::

## Periodicitate

:::def
Funcția $f: \mathbb{R} \to \mathbb{R}$ este **periodică** dacă există $T \ne 0$ astfel încât $f(x + T) = f(x)$ pentru orice $x$. Cel mai mic $T > 0$ cu această proprietate (dacă există) se numește **perioada principală**.
:::

:::example
$f(x) = \{x\}$ (partea fracționară) este periodică de perioadă principală 1, pentru că $\{x + 1\} = \{x\}$.
:::

## Funcții mărginite

:::def
$f: D \to \mathbb{R}$ este **mărginită** dacă există $m, M \in \mathbb{R}$ cu $m \le f(x) \le M$ pentru orice $x \in D$, adică imaginea ei este o mulțime mărginită.
:::

:::example
$f: \mathbb{R} \to \mathbb{R}$, $f(x) = \dfrac{2x}{x^2 + 1}$ este mărginită: din $(x - 1)^2 \ge 0$ și $(x + 1)^2 \ge 0$ rezultă $-1 \le f(x) \le 1$.
:::
