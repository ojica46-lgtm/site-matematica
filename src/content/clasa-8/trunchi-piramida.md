---
summary: Trunchiul de piramidă regulată, elementele lui, aria laterală, aria totală și volumul.
---

## Trunchiul de piramidă

:::def
**Trunchiul de piramidă** este partea dintr-o piramidă cuprinsă între bază și o secțiune paralelă cu baza. Are două baze, **baza mare** și **baza mică**, poligoane asemenea, iar fețele laterale sunt trapeze. Trunchiul unei piramide regulate se numește **trunchi de piramidă regulată**; fețele lui laterale sunt trapeze isoscele congruente.
:::

:::rule Elemente
- $h$, înălțimea: distanța dintre planele bazelor;
- $a_t$, apotema trunchiului: înălțimea unei fețe laterale (trapez isoscel);
- $\mathcal{A}_B$, $\mathcal{A}_b$: ariile bazei mari și bazei mici;
- $P_B$, $P_b$: perimetrele bazelor.
:::

## Formule

:::rule
$$\mathcal{A}_l = \frac{(P_B + P_b) \cdot a_t}{2} \qquad \mathcal{A}_t = \mathcal{A}_l + \mathcal{A}_B + \mathcal{A}_b$$
$$V = \frac{h}{3}\left(\mathcal{A}_B + \mathcal{A}_b + \sqrt{\mathcal{A}_B \cdot \mathcal{A}_b}\right)$$
:::

:::tip Cum calculezi apotema și înălțimea
Secționează trunchiul cu un plan care trece prin centrele bazelor și prin mijloacele a două laturi paralele. Obții un **trapez dreptunghic** cu bazele egale cu apotemele bazelor ($a_B$ și $a_b$), înălțimea $h$ și latura oblică $a_t$:
$$a_t^2 = h^2 + (a_B - a_b)^2$$
:::

## Exemplu

:::example
Un trunchi de piramidă patrulateră regulată are laturile bazelor de 10 cm și 4 cm și înălțimea de 4 cm. Află apotema, aria laterală și volumul.
???
Apotemele bazelor: $a_B = 5$ cm, $a_b = 2$ cm. $\;a_t = \sqrt{16 + 9} = 5$ cm.
$P_B = 40$ cm, $P_b = 16$ cm. $\;\mathcal{A}_l = \dfrac{(40 + 16) \cdot 5}{2} = 140\ \text{cm}^2$.
$\mathcal{A}_B = 100$, $\mathcal{A}_b = 16$, $\sqrt{1\,600} = 40$.
$V = \dfrac{4}{3}(100 + 16 + 40) = \dfrac{4 \cdot 156}{3} = 208\ \text{cm}^3$.
:::

## Metoda diferenței

:::tip
Volumul trunchiului se poate calcula și ca diferența dintre volumul piramidei mari și al piramidei mici (cea „tăiată” de deasupra). Raportul volumelor lor este cubul raportului de asemănare.
:::

:::example
O piramidă are volumul $270\ \text{cm}^3$. Se secționează cu un plan paralel cu baza, la o treime din înălțime față de vârf. Află volumul trunchiului obținut.
???
Raportul de asemănare dintre piramida mică și cea mare este $\dfrac{1}{3}$, deci raportul volumelor este $\dfrac{1}{27}$.
Piramida mică: $270 : 27 = 10\ \text{cm}^3$. Trunchiul: $270 - 10 = 260\ \text{cm}^3$.
:::
