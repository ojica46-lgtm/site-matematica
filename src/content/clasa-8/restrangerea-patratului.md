---
summary: Descompunerea trinomului de gradul al II-lea prin metoda restrângerii pătratului și prin despărțirea termenului din mijloc, cu aplicații la valori minime.
---

## Trinomul de gradul al II-lea

:::def
O expresie de forma $ax^2 + bx + c$, cu $a, b, c \in \mathbb{R}$ și $a \ne 0$, se numește **trinom de gradul al II-lea**.
:::

## Metoda 1: restrângerea pătratului

:::rule
Scriem primii doi termeni ca început al unui pătrat perfect, adunăm și scădem pătratul care lipsește, apoi folosim diferența de pătrate.
:::

:::example
Descompune $x^2 + 6x + 5$.
???
$x^2 + 6x + 5 = x^2 + 2 \cdot x \cdot 3 + 9 - 9 + 5 = (x + 3)^2 - 4$.
$= (x + 3 - 2)(x + 3 + 2) = (x + 1)(x + 5)$.
:::

:::example
Descompune $x^2 - 4x - 12$.
???
$x^2 - 4x + 4 - 4 - 12 = (x - 2)^2 - 16 = (x - 2 - 4)(x - 2 + 4) = (x - 6)(x + 2)$.
:::

:::example
Descompune $2x^2 - 5x + 2$.
???
Scoatem factor comun 2: $2\left(x^2 - \dfrac{5}{2}x + 1\right)$.
$x^2 - \dfrac{5}{2}x + \dfrac{25}{16} - \dfrac{25}{16} + 1 = \left(x - \dfrac{5}{4}\right)^2 - \dfrac{9}{16}$.
$= \left(x - \dfrac{5}{4} - \dfrac{3}{4}\right)\left(x - \dfrac{5}{4} + \dfrac{3}{4}\right) = (x - 2)\left(x - \dfrac{1}{2}\right)$.
Deci $2x^2 - 5x + 2 = 2(x - 2)\left(x - \dfrac{1}{2}\right) = (x - 2)(2x - 1)$.
:::

## Metoda 2: despărțirea termenului din mijloc

:::rule
Pentru $x^2 + bx + c$ căutăm două numere cu **suma** $b$ și **produsul** $c$. Dacă le găsim, $m$ și $n$, atunci
$$x^2 + bx + c = (x + m)(x + n)$$
:::

:::example
Descompune $x^2 + 7x + 12$.
???
Numerele cu suma 7 și produsul 12 sunt 3 și 4: $(x + 3)(x + 4)$.
Prin grupare: $x^2 + 3x + 4x + 12 = x(x + 3) + 4(x + 3) = (x + 3)(x + 4)$.
:::

:::example
Descompune $x^2 - x - 20$.
???
Suma $-1$, produsul $-20$: numerele $-5$ și $4$. Rezultat: $(x - 5)(x + 4)$.
:::

## Când nu se poate descompune

:::note
Dacă după restrângere obținem o **sumă** de pătrate, de exemplu $x^2 + 2x + 5 = (x + 1)^2 + 4$, trinomul **nu** se poate descompune în factori de gradul I cu coeficienți reali.
:::

## Aplicație: valoarea minimă

:::example
Arată că $x^2 - 6x + 10 \ge 1$ pentru orice $x$ real. Pentru ce $x$ are loc egalitatea?
???
$x^2 - 6x + 10 = (x - 3)^2 + 1$. Un pătrat este întotdeauna $\ge 0$, deci expresia este $\ge 1$.
Egalitatea are loc pentru $x = 3$.
:::

:::tip
Restrângerea pătratului arată imediat valoarea **minimă** (sau maximă) a unei expresii de gradul II. Vei folosi ideea și la funcția de gradul II, în clasa a IX-a.
:::
