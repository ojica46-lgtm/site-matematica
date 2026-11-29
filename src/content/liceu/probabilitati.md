---
summary: Evenimente, probabilitatea unui eveniment în cazul rezultatelor egal posibile, evenimente contrare, reuniunea și intersecția evenimentelor, evenimente independente.
---

## Experiment și evenimente

:::def
Un **experiment aleator** este o acțiune al cărei rezultat nu poate fi prezis cu certitudine (aruncarea unui zar, extragerea unei bile). Mulțimea tuturor rezultatelor posibile se notează $\Omega$. Un **eveniment** este o submulțime a lui $\Omega$.
:::

:::def
- Evenimentul **sigur** este $\Omega$, iar evenimentul **imposibil** este $\varnothing$.
- Evenimentul **contrar** lui $A$, notat $\bar{A}$, se realizează exact când $A$ nu se realizează.
- $A \cup B$ („$A$ sau $B$”) se realizează când se realizează cel puțin unul; $A \cap B$ („$A$ și $B$”) când se realizează ambele.
- $A$ și $B$ sunt **incompatibile** dacă $A \cap B = \varnothing$.
:::

## Probabilitatea

:::rule Definiția clasică
Dacă toate rezultatele sunt **egal posibile**:
$$P(A) = \frac{\text{numărul cazurilor favorabile}}{\text{numărul cazurilor posibile}}$$
:::

:::prop
$0 \le P(A) \le 1$, $\;P(\Omega) = 1$, $\;P(\varnothing) = 0$, $\;P(\bar{A}) = 1 - P(A)$.
:::

:::example
Se aruncă două zaruri. Care este probabilitatea ca suma punctelor să fie 7?
???
Cazuri posibile: $6 \cdot 6 = 36$. Cazuri favorabile: $(1, 6), (2, 5), (3, 4), (4, 3), (5, 2), (6, 1)$, adică 6. $\;P = \dfrac{6}{36} = \dfrac{1}{6}$.
:::

:::example
Care este probabilitatea ca un număr de două cifre, ales la întâmplare, să fie pătrat perfect?
???
Numere de două cifre: 90. Pătrate perfecte: $16, 25, 36, 49, 64, 81$, adică 6. $\;P = \dfrac{6}{90} = \dfrac{1}{15}$.
:::

## Reuniunea evenimentelor

:::rule
$$P(A \cup B) = P(A) + P(B) - P(A \cap B)$$
Dacă $A$ și $B$ sunt incompatibile, $P(A \cup B) = P(A) + P(B)$.
:::

:::example
Din numerele $1, 2, \ldots, 30$ se alege unul. Care este probabilitatea să fie divizibil cu 2 sau cu 3?
???
Divizibile cu 2: 15. Cu 3: 10. Cu 6: 5. Favorabile: $15 + 10 - 5 = 20$. $\;P = \dfrac{20}{30} = \dfrac{2}{3}$.
:::

## Evenimente independente

:::def
$A$ și $B$ sunt **independente** dacă realizarea unuia nu influențează probabilitatea celuilalt. Atunci
$$P(A \cap B) = P(A) \cdot P(B)$$
:::

:::example
Se aruncă o monedă de 3 ori. Care este probabilitatea să apară cel puțin o dată stema?
???
Evenimentul contrar este „de 3 ori banul”, cu probabilitatea $\left(\dfrac{1}{2}\right)^3 = \dfrac{1}{8}$. Deci $P = 1 - \dfrac{1}{8} = \dfrac{7}{8}$.
:::

:::tip
Pentru „cel puțin unul” calculează aproape întotdeauna probabilitatea evenimentului contrar („niciunul”) și scade din 1.
:::

## Probabilități cu combinări

:::example
Într-o urnă sunt 5 bile albe și 3 negre. Se extrag 2 bile simultan. Care este probabilitatea ca ambele să fie albe?
???
Cazuri posibile: $C_8^2 = 28$. Favorabile: $C_5^2 = 10$. $\;P = \dfrac{10}{28} = \dfrac{5}{14}$.
:::

:::fun
Problema zilelor de naștere: într-o grupă de 23 de persoane, probabilitatea ca două dintre ele să aibă aceeași zi de naștere depășește 50%. Pentru 30 de persoane ajunge la aproximativ 70%.
:::
