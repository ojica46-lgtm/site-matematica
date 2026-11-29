---
summary: Funcția de gradul al II-lea, forma canonică, vârful parabolei, axa de simetrie, intersecția cu axele, monotonia, extremul și imaginea.
---

## Definiție

:::def
Funcția $f: \mathbb{R} \to \mathbb{R}$, $f(x) = ax^2 + bx + c$, cu $a, b, c \in \mathbb{R}$ și $a \ne 0$, se numește **funcție de gradul al II-lea**. Notăm $\Delta = b^2 - 4ac$ (**discriminantul**).
:::

## Forma canonică

:::rule
$$f(x) = a\left(x + \frac{b}{2a}\right)^2 - \frac{\Delta}{4a}$$
:::

:::tip De unde vine
Dăm factor comun pe $a$ și restrângem pătratul: $ax^2 + bx + c = a\left[\left(x + \dfrac{b}{2a}\right)^2 - \dfrac{b^2 - 4ac}{4a^2}\right]$.
:::

## Graficul: parabola

:::prop
Graficul funcției de gradul al II-lea este o **parabolă** cu:
- **vârful** $V\left(-\dfrac{b}{2a}, -\dfrac{\Delta}{4a}\right)$;
- **axa de simetrie** dreapta $x = -\dfrac{b}{2a}$;
- ramurile în sus dacă $a > 0$ și în jos dacă $a < 0$;
- intersecția cu $Oy$ în $(0, c)$;
- intersecția cu $Ox$ în punctele $(x_1, 0)$ și $(x_2, 0)$, unde $x_1, x_2$ sunt soluțiile reale ale ecuației $f(x) = 0$ (dacă $\Delta \ge 0$).
:::

:::rule Intersecția cu axa Ox
- $\Delta > 0$: parabola taie $Ox$ în două puncte, $x_{1,2} = \dfrac{-b \pm \sqrt{\Delta}}{2a}$;
- $\Delta = 0$: parabola este tangentă la $Ox$ în vârf, $x_1 = x_2 = -\dfrac{b}{2a}$;
- $\Delta < 0$: parabola nu intersectează $Ox$.
:::

## Monotonie, extrem, imagine

:::rule
Pentru $a > 0$: $f$ este strict descrescătoare pe $\left(-\infty, -\dfrac{b}{2a}\right]$ și strict crescătoare pe $\left[-\dfrac{b}{2a}, \infty\right)$. Are **minimul** $-\dfrac{\Delta}{4a}$, iar $\operatorname{Im} f = \left[-\dfrac{\Delta}{4a}, \infty\right)$.

Pentru $a < 0$: $f$ este strict crescătoare pe $\left(-\infty, -\dfrac{b}{2a}\right]$ și strict descrescătoare pe $\left[-\dfrac{b}{2a}, \infty\right)$. Are **maximul** $-\dfrac{\Delta}{4a}$, iar $\operatorname{Im} f = \left(-\infty, -\dfrac{\Delta}{4a}\right]$.
:::

:::example
Fie $f(x) = x^2 - 4x + 3$. Află vârful, intersecțiile cu axele, monotonia și imaginea.
???
$a = 1$, $b = -4$, $c = 3$, $\Delta = 16 - 12 = 4$.
Vârful: $x_V = 2$, $y_V = f(2) = -1$, deci $V(2, -1)$.
Cu $Oy$: $(0, 3)$. Cu $Ox$: $x^2 - 4x + 3 = 0$, $x \in \{1, 3\}$.
$f$ este strict descrescătoare pe $(-\infty, 2]$ și strict crescătoare pe $[2, \infty)$. Minimul este $-1$, iar $\operatorname{Im} f = [-1, \infty)$.
:::

:::tip
Ordonata vârfului se calculează cel mai ușor ca $f\left(-\dfrac{b}{2a}\right)$.
:::

:::example
Dintre toate dreptunghiurile cu perimetrul 20 cm, care are aria cea mai mare?
???
Dacă o latură este $x$, cealaltă este $10 - x$, iar aria este $A(x) = x(10 - x) = -x^2 + 10x$, cu $x \in (0, 10)$. Maximul se atinge în vârf, $x = 5$. Dreptunghiul cu aria maximă este pătratul de latură 5 cm, cu aria 25 $\text{cm}^2$.
:::

## Determinarea funcției

:::example
Află $m$ astfel încât vârful parabolei $f(x) = x^2 - 2mx + 5$ să fie pe dreapta $y = 1$.
???
$y_V = -\dfrac{\Delta}{4a} = -\dfrac{4m^2 - 20}{4} = 5 - m^2$. $\;5 - m^2 = 1 \iff m^2 = 4 \iff m = \pm 2$.
:::
