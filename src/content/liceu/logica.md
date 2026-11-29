---
summary: Propoziții și predicate, operațiile logice negație, conjuncție, disjuncție, implicație și echivalență, cuantificatori și regulile de negare.
---

## Propoziții

:::def
O **propoziție** (logică) este un enunț despre care se poate spune cu certitudine că este **adevărat** sau **fals**, dar nu ambele. Valoarea de adevăr se notează cu 1 (adevărat) sau 0 (fals).
:::

:::example
„$7$ este număr prim” este o propoziție adevărată. „$2 + 2 = 5$” este o propoziție falsă. „Închide ușa!” sau „$x + 1 = 3$” nu sunt propoziții.
:::

## Predicate

:::def
Un **predicat** este un enunț care depinde de una sau mai multe variabile și care devine propoziție când variabilele sunt înlocuite cu valori din mulțimea lor.
:::

:::example
$p(x)$: „$x^2 = 4$”, $x \in \mathbb{R}$. $\;p(2)$ este adevărată, $p(3)$ este falsă. Mulțimea de adevăr a predicatului este $\{-2, 2\}$.
:::

## Operații logice

:::rule
- **Negația** $\neg p$ („non $p$”): adevărată când $p$ este falsă.
- **Conjuncția** $p \land q$ („$p$ și $q$”): adevărată doar când **ambele** sunt adevărate.
- **Disjuncția** $p \lor q$ („$p$ sau $q$”): adevărată când **cel puțin una** este adevărată.
- **Implicația** $p \Rightarrow q$ („dacă $p$, atunci $q$”): falsă **doar** când $p$ este adevărată și $q$ falsă.
- **Echivalența** $p \Leftrightarrow q$ („$p$ dacă și numai dacă $q$”): adevărată când $p$ și $q$ au aceeași valoare de adevăr.
:::

| $p$ | $q$ | $\neg p$ | $p \land q$ | $p \lor q$ | $p \Rightarrow q$ | $p \Leftrightarrow q$ |
|---|---|---|---|---|---|---|
| 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| 1 | 0 | 0 | 0 | 1 | 0 | 0 |
| 0 | 1 | 1 | 0 | 1 | 1 | 0 |
| 0 | 0 | 1 | 0 | 0 | 1 | 1 |

:::note
O implicație cu ipoteza falsă este **adevărată**: „Dacă $2 + 2 = 5$, atunci Luna e din brânză” este o propoziție adevărată. Implicația spune doar că din adevăr nu poate rezulta fals.
:::

:::rule Condiție necesară și suficientă
În implicația adevărată $p \Rightarrow q$: $p$ este condiție **suficientă** pentru $q$, iar $q$ este condiție **necesară** pentru $p$. Dacă $p \Leftrightarrow q$, fiecare este condiție necesară și suficientă pentru cealaltă.
:::

## Legătura cu mulțimile

:::prop
Dacă $A$ și $B$ sunt mulțimile de adevăr ale predicatelor $p(x)$ și $q(x)$, atunci:
- $p(x) \land q(x)$ are mulțimea de adevăr $A \cap B$;
- $p(x) \lor q(x)$ are mulțimea de adevăr $A \cup B$;
- $\neg p(x)$ are mulțimea de adevăr complementara lui $A$;
- $p(x) \Rightarrow q(x)$ este adevărată pentru orice $x$ dacă și numai dacă $A \subset B$.
:::

## Cuantificatori

:::def
- **Cuantificatorul universal** $\forall$ („oricare ar fi”): $(\forall x)\, p(x)$ este adevărată dacă $p(x)$ este adevărată pentru **toate** valorile lui $x$.
- **Cuantificatorul existențial** $\exists$ („există”): $(\exists x)\, p(x)$ este adevărată dacă există **cel puțin o** valoare a lui $x$ pentru care $p(x)$ este adevărată.
:::

:::example
$(\forall x \in \mathbb{R})\ x^2 \ge 0$ este adevărată. $\;(\exists x \in \mathbb{N})\ x^2 = 2$ este falsă. $\;(\exists x \in \mathbb{R})\ x^2 = 2$ este adevărată.
:::

## Reguli de negare

:::rule
$$\neg(p \land q) \Leftrightarrow \neg p \lor \neg q \qquad \neg(p \lor q) \Leftrightarrow \neg p \land \neg q$$
$$\neg(p \Rightarrow q) \Leftrightarrow p \land \neg q$$
$$\neg\big((\forall x)\, p(x)\big) \Leftrightarrow (\exists x)\, \neg p(x) \qquad \neg\big((\exists x)\, p(x)\big) \Leftrightarrow (\forall x)\, \neg p(x)$$
Primele două se numesc **legile lui De Morgan**.
:::

:::example
Neagă propoziția: „Toți elevii clasei au luat cel puțin nota 5.”
???
„Există cel puțin un elev al clasei care a luat o notă mai mică decât 5.”
:::

:::example
Neagă: $(\forall x \in \mathbb{R})(\exists y \in \mathbb{R})\ x + y = 0$.
???
$(\exists x \in \mathbb{R})(\forall y \in \mathbb{R})\ x + y \ne 0$.
:::

:::tip Demonstrația prin reducere la absurd
Pentru a demonstra $p \Rightarrow q$ presupunem că $p$ este adevărată și $q$ falsă și ajungem la o contradicție. Se bazează pe echivalența $(p \Rightarrow q) \Leftrightarrow (\neg q \Rightarrow \neg p)$.
:::
