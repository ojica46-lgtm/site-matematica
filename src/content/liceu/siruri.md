---
summary: Șiruri de numere reale, moduri de definire, șiruri monotone și șiruri mărginite, inducția matematică.
---

## Ce este un șir

:::def
Un **șir de numere reale** este o funcție $f: \mathbb{N}^* \to \mathbb{R}$ (sau definită de la un rang încolo). Notăm $a_n = f(n)$ și scriem șirul $(a_n)_{n \ge 1}$. $a_n$ se numește **termenul general**.
:::

:::rule Moduri de definire
- prin **formula termenului general**: $a_n = \dfrac{n}{n + 1}$;
- **recurent**: se dau primii termeni și o relație care leagă un termen de cei dinaintea lui: $a_1 = 1$, $a_{n+1} = 2a_n + 1$;
- **descriptiv**: „șirul numerelor prime”.
:::

:::example
Calculează primii patru termeni ai șirului $a_1 = 1$, $a_{n+1} = 2a_n + 1$.
???
$a_1 = 1$, $a_2 = 3$, $a_3 = 7$, $a_4 = 15$. (Se poate arăta că $a_n = 2^n - 1$.)
:::

## Șiruri monotone

:::def
Șirul $(a_n)$ este:
- **crescător** dacă $a_n \le a_{n+1}$ pentru orice $n$ (strict crescător dacă $a_n < a_{n+1}$);
- **descrescător** dacă $a_n \ge a_{n+1}$ pentru orice $n$ (strict descrescător dacă $a_n > a_{n+1}$).
Un șir crescător sau descrescător se numește **monoton**.
:::

:::rule Cum studiem monotonia
- **Diferența**: semnul lui $a_{n+1} - a_n$.
- **Raportul** (pentru termeni pozitivi): comparăm $\dfrac{a_{n+1}}{a_n}$ cu 1.
:::

:::example
Studiază monotonia șirului $a_n = \dfrac{n}{n + 1}$.
???
$a_{n+1} - a_n = \dfrac{n + 1}{n + 2} - \dfrac{n}{n + 1} = \dfrac{(n + 1)^2 - n(n + 2)}{(n + 1)(n + 2)} = \dfrac{1}{(n + 1)(n + 2)} > 0$.
Șirul este strict crescător.
:::

## Șiruri mărginite

:::def
Șirul $(a_n)$ este **mărginit** dacă există numerele reale $m$ și $M$ astfel încât $m \le a_n \le M$ pentru orice $n$. Echivalent: există $K > 0$ cu $|a_n| \le K$ pentru orice $n$.
:::

:::example
Arată că $a_n = \dfrac{n}{n + 1}$ este mărginit.
???
$0 < \dfrac{n}{n + 1} < 1$ pentru orice $n \ge 1$ (numărătorul este pozitiv și mai mic decât numitorul). Deci șirul este mărginit.
:::

:::example
Șirul $a_n = (-1)^n$ este mărginit ($|a_n| = 1$), dar nu este monoton. Șirul $a_n = n^2$ este crescător, dar nu este mărginit superior.
:::

## Inducția matematică

:::rule Metoda inducției matematice
Ca să demonstrăm că o propoziție $P(n)$ este adevărată pentru orice $n \ge n_0$:
1. **Verificarea**: arătăm că $P(n_0)$ este adevărată.
2. **Pasul de inducție**: presupunem $P(k)$ adevărată (ipoteza de inducție) și demonstrăm $P(k + 1)$.
Atunci $P(n)$ este adevărată pentru orice $n \ge n_0$.
:::

:::example
Demonstrează că $1 + 2 + \ldots + n = \dfrac{n(n + 1)}{2}$ pentru orice $n \ge 1$.
???
Verificare: pentru $n = 1$, $1 = \dfrac{1 \cdot 2}{2}$. ✓
Pas: presupunem $1 + \ldots + k = \dfrac{k(k + 1)}{2}$. Atunci
$1 + \ldots + k + (k + 1) = \dfrac{k(k + 1)}{2} + (k + 1) = \dfrac{(k + 1)(k + 2)}{2}$, adică exact $P(k + 1)$.
Deci formula este adevărată pentru orice $n \ge 1$.
:::

:::rule Sume de reținut
$$1 + 2 + \ldots + n = \frac{n(n + 1)}{2} \qquad 1^2 + 2^2 + \ldots + n^2 = \frac{n(n + 1)(2n + 1)}{6} \qquad 1^3 + \ldots + n^3 = \left(\frac{n(n + 1)}{2}\right)^2$$
:::
