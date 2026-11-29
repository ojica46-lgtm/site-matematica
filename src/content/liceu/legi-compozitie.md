---
summary: Legi de compoziție, parte stabilă, tabla operației, proprietăți: asociativitate, comutativitate, element neutru, elemente simetrizabile.
---

## Lege de compoziție

:::def
O **lege de compoziție** (operație) pe mulțimea nevidă $M$ este o funcție $\varphi: M \times M \to M$, care asociază fiecărei perechi $(x, y)$ un element $x * y \in M$.
:::

:::def
O submulțime $H \subseteq M$ este **parte stabilă** a lui $M$ în raport cu $*$ dacă pentru orice $x, y \in H$ avem $x * y \in H$.
:::

:::example
Arată că $H = (2, \infty)$ este parte stabilă pentru $x * y = xy - 2x - 2y + 6$.
???
Scriem $x * y = (x - 2)(y - 2) + 2$. Dacă $x, y > 2$, atunci $(x - 2)(y - 2) > 0$, deci $x * y > 2$.
:::

:::tip
Multe legi din exerciții se scriu sub forma $x * y = a(x - b)(y - b) + b$. Odată găsită această formă, proprietățile se verifică mult mai ușor.
:::

## Tabla operației

:::note
Pentru o mulțime finită, legea se poate da printr-un tabel: la intersecția liniei lui $x$ cu coloana lui $y$ se scrie $x * y$. Legea este comutativă dacă tabla este simetrică față de diagonala principală.
:::

## Proprietăți

:::def
Legea $*$ pe $M$ este:
- **asociativă** dacă $(x * y) * z = x * (y * z)$ pentru orice $x, y, z \in M$;
- **comutativă** dacă $x * y = y * x$ pentru orice $x, y \in M$.
:::

:::def
$e \in M$ este **element neutru** dacă $x * e = e * x = x$ pentru orice $x \in M$. Elementul neutru, dacă există, este unic.
:::

:::def
Dacă $*$ are element neutru $e$, elementul $x$ este **simetrizabil** dacă există $x' \in M$ cu $x * x' = x' * x = e$. $x'$ se numește **simetricul** lui $x$ (opusul, la adunare; inversul, la înmulțire).
:::

:::example
Pe $\mathbb{R}$ se definește $x * y = x + y - 3$. Studiază proprietățile legii.
???
Comutativă: evident.
Asociativă: $(x * y) * z = x + y + z - 6 = x * (y * z)$.
Element neutru: $x + e - 3 = x \iff e = 3$.
Simetricul: $x + x' - 3 = 3 \iff x' = 6 - x$. Orice element este simetrizabil.
:::

:::example
Pe $\mathbb{R}$, $x * y = xy - 2x - 2y + 6 = (x - 2)(y - 2) + 2$. Află elementul neutru și elementele simetrizabile.
???
$(x - 2)(e - 2) + 2 = x$ pentru orice $x$ $\iff (x - 2)(e - 2) = x - 2 \iff e = 3$.
Simetricul: $(x - 2)(x' - 2) + 2 = 3 \iff x' = 2 + \dfrac{1}{x - 2}$, care există doar pentru $x \ne 2$. Elementul 2 nu este simetrizabil.
:::

:::rule Compunerea repetată
Pentru o lege asociativă se notează $x^{*n} = x * x * \ldots * x$ ($n$ factori). Pentru $x * y = (x - b)(y - b) + b$ se arată prin inducție că
$$\underbrace{x * x * \ldots * x}_{n} = (x - b)^n + b$$
:::

:::example
Pentru $x * y = (x - 2)(y - 2) + 2$, calculează $1 * 2 * 3 * \ldots * 2026$.
???
2 este „element absorbant”: $x * 2 = (x - 2) \cdot 0 + 2 = 2$ pentru orice $x$. Cum 2 apare în compunere, rezultatul este 2.
:::
