---
summary: Funcțiile sinus, cosinus, tangentă și cotangentă, domenii, imagini, periodicitate, paritate, monotonie și graficele lor.
---

## Funcția sinus

:::prop
$\sin: \mathbb{R} \to [-1, 1]$.
- este **periodică** cu perioada principală $2\pi$;
- este **impară**: $\sin(-x) = -\sin x$;
- se anulează în $x = k\pi$, $k \in \mathbb{Z}$;
- este strict crescătoare pe $\left[-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right]$ și strict descrescătoare pe $\left[\dfrac{\pi}{2}, \dfrac{3\pi}{2}\right]$;
- maximul 1 se atinge în $\dfrac{\pi}{2} + 2k\pi$, minimul $-1$ în $-\dfrac{\pi}{2} + 2k\pi$.
:::

## Funcția cosinus

:::prop
$\cos: \mathbb{R} \to [-1, 1]$.
- este periodică cu perioada principală $2\pi$;
- este **pară**: $\cos(-x) = \cos x$;
- se anulează în $x = \dfrac{\pi}{2} + k\pi$, $k \in \mathbb{Z}$;
- este strict descrescătoare pe $[0, \pi]$ și strict crescătoare pe $[\pi, 2\pi]$;
- maximul 1 se atinge în $2k\pi$, minimul $-1$ în $\pi + 2k\pi$.
:::

:::note
Graficul cosinusului este graficul sinusului deplasat cu $\dfrac{\pi}{2}$ la stânga, pentru că $\cos x = \sin\left(x + \dfrac{\pi}{2}\right)$. Ambele grafice sunt „sinusoide”.
:::

## Funcțiile tangentă și cotangentă

:::prop
$\operatorname{tg}: \mathbb{R} \setminus \left\{\dfrac{\pi}{2} + k\pi \mid k \in \mathbb{Z}\right\} \to \mathbb{R}$
- este periodică cu perioada principală $\pi$;
- este impară;
- este strict crescătoare pe fiecare interval $\left(-\dfrac{\pi}{2} + k\pi, \dfrac{\pi}{2} + k\pi\right)$.
:::

:::prop
$\operatorname{ctg}: \mathbb{R} \setminus \{k\pi \mid k \in \mathbb{Z}\} \to \mathbb{R}$
- este periodică cu perioada principală $\pi$;
- este impară;
- este strict descrescătoare pe fiecare interval $(k\pi, \pi + k\pi)$.
:::

## Perioada funcțiilor de forma sin(ax + b)

:::rule
Dacă $a \ne 0$, funcțiile $\sin(ax + b)$ și $\cos(ax + b)$ au perioada principală $\dfrac{2\pi}{|a|}$, iar $\operatorname{tg}(ax + b)$ are perioada principală $\dfrac{\pi}{|a|}$.
:::

:::example
Află perioada principală și imaginea funcției $f(x) = 3 \sin 2x - 1$.
???
Perioada: $\dfrac{2\pi}{2} = \pi$. Din $-1 \le \sin 2x \le 1$ rezultă $-4 \le 3 \sin 2x - 1 \le 2$, deci $\operatorname{Im} f = [-4, 2]$.
:::

## Comparări și inegalități

:::example
Compară $\sin 1$ și $\sin 2$ (argumentele în radiani).
???
$\sin 2 = \sin(\pi - 2)$, iar $\pi - 2 \approx 1{,}14$. Atât $1$, cât și $\pi - 2$ sunt în $\left(0, \dfrac{\pi}{2}\right)$, unde sinusul este strict crescător. Cum $1 < \pi - 2$, avem $\sin 1 < \sin 2$.
:::

:::example
Află valoarea maximă a expresiei $E(x) = \sin x + \cos x$.
???
$\sin x + \cos x = \sqrt{2}\left(\dfrac{\sqrt{2}}{2}\sin x + \dfrac{\sqrt{2}}{2}\cos x\right) = \sqrt{2} \sin\left(x + \dfrac{\pi}{4}\right)$. Maximul este $\sqrt{2}$, atins pentru $x = \dfrac{\pi}{4} + 2k\pi$.
:::

:::tip
Expresia $a \sin x + b \cos x$ are valorile în intervalul $\left[-\sqrt{a^2 + b^2}, \sqrt{a^2 + b^2}\right]$.
:::
