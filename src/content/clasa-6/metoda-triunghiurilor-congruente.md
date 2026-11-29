---
summary: Cum demonstrăm că două segmente sau două unghiuri sunt congruente folosind triunghiuri congruente, cu pașii metodei și exemple.
---

## Ideea metodei

Ca să arătăm că două segmente (sau două unghiuri) sunt congruente, le „încadrăm” în două triunghiuri pe care le putem demonstra congruente. Apoi segmentele (unghiurile) sunt elemente omoloage, deci congruente.

:::rule Pașii metodei
1. Identificăm două triunghiuri care conțin elementele cerute, în poziții omoloage.
2. Demonstrăm că triunghiurile sunt congruente, cu un criteriu (LUL, ULU, LLL sau un criteriu pentru triunghiuri dreptunghice).
3. Deducem congruența elementelor cerute, ca elemente omoloage.
:::

:::tip
Desenează figura mare și clară, marchează pe ea elementele congruente din ipoteză (liniuțe pe segmente, arce pe unghiuri). Triunghiurile potrivite se văd mai ușor.
:::

## Exemple

:::example
Pe laturile unghiului $\sphericalangle xOy$ se iau punctele $A, B \in Ox$ și $C, D \in Oy$ astfel încât $OA = OC$ și $OB = OD$. Arată că $AD = BC$.
???
Considerăm $\triangle OAD$ și $\triangle OCB$:
- $[OA] \equiv [OC]$ (ipoteză);
- $\sphericalangle AOD \equiv \sphericalangle COB$ (același unghi, $\sphericalangle xOy$);
- $[OD] \equiv [OB]$ (ipoteză).

Din LUL, $\triangle OAD \equiv \triangle OCB$, deci $[AD] \equiv [CB]$ (laturi omoloage).
:::

:::example
Punctul $M$ este mijlocul segmentului $[AB]$. Prin $A$ și $B$ se duc, de o parte și de alta a lui $AB$, segmentele $[AC]$ și $[BD]$ astfel încât $AC \parallel BD$ și $C$, $M$, $D$ coliniare. Arată că $M$ este mijlocul lui $[CD]$.
???
Considerăm $\triangle AMC$ și $\triangle BMD$:
- $[AM] \equiv [BM]$ ($M$ mijlocul lui $[AB]$);
- $\sphericalangle MAC \equiv \sphericalangle MBD$ (alterne interne, $AC \parallel BD$, secanta $AB$);
- $\sphericalangle AMC \equiv \sphericalangle BMD$ (opuse la vârf).

Din ULU, $\triangle AMC \equiv \triangle BMD$, deci $[MC] \equiv [MD]$, adică $M$ este mijlocul lui $[CD]$.
:::

:::example
În $\triangle ABC$ cu $AB = AC$, fie $M$ mijlocul lui $[BC]$. Arată că $[AM$ este bisectoarea unghiului $\sphericalangle BAC$ și că $AM \perp BC$.
???
$\triangle ABM$ și $\triangle ACM$:
- $[AB] \equiv [AC]$ (ipoteză);
- $[BM] \equiv [CM]$ ($M$ mijloc);
- $[AM]$ latură comună.

Din LLL, $\triangle ABM \equiv \triangle ACM$. De aici:
- $\sphericalangle BAM \equiv \sphericalangle CAM$, deci $[AM$ este bisectoare;
- $\sphericalangle AMB \equiv \sphericalangle AMC$; fiind și adiacente suplementare, fiecare are $90^\circ$, deci $AM \perp BC$.
:::

:::note
Uneori nu există din start două triunghiuri potrivite. Atunci ducem o **construcție ajutătoare** (o diagonală, o perpendiculară, o prelungire) care creează triunghiurile de care avem nevoie.
:::
