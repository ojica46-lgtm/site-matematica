---
summary: Inele și corpuri, divizori ai lui zero, elemente inversabile, inelul Zn, corpul Zp, inele de matrice și morfisme de inele și corpuri.
---

## Inel

:::def
$(A, +, \cdot)$ este **inel** dacă:
1. $(A, +)$ este grup abelian;
2. $(A, \cdot)$ este monoid (înmulțirea este asociativă și are element neutru 1);
3. înmulțirea este **distributivă** față de adunare: $x(y + z) = xy + xz$ și $(y + z)x = yx + zx$.
Dacă înmulțirea este comutativă, inelul este **comutativ**.
:::

:::example
$(\mathbb{Z}, +, \cdot)$, $(\mathbb{Q}, +, \cdot)$, $(\mathbb{R}, +, \cdot)$, $(\mathbb{C}, +, \cdot)$, $(\mathbb{Z}_n, +, \cdot)$ sunt inele comutative. $(\mathcal{M}_n(\mathbb{R}), +, \cdot)$ este un inel necomutativ.
:::

:::def
- $x \ne 0$ este **divizor al lui zero** dacă există $y \ne 0$ cu $xy = 0$ sau $yx = 0$.
- $x$ este **inversabil** dacă există $x^{-1}$ cu $x x^{-1} = x^{-1} x = 1$. Mulțimea elementelor inversabile se notează $U(A)$.
- Un inel comutativ, cu $1 \ne 0$, fără divizori ai lui zero se numește **domeniu de integritate**.
:::

:::example
În $\mathbb{Z}_6$, $\hat{2} \cdot \hat{3} = \hat{0}$, deci $\hat{2}$ și $\hat{3}$ sunt divizori ai lui zero. Elementele inversabile sunt $\hat{1}$ și $\hat{5}$.
:::

:::rule Calcul în inel
$x \cdot 0 = 0$, $\;(-x)y = -(xy)$, $\;(-x)(-y) = xy$. Formulele de calcul prescurtat și binomul lui Newton sunt valabile doar dacă factorii comută.
:::

## Corp

:::def
Un inel $(K, +, \cdot)$ cu $1 \ne 0$ în care **orice element nenul este inversabil** se numește **corp**. Dacă înmulțirea este comutativă, corpul este **comutativ**.
:::

:::example
$\mathbb{Q}$, $\mathbb{R}$, $\mathbb{C}$ sunt corpuri comutative. $\mathbb{Z}$ nu este corp (2 nu are invers în $\mathbb{Z}$).
:::

:::prop
Un corp nu are divizori ai lui zero. $(\mathbb{Z}_n, +, \cdot)$ este corp $\iff n$ este **număr prim**.
:::

:::example
Rezolvă în $\mathbb{Z}_5$ ecuația $\hat{3}x + \hat{4} = \hat{1}$.
???
$\hat{3}x = \hat{1} - \hat{4} = \hat{2}$. Inversul lui $\hat{3}$ în $\mathbb{Z}_5$ este $\hat{2}$ ($\hat{3} \cdot \hat{2} = \hat{1}$). Deci $x = \hat{2} \cdot \hat{2} = \hat{4}$.
:::

:::example
Rezolvă în $\mathbb{Z}_7$ sistemul $\begin{cases} x + \hat{2}y = \hat{3} \\ \hat{2}x + y = \hat{0} \end{cases}$.
???
Din a doua, $y = -\hat{2}x = \hat{5}x$. Înlocuim: $x + \widehat{10}x = \widehat{11}x = \hat{4}x = \hat{3}$. Inversul lui $\hat{4}$ este $\hat{2}$, deci $x = \hat{6}$ și $y = \widehat{30} = \hat{2}$.
:::

## Morfisme de inele

:::def
$f: A \to B$ este **morfism de inele** dacă $f(x + y) = f(x) + f(y)$, $f(xy) = f(x)f(y)$ pentru orice $x, y$ și $f(1_A) = 1_B$. Un morfism bijectiv este **izomorfism**.
:::

:::example
Fie $M = \left\{\begin{pmatrix} a & b \\ -b & a \end{pmatrix} \,\middle\vert\, a, b \in \mathbb{R}\right\}$. Arată că $f: \mathbb{C} \to M$, $f(a + bi) = \begin{pmatrix} a & b \\ -b & a \end{pmatrix}$ păstrează operațiile.
???
Adunarea se păstrează evident. Pentru înmulțire, $(a + bi)(c + di) = (ac - bd) + (ad + bc)i$, iar
$\begin{pmatrix} a & b \\ -b & a \end{pmatrix}\begin{pmatrix} c & d \\ -d & c \end{pmatrix} = \begin{pmatrix} ac - bd & ad + bc \\ -(ad + bc) & ac - bd \end{pmatrix}$, care este exact imaginea produsului. Și $f(1) = I_2$. Deci $f$ este morfism (de fapt izomorfism, fiind bijectiv).
:::
