---
summary: Funcții injective, surjective și bijective, interpretarea grafică, funcția inversă și graficul ei.
---

## Funcții injective

:::def
Funcția $f: A \to B$ este **injectivă** dacă duce elemente diferite în valori diferite:
$$x_1 \ne x_2 \Rightarrow f(x_1) \ne f(x_2), \quad \text{echivalent} \quad f(x_1) = f(x_2) \Rightarrow x_1 = x_2$$
:::

:::rule Interpretare grafică
$f$ este injectivă dacă orice paralelă la $Ox$ intersectează graficul în **cel mult un** punct.
:::

:::prop
Orice funcție strict monotonă este injectivă.
:::

:::example
Arată că $f: \mathbb{R} \to \mathbb{R}$, $f(x) = 5x - 3$ este injectivă, iar $g: \mathbb{R} \to \mathbb{R}$, $g(x) = x^2$ nu este.
???
$f(x_1) = f(x_2) \Rightarrow 5x_1 - 3 = 5x_2 - 3 \Rightarrow x_1 = x_2$.
Pentru $g$: $g(-1) = g(1) = 1$, deși $-1 \ne 1$.
:::

## Funcții surjective

:::def
Funcția $f: A \to B$ este **surjectivă** dacă orice element din codomeniu este valoare a funcției: pentru orice $y \in B$ există $x \in A$ cu $f(x) = y$. Echivalent, $\operatorname{Im} f = B$.
:::

:::rule Interpretare grafică
$f$ este surjectivă dacă orice paralelă la $Ox$ dusă printr-un punct al codomeniului de pe $Oy$ intersectează graficul în **cel puțin un** punct.
:::

:::example
$f: \mathbb{R} \to \mathbb{R}$, $f(x) = x^2$ nu este surjectivă ($-1$ nu este valoare a funcției). Dar $f: \mathbb{R} \to [0, \infty)$, $f(x) = x^2$ este surjectivă.
:::

## Funcții bijective

:::def
$f$ este **bijectivă** dacă este injectivă și surjectivă, adică pentru orice $y \in B$ ecuația $f(x) = y$ are **soluție unică** în $A$.
:::

:::example
Arată că $f: \mathbb{R} \to \mathbb{R}$, $f(x) = 2x + 3$ este bijectivă.
???
Pentru $y \in \mathbb{R}$, ecuația $2x + 3 = y$ are soluția unică $x = \dfrac{y - 3}{2} \in \mathbb{R}$. Deci $f$ este bijectivă.
:::

## Funcția inversă

:::def
Fie $f: A \to B$ bijectivă. **Inversa** ei este funcția $f^{-1}: B \to A$ definită prin $f^{-1}(y) = x \iff f(x) = y$. Atunci
$$f^{-1} \circ f = 1_A, \qquad f \circ f^{-1} = 1_B$$
:::

:::prop
O funcție este inversabilă dacă și numai dacă este bijectivă. Graficele lui $f$ și $f^{-1}$ sunt simetrice față de prima bisectoare, dreapta $y = x$.
:::

:::example
Află inversa funcției $f: \mathbb{R} \to \mathbb{R}$, $f(x) = 2x + 3$.
???
Din $y = 2x + 3$ scoatem $x = \dfrac{y - 3}{2}$. Deci $f^{-1}: \mathbb{R} \to \mathbb{R}$, $f^{-1}(x) = \dfrac{x - 3}{2}$.
Verificare: $f\big(f^{-1}(x)\big) = 2 \cdot \dfrac{x - 3}{2} + 3 = x$.
:::

:::example
Arată că $f: [0, \infty) \to [1, \infty)$, $f(x) = x^2 + 1$ este bijectivă și află inversa.
???
Pentru $y \ge 1$: $x^2 + 1 = y \iff x^2 = y - 1$. Cum $x \ge 0$, singura soluție este $x = \sqrt{y - 1}$. Deci $f$ este bijectivă și $f^{-1}: [1, \infty) \to [0, \infty)$, $f^{-1}(x) = \sqrt{x - 1}$.
:::

:::note
Pentru o funcție între două mulțimi finite cu același număr de elemente, injectivitatea, surjectivitatea și bijectivitatea sunt echivalente.
:::
