---
summary: Poligoane regulate, poligoane regulate înscrise în cerc, unghiul la centru și elementele triunghiului echilateral, pătratului și hexagonului regulat.
---

## Poligon regulat

:::def
Un poligon convex se numește **regulat** dacă are **toate laturile congruente** și **toate unghiurile congruente**.
:::

:::example
Triunghiul echilateral, pătratul, pentagonul regulat, hexagonul regulat sunt poligoane regulate. Rombul (care nu e pătrat) nu este regulat: are laturile congruente, dar unghiurile nu.
:::

:::prop
Orice poligon regulat se poate înscrie într-un cerc. Centrul acestui cerc se numește **centrul poligonului**.
:::

:::rule Măsuri într-un poligon regulat cu n laturi
- Unghiul la centru (care cuprinde o latură): $\;\dfrac{360^\circ}{n}$
- Suma unghiurilor poligonului: $\;(n - 2) \cdot 180^\circ$
- Un unghi al poligonului: $\;\dfrac{(n - 2) \cdot 180^\circ}{n}$
:::

:::example
Calculează unghiul la centru și unghiul unui hexagon regulat.
???
Unghiul la centru: $360^\circ : 6 = 60^\circ$. Unghiul hexagonului: $\dfrac{4 \cdot 180^\circ}{6} = 120^\circ$.
:::

## Apotema

:::def
**Apotema** unui poligon regulat este distanța de la centrul poligonului la o latură (segmentul perpendicular din centru pe latură).
:::

## Elementele poligoanelor regulate înscrise

Fie $R$ raza cercului circumscris, $l$ latura, $a$ apotema.

:::rule
| Poligonul | Latura $l$ | Apotema $a$ |
|---|---|---|
| triunghi echilateral | $R\sqrt{3}$ | $\dfrac{R}{2}$ |
| pătrat | $R\sqrt{2}$ | $\dfrac{R\sqrt{2}}{2}$ |
| hexagon regulat | $R$ | $\dfrac{R\sqrt{3}}{2}$ |
:::

:::tip De reținut pentru hexagon
Hexagonul regulat este format din **6 triunghiuri echilaterale** cu latura egală cu raza. De aceea latura lui este egală cu raza cercului circumscris, iar aria lui este $6 \cdot \dfrac{l^2\sqrt{3}}{4}$.
:::

:::example
Un triunghi echilateral este înscris într-un cerc cu raza de 6 cm. Află latura și apotema.
???
$l = 6\sqrt{3}$ cm și $a = \dfrac{6}{2} = 3$ cm.
:::

:::example
Un pătrat are latura de 8 cm. Află raza cercului circumscris.
???
$l = R\sqrt{2}$, deci $R = \dfrac{8}{\sqrt{2}} = \dfrac{8\sqrt{2}}{2} = 4\sqrt{2}$ cm. (Raza este jumătate din diagonală.)
:::

:::note
În triunghiul echilateral, centrul cercului circumscris coincide cu centrul de greutate, deci $R = \dfrac{2}{3}h$ și $a = \dfrac{1}{3}h$, unde $h = \dfrac{l\sqrt{3}}{2}$ este înălțimea.
:::
