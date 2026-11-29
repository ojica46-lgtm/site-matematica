---
summary: Aplicații ale trigonometriei în geometrie, teorema sinusurilor, teorema cosinusului, rezolvarea triunghiurilor oarecare și formule pentru arie.
---

## Teorema sinusurilor

:::rule
În orice triunghi $ABC$, cu laturile $a = BC$, $b = CA$, $c = AB$ și raza cercului circumscris $R$:
$$\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R$$
:::

:::example
În triunghiul $ABC$, $A = 45°$, $B = 60°$ și $a = 4$. Află $b$ și raza cercului circumscris.
???
$2R = \dfrac{a}{\sin A} = \dfrac{4}{\frac{\sqrt{2}}{2}} = 4\sqrt{2}$, deci $R = 2\sqrt{2}$.
$b = 2R \sin B = 4\sqrt{2} \cdot \dfrac{\sqrt{3}}{2} = 2\sqrt{6}$.
:::

## Teorema cosinusului

:::rule
$$a^2 = b^2 + c^2 - 2bc \cos A$$
și analog $b^2 = a^2 + c^2 - 2ac \cos B$, $c^2 = a^2 + b^2 - 2ab \cos C$.
:::

:::note
Pentru $A = 90°$ teorema cosinusului devine teorema lui Pitagora. Din ea se poate afla natura unui unghi: $A$ este obtuz $\iff a^2 > b^2 + c^2$, drept $\iff a^2 = b^2 + c^2$, ascuțit $\iff a^2 < b^2 + c^2$.
:::

:::example
În triunghiul $ABC$, $b = 5$, $c = 8$ și $A = 60°$. Află $a$.
???
$a^2 = 25 + 64 - 2 \cdot 5 \cdot 8 \cdot \dfrac{1}{2} = 49$, deci $a = 7$.
:::

:::example
Un triunghi are laturile 3, 5 și 7. Află cel mai mare unghi.
???
Unghiul cel mai mare se opune laturii celei mai mari: $\cos C = \dfrac{9 + 25 - 49}{2 \cdot 3 \cdot 5} = -\dfrac{1}{2}$, deci $C = 120°$.
:::

## Aria triunghiului

:::rule
$$\mathcal{A} = \frac{ab \sin C}{2} = \frac{bc \sin A}{2} = \frac{ac \sin B}{2}$$
$$\mathcal{A} = \sqrt{p(p - a)(p - b)(p - c)}, \quad p = \frac{a + b + c}{2} \quad \text{(formula lui Heron)}$$
$$\mathcal{A} = \frac{abc}{4R} = p \cdot r$$
unde $r$ este raza cercului înscris.
:::

:::example
Calculează aria triunghiului cu laturile 13, 14, 15 și razele cercurilor înscris și circumscris.
???
$p = 21$, $\mathcal{A} = \sqrt{21 \cdot 8 \cdot 7 \cdot 6} = \sqrt{7056} = 84$.
$r = \dfrac{\mathcal{A}}{p} = 4$. $\;R = \dfrac{abc}{4\mathcal{A}} = \dfrac{13 \cdot 14 \cdot 15}{336} = \dfrac{65}{8}$.
:::

:::example
Calculează aria paralelogramului cu laturile 6 și 4 și un unghi de $30°$.
???
Diagonala împarte paralelogramul în două triunghiuri congruente, deci $\mathcal{A} = 6 \cdot 4 \cdot \sin 30° = 12$.
:::

## Rezolvarea triunghiurilor

:::tip Ce teoremă folosim
- Se dau două unghiuri și o latură: aflăm al treilea unghi ($A + B + C = 180°$), apoi teorema sinusurilor.
- Se dau două laturi și unghiul dintre ele: teorema cosinusului pentru a treia latură.
- Se dau trei laturi: teorema cosinusului pentru unghiuri.
:::

:::example
Două drumuri drepte pleacă din același punct sub un unghi de $60°$. Doi turiști pornesc simultan pe ele cu 4 km/h și 6 km/h. Ce distanță este între ei după 2 ore?
???
Au parcurs 8 km și 12 km. $\;d^2 = 64 + 144 - 2 \cdot 8 \cdot 12 \cdot \dfrac{1}{2} = 112$, deci $d = 4\sqrt{7} \approx 10{,}6$ km.
:::

