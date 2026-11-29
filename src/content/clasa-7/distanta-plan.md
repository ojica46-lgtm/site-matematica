---
summary: Distanța dintre două puncte din plan date prin coordonate și coordonatele mijlocului unui segment.
---

## Puncte pe o dreaptă paralelă cu o axă

:::rule
- Dacă $A(x_1, y)$ și $B(x_2, y)$ au aceeași ordonată (segmentul este paralel cu $Ox$): $\;AB = |x_2 - x_1|$.
- Dacă $A(x, y_1)$ și $B(x, y_2)$ au aceeași abscisă (segmentul este paralel cu $Oy$): $\;AB = |y_2 - y_1|$.
:::

:::example
$A(-2, 3)$ și $B(5, 3)$: $\;AB = |5 - (-2)| = 7$.
:::

## Distanța dintre două puncte oarecare

:::rule
Pentru $A(x_1, y_1)$ și $B(x_2, y_2)$:
$$AB = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$$
:::

:::tip De unde vine formula
Ducem prin $A$ o paralelă la $Ox$ și prin $B$ o paralelă la $Oy$; ele se întâlnesc în $C(x_2, y_1)$. Triunghiul $ABC$ este dreptunghic în $C$, cu catetele $|x_2 - x_1|$ și $|y_2 - y_1|$. Aplicăm teorema lui Pitagora (o vei studia la geometrie, în acest an).
:::

:::example
Calculează distanța dintre $A(1, 2)$ și $B(4, 6)$.
???
$AB = \sqrt{(4 - 1)^2 + (6 - 2)^2} = \sqrt{9 + 16} = \sqrt{25} = 5$.
:::

:::example
Calculează distanța de la originea $O(0, 0)$ la punctul $M(-3, 3)$.
???
$OM = \sqrt{(-3)^2 + 3^2} = \sqrt{18} = 3\sqrt{2}$.
:::

:::note
Ordinea punctelor nu contează, pentru că diferențele sunt ridicate la pătrat: $(x_2 - x_1)^2 = (x_1 - x_2)^2$.
:::

## Mijlocul unui segment

:::rule
Mijlocul $M$ al segmentului cu capetele $A(x_1, y_1)$ și $B(x_2, y_2)$ are coordonatele
$$M\left(\frac{x_1 + x_2}{2},\ \frac{y_1 + y_2}{2}\right)$$
:::

:::example
Află mijlocul segmentului cu capetele $A(-2, 5)$ și $B(6, 1)$.
???
$M\left(\dfrac{-2 + 6}{2}, \dfrac{5 + 1}{2}\right) = M(2, 3)$.
:::

## Aplicație

:::example
Arată că triunghiul cu vârfurile $A(0, 0)$, $B(4, 0)$, $C(2, 3)$ este isoscel și calculează-i perimetrul.
???
$AB = 4$; $\;AC = \sqrt{2^2 + 3^2} = \sqrt{13}$; $\;BC = \sqrt{(2 - 4)^2 + 3^2} = \sqrt{13}$.
$AC = BC$, deci triunghiul este isoscel. Perimetrul: $4 + 2\sqrt{13}$.
:::
