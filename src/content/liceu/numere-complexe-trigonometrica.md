---
summary: Forma trigonometrică a numerelor complexe, argumentul, înmulțirea și împărțirea, formula lui Moivre, rădăcinile de ordin n ale unui număr complex.
---

## Forma trigonometrică

:::def
Orice număr complex nenul $z = a + bi$ se poate scrie
$$z = r(\cos t + i \sin t), \qquad r = \left|z\right| = \sqrt{a^2 + b^2}, \quad t \in [0, 2\pi)$$
unde $\cos t = \dfrac{a}{r}$ și $\sin t = \dfrac{b}{r}$. Numărul $t$ se numește **argumentul redus** al lui $z$ ($\arg z$).
:::

:::tip Cum aflăm argumentul
Plasăm imaginea $M(a, b)$ în cadranul potrivit și folosim $\operatorname{tg} t = \dfrac{b}{a}$ (pentru $a \ne 0$), alegând unghiul din acel cadran.
:::

:::example
Scrie în formă trigonometrică $z = 1 + i$ și $w = -1 + i\sqrt{3}$.
???
$\left|z\right| = \sqrt{2}$, imaginea este în cadranul I, $\operatorname{tg} t = 1$, deci $t = \dfrac{\pi}{4}$: $z = \sqrt{2}\left(\cos \dfrac{\pi}{4} + i \sin \dfrac{\pi}{4}\right)$.
$\left|w\right| = 2$, $\cos t = -\dfrac{1}{2}$, $\sin t = \dfrac{\sqrt{3}}{2}$, deci $t = \dfrac{2\pi}{3}$: $w = 2\left(\cos \dfrac{2\pi}{3} + i \sin \dfrac{2\pi}{3}\right)$.
:::

## Înmulțirea și împărțirea

:::rule
Pentru $z_1 = r_1(\cos t_1 + i \sin t_1)$ și $z_2 = r_2(\cos t_2 + i \sin t_2)$:
$$z_1 z_2 = r_1 r_2 \big(\cos(t_1 + t_2) + i \sin(t_1 + t_2)\big)$$
$$\frac{z_1}{z_2} = \frac{r_1}{r_2} \big(\cos(t_1 - t_2) + i \sin(t_1 - t_2)\big)$$
La înmulțire modulele se înmulțesc și argumentele se adună.
:::

## Formula lui Moivre

:::rule
$$\big(r(\cos t + i \sin t)\big)^n = r^n (\cos nt + i \sin nt), \quad n \in \mathbb{N}$$
:::

:::example
Calculează $(1 + i)^{10}$.
???
$(1 + i)^{10} = \left(\sqrt{2}\right)^{10}\left(\cos \dfrac{10\pi}{4} + i \sin \dfrac{10\pi}{4}\right) = 32\left(\cos \dfrac{\pi}{2} + i \sin \dfrac{\pi}{2}\right) = 32i$.
:::

## Rădăcinile de ordin n

:::rule
Numărul $z = r(\cos t + i \sin t) \ne 0$ are exact $n$ rădăcini de ordin $n$:
$$z_k = \sqrt[n]{r}\left(\cos \frac{t + 2k\pi}{n} + i \sin \frac{t + 2k\pi}{n}\right), \quad k = 0, 1, \ldots, n - 1$$
Imaginile lor sunt vârfurile unui poligon regulat cu $n$ laturi, înscris în cercul de rază $\sqrt[n]{r}$.
:::

:::example
Rezolvă în $\mathbb{C}$ ecuația $z^3 = 8$.
???
$8 = 8(\cos 0 + i \sin 0)$. $\;z_k = 2\left(\cos \dfrac{2k\pi}{3} + i \sin \dfrac{2k\pi}{3}\right)$, $k \in \{0, 1, 2\}$:
$z_0 = 2$, $\;z_1 = -1 + i\sqrt{3}$, $\;z_2 = -1 - i\sqrt{3}$.
:::

:::rule Rădăcinile cubice ale unității
Soluțiile ecuației $z^3 = 1$ sunt $1$, $\varepsilon$ și $\varepsilon^2$, unde $\varepsilon = -\dfrac{1}{2} + i\dfrac{\sqrt{3}}{2}$. Ele verifică $\varepsilon^3 = 1$ și $1 + \varepsilon + \varepsilon^2 = 0$.
:::

:::example
Calculează $\varepsilon^{2026} + \varepsilon^{2027}$, unde $\varepsilon^2 + \varepsilon + 1 = 0$.
???
$2026 = 3 \cdot 675 + 1$, deci $\varepsilon^{2026} = \varepsilon$ și $\varepsilon^{2027} = \varepsilon^2$. Suma este $\varepsilon + \varepsilon^2 = -1$.
:::
