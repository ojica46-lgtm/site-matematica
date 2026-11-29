---
summary: Progresia geometrică, rația, termenul general, condiția ca trei numere să fie în progresie geometrică și suma primilor n termeni.
---

## Definiție

:::def
Un șir $(b_n)_{n \ge 1}$ cu $b_1 \ne 0$ se numește **progresie geometrică** dacă fiecare termen, începând cu al doilea, se obține din cel anterior înmulțindu-l cu același număr nenul $q$, numit **rația**:
$$b_{n+1} = b_n \cdot q, \quad n \ge 1$$
:::

:::example
$3, 6, 12, 24, \ldots$ are $q = 2$. $\;81, 27, 9, 3, \ldots$ are $q = \dfrac{1}{3}$. $\;1, -2, 4, -8, \ldots$ are $q = -2$.
:::

## Termenul general

:::rule
$$b_n = b_1 \cdot q^{n-1}$$
:::

:::example
Într-o progresie geometrică, $b_1 = 2$ și $q = 3$. Află $b_6$.
???
$b_6 = 2 \cdot 3^5 = 486$.
:::

:::example
Într-o progresie geometrică cu termeni pozitivi, $b_2 = 6$ și $b_5 = 162$. Află $b_1$ și $q$.
???
$\dfrac{b_5}{b_2} = q^3 = 27$, deci $q = 3$ și $b_1 = 2$.
:::

## Proprietatea termenilor

:::prop
Trei numere nenule $a, b, c$ (în această ordine) sunt termeni consecutivi ai unei progresii geometrice dacă și numai dacă
$$b^2 = a \cdot c$$
Pentru termeni pozitivi: termenul din mijloc este **media geometrică** a vecinilor, $b = \sqrt{ac}$.
:::

:::example
Află $x > 0$ astfel încât $x$, $x + 6$, $9x$ să fie în progresie geometrică.
???
$(x + 6)^2 = 9x^2$. Cum $x > 0$: $x + 6 = 3x$, deci $x = 3$. Numerele sunt $3, 9, 27$.
:::

:::prop
Termenii egal depărtați de extremi au același produs: $b_1 \cdot b_n = b_2 \cdot b_{n-1} = b_k \cdot b_{n-k+1}$.
:::

## Suma primilor n termeni

:::rule
$$S_n = b_1 + b_2 + \ldots + b_n = \begin{cases} b_1 \cdot \dfrac{q^n - 1}{q - 1}, & q \ne 1 \\ n \cdot b_1, & q = 1 \end{cases}$$
:::

:::tip De unde vine
$S_n = b_1 + b_1 q + \ldots + b_1 q^{n-1}$, iar $qS_n = b_1 q + \ldots + b_1 q^n$. Scăzând: $(q - 1)S_n = b_1(q^n - 1)$.
:::

:::example
Calculează $1 + 2 + 2^2 + \ldots + 2^{10}$.
???
Progresie cu $b_1 = 1$, $q = 2$, $n = 11$ termeni: $S = \dfrac{2^{11} - 1}{2 - 1} = 2\,047$.
:::

:::example
Calculează $1 + \dfrac{1}{3} + \dfrac{1}{9} + \ldots + \dfrac{1}{3^5}$.
???
$b_1 = 1$, $q = \dfrac{1}{3}$, $n = 6$: $S = \dfrac{\left(\frac{1}{3}\right)^6 - 1}{\frac{1}{3} - 1} = \dfrac{1 - \frac{1}{729}}{\frac{2}{3}} = \dfrac{728}{729} \cdot \dfrac{3}{2} = \dfrac{364}{243}$.
:::

## Aplicații

:::example
O populație de bacterii se dublează în fiecare oră. Dacă la început sunt 500 de bacterii, câte vor fi după 8 ore?
???
$b_1 = 500$ (la ora 0), iar după $n$ ore sunt $500 \cdot 2^n$. După 8 ore: $500 \cdot 256 = 128\,000$.
:::

:::fun
Legenda șahului: inventatorul a cerut un bob de grâu pe primul pătrat, 2 pe al doilea, 4 pe al treilea și așa mai departe. Pe toată tabla ar fi $2^{64} - 1 \approx 1{,}8 \cdot 10^{19}$ boabe, mai mult decât s-a recoltat vreodată pe Pământ.
:::
