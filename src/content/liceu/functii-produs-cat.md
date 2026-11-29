---
summary: Funcții obținute prin înmulțirea sau împărțirea unor funcții de gradul I sau II, domeniul de definiție, semnul și inecuații cu produse și câturi.
---

## Operații cu funcții

:::def
Pentru $f, g: D \to \mathbb{R}$ definim:
- suma: $(f + g)(x) = f(x) + g(x)$;
- produsul: $(f \cdot g)(x) = f(x) \cdot g(x)$;
- câtul: $\left(\dfrac{f}{g}\right)(x) = \dfrac{f(x)}{g(x)}$, definit doar pentru $x$ cu $g(x) \ne 0$.
:::

:::example
Fie $f(x) = x - 1$ și $g(x) = x + 3$. Scrie $f \cdot g$ și $\dfrac{f}{g}$ și precizează domeniul maxim al câtului.
???
$(f \cdot g)(x) = (x - 1)(x + 3) = x^2 + 2x - 3$, definită pe $\mathbb{R}$.
$\left(\dfrac{f}{g}\right)(x) = \dfrac{x - 1}{x + 3}$, definită pe $\mathbb{R} \setminus \{-3\}$.
:::

## Domeniul maxim de definiție

:::rule
- Un **numitor** trebuie să fie nenul.
- Sub un **radical de ordin par** expresia trebuie să fie $\ge 0$.
- Domeniul maxim este intersecția tuturor acestor condiții.
:::

:::example
Află domeniul maxim al funcției $f(x) = \dfrac{\sqrt{x + 2}}{x - 3}$.
???
$x + 2 \ge 0 \Rightarrow x \ge -2$ și $x \ne 3$. $\;D = [-2, 3) \cup (3, \infty)$.
:::

## Semnul unui produs sau cât

:::rule Tabelul de semn
1. Aflăm valorile în care se anulează fiecare factor (și numitorul).
2. Le așezăm în ordine crescătoare pe prima linie a tabelului.
3. Completăm semnul fiecărui factor (gradul I: semnul lui $a$ la dreapta rădăcinii; gradul II: semnul lui $a$ în afara rădăcinilor).
4. Pe ultima linie înmulțim semnele. Valorile care anulează numitorul se exclud.
:::

:::example
Rezolvă inecuația $(x - 2)(x^2 - 1) \ge 0$.
???
Rădăcini: $x = 2$ și $x = \pm 1$. Ordonate: $-1, 1, 2$.
Pe $(-\infty, -1)$: $(x - 2) < 0$, $(x^2 - 1) > 0$, produsul este negativ.
Pe $(-1, 1)$: ambii factori negativi, produsul este pozitiv.
Pe $(1, 2)$: $(x - 2) < 0$, $(x^2 - 1) > 0$, produsul este negativ.
Pe $(2, \infty)$: ambii pozitivi, produsul este pozitiv.
$S = [-1, 1] \cup [2, \infty)$.
:::

:::example
Rezolvă inecuația $\dfrac{x^2 - 4x}{x + 1} < 0$.
???
Numărătorul $x(x - 4)$ se anulează în 0 și 4, numitorul în $-1$.
Pe $(-\infty, -1)$: numărător pozitiv, numitor negativ, cât negativ.
Pe $(-1, 0)$: ambii pozitivi, cât pozitiv.
Pe $(0, 4)$: numărător negativ, numitor pozitiv, cât negativ.
Pe $(4, \infty)$: cât pozitiv.
$S = (-\infty, -1) \cup (0, 4)$.
:::

:::note
Nu înmulțim inecuația cu numitorul (semnul lui nu este cunoscut). Aducem totul într-un membru, la același numitor, și studiem semnul câtului.
:::

:::example
Rezolvă inecuația $\dfrac{1}{x} > 1$.
???
$\dfrac{1}{x} - 1 > 0 \iff \dfrac{1 - x}{x} > 0$. Câtul este pozitiv pentru $x \in (0, 1)$. $\;S = (0, 1)$.
:::
