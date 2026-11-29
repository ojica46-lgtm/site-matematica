---
summary: Patrulaterul și elementele lui, patrulatere convexe și concave, suma măsurilor unghiurilor unui patrulater convex.
---

## Patrulaterul

:::def
Fie $A, B, C, D$ patru puncte din plan, oricare trei necoliniare, astfel încât segmentele $[AB]$, $[BC]$, $[CD]$, $[DA]$ să nu se intersecteze decât în capete. Figura formată din aceste segmente se numește **patrulater** și se notează $ABCD$.
:::

:::rule Elemente
- **Vârfurile**: $A, B, C, D$.
- **Laturile**: $[AB], [BC], [CD], [DA]$. Laturile $[AB]$ și $[CD]$ sunt **opuse**; $[AB]$ și $[BC]$ sunt **consecutive**.
- **Unghiurile**: $\sphericalangle A, \sphericalangle B, \sphericalangle C, \sphericalangle D$. $\sphericalangle A$ și $\sphericalangle C$ sunt **opuse**.
- **Diagonalele**: segmentele care unesc vârfuri opuse, $[AC]$ și $[BD]$.
- **Perimetrul**: $P = AB + BC + CD + DA$.
:::

## Patrulater convex și concav

:::def
Un patrulater este **convex** dacă, pentru fiecare latură, celelalte două vârfuri sunt de aceeași parte a dreptei suport a acelei laturi. Altfel este **concav**.
:::

:::tip
Practic, un patrulater convex nu are „colțuri intrate”. Diagonalele unui patrulater convex se intersectează în interiorul lui; la unul concav, o diagonală este în exterior.
:::

## Suma unghiurilor

:::prop
Suma măsurilor unghiurilor unui patrulater convex este $360^\circ$:
$$m(\sphericalangle A) + m(\sphericalangle B) + m(\sphericalangle C) + m(\sphericalangle D) = 360^\circ$$
:::

:::tip De ce?
Diagonala $[AC]$ împarte patrulaterul în două triunghiuri, $ABC$ și $ACD$. Fiecare are suma unghiurilor $180^\circ$, deci împreună $360^\circ$.
:::

:::example
Un patrulater convex are trei unghiuri de $80^\circ$, $95^\circ$ și $110^\circ$. Află al patrulea unghi.
???
$360^\circ - 80^\circ - 95^\circ - 110^\circ = 75^\circ$.
:::

:::example
Unghiurile unui patrulater convex sunt direct proporționale cu 2, 3, 4 și 6. Află măsurile lor.
???
$2k + 3k + 4k + 6k = 15k = 360^\circ$, deci $k = 24^\circ$. Unghiurile au $48^\circ$, $72^\circ$, $96^\circ$, $144^\circ$.
:::

## Clasificarea patrulaterelor convexe

:::rule
- **Paralelogramul**: laturile opuse paralele două câte două.
- **Dreptunghiul**: paralelogram cu un unghi drept.
- **Rombul**: paralelogram cu două laturi consecutive congruente.
- **Pătratul**: dreptunghi care este și romb.
- **Trapezul**: două laturi opuse paralele, iar celelalte două neparalele.
:::

:::note
Orice pătrat este dreptunghi și romb; orice dreptunghi și orice romb sunt paralelograme. Trapezul **nu** este paralelogram.
:::
