---
summary: Proiecția ortogonală a unui punct și a unui segment pe o dreaptă, teorema înălțimii și teorema catetei în triunghiul dreptunghic.
---

## Proiecții ortogonale

:::def
**Proiecția ortogonală** a unui punct $A$ pe o dreaptă $d$ este piciorul perpendicularei duse din $A$ pe $d$. Dacă $A \in d$, proiecția lui este chiar $A$.
:::

:::def
Proiecția unui segment $[AB]$ pe o dreaptă $d$ este segmentul determinat de proiecțiile capetelor lui (sau un punct, dacă $AB \perp d$).
:::

## Notații în triunghiul dreptunghic

Fie $\triangle ABC$ dreptunghic în $A$ și $D$ piciorul înălțimii din $A$ pe ipotenuza $[BC]$.
- $[BD]$ este proiecția catetei $[AB]$ pe ipotenuză;
- $[DC]$ este proiecția catetei $[AC]$ pe ipotenuză.

:::prop
Înălțimea $[AD]$ împarte triunghiul dreptunghic în două triunghiuri dreptunghice **asemenea** între ele și asemenea cu triunghiul inițial:
$$\triangle DBA \sim \triangle DAC \sim \triangle ABC$$
:::

## Teorema înălțimii

:::prop Teorema înălțimii
Într-un triunghi dreptunghic, lungimea înălțimii corespunzătoare ipotenuzei este **media geometrică** a lungimilor proiecțiilor catetelor pe ipotenuză:
$$AD^2 = BD \cdot DC \qquad AD = \sqrt{BD \cdot DC}$$
:::

:::example
În $\triangle ABC$ dreptunghic în $A$, $AD \perp BC$, $BD = 4$ cm, $DC = 9$ cm. Află $AD$.
???
$AD = \sqrt{4 \cdot 9} = \sqrt{36} = 6$ cm.
:::

## Teorema catetei

:::prop Teorema catetei
Într-un triunghi dreptunghic, lungimea unei catete este **media geometrică** dintre lungimea ipotenuzei și lungimea proiecției acelei catete pe ipotenuză:
$$AB^2 = BD \cdot BC \qquad AC^2 = DC \cdot BC$$
:::

:::example
În $\triangle ABC$ dreptunghic în $A$, $AD \perp BC$, $BD = 4$ cm, $DC = 9$ cm. Află catetele.
???
$BC = 13$ cm. $AB = \sqrt{4 \cdot 13} = 2\sqrt{13}$ cm și $AC = \sqrt{9 \cdot 13} = 3\sqrt{13}$ cm.
:::

:::example
Într-un triunghi dreptunghic, o catetă are 6 cm, iar proiecția ei pe ipotenuză 3,6 cm. Află ipotenuza.
???
$6^2 = 3{,}6 \cdot BC$, deci $BC = \dfrac{36}{3{,}6} = 10$ cm.
:::

## Formula înălțimii

:::rule
În triunghiul dreptunghic, scriind aria în două moduri:
$$AD = \frac{AB \cdot AC}{BC} = \frac{c_1 \cdot c_2}{\text{ipotenuza}}$$
:::

:::example
Catetele unui triunghi dreptunghic au 6 cm și 8 cm, iar ipotenuza 10 cm. Află înălțimea pe ipotenuză.
???
$h = \dfrac{6 \cdot 8}{10} = 4{,}8$ cm.
:::

:::tip
Teorema catetei se demonstrează din $\triangle DBA \sim \triangle ABC$: $\dfrac{BD}{AB} = \dfrac{AB}{BC}$. Teorema înălțimii din $\triangle DBA \sim \triangle DAC$: $\dfrac{BD}{AD} = \dfrac{AD}{DC}$.
:::
