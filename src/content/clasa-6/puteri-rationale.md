---
summary: Puterea cu exponent natural și cu exponent întreg negativ a unui număr rațional, regulile de calcul cu puteri și ordinea operațiilor în ℚ.
---

## Puterea cu exponent natural

:::def
Pentru $x \in \mathbb{Q}$ și $n \in \mathbb{N}$, $n \ge 2$: $\;x^n = x \cdot x \cdot \ldots \cdot x$ ($n$ factori), iar $x^1 = x$ și $x^0 = 1$ (pentru $x \ne 0$).
$$\left(\frac{a}{b}\right)^n = \frac{a^n}{b^n}$$
:::

:::example
$\left(\dfrac{2}{3}\right)^3 = \dfrac{8}{27}$, $\quad \left(-\dfrac{1}{2}\right)^4 = \dfrac{1}{16}$, $\quad \left(-\dfrac{1}{2}\right)^5 = -\dfrac{1}{32}$, $\quad (0{,}3)^2 = 0{,}09$.
:::

## Puterea cu exponent întreg negativ

:::def
Pentru $x \in \mathbb{Q}^*$ și $n \in \mathbb{N}^*$:
$$x^{-n} = \frac{1}{x^n} = \left(\frac{1}{x}\right)^n$$
În particular: $\left(\dfrac{a}{b}\right)^{-n} = \left(\dfrac{b}{a}\right)^n$.
:::

:::example
$2^{-3} = \dfrac{1}{8}$, $\quad \left(\dfrac{3}{4}\right)^{-2} = \left(\dfrac{4}{3}\right)^2 = \dfrac{16}{9}$, $\quad (-5)^{-1} = -\dfrac{1}{5}$, $\quad 10^{-2} = 0{,}01$.
:::

:::note
Exponentul negativ **nu** face rezultatul negativ! $2^{-3} = \dfrac{1}{8}$, care este pozitiv. Exponentul negativ înseamnă „inversul”.
:::

## Reguli de calcul

:::prop
Pentru $x, y \in \mathbb{Q}^*$ și $m, n \in \mathbb{Z}$:
- $x^m \cdot x^n = x^{m + n}$
- $x^m : x^n = x^{m - n}$
- $(x^m)^n = x^{m \cdot n}$
- $(x \cdot y)^n = x^n \cdot y^n$
- $\left(\dfrac{x}{y}\right)^n = \dfrac{x^n}{y^n}$
:::

:::example
Calculează $\left(\dfrac{2}{5}\right)^{7} \cdot \left(\dfrac{2}{5}\right)^{-5}$.
???
$\left(\dfrac{2}{5}\right)^{7 + (-5)} = \left(\dfrac{2}{5}\right)^2 = \dfrac{4}{25}$.
:::

:::example
Calculează $3^{-4} \cdot 9^3 : 27$.
???
$9^3 = 3^6$ și $27 = 3^3$. Rezultatul: $3^{-4 + 6 - 3} = 3^{-1} = \dfrac{1}{3}$.
:::

## Ordinea efectuării operațiilor

:::rule
Aceeași ca la numerele întregi: întâi puterile, apoi înmulțirile și împărțirile (de la stânga la dreapta), apoi adunările și scăderile. Parantezele: rotunde, pătrate, acolade.
:::

:::example
Calculează $\left(-\dfrac{1}{2}\right)^2 + \dfrac{3}{4} : \left(-\dfrac{3}{2}\right) - 2^{-1}$.
???
$\left(-\dfrac{1}{2}\right)^2 = \dfrac{1}{4}$; $\;\dfrac{3}{4} : \left(-\dfrac{3}{2}\right) = \dfrac{3}{4} \cdot \left(-\dfrac{2}{3}\right) = -\dfrac{1}{2}$; $\;2^{-1} = \dfrac{1}{2}$.
$\dfrac{1}{4} - \dfrac{1}{2} - \dfrac{1}{2} = \dfrac{1}{4} - 1 = -\dfrac{3}{4}$.
:::

:::example
Calculează $\left[\left(\dfrac{2}{3} - 1\right)^{-2} - 5\right] \cdot \left(-\dfrac{1}{4}\right)$.
???
$\dfrac{2}{3} - 1 = -\dfrac{1}{3}$, iar $\left(-\dfrac{1}{3}\right)^{-2} = (-3)^2 = 9$.
$9 - 5 = 4$, apoi $4 \cdot \left(-\dfrac{1}{4}\right) = -1$.
:::
