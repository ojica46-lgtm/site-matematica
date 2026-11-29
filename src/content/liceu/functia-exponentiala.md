---
summary: Funcția exponențială, numărul e, graficul, monotonia, bijectivitatea, proprietățile puterilor și ecuații exponențiale simple.
---

## Definiție

:::def
Fie $a > 0$, $a \ne 1$. Funcția $f: \mathbb{R} \to (0, \infty)$, $f(x) = a^x$ se numește **funcția exponențială** de bază $a$.
:::

:::note
Un caz important este baza $e \approx 2{,}718$, un număr irațional care apare natural în creșteri continue (dobândă compusă, populații, dezintegrare). Funcția $f(x) = e^x$ se numește uneori „exponențiala naturală”.
:::

## Proprietățile puterilor

:::rule
Pentru $a, b > 0$ și $x, y \in \mathbb{R}$:
$$a^x \cdot a^y = a^{x + y}, \quad \frac{a^x}{a^y} = a^{x - y}, \quad (a^x)^y = a^{xy}, \quad (ab)^x = a^x b^x, \quad a^0 = 1, \quad a^{-x} = \frac{1}{a^x}$$
:::

## Graficul și proprietăți

:::prop
- $a^x > 0$ pentru orice $x \in \mathbb{R}$, iar $a^0 = 1$: graficul trece prin $(0, 1)$ și este situat deasupra axei $Ox$.
- Dacă $a > 1$, funcția este **strict crescătoare** (de exemplu $2^x$, $e^x$).
- Dacă $0 < a < 1$, funcția este **strict descrescătoare** (de exemplu $\left(\frac{1}{2}\right)^x$).
- Funcția este bijectivă de la $\mathbb{R}$ la $(0, \infty)$.
:::

:::note
Graficele lui $a^x$ și $\left(\frac{1}{a}\right)^x$ sunt simetrice față de axa $Oy$, pentru că $\left(\frac{1}{a}\right)^x = a^{-x}$.
:::

:::rule Comparare
Pentru $a > 1$: $a^x < a^y \iff x < y$. Pentru $0 < a < 1$: $a^x < a^y \iff x > y$.
:::

:::example
Compară numerele $2^{\sqrt{3}}$ și $2^{1{,}7}$.
???
$\sqrt{3} \approx 1{,}732 > 1{,}7$, iar funcția $2^x$ este strict crescătoare, deci $2^{\sqrt{3}} > 2^{1{,}7}$.
:::

## Ecuații exponențiale simple

:::rule
Din injectivitate: $a^{f(x)} = a^{g(x)} \iff f(x) = g(x)$.
:::

:::example
Rezolvă ecuația $3^{2x - 1} = 27$.
???
$27 = 3^3$, deci $2x - 1 = 3$ și $x = 2$.
:::

:::example
Rezolvă ecuația $4^x - 3 \cdot 2^x + 2 = 0$.
???
Notăm $t = 2^x > 0$. Ecuația devine $t^2 - 3t + 2 = 0$, cu $t \in \{1, 2\}$. Din $2^x = 1$ rezultă $x = 0$, iar din $2^x = 2$ rezultă $x = 1$. $\;S = \{0, 1\}$.
:::

:::example
Rezolvă inecuația $\left(\dfrac{1}{3}\right)^x > 9$.
???
$9 = \left(\dfrac{1}{3}\right)^{-2}$. Baza este subunitară, deci sensul se schimbă: $x < -2$. $\;S = (-\infty, -2)$.
:::

:::fun
O foaie de hârtie de 0,1 mm împăturită de 42 de ori ar avea grosimea $0{,}1 \cdot 2^{42}$ mm, adică peste 400 000 km, mai mult decât distanța până la Lună.
:::
