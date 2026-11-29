---
summary: Perechi ordonate, produsul cartezian a două mulțimi, sistemul de axe ortogonale și reprezentarea punctelor prin coordonate.
---

## Perechi ordonate

:::def
O **pereche ordonată** $(a, b)$ este formată din două elemente scrise într-o ordine dată: $a$ este primul element, $b$ al doilea.
:::

:::note
Ordinea contează: $(2, 5) \ne (5, 2)$. Două perechi sunt egale doar dacă au elementele respectiv egale: $(a, b) = (c, d) \iff a = c$ și $b = d$.
:::

## Produsul cartezian

:::def
**Produsul cartezian** al mulțimilor $A$ și $B$ este mulțimea tuturor perechilor ordonate cu primul element din $A$ și al doilea din $B$:
$$A \times B = \{(a, b) \mid a \in A,\ b \in B\}$$
:::

:::example
$A = \{1, 2\}$, $B = \{x, y, z\}$. Scrie $A \times B$.
???
$A \times B = \{(1, x), (1, y), (1, z), (2, x), (2, y), (2, z)\}$.
:::

:::prop
Dacă $A$ are $m$ elemente și $B$ are $n$ elemente, atunci $A \times B$ are $m \cdot n$ elemente.
:::

:::note
În general $A \times B \ne B \times A$. Se notează $A \times A = A^2$; de exemplu $\mathbb{R} \times \mathbb{R} = \mathbb{R}^2$.
:::

## Sistemul de axe ortogonale

:::def
Un **sistem de axe ortogonale** $xOy$ este format din două axe de numere perpendiculare, cu originea comună $O$: axa orizontală $Ox$ (**axa absciselor**) și axa verticală $Oy$ (**axa ordonatelor**).
:::

:::rule Coordonatele unui punct
Fiecărui punct $M$ din plan îi corespunde o pereche ordonată de numere reale $(x, y)$: $x$ este **abscisa**, iar $y$ este **ordonata** punctului. Scriem $M(x, y)$.
:::

:::example
Reprezintă punctul $A(3, -2)$.
???
Pornim din origine 3 unități spre dreapta (pe $Ox$), apoi 2 unități în jos (paralel cu $Oy$).
:::

## Cadranele

Axele împart planul în patru **cadrane**:

| Cadranul | Semnul absciselor | Semnul ordonatelor | Exemplu |
|---|---|---|---|
| I | $+$ | $+$ | $(2, 3)$ |
| II | $-$ | $+$ | $(-2, 3)$ |
| III | $-$ | $-$ | $(-2, -3)$ |
| IV | $+$ | $-$ | $(2, -3)$ |

:::rule Puncte pe axe
- Punctele de pe axa $Ox$ au **ordonata 0**: $(x, 0)$.
- Punctele de pe axa $Oy$ au **abscisa 0**: $(0, y)$.
- Originea este $O(0, 0)$.
:::

## Simetrii

:::prop
Pentru punctul $M(a, b)$:
- simetricul față de $Ox$ este $(a, -b)$;
- simetricul față de $Oy$ este $(-a, b)$;
- simetricul față de originea $O$ este $(-a, -b)$.
:::

:::example
Punctul $P(-4, 1)$ are simetricul față de $Ox$ în $(-4, -1)$, față de $Oy$ în $(4, 1)$ și față de origine în $(4, -1)$.
:::
