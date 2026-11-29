---
summary: Unghiul diedru și unghiul plan corespunzător, unghiul a două plane, plane perpendiculare și calculul unghiurilor în corpuri.
---

## Unghi diedru

:::def
Două semiplane cu frontiera comună (o dreaptă $d$, numită **muchia** diedrului) formează un **unghi diedru**.
:::

:::def
**Unghiul plan corespunzător** diedrului se obține ducând, printr-un punct al muchiei, câte o perpendiculară pe muchie în fiecare semiplan. Măsura diedrului este măsura acestui unghi plan.
:::

:::rule Cum construiești unghiul plan
Alegi un punct $M$ pe muchia $d$ și duci $MA \perp d$ în primul semiplan și $MB \perp d$ în al doilea. Atunci $m(\text{diedru}) = m(\sphericalangle AMB)$.
:::

## Unghiul a două plane

:::def
**Unghiul a două plane secante** este unghiul plan corespunzător unuia dintre diedrele formate (cel cu măsura cel mult $90^\circ$). Unghiul a două plane paralele este $0^\circ$.
:::

:::example
În cubul $ABCDA'B'C'D'$, află unghiul planelor $(A'BD)$ și $(ABD)$.
???
Muchia este $BD$. Fie $O$ centrul pătratului $ABCD$: $AO \perp BD$.
Triunghiul $A'BD$ este echilateral (laturile sunt diagonale ale fețelor), deci $A'O \perp BD$.
Unghiul cerut este $\sphericalangle A'OA$. Cu muchia $a$: $AA' = a$, $AO = \dfrac{a\sqrt{2}}{2}$.
$\text{tg}\,\sphericalangle A'OA = \dfrac{a}{a\sqrt{2}/2} = \sqrt{2}$.
:::

## Plane perpendiculare

:::def
Două plane sunt **perpendiculare** dacă unghiul lor are $90^\circ$. Scriem $\alpha \perp \beta$.
:::

:::prop Criteriu
Dacă un plan conține o dreaptă perpendiculară pe alt plan, atunci cele două plane sunt perpendiculare.
:::

:::example
În paralelipipedul dreptunghic $ABCDA'B'C'D'$, planul $(ABB')$ este perpendicular pe $(ABC)$, pentru că $BB' \subset (ABB')$ și $BB' \perp (ABC)$.
:::

## Unghiul dintre o față laterală și bază

:::tip
În piramida regulată, unghiul dintre o față laterală și planul bazei este unghiul format de **apotema piramidei** cu **apotema bazei**: $\sphericalangle VMO$, unde $M$ este mijlocul unei laturi a bazei, iar $O$ centrul bazei.
:::

:::example
Piramida patrulateră regulată $VABCD$ are latura bazei $6\sqrt{3}$ cm și înălțimea 9 cm. Află unghiul dintre o față laterală și bază.
???
Fie $M$ mijlocul lui $[BC]$: $OM = 3\sqrt{3}$ cm. Unghiul cerut este $\sphericalangle VMO$.
$\text{tg}\,\sphericalangle VMO = \dfrac{VO}{OM} = \dfrac{9}{3\sqrt{3}} = \sqrt{3}$, deci unghiul are $60^\circ$.
:::

:::note
Nu confunda unghiul dintre **o muchie laterală** și bază ($\sphericalangle VAO$) cu unghiul dintre **o față laterală** și bază ($\sphericalangle VMO$).
:::
