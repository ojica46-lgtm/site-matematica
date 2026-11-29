---
summary: Puteri cu exponent întreg, rațional și real, radicali de ordin n, proprietățile radicalilor și compararea puterilor și radicalilor.
---

## Puteri cu exponent întreg

:::rule
Pentru $a, b \ne 0$ și $m, n \in \mathbb{Z}$:
$$a^m \cdot a^n = a^{m + n}, \quad a^m : a^n = a^{m - n}, \quad (a^m)^n = a^{mn}, \quad (ab)^n = a^n b^n, \quad a^0 = 1, \quad a^{-n} = \frac{1}{a^n}$$
:::

## Radicali de ordin n

:::def
Fie $n \in \mathbb{N}$, $n \ge 2$.
- Pentru $n$ **par** și $a \ge 0$: $\sqrt[n]{a}$ este unicul număr $b \ge 0$ cu $b^n = a$.
- Pentru $n$ **impar** și $a \in \mathbb{R}$: $\sqrt[n]{a}$ este unicul număr real $b$ cu $b^n = a$.
:::

:::example
$\sqrt[4]{81} = 3$, $\;\sqrt[3]{-27} = -3$, $\;\sqrt[5]{32} = 2$, iar $\sqrt[4]{-16}$ nu există în $\mathbb{R}$.
:::

:::rule Proprietăți
Pentru $a, b \ge 0$ și $m, n, k \in \mathbb{N}^*$ (cu $n, k \ge 2$ unde apar ca ordin):
$$\sqrt[n]{ab} = \sqrt[n]{a} \cdot \sqrt[n]{b}, \quad \sqrt[n]{\frac{a}{b}} = \frac{\sqrt[n]{a}}{\sqrt[n]{b}} \;(b > 0), \quad \left(\sqrt[n]{a}\right)^m = \sqrt[n]{a^m}, \quad \sqrt[k]{\sqrt[n]{a}} = \sqrt[kn]{a}, \quad \sqrt[nk]{a^{mk}} = \sqrt[n]{a^m}$$
:::

:::note
Pentru $n$ par, $\sqrt[n]{a^n} = |a|$; pentru $n$ impar, $\sqrt[n]{a^n} = a$.
:::

:::example
Simplifică $\sqrt[3]{54} - \sqrt[3]{16}$.
???
$\sqrt[3]{54} = \sqrt[3]{27 \cdot 2} = 3\sqrt[3]{2}$ și $\sqrt[3]{16} = 2\sqrt[3]{2}$. Diferența este $\sqrt[3]{2}$.
:::

## Puteri cu exponent rațional

:::def
Pentru $a > 0$, $m \in \mathbb{Z}$, $n \in \mathbb{N}$, $n \ge 2$:
$$a^{\frac{m}{n}} = \sqrt[n]{a^m}$$
:::

:::example
$8^{\frac{2}{3}} = \sqrt[3]{64} = 4$, $\;27^{-\frac{1}{3}} = \dfrac{1}{3}$, $\;16^{0{,}75} = 16^{\frac{3}{4}} = 8$.
:::

:::note
Puterile cu exponent rațional (și, mai general, real) au aceleași proprietăți de calcul ca puterile cu exponent întreg. Transformarea radicalilor în puteri simplifică mult calculele.
:::

:::example
Scrie ca putere a lui 2: $\sqrt{2} \cdot \sqrt[3]{4} \cdot \sqrt[6]{2}$.
???
$2^{\frac{1}{2}} \cdot 2^{\frac{2}{3}} \cdot 2^{\frac{1}{6}} = 2^{\frac{3 + 4 + 1}{6}} = 2^{\frac{4}{3}}$.
:::

## Puteri cu exponent real

:::def
Pentru $a > 0$ și $x$ irațional, $a^x$ se definește ca limita puterilor $a^{r}$ cu $r$ rațional apropiat de $x$. De exemplu, $2^{\sqrt{2}}$ este numărul de care se apropie $2^{1{,}4}$, $2^{1{,}41}$, $2^{1{,}414}$, ...
:::

## Compararea

:::rule
- Pentru $a > 1$: $a^x < a^y \iff x < y$. Pentru $0 < a < 1$: $a^x < a^y \iff x > y$.
- Pentru $x > 0$ și $0 < a < b$: $a^x < b^x$.
- Pentru $a, b \ge 0$: $\sqrt[n]{a} < \sqrt[n]{b} \iff a < b$.
:::

:::example
Compară $\sqrt{3}$ și $\sqrt[3]{5}$.
???
Le aducem la același ordin: $\sqrt{3} = \sqrt[6]{27}$ și $\sqrt[3]{5} = \sqrt[6]{25}$. Cum $27 > 25$, $\sqrt{3} > \sqrt[3]{5}$.
:::

:::rule Raționalizare
$$\frac{1}{\sqrt{a} - \sqrt{b}} = \frac{\sqrt{a} + \sqrt{b}}{a - b}, \qquad \frac{1}{\sqrt[3]{a} - \sqrt[3]{b}} = \frac{\sqrt[3]{a^2} + \sqrt[3]{ab} + \sqrt[3]{b^2}}{a - b}$$
:::
