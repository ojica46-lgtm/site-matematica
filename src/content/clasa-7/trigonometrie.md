---
summary: Sinusul, cosinusul, tangenta și cotangenta unui unghi ascuțit într-un triunghi dreptunghic, valorile pentru 30, 45 și 60 de grade și relații între ele.
---

## Definiții

Fie $\triangle ABC$ dreptunghic în $A$ și unghiul ascuțit $\sphericalangle B$. Față de unghiul $B$: cateta $[AC]$ este **opusă**, cateta $[AB]$ este **alăturată**, iar $[BC]$ este ipotenuza.

:::def
$$\sin B = \frac{\text{cateta opusă}}{\text{ipotenuza}} = \frac{AC}{BC} \qquad \cos B = \frac{\text{cateta alăturată}}{\text{ipotenuza}} = \frac{AB}{BC}$$
$$\text{tg}\, B = \frac{\text{cateta opusă}}{\text{cateta alăturată}} = \frac{AC}{AB} \qquad \text{ctg}\, B = \frac{\text{cateta alăturată}}{\text{cateta opusă}} = \frac{AB}{AC}$$
:::

:::note
Valorile acestor rapoarte depind **doar de măsura unghiului**, nu de mărimea triunghiului (triunghiurile dreptunghice cu același unghi ascuțit sunt asemenea).
:::

:::example
În $\triangle ABC$ dreptunghic în $A$, $AB = 3$, $AC = 4$, $BC = 5$. Calculează funcțiile trigonometrice ale unghiului $B$.
???
$\sin B = \dfrac{4}{5}$, $\;\cos B = \dfrac{3}{5}$, $\;\text{tg}\, B = \dfrac{4}{3}$, $\;\text{ctg}\, B = \dfrac{3}{4}$.
:::

## Proprietăți

:::prop
Pentru orice unghi ascuțit $x$:
- $0 < \sin x < 1$ și $0 < \cos x < 1$;
- $\sin^2 x + \cos^2 x = 1$ (din teorema lui Pitagora);
- $\text{tg}\, x = \dfrac{\sin x}{\cos x}$ și $\text{ctg}\, x = \dfrac{\cos x}{\sin x} = \dfrac{1}{\text{tg}\, x}$.
:::

:::prop Unghiuri complementare
Dacă $B$ și $C$ sunt unghiurile ascuțite ale unui triunghi dreptunghic ($B + C = 90^\circ$), atunci
$$\sin B = \cos C \qquad \cos B = \sin C \qquad \text{tg}\, B = \text{ctg}\, C$$
:::

## Valori de reținut

:::rule
| $x$ | $30^\circ$ | $45^\circ$ | $60^\circ$ |
|---|---|---|---|
| $\sin x$ | $\dfrac{1}{2}$ | $\dfrac{\sqrt{2}}{2}$ | $\dfrac{\sqrt{3}}{2}$ |
| $\cos x$ | $\dfrac{\sqrt{3}}{2}$ | $\dfrac{\sqrt{2}}{2}$ | $\dfrac{1}{2}$ |
| $\text{tg}\, x$ | $\dfrac{\sqrt{3}}{3}$ | $1$ | $\sqrt{3}$ |
| $\text{ctg}\, x$ | $\sqrt{3}$ | $1$ | $\dfrac{\sqrt{3}}{3}$ |
:::

:::tip Cum le reconstruiești
- Pentru $45^\circ$: jumătate de pătrat cu latura 1 (catete 1 și 1, ipotenuză $\sqrt{2}$).
- Pentru $30^\circ$ și $60^\circ$: jumătate de triunghi echilateral cu latura 2 (catete 1 și $\sqrt{3}$, ipotenuză 2).
:::

:::example
Calculează $\sin 30^\circ + \cos 60^\circ - \text{tg}\, 45^\circ$.
???
$\dfrac{1}{2} + \dfrac{1}{2} - 1 = 0$.
:::

:::example
Știind că $x$ este ascuțit și $\sin x = \dfrac{5}{13}$, calculează $\cos x$ și $\text{tg}\, x$.
???
$\cos^2 x = 1 - \dfrac{25}{169} = \dfrac{144}{169}$, deci $\cos x = \dfrac{12}{13}$ (pozitiv, unghi ascuțit).
$\text{tg}\, x = \dfrac{5/13}{12/13} = \dfrac{5}{12}$.
:::
