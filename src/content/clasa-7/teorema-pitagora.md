---
summary: Teorema lui Pitagora, reciproca ei, numere pitagorice și aplicații la diagonala pătratului și înălțimea triunghiului echilateral.
---

## Teorema lui Pitagora

:::prop Teorema lui Pitagora
Într-un triunghi dreptunghic, **pătratul lungimii ipotenuzei este egal cu suma pătratelor lungimilor catetelor**:
$$\triangle ABC,\ m(\sphericalangle A) = 90^\circ \implies BC^2 = AB^2 + AC^2$$
:::

:::tip De ce?
Din teorema catetei: $AB^2 = BD \cdot BC$ și $AC^2 = DC \cdot BC$. Adunând: $AB^2 + AC^2 = (BD + DC) \cdot BC = BC \cdot BC = BC^2$.
:::

:::example
Catetele unui triunghi dreptunghic au 5 cm și 12 cm. Află ipotenuza.
???
$BC^2 = 25 + 144 = 169$, deci $BC = 13$ cm.
:::

:::example
Ipotenuza unui triunghi dreptunghic are 10 cm, iar o catetă 6 cm. Află cealaltă catetă.
???
$AC^2 = 100 - 36 = 64$, deci $AC = 8$ cm.
:::

## Reciproca teoremei lui Pitagora

:::prop
Dacă într-un triunghi pătratul lungimii unei laturi este egal cu suma pătratelor lungimilor celorlalte două, atunci triunghiul este **dreptunghic**, iar unghiul drept este opus celei mai lungi laturi:
$$BC^2 = AB^2 + AC^2 \implies m(\sphericalangle A) = 90^\circ$$
:::

:::example
Este dreptunghic triunghiul cu laturile 7, 24, 25?
???
$7^2 + 24^2 = 49 + 576 = 625 = 25^2$. Da, este dreptunghic.
:::

:::example
Este dreptunghic triunghiul cu laturile 4, 5, 6?
???
$4^2 + 5^2 = 41 \ne 36 = 6^2$. Nu este dreptunghic.
:::

## Numere pitagorice

:::def
Trei numere naturale nenule $a, b, c$ cu $a^2 + b^2 = c^2$ se numesc **numere pitagorice**.
:::

:::rule Exemple de reținut
$(3, 4, 5)$, $(5, 12, 13)$, $(8, 15, 17)$, $(7, 24, 25)$ și multiplii lor: $(6, 8, 10)$, $(9, 12, 15)$, $(10, 24, 26)$...
:::

## Aplicații importante

:::rule Diagonala pătratului
Un pătrat cu latura $l$ are diagonala
$$d = \sqrt{l^2 + l^2} = l\sqrt{2}$$
:::

:::rule Înălțimea triunghiului echilateral
Un triunghi echilateral cu latura $l$ are înălțimea
$$h = \sqrt{l^2 - \left(\frac{l}{2}\right)^2} = \frac{l\sqrt{3}}{2}$$
iar aria $\mathcal{A} = \dfrac{l \cdot h}{2} = \dfrac{l^2\sqrt{3}}{4}$.
:::

:::rule Diagonala dreptunghiului
Un dreptunghi cu dimensiunile $L$ și $l$ are diagonala $d = \sqrt{L^2 + l^2}$.
:::

:::example
Un triunghi echilateral are latura de 6 cm. Află înălțimea și aria.
???
$h = \dfrac{6\sqrt{3}}{2} = 3\sqrt{3}$ cm și $\mathcal{A} = \dfrac{36\sqrt{3}}{4} = 9\sqrt{3}\ \text{cm}^2$.
:::
