---
summary: Funcțiile trigonometrice inverse arcsin, arccos, arctg, ecuațiile trigonometrice fundamentale și metode de rezolvare a ecuațiilor trigonometrice.
---

## Funcțiile trigonometrice inverse

:::def
- $\arcsin: [-1, 1] \to \left[-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right]$, $\;\arcsin a$ este unghiul din $\left[-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right]$ al cărui sinus este $a$.
- $\arccos: [-1, 1] \to [0, \pi]$, $\;\arccos a$ este unghiul din $[0, \pi]$ al cărui cosinus este $a$.
- $\operatorname{arctg}: \mathbb{R} \to \left(-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right)$, $\;\operatorname{arctg} a$ este unghiul din $\left(-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right)$ a cărui tangentă este $a$.
- $\operatorname{arcctg}: \mathbb{R} \to (0, \pi)$, $\;\operatorname{arcctg} a$ este unghiul din $(0, \pi)$ a cărui cotangentă este $a$.
:::

:::example
$\arcsin \dfrac{1}{2} = \dfrac{\pi}{6}$, $\;\arccos\left(-\dfrac{1}{2}\right) = \dfrac{2\pi}{3}$, $\;\operatorname{arctg} 1 = \dfrac{\pi}{4}$, $\;\arcsin(-1) = -\dfrac{\pi}{2}$.
:::

:::prop
$\arcsin(-a) = -\arcsin a$, $\;\arccos(-a) = \pi - \arccos a$, $\;\operatorname{arctg}(-a) = -\operatorname{arctg} a$, $\;\arcsin a + \arccos a = \dfrac{\pi}{2}$.
:::

## Ecuațiile fundamentale

:::rule
- $\sin x = a$, $a \in [-1, 1]$: $\;x \in \{(-1)^k \arcsin a + k\pi \mid k \in \mathbb{Z}\}$;
- $\cos x = a$, $a \in [-1, 1]$: $\;x \in \{\pm \arccos a + 2k\pi \mid k \in \mathbb{Z}\}$;
- $\operatorname{tg} x = a$, $a \in \mathbb{R}$: $\;x \in \{\operatorname{arctg} a + k\pi \mid k \in \mathbb{Z}\}$;
- $\operatorname{ctg} x = a$, $a \in \mathbb{R}$: $\;x \in \{\operatorname{arcctg} a + k\pi \mid k \in \mathbb{Z}\}$.

Dacă $\left|a\right| > 1$, ecuațiile $\sin x = a$ și $\cos x = a$ nu au soluții.
:::

:::example
Rezolvă ecuația $\sin x = \dfrac{\sqrt{2}}{2}$.
???
$x \in \left\{(-1)^k \dfrac{\pi}{4} + k\pi \mid k \in \mathbb{Z}\right\}$. În $[0, 2\pi)$ soluțiile sunt $\dfrac{\pi}{4}$ și $\dfrac{3\pi}{4}$.
:::

:::example
Rezolvă ecuația $2\cos x + 1 = 0$ în intervalul $[0, 2\pi)$.
???
$\cos x = -\dfrac{1}{2}$, deci $x = \pm \dfrac{2\pi}{3} + 2k\pi$. În $[0, 2\pi)$: $x \in \left\{\dfrac{2\pi}{3}, \dfrac{4\pi}{3}\right\}$.
:::

## Ecuații de tipul sin f(x) = sin g(x)

:::rule
$$\sin u = \sin v \iff u = v + 2k\pi \;\text{ sau }\; u = \pi - v + 2k\pi$$
$$\cos u = \cos v \iff u = \pm v + 2k\pi$$
$$\operatorname{tg} u = \operatorname{tg} v \iff u = v + k\pi$$
:::

:::example
Rezolvă ecuația $\sin 3x = \sin x$.
???
$3x = x + 2k\pi \Rightarrow x = k\pi$, sau $3x = \pi - x + 2k\pi \Rightarrow x = \dfrac{\pi}{4} + \dfrac{k\pi}{2}$, $k \in \mathbb{Z}$.
:::

## Metode de rezolvare

:::rule Ecuații care se reduc la ecuații de gradul al II-lea
Se folosește $\sin^2 x + \cos^2 x = 1$ pentru a scrie totul cu o singură funcție, apoi se notează $t = \sin x$ (sau $\cos x$), cu $t \in [-1, 1]$.
:::

:::example
Rezolvă ecuația $2\sin^2 x - 3\sin x + 1 = 0$.
???
$t = \sin x$: $2t^2 - 3t + 1 = 0$, $t \in \left\{1, \dfrac{1}{2}\right\}$.
$\sin x = 1 \Rightarrow x = \dfrac{\pi}{2} + 2k\pi$. $\;\sin x = \dfrac{1}{2} \Rightarrow x = (-1)^k \dfrac{\pi}{6} + k\pi$.
:::

:::rule Ecuații omogene
Ecuația $a \sin^2 x + b \sin x \cos x + c \cos^2 x = 0$ se împarte la $\cos^2 x$ (după ce se verifică separat cazul $\cos x = 0$) și devine o ecuație de gradul al II-lea în $\operatorname{tg} x$.
:::

:::rule Ecuații liniare în sin și cos
Ecuația $a \sin x + b \cos x = c$ se împarte la $\sqrt{a^2 + b^2}$ și se scrie sub forma $\sin(x + \varphi) = \dfrac{c}{\sqrt{a^2 + b^2}}$. Are soluții dacă și numai dacă $c^2 \le a^2 + b^2$.
:::

:::example
Rezolvă ecuația $\sin x + \sqrt{3} \cos x = 1$.
???
Împărțim la 2: $\dfrac{1}{2}\sin x + \dfrac{\sqrt{3}}{2}\cos x = \dfrac{1}{2}$, adică $\sin\left(x + \dfrac{\pi}{3}\right) = \dfrac{1}{2}$.
$x + \dfrac{\pi}{3} = (-1)^k \dfrac{\pi}{6} + k\pi$, deci $x = (-1)^k \dfrac{\pi}{6} - \dfrac{\pi}{3} + k\pi$, $k \in \mathbb{Z}$.
:::
