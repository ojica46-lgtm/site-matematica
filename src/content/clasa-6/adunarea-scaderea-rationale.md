---
summary: Adunarea și scăderea numerelor raționale scrise ca fracții sau ca numere zecimale, cu semne, și proprietățile adunării.
---

## Regulile adunării

Numerele raționale se adună după **aceleași reguli de semn** ca numerele întregi:

:::rule
- **Același semn**: adunăm modulele și păstrăm semnul comun.
- **Semne diferite**: scădem modulul mai mic din cel mai mare și punem semnul numărului cu modulul mai mare.
:::

:::rule Fracții
Aducem fracțiile la **același numitor** (de obicei c.m.m.m.c. al numitorilor), apoi adunăm numărătorii:
$$\frac{a}{n} + \frac{b}{n} = \frac{a + b}{n}$$
:::

:::example
Calculează $-\dfrac{5}{6} + \dfrac{3}{4}$.
???
Numitorul comun: $[6, 4] = 12$.
$-\dfrac{10}{12} + \dfrac{9}{12} = \dfrac{-10 + 9}{12} = -\dfrac{1}{12}$.
:::

:::example
Calculează $-2{,}7 + (-1{,}45)$.
???
Același semn: $2{,}7 + 1{,}45 = 4{,}15$, deci rezultatul este $-4{,}15$.
:::

:::tip
Când ai și fracții, și numere zecimale, transformă totul în fracții (sau totul în zecimale, dacă zecimalele sunt finite). $0{,}5 + \dfrac{1}{3} = \dfrac{1}{2} + \dfrac{1}{3} = \dfrac{5}{6}$.
:::

## Proprietățile adunării în ℚ

:::prop
Pentru orice $x, y, z \in \mathbb{Q}$:
- $x + y = y + x$ (comutativitate);
- $(x + y) + z = x + (y + z)$ (asociativitate);
- $x + 0 = x$ (0 este element neutru);
- $x + (-x) = 0$ (orice număr are un opus).
:::

## Scăderea

:::rule
$$x - y = x + (-y)$$
A scădea un număr înseamnă a aduna opusul lui.
:::

:::example
Calculează $\dfrac{1}{2} - \left(-\dfrac{2}{3}\right)$.
???
$\dfrac{1}{2} + \dfrac{2}{3} = \dfrac{3}{6} + \dfrac{4}{6} = \dfrac{7}{6}$.
:::

:::example
Calculează $1{,}2 - \dfrac{7}{4} + \left(-\dfrac{3}{10}\right)$.
???
$1{,}2 = \dfrac{6}{5}$. Numitor comun 20:
$\dfrac{24}{20} - \dfrac{35}{20} - \dfrac{6}{20} = \dfrac{24 - 35 - 6}{20} = -\dfrac{17}{20}$.
:::

## Paranteze

:::rule
Un minus în fața unei paranteze schimbă semnele tuturor termenilor din ea:
$$x - (y - z + t) = x - y + z - t$$
:::

:::example
Calculează $\dfrac{3}{4} - \left(\dfrac{1}{2} - \dfrac{5}{8}\right)$.
???
$\dfrac{3}{4} - \dfrac{1}{2} + \dfrac{5}{8} = \dfrac{6}{8} - \dfrac{4}{8} + \dfrac{5}{8} = \dfrac{7}{8}$.
:::
