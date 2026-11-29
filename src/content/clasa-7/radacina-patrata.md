---
summary: Rădăcina pătrată a unui pătrat perfect, proprietăți, estimarea și aproximarea rădăcinii pătrate a unui număr care nu este pătrat perfect.
---

## Rădăcina pătrată a unui pătrat perfect

:::def
**Rădăcina pătrată** a unui număr natural pătrat perfect $a = n^2$ (cu $n \in \mathbb{N}$) este numărul natural $n$. Scriem $\sqrt{a} = n$.
:::

:::example
$\sqrt{49} = 7$ pentru că $7^2 = 49$; $\;\sqrt{0} = 0$; $\;\sqrt{1} = 1$; $\;\sqrt{144} = 12$; $\;\sqrt{10\,000} = 100$.
:::

:::rule
Pentru orice număr real $x$: $\;\sqrt{x^2} = |x|$. De exemplu, $\sqrt{(-5)^2} = \sqrt{25} = 5 = |-5|$.
:::

:::note
Rădăcina pătrată este întotdeauna un număr **nenegativ**: $\sqrt{25} = 5$, nu $-5$. Rădăcina pătrată a unui număr negativ **nu există** în mulțimile de numere studiate în gimnaziu.
:::

## Rădăcina pătrată a unei fracții

:::rule
Dacă $a$ și $b$ sunt pătrate perfecte ($b \ne 0$): $\;\sqrt{\dfrac{a}{b}} = \dfrac{\sqrt{a}}{\sqrt{b}}$.
:::

:::example
$\sqrt{\dfrac{9}{16}} = \dfrac{3}{4}$, $\quad \sqrt{0{,}36} = \sqrt{\dfrac{36}{100}} = \dfrac{6}{10} = 0{,}6$, $\quad \sqrt{1{,}21} = 1{,}1$.
:::

## Calculul cu ajutorul descompunerii

:::tip
Descompunem numărul în factori primi și „înjumătățim” exponenții (toți sunt pari la un pătrat perfect).
:::

:::example
Calculează $\sqrt{1\,764}$.
???
$1\,764 = 2^2 \cdot 3^2 \cdot 7^2$, deci $\sqrt{1\,764} = 2 \cdot 3 \cdot 7 = 42$.
:::

:::example
Calculează $\sqrt{2^6 \cdot 5^4}$.
???
$\sqrt{2^6 \cdot 5^4} = 2^3 \cdot 5^2 = 8 \cdot 25 = 200$.
:::

## Estimarea rădăcinii pătrate

Dacă $a$ nu este pătrat perfect, $\sqrt{a}$ nu este număr natural. Îl putem însă **încadra** între două numere naturale consecutive.

:::rule
Dacă $n^2 < a < (n+1)^2$, atunci $n < \sqrt{a} < n + 1$.
:::

:::example
Între ce numere naturale consecutive se află $\sqrt{40}$?
???
$36 < 40 < 49$, deci $6 < \sqrt{40} < 7$.
:::

:::example
Aproximează $\sqrt{2}$ cu o zecimală.
???
$1{,}4^2 = 1{,}96 < 2 < 2{,}25 = 1{,}5^2$, deci $1{,}4 < \sqrt{2} < 1{,}5$.
Aproximarea prin lipsă cu o zecimală este $1{,}4$.
Continuând: $1{,}41^2 = 1{,}9881 < 2 < 2{,}0164 = 1{,}42^2$, deci $\sqrt{2} \approx 1{,}41$.
:::

:::rule Valori de reținut
$$\sqrt{2} \approx 1{,}41 \qquad \sqrt{3} \approx 1{,}73 \qquad \sqrt{5} \approx 2{,}24$$
:::

## Pătratele perfecte până la 400

| $n$ | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 |
|---|---|---|---|---|---|---|---|---|---|---|
| $n^2$ | 121 | 144 | 169 | 196 | 225 | 256 | 289 | 324 | 361 | 400 |
