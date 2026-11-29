---
summary: Metode de numărare, regula sumei și a produsului, permutări, aranjamente, combinări, proprietățile combinărilor și numărul submulțimilor unei mulțimi.
---

## Regulile de bază

:::rule
- **Regula sumei**: dacă un obiect poate fi ales în $m$ moduri dintr-un grup sau în $n$ moduri dintr-un alt grup, fără elemente comune, atunci alegerea se face în $m + n$ moduri.
- **Regula produsului**: dacă o alegere se face în $m$ moduri și, după ea, o a doua în $n$ moduri, atunci perechea de alegeri se face în $m \cdot n$ moduri.
:::

:::example
Câte numere de trei cifre distincte se pot forma cu cifrele 1, 2, 3, 4, 5?
???
Prima cifră: 5 variante, a doua: 4, a treia: 3. Total $5 \cdot 4 \cdot 3 = 60$.
:::

:::def
Pentru $n \in \mathbb{N}^*$, $n! = 1 \cdot 2 \cdot \ldots \cdot n$ („$n$ factorial”), iar prin convenție $0! = 1$.
:::

## Permutări

:::def
O **permutare** a unei mulțimi cu $n$ elemente este o ordonare a tuturor elementelor ei. Numărul lor este
$$P_n = n!$$
:::

:::example
În câte moduri se pot așeza 5 elevi pe o bancă cu 5 locuri?
???
$P_5 = 5! = 120$.
:::

## Aranjamente

:::def
**Aranjamente** de $n$ elemente luate câte $k$ ($0 \le k \le n$) sunt submulțimile ordonate cu $k$ elemente. Contează **și alegerea, și ordinea**:
$$A_n^k = \frac{n!}{(n - k)!} = n(n - 1)\ldots(n - k + 1)$$
:::

:::example
Dintr-o clasă de 25 de elevi se aleg un președinte, un vicepreședinte și un secretar. În câte moduri?
???
Funcțiile sunt diferite, deci ordinea contează: $A_{25}^3 = 25 \cdot 24 \cdot 23 = 13\,800$.
:::

## Combinări

:::def
**Combinări** de $n$ elemente luate câte $k$ sunt submulțimile cu $k$ elemente. Contează **doar alegerea**, nu și ordinea:
$$C_n^k = \frac{n!}{k!\,(n - k)!} = \frac{A_n^k}{k!}$$
:::

:::example
În câte moduri se pot alege 3 elevi dintr-o clasă de 25 pentru a merge la un concurs?
???
Ordinea nu contează: $C_{25}^3 = \dfrac{25 \cdot 24 \cdot 23}{6} = 2\,300$.
:::

:::tip Aranjamente sau combinări?
Întreabă-te: dacă schimb ordinea elementelor alese, obțin o altă situație? Dacă da, aranjamente. Dacă nu, combinări.
:::

## Proprietăți ale combinărilor

:::prop
$$C_n^0 = C_n^n = 1, \qquad C_n^1 = n, \qquad C_n^k = C_n^{n - k}, \qquad C_n^k = C_{n-1}^k + C_{n-1}^{k-1}$$
$$C_n^0 + C_n^1 + \ldots + C_n^n = 2^n$$
:::

:::rule Numărul submulțimilor
O mulțime cu $n$ elemente are $2^n$ submulțimi.
:::

:::example
Rezolvă ecuația $C_n^2 = 15$.
???
$\dfrac{n(n - 1)}{2} = 15 \iff n^2 - n - 30 = 0$, cu $n \in \mathbb{N}$, $n \ge 2$. Rezultă $n = 6$.
:::

:::example
Câte diagonale are un poligon convex cu 10 laturi?
???
Orice două vârfuri determină un segment: $C_{10}^2 = 45$. Dintre acestea, 10 sunt laturi, deci diagonalele sunt $45 - 10 = 35$.
:::

:::rule Numărul funcțiilor
Dacă $A$ are $m$ elemente și $B$ are $n$ elemente, există $n^m$ funcții $f: A \to B$, iar dintre acestea $A_n^m$ sunt injective (pentru $m \le n$).
:::
