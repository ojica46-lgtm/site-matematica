---
summary: Elementele piramidei regulate, relațiile dintre ele, aria laterală, aria totală și volumul piramidei, tetraedrul regulat.
---

## Elementele piramidei regulate

Fie piramida regulată cu vârful $V$, centrul bazei $O$, $M$ mijlocul unei laturi a bazei și $A$ un vârf al bazei.

:::rule
- $h = VO$, înălțimea piramidei;
- $a_p = VM$, apotema piramidei (înălțimea unei fețe laterale);
- $a_b = OM$, apotema bazei;
- $m = VA$, muchia laterală;
- $R = OA$, raza cercului circumscris bazei.
:::

:::rule Triunghiuri dreptunghice importante
$$a_p^2 = h^2 + a_b^2 \qquad m^2 = h^2 + R^2 \qquad m^2 = a_p^2 + \left(\frac{l}{2}\right)^2$$
($l$ este latura bazei)
:::

## Arii și volum

:::rule
$$\mathcal{A}_l = \frac{P_b \cdot a_p}{2} \qquad \mathcal{A}_t = \mathcal{A}_l + \mathcal{A}_b \qquad V = \frac{\mathcal{A}_b \cdot h}{3}$$
:::

:::fun
Volumul unei piramide este exact o treime din volumul prismei cu aceeași bază și aceeași înălțime. Un cub se poate împărți în trei piramide congruente.
:::

## Apotemele bazelor regulate

:::rule
| Baza | $a_b$ | $R$ |
|---|---|---|
| triunghi echilateral cu latura $l$ | $\dfrac{l\sqrt{3}}{6}$ | $\dfrac{l\sqrt{3}}{3}$ |
| pătrat cu latura $l$ | $\dfrac{l}{2}$ | $\dfrac{l\sqrt{2}}{2}$ |
| hexagon regulat cu latura $l$ | $\dfrac{l\sqrt{3}}{2}$ | $l$ |
:::

## Exemple

:::example
O piramidă patrulateră regulată are latura bazei de 8 cm și înălțimea de 3 cm. Află apotema, aria totală și volumul.
???
$a_b = 4$ cm, $\;a_p = \sqrt{9 + 16} = 5$ cm.
$\mathcal{A}_l = \dfrac{32 \cdot 5}{2} = 80\ \text{cm}^2$, $\;\mathcal{A}_b = 64\ \text{cm}^2$, $\;\mathcal{A}_t = 144\ \text{cm}^2$.
$V = \dfrac{64 \cdot 3}{3} = 64\ \text{cm}^3$.
:::

:::example
O piramidă triunghiulară regulată are latura bazei de $6\sqrt{3}$ cm și muchia laterală de 10 cm. Află înălțimea și volumul.
???
$R = \dfrac{6\sqrt{3} \cdot \sqrt{3}}{3} = 6$ cm, deci $h = \sqrt{100 - 36} = 8$ cm.
$\mathcal{A}_b = \dfrac{(6\sqrt{3})^2\sqrt{3}}{4} = \dfrac{108\sqrt{3}}{4} = 27\sqrt{3}\ \text{cm}^2$.
$V = \dfrac{27\sqrt{3} \cdot 8}{3} = 72\sqrt{3}\ \text{cm}^3$.
:::

## Tetraedrul regulat

:::rule
Tetraedrul regulat cu muchia $l$ are toate fețele triunghiuri echilaterale:
$$\mathcal{A}_t = l^2\sqrt{3} \qquad h = \frac{l\sqrt{6}}{3} \qquad V = \frac{l^3\sqrt{2}}{12}$$
:::

:::example
Află volumul unui tetraedru regulat cu muchia de 6 cm.
???
$V = \dfrac{216\sqrt{2}}{12} = 18\sqrt{2}\ \text{cm}^3$.
:::
