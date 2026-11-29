---
summary: Formulele de calcul prescurtat pentru pătratul sumei, pătratul diferenței și produsul sumei cu diferența, cu aplicații.
---

## Pătratul unui binom

:::rule
$$(a + b)^2 = a^2 + 2ab + b^2$$
$$(a - b)^2 = a^2 - 2ab + b^2$$
:::

:::tip De unde vin
$(a + b)^2 = (a + b)(a + b) = a^2 + ab + ba + b^2 = a^2 + 2ab + b^2$. Geometric: un pătrat cu latura $a + b$ se descompune într-un pătrat $a^2$, un pătrat $b^2$ și două dreptunghiuri $ab$.
:::

:::example
Calculează $(x + 3)^2$, $(2x - 5)^2$, $(\sqrt{3} + 1)^2$.
???
$(x + 3)^2 = x^2 + 6x + 9$
$(2x - 5)^2 = 4x^2 - 20x + 25$
$(\sqrt{3} + 1)^2 = 3 + 2\sqrt{3} + 1 = 4 + 2\sqrt{3}$
:::

:::note
$(a + b)^2 \ne a^2 + b^2$! Nu uita termenul $2ab$. De exemplu, $(2 + 3)^2 = 25$, dar $2^2 + 3^2 = 13$.
:::

## Produsul sumei cu diferența

:::rule
$$(a + b)(a - b) = a^2 - b^2$$
:::

:::example
Calculează $(x + 4)(x - 4)$, $(3x - 2y)(3x + 2y)$, $(\sqrt{5} - \sqrt{2})(\sqrt{5} + \sqrt{2})$.
???
$x^2 - 16$; $\;9x^2 - 4y^2$; $\;5 - 2 = 3$.
:::

:::tip Calcul mintal
$51 \cdot 49 = (50 + 1)(50 - 1) = 2\,500 - 1 = 2\,499$.
$99^2 = (100 - 1)^2 = 10\,000 - 200 + 1 = 9\,801$.
:::

## Pătratul unui trinom

:::rule
$$(a + b + c)^2 = a^2 + b^2 + c^2 + 2ab + 2ac + 2bc$$
:::

## Aplicații

:::example
Calculează $(x + 2)^2 - (x - 3)(x + 3) - 4x$.
???
$x^2 + 4x + 4 - (x^2 - 9) - 4x = x^2 + 4x + 4 - x^2 + 9 - 4x = 13$.
:::

:::example
Raționalizează $\dfrac{1}{\sqrt{3} - 1}$.
???
Amplificăm cu **conjugatul** $\sqrt{3} + 1$:
$\dfrac{\sqrt{3} + 1}{(\sqrt{3} - 1)(\sqrt{3} + 1)} = \dfrac{\sqrt{3} + 1}{3 - 1} = \dfrac{\sqrt{3} + 1}{2}$.
:::

:::example
Știind că $x + \dfrac{1}{x} = 3$, calculează $x^2 + \dfrac{1}{x^2}$.
???
$\left(x + \dfrac{1}{x}\right)^2 = x^2 + 2 + \dfrac{1}{x^2} = 9$, deci $x^2 + \dfrac{1}{x^2} = 7$.
:::

:::example
Calculează $\sqrt{(2 - \sqrt{5})^2}$.
???
$\sqrt{a^2} = |a|$. Cum $\sqrt{5} > 2$, $\;|2 - \sqrt{5}| = \sqrt{5} - 2$.
:::
