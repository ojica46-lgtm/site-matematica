---
summary: Lungimea unui segment, distanța dintre două puncte, segmente congruente, mijlocul unui segment și simetricul unui punct față de un punct.
---

## Lungimea unui segment

**Lungimea** segmentului $[AB]$ se notează $AB$ și se măsoară cu rigla gradată, de obicei în centimetri sau milimetri. Lungimea segmentului $[AB]$ se numește și **distanța** dintre punctele $A$ și $B$.

:::note
$[AB]$ este **segmentul** (figura), iar $AB$ este **lungimea** lui (un număr). Scriem $AB = 5\ \text{cm}$, nu $[AB] = 5\ \text{cm}$.
:::

:::rule Adunarea segmentelor
Dacă punctele $A$, $B$, $C$ sunt coliniare, **în această ordine** ($B$ este între $A$ și $C$), atunci:
$$AC = AB + BC$$
:::

:::example
Punctele $A$, $B$, $C$ sunt coliniare, în această ordine, $AC = 12$ cm și $AB = 7,5$ cm. Află $BC$.
???
$AC = AB + BC$, deci $BC = AC - AB = 12 - 7,5 = 4,5$ cm.
:::

## Segmente congruente

:::def
Două segmente care au **aceeași lungime** se numesc **congruente**. Scriem $[AB] \equiv [CD]$.
:::

Segmentele congruente se suprapun perfect. Pe desen, le marcăm cu același număr de liniuțe mici.

## Mijlocul unui segment

:::def
**Mijlocul** segmentului $[AB]$ este punctul $M$ de pe segment pentru care $[MA] \equiv [MB]$, adică $MA = MB$.
:::

:::rule
Dacă $M$ este mijlocul lui $[AB]$, atunci:
$$AM = MB = \dfrac{AB}{2}$$
:::

:::example
$M$ este mijlocul segmentului $[AB]$ și $AM = 3,2$ cm. Află $AB$.
???
$AB = 2\cdot AM = 2\cdot 3,2 = 6,4$ cm.
:::

:::tip Cum construim mijlocul
Măsurăm segmentul cu rigla, împărțim lungimea la 2 și marcăm punctul la jumătate. De exemplu, pentru $AB = 7$ cm, marcăm $M$ la $3,5$ cm de $A$.
:::

## Simetricul unui punct față de un punct

:::def
Simetricul punctului $A$ față de punctul $O$ este punctul $A'$ pentru care $O$ este **mijlocul** segmentului $[AA']$.
:::

::widget simetric

:::rule Cum construim simetricul
1. Ducem semidreapta $[AO$.
2. Pe ea, de cealaltă parte a lui $O$, măsurăm $OA' = OA$.
:::

:::prop
- $OA = OA'$ și $AA' = 2\cdot OA$.
- Simetricul lui $O$ față de el însuși este chiar $O$.
- Dacă $A'$ este simetricul lui $A$ față de $O$, atunci și $A$ este simetricul lui $A'$ față de $O$.
:::

:::example
Punctele $A$, $B$, $C$, $D$ sunt coliniare, în această ordine, cu $AB = 4$ cm, $BC = 6$ cm, $CD = 2$ cm. $M$ este mijlocul lui $[AB]$, iar $N$ este mijlocul lui $[CD]$. Află $MN$.
???
$MB = AB : 2 = 2$ cm și $CN = CD : 2 = 1$ cm.
$MN = MB + BC + CN = 2 + 6 + 1 = 9$ cm.
:::
