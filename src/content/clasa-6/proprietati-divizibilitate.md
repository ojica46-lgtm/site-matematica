---
summary: Proprietățile relației de divizibilitate în ℕ, divizibilitatea unei sume și a unui produs, numere prime între ele.
---

## Reamintire

:::def
Numărul natural $a$ **se divide** cu numărul natural $b$ dacă există un număr natural $c$ astfel încât $a = b \cdot c$. Scriem $b \mid a$ („$b$ divide pe $a$”) sau $a \;\vdots\; b$ („$a$ este divizibil cu $b$”).
:::

## Proprietățile relației de divizibilitate

:::prop
1. **Reflexivitate**: $a \mid a$, pentru orice $a$.
2. **Antisimetrie**: dacă $a \mid b$ și $b \mid a$, atunci $a = b$.
3. **Tranzitivitate**: dacă $a \mid b$ și $b \mid c$, atunci $a \mid c$.
4. $1 \mid a$ și $a \mid 0$, pentru orice $a$.
:::

:::example
$3 \mid 12$ și $12 \mid 36$, deci $3 \mid 36$ (tranzitivitate).
:::

## Divizibilitatea sumei, diferenței și produsului

:::prop
- Dacă $d \mid a$ și $d \mid b$, atunci $d \mid (a + b)$ și $d \mid (a - b)$ (pentru $a \ge b$).
- Dacă $d \mid a$ și $d \nmid b$, atunci $d \nmid (a + b)$.
- Dacă $d \mid a$, atunci $d \mid a \cdot k$, pentru orice număr natural $k$.
:::

:::example
Arată că $7 \mid (7^{10} + 14)$.
???
$7 \mid 7^{10}$ (pentru că $7^{10} = 7 \cdot 7^9$) și $7 \mid 14$. Deci $7$ divide și suma.
:::

:::example
Este divizibil cu 5 numărul $N = 10^{20} + 3$?
???
$5 \mid 10^{20}$, dar $5 \nmid 3$. Deci $5 \nmid N$. (Altfel: $N$ se termină în cifra 3.)
:::

:::note
Dacă $d \nmid a$ și $d \nmid b$, suma **poate** să fie sau să nu fie divizibilă cu $d$: $3 \nmid 1$, $3 \nmid 2$, dar $3 \mid 1 + 2$.
:::

## Numere prime între ele

:::def
Două numere naturale $a$ și $b$ se numesc **prime între ele** dacă $(a, b) = 1$, adică singurul lor divizor comun este 1.
:::

:::example
$8$ și $15$ sunt prime între ele: $8 = 2^3$, $15 = 3 \cdot 5$, nu au factori primi comuni.
$12$ și $18$ nu sunt prime între ele: $(12, 18) = 6$.
:::

:::note
Două numere prime între ele nu trebuie să fie numere prime! $8$ și $15$ sunt numere compuse, dar sunt prime între ele.
:::

:::prop
- Două numere naturale consecutive sunt întotdeauna prime între ele.
- Dacă $a$ și $b$ sunt prime între ele, atunci $[a, b] = a \cdot b$.
- Dacă $a \mid n$, $b \mid n$ și $(a, b) = 1$, atunci $a \cdot b \mid n$.
:::

:::example
Arată că un număr care se divide cu 4 și cu 9 se divide cu 36.
???
$(4, 9) = 1$, deci dacă $4 \mid n$ și $9 \mid n$, atunci $4 \cdot 9 = 36 \mid n$.
:::

:::note
Condiția „prime între ele” este necesară: $12$ se divide cu 4 și cu 6, dar **nu** se divide cu $4 \cdot 6 = 24$.
:::

:::tip Criterii compuse
Folosind ultima proprietate: un număr se divide cu **6** dacă se divide cu 2 și cu 3; cu **15** dacă se divide cu 3 și cu 5; cu **12** dacă se divide cu 3 și cu 4.
:::
