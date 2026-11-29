---
summary: Noțiunea de funcție, domeniu, codomeniu, mulțimea valorilor, funcții definite pe mulțimi finite prin diagrame, tabele și formule, graficul unei funcții.
---

## Ce este o funcție

:::def
Fie $A$ și $B$ două mulțimi nevide. Spunem că am definit o **funcție** $f$ de la $A$ la $B$ dacă fiecărui element $x \in A$ îi asociem **un singur** element $f(x) \in B$. Scriem $f: A \to B$.
- $A$ se numește **domeniul de definiție**;
- $B$ se numește **codomeniul**;
- $f(x)$ se numește **valoarea** funcției în $x$ (sau imaginea lui $x$).
:::

:::note
Fiecare element din domeniu trebuie să aibă **exact o** imagine. Elementele codomeniului pot fi imaginea mai multor elemente, a unuia singur sau a niciunuia.
:::

:::example
Asocierea care duce fiecare elev dintr-o clasă în data lui de naștere este o funcție (fiecare elev are o singură dată de naștere). Asocierea care duce fiecare elev în fratele lui **nu** este funcție (unii nu au frați, alții au mai mulți).
:::

## Moduri de a defini o funcție

:::rule
- prin **diagramă** (săgeți de la elementele lui $A$ la cele ale lui $B$);
- prin **tabel** de valori;
- printr-o **formulă** (lege de corespondență), de exemplu $f(x) = 2x + 1$.
:::

:::example
Fie $f: \{-1, 0, 1, 2\} \to \mathbb{R}$, $f(x) = x^2 - 1$. Scrie tabelul de valori.
???
| $x$ | $-1$ | $0$ | $1$ | $2$ |
|---|---|---|---|---|
| $f(x)$ | $0$ | $-1$ | $0$ | $3$ |
:::

## Mulțimea valorilor

:::def
**Mulțimea valorilor** funcției (imaginea ei) este mulțimea tuturor valorilor $f(x)$: $\;\text{Im}\, f = \{f(x) \mid x \in A\}$. Ea este o submulțime a codomeniului.
:::

:::example
Pentru funcția din exemplul de mai sus: $\text{Im}\, f = \{-1, 0, 3\}$.
:::

## Graficul unei funcții

:::def
**Graficul** funcției $f: A \to B$ este mulțimea perechilor $(x, f(x))$:
$$G_f = \{(x, f(x)) \mid x \in A\}$$
Pentru funcții numerice, perechile se reprezintă ca puncte într-un sistem de axe ortogonale.
:::

:::example
Graficul funcției $f: \{-1, 0, 1, 2\} \to \mathbb{R}$, $f(x) = x^2 - 1$ este format din punctele $(-1, 0)$, $(0, -1)$, $(1, 0)$, $(2, 3)$.
:::

:::rule Punct pe grafic
Punctul $M(a, b)$ aparține graficului funcției $f$ dacă și numai dacă $f(a) = b$.
:::

:::example
Aparține punctul $M(3, 7)$ graficului funcției $f: \mathbb{R} \to \mathbb{R}$, $f(x) = 2x + 1$?
???
$f(3) = 2 \cdot 3 + 1 = 7$. Da, $M \in G_f$.
:::

## Funcții egale

:::def
Două funcții $f, g: A \to B$ sunt **egale** dacă $f(x) = g(x)$ pentru orice $x \in A$ (au același domeniu, același codomeniu și aceeași lege).
:::

:::example
$f, g: \{0, 1\} \to \mathbb{R}$, $f(x) = x^2$, $g(x) = x$ sunt egale: $f(0) = g(0) = 0$ și $f(1) = g(1) = 1$. Pe $\mathbb{R}$ nu ar mai fi egale.
:::
