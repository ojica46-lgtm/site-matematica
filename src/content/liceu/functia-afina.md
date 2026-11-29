---
summary: Funcția de gradul I (funcția afină), graficul, monotonia, semnul, intersecția cu axele, inecuații de gradul I și sisteme de inecuații.
---

## Definiție

:::def
Funcția $f: \mathbb{R} \to \mathbb{R}$, $f(x) = ax + b$, cu $a, b \in \mathbb{R}$, se numește **funcție afină**. Dacă $a \ne 0$, ea se numește **funcție de gradul I**.
:::

:::prop
Graficul funcției afine este o **dreaptă** de pantă $a$, care intersectează axa $Oy$ în punctul $(0, b)$. Dacă $a \ne 0$, intersectează axa $Ox$ în punctul $\left(-\dfrac{b}{a}, 0\right)$.
:::

:::example
Reprezintă grafic $f(x) = 2x - 4$.
???
Cu $Oy$: $f(0) = -4$, punctul $(0, -4)$. Cu $Ox$: $2x - 4 = 0$, $x = 2$, punctul $(2, 0)$. Graficul este dreapta care trece prin aceste două puncte.
:::

## Monotonie

:::prop
- Dacă $a > 0$, $f$ este strict crescătoare.
- Dacă $a < 0$, $f$ este strict descrescătoare.
- Dacă $a = 0$, $f$ este constantă.
:::

:::tip De unde vine
Raportul de variație este $\dfrac{f(x_1) - f(x_2)}{x_1 - x_2} = \dfrac{a(x_1 - x_2)}{x_1 - x_2} = a$.
:::

## Semnul funcției de gradul I

:::rule
Funcția $f(x) = ax + b$, $a \ne 0$, se anulează în $x_0 = -\dfrac{b}{a}$. La dreapta lui $x_0$ are **semnul lui $a$**, iar la stânga lui $x_0$ are semn contrar lui $a$.
:::

| $x$ | $-\infty$ ... $-\frac{b}{a}$ ... $+\infty$ |
|---|---|
| $ax + b$ | semn contrar lui $a$ ... 0 ... semnul lui $a$ |

:::example
Rezolvă inecuația $-3x + 6 > 0$.
???
$-3x + 6 = 0$ pentru $x = 2$. Cum $a = -3 < 0$, expresia este pozitivă la stânga lui 2. $\;S = (-\infty, 2)$.
:::

## Inecuații și sisteme de inecuații

:::example
Rezolvă sistemul $\begin{cases} 2x - 1 \ge 3 \\ x + 4 < 10 \end{cases}$.
???
Prima inecuație: $x \ge 2$. A doua: $x < 6$. Soluția sistemului este intersecția: $S = [2, 6)$.
:::

:::example
Rezolvă inecuația $\dfrac{x - 1}{x + 2} \le 0$.
???
Numărătorul se anulează în 1, numitorul în $-2$ (valoare exclusă). Tabelul de semn:
pe $(-\infty, -2)$ ambii factori sunt negativi, raportul este pozitiv;
pe $(-2, 1)$ raportul este negativ;
pe $(1, \infty)$ raportul este pozitiv.
$S = (-2, 1]$.
:::

## Determinarea funcției

:::example
Află funcția afină $f$ al cărei grafic trece prin $A(1, 5)$ și $B(3, 9)$.
???
$f(1) = a + b = 5$ și $f(3) = 3a + b = 9$. Scăzând: $2a = 4$, $a = 2$, $b = 3$. $\;f(x) = 2x + 3$.
:::

:::example
O firmă de taxi cere 5 lei pornirea și 3 lei pe kilometru. Scrie prețul în funcție de distanță și află câți kilometri se pot parcurge cu 50 de lei.
???
$p(x) = 3x + 5$, unde $x$ este numărul de kilometri. $\;3x + 5 = 50 \Rightarrow x = 15$ km.
:::
