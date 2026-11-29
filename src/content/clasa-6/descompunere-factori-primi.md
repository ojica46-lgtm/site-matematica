---
summary: Cum scriem un număr natural ca produs de puteri de numere prime și la ce ne folosește descompunerea.
---

## Ce înseamnă descompunerea

:::def
A **descompune un număr natural în factori primi** înseamnă a-l scrie ca produs de numere prime (eventual sub formă de puteri).
:::

:::example
$12 = 2 \cdot 2 \cdot 3 = 2^2 \cdot 3$
$90 = 2 \cdot 3^2 \cdot 5$
$1\,000 = 2^3 \cdot 5^3$
:::

:::prop Teorema fundamentală a aritmeticii
Orice număr natural mai mare decât 1 se poate descompune în produs de factori primi, iar descompunerea este **unică** (dacă nu ținem cont de ordinea factorilor).
:::

## Cum descompunem

:::rule Metoda împărțirilor succesive
Împărțim numărul la cel mai mic număr prim la care se divide (2, 3, 5, 7, 11, ...), apoi câtul obținut, și tot așa până obținem câtul 1. Scriem calculele pe două coloane, separate de o linie verticală.
:::

:::example
Descompune în factori primi numărul $360$.
???
$360 : 2 = 180$
$180 : 2 = 90$
$90 : 2 = 45$
$45 : 3 = 15$
$15 : 3 = 5$
$5 : 5 = 1$
Deci $360 = 2^3 \cdot 3^2 \cdot 5$.
:::

:::tip
Folosește criteriile de divizibilitate: ultima cifră pară → se divide cu 2; suma cifrelor divizibilă cu 3 → se divide cu 3; ultima cifră 0 sau 5 → se divide cu 5.
:::

:::example
Descompune $2\,450$.
???
$2\,450 = 2 \cdot 1\,225 = 2 \cdot 5 \cdot 245 = 2 \cdot 5 \cdot 5 \cdot 49 = 2 \cdot 5^2 \cdot 7^2$.
:::

## Numărul divizorilor

:::rule
Dacă $n = p_1^{a} \cdot p_2^{b} \cdot p_3^{c}$ (cu $p_1, p_2, p_3$ numere prime diferite), atunci numărul divizorilor naturali ai lui $n$ este
$$(a + 1)(b + 1)(c + 1)$$
:::

:::example
Câți divizori naturali are $72$?
???
$72 = 2^3 \cdot 3^2$, deci are $(3 + 1)(2 + 1) = 12$ divizori: 1, 2, 3, 4, 6, 8, 9, 12, 18, 24, 36, 72.
:::

## Pătrate perfecte

:::prop
Un număr natural este **pătrat perfect** dacă și numai dacă, în descompunerea lui în factori primi, toți exponenții sunt **numere pare**.
:::

:::example
$144 = 2^4 \cdot 3^2$ este pătrat perfect: $144 = (2^2 \cdot 3)^2 = 12^2$.
$72 = 2^3 \cdot 3^2$ nu este pătrat perfect (exponentul lui 2 este impar).
:::
