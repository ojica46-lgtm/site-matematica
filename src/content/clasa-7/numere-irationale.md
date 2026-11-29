---
summary: Numere iraționale, mulțimea numerelor reale, incluziunile dintre mulțimile de numere, modulul, compararea și reprezentarea numerelor reale pe axă.
---

## Numere iraționale

Unele numere nu se pot scrie sub forma $\dfrac{a}{b}$ cu $a, b$ întregi. Scrierea lor zecimală are o infinitate de zecimale **neperiodice**.

:::def
Un număr a cărui scriere zecimală are o infinitate de zecimale care **nu** se repetă periodic se numește **număr irațional**.
:::

:::example
$\sqrt{2} = 1{,}414213\ldots$, $\;\sqrt{3}$, $\;\sqrt{5}$, $\;\pi = 3{,}14159\ldots$ sunt numere iraționale.
Numărul $0{,}101001000100001\ldots$ (după fiecare 1 crește numărul de zerouri) este irațional.
:::

:::prop
Dacă $n$ este un număr natural care **nu** este pătrat perfect, atunci $\sqrt{n}$ este irațional.
:::

:::note
$\sqrt{16} = 4$ și $\sqrt{0{,}25} = 0{,}5$ sunt raționale. Prezența radicalului nu înseamnă automat că numărul este irațional!
:::

## Mulțimea numerelor reale

:::def
Numerele raționale și numerele iraționale formează împreună **mulțimea numerelor reale**, notată cu $\mathbb{R}$. Mulțimea numerelor iraționale este $\mathbb{R} \setminus \mathbb{Q}$.
:::

:::prop
$$\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R}$$
:::

:::example
Pentru fiecare număr, scrie cea mai mică mulțime din șirul $\mathbb{N}, \mathbb{Z}, \mathbb{Q}, \mathbb{R}$ căreia îi aparține: $-7$; $\;\sqrt{36}$; $\;-\dfrac{2}{3}$; $\;\sqrt{7}$; $\;0{,}(5)$.
???
$-7 \in \mathbb{Z}$; $\;\sqrt{36} = 6 \in \mathbb{N}$; $\;-\dfrac{2}{3} \in \mathbb{Q}$; $\;\sqrt{7} \in \mathbb{R} \setminus \mathbb{Q}$; $\;0{,}(5) = \dfrac{5}{9} \in \mathbb{Q}$.
:::

## Modulul unui număr real

:::def
$$|x| = \begin{cases} x, & x \ge 0 \\ -x, & x < 0 \end{cases}$$
Modulul reprezintă distanța de la origine la punctul de coordonată $x$ pe axă.
:::

:::example
Calculează $|\sqrt{3} - 2|$.
???
$\sqrt{3} \approx 1{,}73 < 2$, deci $\sqrt{3} - 2 < 0$ și $|\sqrt{3} - 2| = 2 - \sqrt{3}$.
:::

## Compararea numerelor reale

:::rule Compararea radicalilor
Pentru $a, b \ge 0$: $\;\sqrt{a} < \sqrt{b} \iff a < b$.
Ca să comparăm $x\sqrt{a}$ cu $y\sqrt{b}$ (cu $x, y > 0$), introducem factorii sub radical sau ridicăm la pătrat.
:::

:::example
Compară $3\sqrt{5}$ și $5\sqrt{2}$.
???
$3\sqrt{5} = \sqrt{45}$ și $5\sqrt{2} = \sqrt{50}$. Cum $45 < 50$, avem $3\sqrt{5} < 5\sqrt{2}$.
:::

:::example
Ordonează crescător: $2{,}5$; $\;\sqrt{6}$; $\;\dfrac{5}{2}$; $\;\sqrt{7}$.
???
$2{,}5 = \dfrac{5}{2} = \sqrt{6{,}25}$. Avem $6 < 6{,}25 < 7$.
Ordinea: $\sqrt{6} < 2{,}5 = \dfrac{5}{2} < \sqrt{7}$.
:::

## Reprezentarea pe axă

Orice număr real corespunde unui punct al axei, și invers. Numerele iraționale se reprezintă **aproximativ**, folosind aproximările lor zecimale, sau exact prin construcții geometrice (de exemplu $\sqrt{2}$ este lungimea diagonalei unui pătrat cu latura 1).
