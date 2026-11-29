---
summary: Cercul și elementele lui, unghiul la centru, măsura arcelor, pozițiile relative ale unei drepte și ale unui cerc, pozițiile relative a două cercuri.
---

## Cercul și elementele lui

:::def
**Cercul** de centru $O$ și rază $r$ este mulțimea punctelor din plan situate la distanța $r$ de punctul $O$. Se notează $\mathcal{C}(O, r)$.
:::

:::rule Elementele cercului
- **Raza**: segmentul care unește centrul cu un punct al cercului.
- **Coarda**: segmentul care unește două puncte ale cercului.
- **Diametrul**: coarda care trece prin centru; are lungimea $d = 2r$ și este cea mai lungă coardă.
- **Arcul**: porțiunea de cerc cuprinsă între două puncte ale lui. Se notează $\overset{\frown}{AB}$.
- **Interiorul** cercului: punctele aflate la distanță mai mică decât $r$ de centru; **exteriorul**: punctele aflate la distanță mai mare decât $r$.
- **Discul**: cercul împreună cu interiorul lui.
:::

:::note
Două puncte $A$ și $B$ ale cercului determină două arce: unul mic și unul mare. Când $[AB]$ este diametru, cele două arce sunt congruente și se numesc **semicercuri**.
:::

## Unghiul la centru

:::def
Un unghi cu vârful în **centrul** cercului se numește **unghi la centru**.
:::

:::rule Măsura arcului
- Măsura unui arc mic este egală cu măsura unghiului la centru corespunzător: $m(\overset{\frown}{AB}) = m(\sphericalangle AOB)$.
- Măsura arcului mare este $360^\circ - m(\sphericalangle AOB)$.
- Semicercul are $180^\circ$, iar cercul întreg $360^\circ$.
:::

:::example
Într-un cerc de centru $O$, $m(\sphericalangle AOB) = 70^\circ$. Află măsurile celor două arce determinate de $A$ și $B$.
???
Arcul mic are $70^\circ$, iar arcul mare $360^\circ - 70^\circ = 290^\circ$.
:::

:::prop
În același cerc (sau în cercuri congruente), arcele congruente au corzi congruente, și invers.
:::

## Pozițiile unei drepte față de un cerc

Fie $d$ distanța de la centrul $O$ la dreapta $a$.

:::rule
| Poziția | Condiția | Puncte comune |
|---|---|---|
| dreapta este **exterioară** cercului | $d > r$ | niciunul |
| dreapta este **tangentă** cercului | $d = r$ | unul (punctul de tangență) |
| dreapta este **secantă** cercului | $d < r$ | două |
:::

:::prop
Tangenta la cerc este **perpendiculară** pe raza dusă în punctul de tangență.
:::

## Pozițiile relative a două cercuri

Fie cercurile $\mathcal{C}(O_1, r_1)$ și $\mathcal{C}(O_2, r_2)$, cu $r_1 \ge r_2$, și $d = O_1 O_2$ distanța dintre centre.

:::rule
| Poziția | Condiția |
|---|---|
| exterioare | $d > r_1 + r_2$ |
| tangente exterior | $d = r_1 + r_2$ |
| secante | $r_1 - r_2 < d < r_1 + r_2$ |
| tangente interior | $d = r_1 - r_2$ (cu $r_1 \ne r_2$) |
| interioare | $d < r_1 - r_2$ |
| concentrice | $d = 0$ |
:::

:::example
Două cercuri au razele de 5 cm și 3 cm, iar distanța dintre centre este de 6 cm. Ce poziție au?
???
$r_1 + r_2 = 8$ și $r_1 - r_2 = 2$. Cum $2 < 6 < 8$, cercurile sunt **secante** (au două puncte comune).
:::
