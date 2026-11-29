---
summary: Proprietățile relației de egalitate, ecuații echivalente și rezolvarea ecuațiilor de forma ax + b = 0 în mulțimea numerelor reale.
---

## Proprietățile egalității

:::prop
Pentru orice numere reale $a, b, c$:
- dacă $a = b$, atunci $a + c = b + c$ și $a - c = b - c$;
- dacă $a = b$, atunci $a \cdot c = b \cdot c$;
- dacă $a = b$ și $c \ne 0$, atunci $\dfrac{a}{c} = \dfrac{b}{c}$.
:::

:::def
Două ecuații se numesc **echivalente** dacă au aceeași mulțime de soluții. Transformările de mai sus (cu $c \ne 0$ la înmulțire) duc la ecuații echivalente.
:::

## Ecuația ax + b = 0

:::rule
Ecuația $ax + b = 0$, cu $a, b \in \mathbb{R}$:
- dacă $a \ne 0$: are soluția unică $x = -\dfrac{b}{a}$;
- dacă $a = 0$ și $b = 0$: orice număr real este soluție ($0 \cdot x = 0$); $\;S = \mathbb{R}$;
- dacă $a = 0$ și $b \ne 0$: nu are soluții ($0 \cdot x = -b \ne 0$); $\;S = \varnothing$.
:::

:::example
Rezolvă în $\mathbb{R}$: $\sqrt{2}x - 4 = 0$.
???
$\sqrt{2}x = 4$, deci $x = \dfrac{4}{\sqrt{2}} = \dfrac{4\sqrt{2}}{2} = 2\sqrt{2}$.
:::

:::example
Rezolvă în $\mathbb{R}$: $3(x - 2) - 2(x + 1) = x - 8$.
???
$3x - 6 - 2x - 2 = x - 8$, deci $x - 8 = x - 8$, adică $0 \cdot x = 0$.
Orice număr real este soluție: $S = \mathbb{R}$.
:::

:::example
Rezolvă în $\mathbb{R}$: $2(x + 3) = 2x + 1$.
???
$2x + 6 = 2x + 1$, deci $0 \cdot x = -5$, imposibil. $\;S = \varnothing$.
:::

## Ecuații cu radicali în coeficienți

:::example
Rezolvă în $\mathbb{R}$: $x\sqrt{3} + 2 = x + 2\sqrt{3}$.
???
$x\sqrt{3} - x = 2\sqrt{3} - 2$, deci $x(\sqrt{3} - 1) = 2(\sqrt{3} - 1)$.
Cum $\sqrt{3} - 1 \ne 0$, împărțim: $x = 2$.
:::

## Ecuații cu fracții

:::example
Rezolvă în $\mathbb{R}$: $\dfrac{2x - 1}{3} - \dfrac{x + 2}{4} = \dfrac{1}{2}$.
???
Înmulțim cu 12: $4(2x - 1) - 3(x + 2) = 6$.
$8x - 4 - 3x - 6 = 6$, deci $5x = 16$ și $x = \dfrac{16}{5} = 3{,}2$.
:::

## Ecuații în mulțimi date

:::note
Dacă ecuația se rezolvă într-o mulțime dată (de exemplu $\mathbb{N}$ sau $\mathbb{Z}$), păstrăm doar soluțiile care aparțin acelei mulțimi.
:::

:::example
Rezolvă în $\mathbb{N}$: $5x + 3 = 2x + 10$.
???
$3x = 7$, deci $x = \dfrac{7}{3} \notin \mathbb{N}$. $\;S = \varnothing$.
În $\mathbb{R}$ (sau în $\mathbb{Q}$) soluția ar fi $\dfrac{7}{3}$.
:::
