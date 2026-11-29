---
summary: Vectori în plan, coordonatele unui vector, operații cu vectori în coordonate, vectori coliniari, produsul scalar și condiția de perpendicularitate.
---

## Vectori

:::def
Un **vector** $\overrightarrow{AB}$ este determinat de direcție, sens și lungime (modul). Doi vectori sunt **egali** dacă au aceeași direcție, același sens și același modul. Vectorul nul $\vec{0}$ are modulul 0.
:::

:::rule Regula triunghiului și a paralelogramului
$\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$. Dacă $ABCD$ este paralelogram, $\overrightarrow{AB} + \overrightarrow{AD} = \overrightarrow{AC}$.
:::

## Coordonatele unui vector

:::def
În reperul $xOy$ cu versorii $\vec{i}$ și $\vec{j}$ ai axelor, orice vector se scrie unic $\vec{v} = x\vec{i} + y\vec{j}$; numerele $(x, y)$ sunt **coordonatele** lui $\vec{v}$.
:::

:::rule
Pentru $A(x_A, y_A)$ și $B(x_B, y_B)$:
$$\overrightarrow{AB} = (x_B - x_A)\vec{i} + (y_B - y_A)\vec{j}, \qquad \left|\overrightarrow{AB}\right| = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$$
:::

:::rule Operații în coordonate
Pentru $\vec{u} = x_1\vec{i} + y_1\vec{j}$, $\vec{v} = x_2\vec{i} + y_2\vec{j}$ și $\lambda \in \mathbb{R}$:
$$\vec{u} + \vec{v} = (x_1 + x_2)\vec{i} + (y_1 + y_2)\vec{j}, \qquad \lambda\vec{u} = \lambda x_1\vec{i} + \lambda y_1\vec{j}$$
:::

:::example
Fie $A(1, 2)$, $B(4, 6)$, $C(-2, 0)$. Află coordonatele vectorilor $\overrightarrow{AB}$ și $\overrightarrow{AB} - 2\overrightarrow{AC}$.
???
$\overrightarrow{AB} = 3\vec{i} + 4\vec{j}$, $\;\overrightarrow{AC} = -3\vec{i} - 2\vec{j}$.
$\overrightarrow{AB} - 2\overrightarrow{AC} = (3 + 6)\vec{i} + (4 + 4)\vec{j} = 9\vec{i} + 8\vec{j}$.
:::

## Vectori coliniari

:::prop
Vectorii nenuli $\vec{u}$ și $\vec{v}$ sunt **coliniari** dacă există $\lambda \in \mathbb{R}$ cu $\vec{u} = \lambda\vec{v}$. În coordonate: $x_1 y_2 - x_2 y_1 = 0$ (coordonatele sunt proporționale).
:::

:::example
Află $m$ astfel încât $\vec{u} = 2\vec{i} + m\vec{j}$ și $\vec{v} = 3\vec{i} + 6\vec{j}$ să fie coliniari.
???
$2 \cdot 6 - 3m = 0$, deci $m = 4$.
:::

:::rule Vectorul de poziție
Dacă $M$ este mijlocul lui $[AB]$: $\vec{r}_M = \dfrac{\vec{r}_A + \vec{r}_B}{2}$. Dacă $G$ este centrul de greutate al triunghiului $ABC$: $\vec{r}_G = \dfrac{\vec{r}_A + \vec{r}_B + \vec{r}_C}{3}$.
:::

## Produsul scalar

:::def
Produsul scalar al vectorilor nenuli $\vec{u}$ și $\vec{v}$, care formează unghiul $\alpha$, este numărul
$$\vec{u} \cdot \vec{v} = \left|\vec{u}\right| \cdot \left|\vec{v}\right| \cdot \cos \alpha$$
:::

:::rule În coordonate
$$\vec{u} \cdot \vec{v} = x_1 x_2 + y_1 y_2, \qquad \cos \alpha = \frac{x_1 x_2 + y_1 y_2}{\sqrt{x_1^2 + y_1^2} \cdot \sqrt{x_2^2 + y_2^2}}$$
$$\vec{u} \perp \vec{v} \iff x_1 x_2 + y_1 y_2 = 0$$
:::

:::example
Calculează unghiul dintre $\vec{u} = \vec{i} + 2\vec{j}$ și $\vec{v} = 3\vec{i} + \vec{j}$.
???
$\vec{u} \cdot \vec{v} = 3 + 2 = 5$, $\;\left|\vec{u}\right| = \sqrt{5}$, $\;\left|\vec{v}\right| = \sqrt{10}$. $\;\cos \alpha = \dfrac{5}{\sqrt{50}} = \dfrac{\sqrt{2}}{2}$, deci $\alpha = 45°$.
:::
