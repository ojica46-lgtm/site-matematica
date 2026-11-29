---
summary: Reperul cartezian în plan, coordonatele unui punct, distanța dintre două puncte, mijlocul unui segment și centrul de greutate al unui triunghi.
---

## Reperul cartezian

:::def
Un **reper cartezian** $xOy$ este format din două axe perpendiculare care se intersectează în originea $O$, cu aceeași unitate de măsură. Fiecărui punct $M$ din plan îi corespunde perechea de numere reale $(x, y)$, numite **coordonatele** lui: $x$ este **abscisa**, iar $y$ este **ordonata**. Scriem $M(x, y)$.
:::

:::note
Punctele de pe axa $Ox$ au ordonata 0, iar cele de pe axa $Oy$ au abscisa 0. Cele patru cadrane se numerotează în sens trigonometric: în cadranul I avem $x > 0$, $y > 0$; în II, $x < 0$, $y > 0$; în III, $x < 0$, $y < 0$; în IV, $x > 0$, $y < 0$.
:::

## Distanța dintre două puncte

:::rule
Pentru $A(x_A, y_A)$ și $B(x_B, y_B)$:
$$AB = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$$
:::

:::tip De unde vine
Proiectăm segmentul pe axe și obținem un triunghi dreptunghic cu catetele $|x_B - x_A|$ și $|y_B - y_A|$. Formula este teorema lui Pitagora.
:::

:::example
Calculează distanța dintre $A(1, 2)$ și $B(4, 6)$.
???
$AB = \sqrt{(4 - 1)^2 + (6 - 2)^2} = \sqrt{9 + 16} = 5$.
:::

## Mijlocul unui segment

:::rule
Mijlocul $M$ al segmentului $[AB]$ are coordonatele
$$x_M = \frac{x_A + x_B}{2}, \qquad y_M = \frac{y_A + y_B}{2}$$
:::

:::example
Fie $A(-2, 5)$ și $B(6, 1)$. Află mijlocul $M$ al lui $[AB]$ și simetricul lui $A$ față de $B$.
???
$M\left(\dfrac{-2 + 6}{2}, \dfrac{5 + 1}{2}\right) = M(2, 3)$.
Simetricul $A'$ al lui $A$ față de $B$ are pe $B$ ca mijloc al lui $[AA']$: $x_{A'} = 2x_B - x_A = 14$, $y_{A'} = 2y_B - y_A = -3$. Deci $A'(14, -3)$.
:::

## Centrul de greutate

:::rule
Centrul de greutate $G$ al triunghiului $ABC$ are coordonatele
$$x_G = \frac{x_A + x_B + x_C}{3}, \qquad y_G = \frac{y_A + y_B + y_C}{3}$$
:::

:::example
Află centrul de greutate al triunghiului cu vârfurile $A(1, 1)$, $B(5, 3)$, $C(3, 8)$.
???
$G\left(\dfrac{1 + 5 + 3}{3}, \dfrac{1 + 3 + 8}{3}\right) = G(3, 4)$.
:::

:::example
Arată că triunghiul cu vârfurile $A(0, 0)$, $B(4, 0)$, $C(0, 3)$ este dreptunghic și calculează-i aria.
???
$AB = 4$, $AC = 3$, $BC = \sqrt{16 + 9} = 5$. Cum $3^2 + 4^2 = 5^2$, triunghiul este dreptunghic în $A$ (reciproca teoremei lui Pitagora). Aria este $\dfrac{3 \cdot 4}{2} = 6$.
:::

:::tip Paralelogram
$ABCD$ este paralelogram dacă și numai dacă diagonalele au același mijloc: $x_A + x_C = x_B + x_D$ și $y_A + y_C = y_B + y_D$.
:::
