---
summary: Panta unei drepte, ecuația dreptei determinate de un punct și pantă sau de două puncte, condiții de paralelism și perpendicularitate, coliniaritate.
---

## Panta unei drepte

:::def
Fie $A(x_A, y_A)$ și $B(x_B, y_B)$ două puncte distincte cu $x_A \ne x_B$. **Panta** dreptei $AB$ este
$$m_{AB} = \frac{y_B - y_A}{x_B - x_A}$$
Dacă $x_A = x_B$, dreapta este paralelă cu $Oy$ (verticală) și nu are pantă.
:::

:::note
Panta este tangenta unghiului pe care dreapta îl face cu sensul pozitiv al axei $Ox$. Dacă $m > 0$ dreapta „urcă”, dacă $m < 0$ „coboară”, iar dacă $m = 0$ este paralelă cu $Ox$.
:::

## Ecuația dreptei

:::rule
Dreapta care trece prin $A(x_0, y_0)$ și are panta $m$:
$$y - y_0 = m(x - x_0)$$
Dreapta prin două puncte $A$ și $B$ (cu $x_A \ne x_B$, $y_A \ne y_B$):
$$\frac{x - x_A}{x_B - x_A} = \frac{y - y_A}{y_B - y_A}$$
Forma **explicită**: $y = mx + n$. Forma **generală**: $ax + by + c = 0$, cu $a, b$ nu ambele nule; dacă $b \ne 0$, panta este $m = -\dfrac{a}{b}$.
:::

:::example
Scrie ecuația dreptei care trece prin $A(1, 2)$ și $B(3, 8)$.
???
$m = \dfrac{8 - 2}{3 - 1} = 3$. $\;y - 2 = 3(x - 1)$, deci $y = 3x - 1$, adică $3x - y - 1 = 0$.
:::

:::note
Dreptele verticale au ecuația $x = k$, iar cele orizontale $y = k$. Punctul $M(x_0, y_0)$ aparține dreptei $ax + by + c = 0$ dacă și numai dacă $ax_0 + by_0 + c = 0$.
:::

## Poziția a două drepte

:::rule
Pentru dreptele $d_1: y = m_1 x + n_1$ și $d_2: y = m_2 x + n_2$:
- $d_1 \parallel d_2 \iff m_1 = m_2$ și $n_1 \ne n_2$;
- $d_1 \perp d_2 \iff m_1 \cdot m_2 = -1$;
- dacă $m_1 \ne m_2$, dreptele sunt concurente, iar punctul de intersecție se află rezolvând sistemul format din cele două ecuații.
:::

:::example
Scrie ecuația dreptei care trece prin $P(2, -1)$ și este perpendiculară pe $d: y = 2x + 5$.
???
Panta căutată $m$ verifică $2m = -1$, deci $m = -\dfrac{1}{2}$. $\;y + 1 = -\dfrac{1}{2}(x - 2)$, adică $y = -\dfrac{1}{2}x$, sau $x + 2y = 0$.
:::

:::example
Află punctul de intersecție al dreptelor $x + y - 5 = 0$ și $2x - y - 1 = 0$.
???
Adunând ecuațiile: $3x - 6 = 0$, $x = 2$, apoi $y = 3$. Punctul este $(2, 3)$.
:::

## Puncte coliniare

:::prop
Punctele $A$, $B$, $C$ (cu abscise distincte) sunt **coliniare** dacă și numai dacă $m_{AB} = m_{AC}$. Echivalent, $C$ verifică ecuația dreptei $AB$.
:::

:::example
Sunt coliniare punctele $A(0, 1)$, $B(2, 5)$, $C(-1, -1)$?
???
$m_{AB} = \dfrac{5 - 1}{2} = 2$, $m_{AC} = \dfrac{-1 - 1}{-1 - 0} = 2$. Pantele sunt egale, deci punctele sunt coliniare.
:::

:::rule Distanța de la un punct la o dreaptă
$$d(M_0, d) = \frac{\left| a x_0 + b y_0 + c \right|}{\sqrt{a^2 + b^2}}, \quad \text{unde } d: ax + by + c = 0$$
:::

:::example
Calculează distanța de la $M(1, 2)$ la dreapta $3x + 4y - 1 = 0$.
???
$d = \dfrac{\left|3 + 8 - 1\right|}{\sqrt{9 + 16}} = \dfrac{10}{5} = 2$.
:::
