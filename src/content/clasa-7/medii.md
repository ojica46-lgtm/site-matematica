---
summary: Media aritmetică, media aritmetică ponderată și media geometrică a unor numere reale pozitive, cu proprietăți și aplicații.
---

## Media aritmetică

:::def
**Media aritmetică** a numerelor $a_1, a_2, \ldots, a_n$ este
$$m_a = \frac{a_1 + a_2 + \ldots + a_n}{n}$$
:::

:::example
Media aritmetică a numerelor $\sqrt{8}$ și $\sqrt{18}$ este $\dfrac{2\sqrt{2} + 3\sqrt{2}}{2} = \dfrac{5\sqrt{2}}{2}$.
:::

## Media aritmetică ponderată

Când valorile nu au aceeași importanță (aceeași „greutate”), folosim media ponderată.

:::def
**Media aritmetică ponderată** a numerelor $a_1, a_2, \ldots, a_n$ cu **ponderile** pozitive $p_1, p_2, \ldots, p_n$ este
$$m_p = \frac{a_1 p_1 + a_2 p_2 + \ldots + a_n p_n}{p_1 + p_2 + \ldots + p_n}$$
:::

:::example
Un elev are la matematică notele 7, 9, 9, 10, 10, 10. Calculează media lui folosind media ponderată.
???
Valorile 7, 9, 10 au ponderile 1, 2, 3.
$m_p = \dfrac{7 \cdot 1 + 9 \cdot 2 + 10 \cdot 3}{1 + 2 + 3} = \dfrac{7 + 18 + 30}{6} = \dfrac{55}{6} \approx 9{,}17$.
:::

:::example
Se amestecă 3 kg de cafea de 40 lei/kg cu 2 kg de cafea de 50 lei/kg. Cât costă un kilogram de amestec?
???
$\dfrac{3 \cdot 40 + 2 \cdot 50}{3 + 2} = \dfrac{220}{5} = 44$ lei/kg.
:::

:::note
Media aritmetică simplă este o medie ponderată în care toate ponderile sunt egale.
:::

## Media geometrică

:::def
**Media geometrică** (proporțională) a două numere reale **pozitive** $a$ și $b$ este
$$m_g = \sqrt{a \cdot b}$$
:::

:::example
Media geometrică a numerelor 4 și 9 este $\sqrt{36} = 6$. Media geometrică a numerelor 2 și 6 este $\sqrt{12} = 2\sqrt{3}$.
:::

:::example
Calculează media geometrică a numerelor $a = 3 - \sqrt{5}$ și $b = 3 + \sqrt{5}$.
???
$a \cdot b = 9 - 3\sqrt{5} + 3\sqrt{5} - 5 = 4$, deci $m_g = \sqrt{4} = 2$.
:::

## Relația dintre medii

:::prop
Pentru orice numere reale pozitive $a$ și $b$:
$$\sqrt{ab} \le \frac{a + b}{2}$$
Egalitatea are loc doar dacă $a = b$.
:::

:::example
Pentru 4 și 9: $m_g = 6$ și $m_a = 6{,}5$. Într-adevăr, $6 \le 6{,}5$.
:::

:::tip
Media geometrică apare des în geometrie: înălțimea unui triunghi dreptunghic este media geometrică a proiecțiilor catetelor pe ipotenuză (o vei învăța la relațiile metrice).
:::
