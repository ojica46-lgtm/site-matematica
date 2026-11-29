---
summary: Funcția f(x) = ax + b definită pe ℝ sau pe un interval, reprezentarea grafică printr-o dreaptă sau un segment, intersecția cu axele și intersecția a două grafice.
---

## Funcția de forma f(x) = ax + b

:::def
O funcție $f: D \to \mathbb{R}$, $f(x) = ax + b$, unde $a, b \in \mathbb{R}$, iar $D$ este $\mathbb{R}$ sau un interval, se numește **funcție liniară** (funcție de gradul I când $a \ne 0$).
:::

:::prop
- Dacă $D = \mathbb{R}$, graficul este o **dreaptă**.
- Dacă $D$ este un interval mărginit, graficul este un **segment** (închis sau nu, după capete).
- Dacă $D$ este un interval nemărginit, graficul este o **semidreaptă**.
:::

## Reprezentarea grafică

:::rule
O dreaptă este determinată de **două puncte**. Calculăm $f$ în două valori convenabile ale lui $x$ (de obicei punctele de intersecție cu axele), reprezentăm punctele și le unim.
:::

:::rule Intersecția cu axele
- Cu axa $Oy$: punem $x = 0$, deci punctul este $(0, f(0)) = (0, b)$.
- Cu axa $Ox$: rezolvăm $f(x) = 0$, deci $ax + b = 0$ și $x = -\dfrac{b}{a}$ (pentru $a \ne 0$).
:::

:::example
Reprezintă grafic $f: \mathbb{R} \to \mathbb{R}$, $f(x) = 2x - 4$.
???
Cu $Oy$: $f(0) = -4$, punctul $(0, -4)$.
Cu $Ox$: $2x - 4 = 0$, $x = 2$, punctul $(2, 0)$.
Graficul este dreapta care trece prin $(0, -4)$ și $(2, 0)$.
:::

:::example
Reprezintă grafic $g: [-1, 3] \to \mathbb{R}$, $g(x) = -x + 1$.
???
$g(-1) = 2$ și $g(3) = -2$. Graficul este segmentul cu capetele $(-1, 2)$ și $(3, -2)$.
:::

## Semnificația lui a și b

:::prop
- $b$ este ordonata punctului în care graficul taie axa $Oy$.
- Dacă $a > 0$, funcția este **crescătoare** (graficul „urcă” de la stânga la dreapta).
- Dacă $a < 0$, funcția este **descrescătoare**.
- Dacă $a = 0$, funcția este **constantă**, $f(x) = b$, iar graficul este paralel cu $Ox$.
- Funcțiile $f(x) = ax$ (cu $b = 0$) au graficul o dreaptă care trece prin origine.
:::

## Intersecția a două grafice

:::rule
Punctele comune ale graficelor funcțiilor $f$ și $g$ se află rezolvând ecuația $f(x) = g(x)$.
:::

:::example
Află punctul de intersecție al graficelor funcțiilor $f(x) = 2x - 1$ și $g(x) = -x + 5$.
???
$2x - 1 = -x + 5$, deci $3x = 6$ și $x = 2$. $f(2) = 3$.
Punctul de intersecție este $(2, 3)$.
:::

## Determinarea funcției

:::example
Determină funcția $f: \mathbb{R} \to \mathbb{R}$, $f(x) = ax + b$, al cărei grafic trece prin $A(1, 3)$ și $B(-1, -1)$.
???
$f(1) = 3$: $a + b = 3$. $\;f(-1) = -1$: $-a + b = -1$.
Adunând: $2b = 2$, deci $b = 1$ și $a = 2$. $\;f(x) = 2x + 1$.
:::

:::example
Calculează aria triunghiului format de graficul funcției $f(x) = -2x + 6$ cu axele de coordonate.
???
Intersecțiile: $(0, 6)$ cu $Oy$ și $(3, 0)$ cu $Ox$. Triunghiul este dreptunghic în $O$, cu catetele 6 și 3.
$\mathcal{A} = \dfrac{6 \cdot 3}{2} = 9$.
:::
