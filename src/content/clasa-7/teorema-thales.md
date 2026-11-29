---
summary: Teorema lui Thales, proporțiile pe care le dă, reciproca teoremei lui Thales și teorema bisectoarei.
---

## Teorema lui Thales

:::prop Teorema lui Thales
O paralelă dusă la una dintre laturile unui triunghi determină pe celelalte două laturi (sau pe prelungirile lor) **segmente proporționale**.
:::

:::rule Formulare
În $\triangle ABC$, dacă $D \in [AB]$, $E \in [AC]$ și $DE \parallel BC$, atunci
$$\frac{AD}{DB} = \frac{AE}{EC}$$
și, prin proporții derivate,
$$\frac{AD}{AB} = \frac{AE}{AC} \qquad \frac{DB}{AB} = \frac{EC}{AC}$$
:::

:::example
În $\triangle ABC$, $DE \parallel BC$, $D \in [AB]$, $E \in [AC]$, $AD = 4$ cm, $DB = 6$ cm, $AE = 5$ cm. Află $EC$ și $AC$.
???
$\dfrac{4}{6} = \dfrac{5}{EC}$, deci $EC = \dfrac{6 \cdot 5}{4} = 7{,}5$ cm. $AC = 5 + 7{,}5 = 12{,}5$ cm.
:::

:::note
Teorema lui Thales dă proporții între segmentele de pe **laturile** $[AB]$ și $[AC]$. Ea **nu** spune direct cât este $DE$. Pentru $DE$ avem nevoie de asemănarea triunghiurilor: $\dfrac{DE}{BC} = \dfrac{AD}{AB}$.
:::

## Reciproca teoremei lui Thales

:::prop
Dacă o dreaptă determină pe două laturi ale unui triunghi segmente proporționale (în aceeași ordine), atunci ea este **paralelă** cu a treia latură:
$$D \in [AB],\ E \in [AC],\ \frac{AD}{DB} = \frac{AE}{EC} \implies DE \parallel BC$$
:::

:::example
În $\triangle ABC$, $D \in [AB]$, $E \in [AC]$, $AD = 3$, $DB = 9$, $AE = 2$, $EC = 6$. Arată că $DE \parallel BC$.
???
$\dfrac{AD}{DB} = \dfrac{3}{9} = \dfrac{1}{3}$ și $\dfrac{AE}{EC} = \dfrac{2}{6} = \dfrac{1}{3}$.
Rapoartele sunt egale, deci din reciproca teoremei lui Thales, $DE \parallel BC$.
:::

## Teorema lui Thales în trapez

:::prop
O paralelă la bazele unui trapez determină pe laturile neparalele segmente proporționale.
:::

## Teorema bisectoarei

:::prop Teorema bisectoarei
Bisectoarea unui unghi al unui triunghi împarte latura opusă în segmente proporționale cu laturile care formează unghiul:
$$[AD \text{ bisectoarea lui } \sphericalangle A,\ D \in [BC] \implies \frac{DB}{DC} = \frac{AB}{AC}$$
:::

:::example
În $\triangle ABC$, $AB = 6$ cm, $AC = 9$ cm, $BC = 10$ cm, iar $[AD$ este bisectoarea unghiului $A$. Află $BD$ și $DC$.
???
$\dfrac{DB}{DC} = \dfrac{6}{9} = \dfrac{2}{3}$, deci $DB = 2k$, $DC = 3k$, $5k = 10$, $k = 2$.
$BD = 4$ cm, $DC = 6$ cm.
:::
