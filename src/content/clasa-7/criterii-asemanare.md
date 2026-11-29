---
summary: Criteriile de asemănare a triunghiurilor UU, LUL și LLL și aplicații în calculul lungimilor.
---

## Criteriile de asemănare

Ca și la congruență, nu trebuie verificate toate condițiile din definiție.

:::prop Criteriul UU (unghi-unghi)
Dacă două triunghiuri au **două unghiuri** respectiv congruente, atunci ele sunt asemenea.
:::

:::prop Criteriul LUL (latură-unghi-latură)
Dacă două triunghiuri au câte un **unghi congruent**, iar laturile care formează aceste unghiuri sunt **proporționale**, atunci triunghiurile sunt asemenea:
$$\sphericalangle A \equiv \sphericalangle A',\ \frac{AB}{A'B'} = \frac{AC}{A'C'} \implies \triangle ABC \sim \triangle A'B'C'$$
:::

:::prop Criteriul LLL (latură-latură-latură)
Dacă două triunghiuri au **toate laturile proporționale**, atunci ele sunt asemenea.
:::

:::tip
Criteriul UU este cel mai des folosit: caută unghiuri comune, unghiuri opuse la vârf, unghiuri drepte, unghiuri alterne interne sau corespondente.
:::

## Aplicații

:::example
Două triunghiuri au unghiurile de $40^\circ$ și $75^\circ$, respectiv $75^\circ$ și $65^\circ$. Sunt asemenea?
???
Al treilea unghi al primului triunghi: $180^\circ - 40^\circ - 75^\circ = 65^\circ$. Ambele triunghiuri au unghiurile $40^\circ$, $65^\circ$, $75^\circ$, deci sunt asemenea (UU).
:::

:::example
Un triunghi are laturile 4, 6, 8, iar altul are laturile 6, 9, 12. Sunt asemenea?
???
$\dfrac{4}{6} = \dfrac{6}{9} = \dfrac{8}{12} = \dfrac{2}{3}$. Laturile sunt proporționale, deci triunghiurile sunt asemenea (LLL), cu raportul $\dfrac{2}{3}$.
:::

:::example
Diagonalele trapezului $ABCD$ ($AB \parallel CD$) se intersectează în $O$. Știind că $AB = 12$ cm, $CD = 4$ cm și $AC = 20$ cm, află $OA$ și $OC$.
???
$\triangle OAB \sim \triangle OCD$ (UU): $\sphericalangle AOB \equiv \sphericalangle COD$ (opuse la vârf) și $\sphericalangle OAB \equiv \sphericalangle OCD$ (alterne interne).
$\dfrac{OA}{OC} = \dfrac{AB}{CD} = 3$, deci $OA = 3 \cdot OC$. Cum $OA + OC = 20$, obținem $OC = 5$ cm, $OA = 15$ cm.
:::

:::example
Un stâlp aruncă o umbră de 6 m, iar în același moment un băț vertical de 1,5 m aruncă o umbră de 2 m. Ce înălțime are stâlpul?
???
Razele soarelui sunt paralele, deci triunghiurile formate (obiect, umbră, rază) sunt asemenea (UU: unghi drept și același unghi de înclinare a razelor).
$\dfrac{h}{1{,}5} = \dfrac{6}{2}$, deci $h = 4{,}5$ m.
:::

:::tip Thales a măsurat piramida
Se spune că Thales a calculat înălțimea marii piramide comparând umbra ei cu umbra unui băț, exact ca în exemplul de mai sus.
:::
