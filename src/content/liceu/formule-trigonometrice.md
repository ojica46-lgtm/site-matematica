---
summary: Formulele trigonometrice pentru suma și diferența argumentelor, unghiul dublu, unghiul pe jumătate și transformarea sumelor în produse.
---

## Suma și diferența argumentelor

:::rule
$$\sin(a + b) = \sin a \cos b + \cos a \sin b, \qquad \sin(a - b) = \sin a \cos b - \cos a \sin b$$
$$\cos(a + b) = \cos a \cos b - \sin a \sin b, \qquad \cos(a - b) = \cos a \cos b + \sin a \sin b$$
$$\operatorname{tg}(a + b) = \frac{\operatorname{tg} a + \operatorname{tg} b}{1 - \operatorname{tg} a \operatorname{tg} b}, \qquad \operatorname{tg}(a - b) = \frac{\operatorname{tg} a - \operatorname{tg} b}{1 + \operatorname{tg} a \operatorname{tg} b}$$
:::

:::example
Calculează $\sin 75°$ și $\cos 15°$.
???
$\sin 75° = \sin(45° + 30°) = \dfrac{\sqrt{2}}{2} \cdot \dfrac{\sqrt{3}}{2} + \dfrac{\sqrt{2}}{2} \cdot \dfrac{1}{2} = \dfrac{\sqrt{6} + \sqrt{2}}{4}$.
$\cos 15° = \cos(45° - 30°) = \dfrac{\sqrt{2}}{2} \cdot \dfrac{\sqrt{3}}{2} + \dfrac{\sqrt{2}}{2} \cdot \dfrac{1}{2} = \dfrac{\sqrt{6} + \sqrt{2}}{4}$ (normal, pentru că $75° + 15° = 90°$).
:::

## Unghiul dublu

:::rule
$$\sin 2a = 2 \sin a \cos a$$
$$\cos 2a = \cos^2 a - \sin^2 a = 2\cos^2 a - 1 = 1 - 2\sin^2 a$$
$$\operatorname{tg} 2a = \frac{2 \operatorname{tg} a}{1 - \operatorname{tg}^2 a}$$
:::

:::example
Știind că $\sin a = \dfrac{4}{5}$ și $a \in \left(0, \dfrac{\pi}{2}\right)$, calculează $\sin 2a$ și $\cos 2a$.
???
$\cos a = \dfrac{3}{5}$. $\;\sin 2a = 2 \cdot \dfrac{4}{5} \cdot \dfrac{3}{5} = \dfrac{24}{25}$. $\;\cos 2a = 1 - 2 \cdot \dfrac{16}{25} = -\dfrac{7}{25}$.
:::

## Unghiul pe jumătate

:::rule
$$\sin^2 \frac{a}{2} = \frac{1 - \cos a}{2}, \qquad \cos^2 \frac{a}{2} = \frac{1 + \cos a}{2}$$
Semnul lui $\sin \frac{a}{2}$ și $\cos \frac{a}{2}$ se alege după cadranul în care se află $\frac{a}{2}$.
:::

:::rule Exprimarea prin tangenta unghiului pe jumătate
Pentru $t = \operatorname{tg} \dfrac{a}{2}$:
$$\sin a = \frac{2t}{1 + t^2}, \qquad \cos a = \frac{1 - t^2}{1 + t^2}$$
:::

## Transformarea sumelor în produse

:::rule
$$\sin p + \sin q = 2 \sin \frac{p + q}{2} \cos \frac{p - q}{2}, \qquad \sin p - \sin q = 2 \sin \frac{p - q}{2} \cos \frac{p + q}{2}$$
$$\cos p + \cos q = 2 \cos \frac{p + q}{2} \cos \frac{p - q}{2}, \qquad \cos p - \cos q = -2 \sin \frac{p + q}{2} \sin \frac{p - q}{2}$$
:::

:::rule Transformarea produselor în sume
$$\sin a \cos b = \frac{\sin(a + b) + \sin(a - b)}{2}, \quad \cos a \cos b = \frac{\cos(a + b) + \cos(a - b)}{2}, \quad \sin a \sin b = \frac{\cos(a - b) - \cos(a + b)}{2}$$
:::

:::example
Calculează $\sin 75° + \sin 15°$.
???
$2 \sin 45° \cos 30° = 2 \cdot \dfrac{\sqrt{2}}{2} \cdot \dfrac{\sqrt{3}}{2} = \dfrac{\sqrt{6}}{2}$.
:::

:::example
Arată că $\dfrac{\sin 2x}{1 + \cos 2x} = \operatorname{tg} x$ (unde expresiile au sens).
???
$\dfrac{2 \sin x \cos x}{1 + 2\cos^2 x - 1} = \dfrac{2 \sin x \cos x}{2 \cos^2 x} = \dfrac{\sin x}{\cos x} = \operatorname{tg} x$.
:::
