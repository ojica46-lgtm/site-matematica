---
summary: Măsura unghiurilor în grade și radiani, cercul trigonometric, definiția sinusului, cosinusului, tangentei și cotangentei, semnele și valorile remarcabile.
---

## Grade și radiani

:::def
Un **radian** este măsura unui unghi la centru care subîntinde pe cerc un arc de lungime egală cu raza. Unghiul complet are $360° = 2\pi$ radiani.
:::

:::rule
$$\frac{\alpha°}{180°} = \frac{x \text{ rad}}{\pi}$$
:::

| grade | 0° | 30° | 45° | 60° | 90° | 120° | 135° | 150° | 180° | 270° | 360° |
|---|---|---|---|---|---|---|---|---|---|---|---|
| radiani | $0$ | $\frac{\pi}{6}$ | $\frac{\pi}{4}$ | $\frac{\pi}{3}$ | $\frac{\pi}{2}$ | $\frac{2\pi}{3}$ | $\frac{3\pi}{4}$ | $\frac{5\pi}{6}$ | $\pi$ | $\frac{3\pi}{2}$ | $2\pi$ |

:::example
Transformă $210°$ în radiani și $\dfrac{5\pi}{4}$ în grade.
???
$210° = \dfrac{210\pi}{180} = \dfrac{7\pi}{6}$. $\;\dfrac{5\pi}{4} = \dfrac{5 \cdot 180°}{4} = 225°$.
:::

## Cercul trigonometric

:::def
**Cercul trigonometric** este cercul cu centrul în originea reperului și raza 1, pe care sensul pozitiv este cel invers acelor de ceasornic. Pornind din $A(1, 0)$, fiecărui număr real $x$ îi corespunde punctul $M$ de pe cerc obținut parcurgând un arc de lungime $|x|$ în sens pozitiv (pentru $x > 0$) sau negativ (pentru $x < 0$).
:::

:::def
Dacă $M(x_M, y_M)$ este punctul asociat lui $x$:
$$\cos x = x_M, \qquad \sin x = y_M, \qquad \operatorname{tg} x = \frac{\sin x}{\cos x} \;(\cos x \ne 0), \qquad \operatorname{ctg} x = \frac{\cos x}{\sin x} \;(\sin x \ne 0)$$
:::

:::prop
- $-1 \le \sin x \le 1$ și $-1 \le \cos x \le 1$;
- **formula fundamentală**: $\sin^2 x + \cos^2 x = 1$;
- $\sin(x + 2k\pi) = \sin x$, $\cos(x + 2k\pi) = \cos x$, $k \in \mathbb{Z}$.
:::

## Semnele în cele patru cadrane

| | I $\left(0, \frac{\pi}{2}\right)$ | II $\left(\frac{\pi}{2}, \pi\right)$ | III $\left(\pi, \frac{3\pi}{2}\right)$ | IV $\left(\frac{3\pi}{2}, 2\pi\right)$ |
|---|---|---|---|---|
| $\sin$ | + | + | − | − |
| $\cos$ | + | − | − | + |
| $\operatorname{tg}, \operatorname{ctg}$ | + | − | + | − |

## Valori remarcabile

| $x$ | $0$ | $\frac{\pi}{6}$ | $\frac{\pi}{4}$ | $\frac{\pi}{3}$ | $\frac{\pi}{2}$ | $\pi$ | $\frac{3\pi}{2}$ |
|---|---|---|---|---|---|---|---|
| $\sin x$ | $0$ | $\frac{1}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{\sqrt{3}}{2}$ | $1$ | $0$ | $-1$ |
| $\cos x$ | $1$ | $\frac{\sqrt{3}}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{1}{2}$ | $0$ | $-1$ | $0$ |
| $\operatorname{tg} x$ | $0$ | $\frac{\sqrt{3}}{3}$ | $1$ | $\sqrt{3}$ | nu există | $0$ | nu există |

:::example
Știind că $\sin x = \dfrac{3}{5}$ și $x \in \left(\dfrac{\pi}{2}, \pi\right)$, calculează $\cos x$ și $\operatorname{tg} x$.
???
$\cos^2 x = 1 - \dfrac{9}{25} = \dfrac{16}{25}$. În cadranul II cosinusul este negativ, deci $\cos x = -\dfrac{4}{5}$ și $\operatorname{tg} x = -\dfrac{3}{4}$.
:::

## Reducerea la primul cadran

:::rule
$$\sin(\pi - x) = \sin x, \quad \cos(\pi - x) = -\cos x$$
$$\sin(\pi + x) = -\sin x, \quad \cos(\pi + x) = -\cos x$$
$$\sin(2\pi - x) = -\sin x, \quad \cos(2\pi - x) = \cos x$$
$$\sin(-x) = -\sin x, \quad \cos(-x) = \cos x$$
$$\sin\left(\frac{\pi}{2} - x\right) = \cos x, \quad \cos\left(\frac{\pi}{2} - x\right) = \sin x$$
:::

:::example
Calculează $\sin \dfrac{5\pi}{6}$, $\cos \dfrac{4\pi}{3}$ și $\sin\left(-\dfrac{\pi}{4}\right)$.
???
$\sin \dfrac{5\pi}{6} = \sin\left(\pi - \dfrac{\pi}{6}\right) = \sin \dfrac{\pi}{6} = \dfrac{1}{2}$.
$\cos \dfrac{4\pi}{3} = \cos\left(\pi + \dfrac{\pi}{3}\right) = -\cos \dfrac{\pi}{3} = -\dfrac{1}{2}$.
$\sin\left(-\dfrac{\pi}{4}\right) = -\dfrac{\sqrt{2}}{2}$.
:::
