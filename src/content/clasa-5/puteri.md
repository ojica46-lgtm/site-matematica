---
summary: Puterea cu exponent natural, pătratul și cubul unui număr, regulile de calcul cu puteri și compararea puterilor.
---

## Ce este o putere

Înmulțirea repetată a aceluiași factor se scrie prescurtat cu ajutorul **puterii**:
$$a^n = \underbrace{a\cdot a\cdot \ldots\cdot a}_{n \text{ factori}}$$

$a$ se numește **baza**, $n$ se numește **exponentul**, iar $a^n$ se citește „$a$ la puterea $n$”.

$$2^5 = 2\cdot 2\cdot 2\cdot 2\cdot 2 = 32$$

:::note
$2^5$ **nu** înseamnă $2\cdot 5$! $2^5 = 32$, iar $2\cdot 5 = 10$.
:::

::widget puteri

## Cazuri particulare

:::rule
- $a^1 = a$, pentru orice număr natural $a$.
- $a^0 = 1$, pentru orice număr natural $a \neq 0$.
- $0^0$ **nu are sens**.
- $1^n = 1$ și $0^n = 0$ (pentru $n \neq 0$).
- $10^n = 1\underbrace{00\ldots0}_{n \text{ zerouri}}$, de exemplu $10^4 = 10\,000$.
:::

## Pătratul și cubul

- $a^2$ se citește „$a$ **la pătrat**” sau „pătratul lui $a$”. Numele vine de la aria unui pătrat cu latura $a$.
- $a^3$ se citește „$a$ **la cub**” sau „cubul lui $a$”. Numele vine de la volumul unui cub cu muchia $a$.

Un număr care este pătratul unui număr natural se numește **pătrat perfect**: $0, 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, \ldots$

| $n$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| $n^2$ | 1 | 4 | 9 | 16 | 25 | 36 | 49 | 64 | 81 | 100 |
| $n^3$ | 1 | 8 | 27 | 64 | 125 | 216 | 343 | 512 | 729 | 1000 |

## Reguli de calcul cu puteri

:::prop Pentru $a$, $b$ numere naturale și $m$, $n$ exponenți naturali:
1. **Înmulțirea puterilor cu aceeași bază** (exponenții se adună): $a^m\cdot a^n = a^{m + n}$
2. **Împărțirea puterilor cu aceeași bază** (exponenții se scad): $a^m : a^n = a^{m - n}$, pentru $a \neq 0$ și $m \geq n$
3. **Puterea unei puteri** (exponenții se înmulțesc): $\left(a^m\right)^n = a^{m\cdot n}$
4. **Puterea unui produs**: $(a\cdot b)^n = a^n\cdot b^n$
:::

:::example
Scrie ca o singură putere: $3^4\cdot 3^7$, $\;5^{12} : 5^9$, $\;\left(2^3\right)^5$.
???
- $3^4\cdot 3^7 = 3^{4 + 7} = 3^{11}$
- $5^{12} : 5^9 = 5^{12 - 9} = 5^3$
- $\left(2^3\right)^5 = 2^{3\cdot 5} = 2^{15}$
:::

:::note Greșeli frecvente
- $2^3\cdot 2^4 \neq 4^7$: baza rămâne aceeași, $2^3\cdot 2^4 = 2^7$.
- $2^3 + 2^4 \neq 2^7$: pentru **adunare** nu există o regulă de acest fel. Calculăm: $8 + 16 = 24$.
:::

## Compararea puterilor

:::rule
- **Aceeași bază** ($a > 1$): e mai mare puterea cu exponentul mai mare. $\;2^{10} < 2^{13}$
- **Același exponent** ($n \neq 0$): e mai mare puterea cu baza mai mare. $\;3^{20} < 5^{20}$
- Altfel, încercăm să aducem puterile la aceeași bază sau la același exponent.
:::

:::example
Compară $2^{30}$ și $3^{20}$.
???
Le aducem la același exponent, $10$:
$$2^{30} = \left(2^3\right)^{10} = 8^{10} \qquad 3^{20} = \left(3^2\right)^{10} = 9^{10}$$
Cum $8 < 9$, rezultă $8^{10} < 9^{10}$, adică $2^{30} < 3^{20}$.
:::

## Ultima cifră a unei puteri

Ultima cifră a lui $a^n$ depinde doar de ultima cifră a lui $a$, iar ultimele cifre ale puterilor se repetă după o regulă:

| Puterile lui | Ultimele cifre se repetă |
|---|---|
| 2 | 2, 4, 8, 6, 2, 4, 8, 6, ... |
| 3 | 3, 9, 7, 1, 3, 9, 7, 1, ... |
| 4 | 4, 6, 4, 6, ... |
| 7 | 7, 9, 3, 1, 7, 9, 3, 1, ... |
| 8 | 8, 4, 2, 6, 8, 4, 2, 6, ... |
| 9 | 9, 1, 9, 1, ... |
| 0, 1, 5, 6 | ultima cifră rămâne aceeași |

:::example
Care este ultima cifră a lui $3^{2025}$?
???
Ciclul ultimelor cifre are lungimea 4: 3, 9, 7, 1. Împărțim exponentul la 4: $2025 = 4\cdot 506 + 1$. Restul 1 corespunde primei poziții din ciclu, deci ultima cifră este **3**.
:::
