---
summary: Cum ne dăm seama rapid, fără să împărțim, dacă un număr se împarte la 2, 5, 10, 100, 3 sau 9.
---

## De ce avem nevoie de criterii

Ca să aflăm dacă $7\,453\,218$ se împarte la 9 ar trebui să facem o împărțire lungă. **Criteriile de divizibilitate** ne dau răspunsul doar uitându-ne la cifre.

::widget divizibilitate

## Criteriile care se uită la ultimele cifre

:::rule Criteriul de divizibilitate cu 2
Un număr natural este divizibil cu $2$ dacă și numai dacă **ultima lui cifră este pară**: $0, 2, 4, 6$ sau $8$.
:::

Numerele divizibile cu 2 se numesc **numere pare**; celelalte se numesc **numere impare**.

:::rule Criteriul de divizibilitate cu 5
Un număr natural este divizibil cu $5$ dacă și numai dacă **ultima lui cifră este $0$ sau $5$**.
:::

:::rule Criteriul de divizibilitate cu 10, 100, 1 000...
Un număr natural este divizibil cu $10^n$ dacă și numai dacă **ultimele lui $n$ cifre sunt zerouri**.
- divizibil cu $10$: ultima cifră este $0$;
- divizibil cu $100$: ultimele două cifre sunt $0$;
- divizibil cu $1\,000$: ultimele trei cifre sunt $0$.
:::

:::example
Care dintre numerele $3\,450$, $7\,005$, $12\,300$, $891$ sunt divizibile cu 2, cu 5, cu 10, cu 100?
???
| Număr | ⋮ 2 | ⋮ 5 | ⋮ 10 | ⋮ 100 |
|---|---|---|---|---|
| $3\,450$ | da | da | da | nu |
| $7\,005$ | nu | da | nu | nu |
| $12\,300$ | da | da | da | da |
| $891$ | nu | nu | nu | nu |
:::

## Criteriile care se uită la suma cifrelor

:::rule Criteriul de divizibilitate cu 3
Un număr natural este divizibil cu $3$ dacă și numai dacă **suma cifrelor lui** este divizibilă cu $3$.
:::

:::rule Criteriul de divizibilitate cu 9
Un număr natural este divizibil cu $9$ dacă și numai dacă **suma cifrelor lui** este divizibilă cu $9$.
:::

:::example
Este $7\,453\,218$ divizibil cu 3? Dar cu 9?
???
Suma cifrelor: $7 + 4 + 5 + 3 + 2 + 1 + 8 = 30$.
$30$ se împarte la 3, deci numărul **este divizibil cu 3**.
$30$ nu se împarte la 9, deci numărul **nu este divizibil cu 9**.
:::

:::note
Orice număr divizibil cu 9 este divizibil și cu 3 (pentru că $9 = 3\cdot 3$). Invers **nu** e adevărat: $12$ se împarte la 3, dar nu la 9.
:::

## Cifre necunoscute

:::example
Află cifrele $x$ pentru care numărul $\overline{5x4}$ este divizibil cu 3.
???
Suma cifrelor: $5 + x + 4 = 9 + x$. Ea trebuie să fie multiplu de 3: $9 + x \in \{9, 12, 15, 18\}$.
Deci $x \in \{0, 3, 6, 9\}$.
:::

:::example
Câte numere de forma $\overline{2x5y}$ sunt divizibile cu 10 și cu 9?
???
Divizibil cu 10 ⇒ $y = 0$. Divizibil cu 9 ⇒ $2 + x + 5 + 0 = 7 + x$ este multiplu de 9 ⇒ $x = 2$.
Un singur număr: $2\,250$.
:::

:::tip
Un număr divizibil și cu 2, și cu 5 este divizibil cu 10. Un număr divizibil și cu 2, și cu 3 este divizibil cu 6.
:::
