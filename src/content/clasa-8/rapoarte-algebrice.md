---
summary: Rapoarte de numere reale reprezentate prin litere, condiții de existență, amplificarea și simplificarea rapoartelor algebrice.
---

## Rapoarte algebrice

:::def
Un **raport algebric** (fracție algebrică) este un raport de două expresii algebrice: $\dfrac{E(x)}{F(x)}$. El are sens doar pentru valorile variabilei pentru care **numitorul este nenul**.
:::

:::example
Pentru ce valori reale ale lui $x$ are sens $\dfrac{x + 1}{x^2 - 9}$?
???
Numitorul trebuie să fie nenul: $x^2 - 9 \ne 0$, adică $(x - 3)(x + 3) \ne 0$, deci $x \ne 3$ și $x \ne -3$.
Raportul are sens pentru $x \in \mathbb{R} \setminus \{-3, 3\}$.
:::

:::tip
Ca să găsești valorile interzise, **descompune numitorul în factori** și pune fiecare factor diferit de 0.
:::

## Amplificarea

:::rule
$$\frac{E}{F} = \frac{E \cdot G}{F \cdot G} \qquad (G \ne 0)$$
:::

:::example
Amplifică $\dfrac{x}{x - 1}$ cu $x + 1$.
???
$\dfrac{x(x + 1)}{(x - 1)(x + 1)} = \dfrac{x^2 + x}{x^2 - 1}$.
:::

## Simplificarea

:::rule
1. Descompunem în factori numărătorul și numitorul.
2. Împărțim amândoi la factorii **comuni** (nenuli).
:::

:::example
Simplifică $\dfrac{x^2 - 4}{x^2 + 2x}$.
???
$\dfrac{(x - 2)(x + 2)}{x(x + 2)} = \dfrac{x - 2}{x}$, pentru $x \notin \{-2, 0\}$.
:::

:::example
Simplifică $\dfrac{x^2 - 6x + 9}{2x - 6}$.
???
$\dfrac{(x - 3)^2}{2(x - 3)} = \dfrac{x - 3}{2}$, pentru $x \ne 3$.
:::

:::note
Se simplifică **doar factori**, nu termeni! $\dfrac{x + 3}{x + 5}$ **nu** se poate simplifica prin $x$. Greșeala „$\dfrac{x + 3}{x + 5} = \dfrac{3}{5}$” este foarte frecventă.
:::

:::example
Simplifică $\dfrac{x^2 - 5x + 6}{x^2 - 9}$.
???
$x^2 - 5x + 6 = (x - 2)(x - 3)$ și $x^2 - 9 = (x - 3)(x + 3)$.
$\dfrac{(x - 2)(x - 3)}{(x - 3)(x + 3)} = \dfrac{x - 2}{x + 3}$, pentru $x \notin \{-3, 3\}$.
:::

:::example
Simplifică $\dfrac{3 - x}{x^2 - 9}$.
???
$3 - x = -(x - 3)$. $\;\dfrac{-(x - 3)}{(x - 3)(x + 3)} = -\dfrac{1}{x + 3}$, pentru $x \notin \{-3, 3\}$.
:::
