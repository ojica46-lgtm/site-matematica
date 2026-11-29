---
summary: Conul circular drept și trunchiul de con, elementele lor, secțiunea axială, desfășurarea, ariile și volumele.
---

## Conul circular drept

:::def
**Conul circular drept** se obține rotind un triunghi dreptunghic în jurul unei catete. Elemente:
- $R$, raza bazei;
- $h$, înălțimea;
- $G$, generatoarea (segmentul de la vârf la cercul bazei).
:::

:::rule
$$G^2 = R^2 + h^2$$
:::

:::def
**Secțiunea axială** a conului este un **triunghi isoscel** cu baza $2R$, laturile congruente $G$ și înălțimea $h$.
:::

:::rule Arii și volum
$$\mathcal{A}_l = \pi R G \qquad \mathcal{A}_t = \pi R(G + R) \qquad V = \frac{\pi R^2 h}{3}$$
:::

:::example
Un con are raza de 6 cm și înălțimea de 8 cm. Află generatoarea, aria totală și volumul.
???
$G = \sqrt{36 + 64} = 10$ cm.
$\mathcal{A}_t = \pi \cdot 6(10 + 6) = 96\pi\ \text{cm}^2$.
$V = \dfrac{\pi \cdot 36 \cdot 8}{3} = 96\pi\ \text{cm}^3$.
:::

## Desfășurarea conului

:::rule
Suprafața laterală desfășurată este un **sector de disc** cu raza $G$, iar lungimea arcului lui este $2\pi R$. Unghiul sectorului este
$$u = \frac{360^\circ \cdot R}{G}$$
:::

:::example
Află unghiul sectorului obținut prin desfășurarea suprafeței laterale a conului cu $R = 6$ cm și $G = 10$ cm.
???
$u = \dfrac{360^\circ \cdot 6}{10} = 216^\circ$.
:::

## Trunchiul de con

:::def
**Trunchiul de con** se obține secționând un con cu un plan paralel cu baza. Are raza bazei mari $R$, raza bazei mici $r$, înălțimea $h$ și generatoarea $G$. Secțiunea axială este un **trapez isoscel**.
:::

:::rule
$$G^2 = h^2 + (R - r)^2$$
$$\mathcal{A}_l = \pi G(R + r) \qquad \mathcal{A}_t = \pi G(R + r) + \pi R^2 + \pi r^2$$
$$V = \frac{\pi h}{3}(R^2 + r^2 + Rr)$$
:::

:::example
Un trunchi de con are razele de 7 cm și 4 cm și înălțimea de 4 cm. Află generatoarea și volumul.
???
$G = \sqrt{16 + 9} = 5$ cm.
$V = \dfrac{4\pi}{3}(49 + 16 + 28) = \dfrac{4\pi \cdot 93}{3} = 124\pi\ \text{cm}^3$.
:::
