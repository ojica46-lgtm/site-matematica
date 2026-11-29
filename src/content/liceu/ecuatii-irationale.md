---
summary: Ecuații iraționale cu radicali de ordin 2 și 3, condiții de existență, ridicarea la putere, metoda substituției și verificarea soluțiilor.
---

## Condiții de existență

:::rule
- $\sqrt{f(x)}$ are sens dacă $f(x) \ge 0$ (la fel pentru orice radical de ordin par).
- $\sqrt[3]{f(x)}$ are sens pentru orice $x$ din domeniul lui $f$ (la fel pentru orice radical de ordin impar).
:::

## Ecuații cu un radical de ordin 2

:::rule
$$\sqrt{f(x)} = g(x) \iff \begin{cases} g(x) \ge 0 \\ f(x) = g(x)^2 \end{cases}$$
Condiția $f(x) \ge 0$ este atunci îndeplinită automat.
:::

:::example
Rezolvă ecuația $\sqrt{2x + 3} = x$.
???
Condiție: $x \ge 0$. $\;2x + 3 = x^2 \iff x^2 - 2x - 3 = 0 \iff x \in \{-1, 3\}$. Rămâne $x = 3$.
:::

:::example
Rezolvă ecuația $\sqrt{x - 1} = -2$.
???
Un radical de ordin par nu poate fi negativ, deci ecuația nu are soluții: $S = \varnothing$.
:::

## Ecuații cu doi radicali

:::example
Rezolvă ecuația $\sqrt{x + 5} - \sqrt{x} = 1$.
???
Condiții: $x \ge 0$. Izolăm: $\sqrt{x + 5} = 1 + \sqrt{x}$. Ridicăm la pătrat: $x + 5 = 1 + 2\sqrt{x} + x$, deci $\sqrt{x} = 2$ și $x = 4$. Verificare: $3 - 2 = 1$. ✓
:::

:::tip
Înainte de a ridica la pătrat, izolează un radical într-un membru. Altfel produsul dublu conține tot un radical.
:::

## Ecuații cu radicali de ordin 3

:::rule
$\sqrt[3]{f(x)} = g(x) \iff f(x) = g(x)^3$, fără condiții suplimentare.
:::

:::example
Rezolvă ecuația $\sqrt[3]{x^2 + 4} = 2$.
???
$x^2 + 4 = 8$, $x^2 = 4$, $x = \pm 2$.
:::

## Metoda substituției

:::example
Rezolvă ecuația $x + \sqrt{x} - 6 = 0$.
???
Notăm $t = \sqrt{x} \ge 0$: $t^2 + t - 6 = 0$, $t \in \{2, -3\}$. Rămâne $t = 2$, deci $x = 4$.
:::

:::example
Rezolvă ecuația $\sqrt[3]{x} + \left(\sqrt[3]{x}\right)^2 = 2$.
???
Notăm $t = \sqrt[3]{x}$: $t^2 + t - 2 = 0$, $t \in \{1, -2\}$. Deci $x = 1$ sau $x = -8$.
:::

:::note
Pentru ecuațiile iraționale, cel mai sigur este să verifici fiecare soluție găsită în ecuația inițială. Ridicarea la o putere pară poate introduce soluții străine.
:::
