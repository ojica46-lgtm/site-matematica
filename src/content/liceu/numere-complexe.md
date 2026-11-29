---
summary: Numere complexe în formă algebrică, operații, conjugatul, modulul, puterile lui i, rezolvarea în C a ecuației de gradul al II-lea și interpretarea geometrică.
---

## Forma algebrică

:::def
Mulțimea numerelor complexe este $\mathbb{C} = \{a + bi \mid a, b \in \mathbb{R}\}$, unde $i^2 = -1$. Pentru $z = a + bi$: $a = \operatorname{Re} z$ este **partea reală**, iar $b = \operatorname{Im} z$ este **partea imaginară**.
:::

:::note
Dacă $b = 0$, $z$ este real, deci $\mathbb{R} \subset \mathbb{C}$. Dacă $a = 0$ și $b \ne 0$, $z$ se numește **pur imaginar**. Două numere complexe sunt egale dacă au părțile reale egale și părțile imaginare egale.
:::

## Operații

:::rule
$$(a + bi) + (c + di) = (a + c) + (b + d)i$$
$$(a + bi)(c + di) = (ac - bd) + (ad + bc)i$$
$$\frac{a + bi}{c + di} = \frac{(a + bi)(c - di)}{c^2 + d^2}$$
:::

:::example
Calculează $(2 + 3i)(1 - i)$ și $\dfrac{3 + i}{1 + i}$.
???
$(2 + 3i)(1 - i) = 2 - 2i + 3i - 3i^2 = 5 + i$.
$\dfrac{3 + i}{1 + i} = \dfrac{(3 + i)(1 - i)}{1 + 1} = \dfrac{3 - 3i + i + 1}{2} = 2 - i$.
:::

## Puterile lui i

:::rule
$$i^1 = i, \quad i^2 = -1, \quad i^3 = -i, \quad i^4 = 1$$
În general, $i^{4k} = 1$, $i^{4k + 1} = i$, $i^{4k + 2} = -1$, $i^{4k + 3} = -i$.
:::

:::example
Calculează $i^{2026}$ și $i + i^2 + i^3 + \ldots + i^{100}$.
???
$2026 = 4 \cdot 506 + 2$, deci $i^{2026} = -1$.
Oricare patru puteri consecutive au suma $i - 1 - i + 1 = 0$, iar 100 este multiplu de 4, deci suma este 0.
:::

## Conjugatul și modulul

:::def
Conjugatul lui $z = a + bi$ este $\bar{z} = a - bi$. Modulul lui $z$ este $\left|z\right| = \sqrt{a^2 + b^2}$.
:::

:::prop
$z \cdot \bar{z} = \left|z\right|^2 = a^2 + b^2$, $\;\overline{z_1 + z_2} = \bar{z_1} + \bar{z_2}$, $\;\overline{z_1 z_2} = \bar{z_1} \cdot \bar{z_2}$, $\;\left|z_1 z_2\right| = \left|z_1\right| \left|z_2\right|$, $\;z \in \mathbb{R} \iff z = \bar{z}$.
:::

:::example
Află $z \in \mathbb{C}$ astfel încât $2z + \bar{z} = 6 - 2i$.
???
Fie $z = a + bi$. $\;2a + 2bi + a - bi = 3a + bi = 6 - 2i$, deci $a = 2$, $b = -2$ și $z = 2 - 2i$.
:::

## Ecuația de gradul al II-lea în C

:::rule
Ecuația $ax^2 + bx + c = 0$, cu $a, b, c \in \mathbb{R}$, $a \ne 0$ și $\Delta < 0$, are soluțiile complexe conjugate
$$x_{1,2} = \frac{-b \pm i\sqrt{-\Delta}}{2a}$$
Relațiile lui Viète rămân valabile.
:::

:::example
Rezolvă în $\mathbb{C}$ ecuația $x^2 - 2x + 5 = 0$.
???
$\Delta = 4 - 20 = -16$, $\sqrt{-\Delta} = 4$. $\;x_{1,2} = \dfrac{2 \pm 4i}{2} = 1 \pm 2i$.
:::

## Interpretarea geometrică

:::def
Numărului $z = a + bi$ îi corespunde punctul $M(a, b)$ în plan, numit **imaginea** lui $z$; $z$ se numește **afixul** lui $M$. Modulul $\left|z\right|$ este distanța $OM$, iar $\left|z_1 - z_2\right|$ este distanța dintre imaginile lui $z_1$ și $z_2$.
:::

:::example
Ce mulțime descriu imaginile numerelor $z$ cu $\left|z - 2i\right| = 3$?
???
Punctele aflate la distanța 3 de punctul $(0, 2)$, adică cercul cu centrul $(0, 2)$ și raza 3.
:::
