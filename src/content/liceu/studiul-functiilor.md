---
summary: Rolul derivatei întâi și a doua în studiul funcțiilor, intervale de monotonie, puncte de extrem, convexitate, puncte de inflexiune, reprezentarea grafică și inegalități.
---

## Rolul derivatei întâi

:::rule Monotonie
Pe un interval: $f' > 0 \Rightarrow f$ strict crescătoare; $\;f' < 0 \Rightarrow f$ strict descrescătoare.
:::

:::rule Extreme
Dacă $f'$ se anulează în $x_0$ și **își schimbă semnul**:
- din $+$ în $-$: $x_0$ este punct de **maxim** local;
- din $-$ în $+$: $x_0$ este punct de **minim** local.
:::

:::example
Studiază monotonia și extremele funcției $f(x) = x^3 - 3x$.
???
$f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1)$.
$f' > 0$ pe $(-\infty, -1)$ și $(1, \infty)$, $f' < 0$ pe $(-1, 1)$.
$f$ crește pe $(-\infty, -1]$, scade pe $[-1, 1]$, crește pe $[1, \infty)$. Maxim local în $-1$, cu $f(-1) = 2$; minim local în 1, cu $f(1) = -2$.
:::

## Rolul derivatei a doua

:::def
$f$ este **convexă** pe un interval dacă graficul este „deasupra tangentelor” (forma $\cup$) și **concavă** dacă este „sub tangente” (forma $\cap$).
:::

:::rule
- $f'' > 0$ pe interval $\Rightarrow f$ convexă;
- $f'' < 0$ pe interval $\Rightarrow f$ concavă;
- un punct în care $f''$ se anulează și își schimbă semnul (iar $f$ este continuă) este **punct de inflexiune**.
:::

:::example
Studiază convexitatea funcției $f(x) = x^3 - 3x$.
???
$f''(x) = 6x$. $f$ este concavă pe $(-\infty, 0]$ și convexă pe $[0, \infty)$. Originea este punct de inflexiune.
:::

## Reprezentarea grafică

:::rule Etape
1. Domeniul de definiție, intersecțiile cu axele, eventual paritatea sau periodicitatea.
2. Limitele la capetele domeniului și asimptotele.
3. Derivata întâi: monotonie și extreme.
4. Derivata a doua: convexitate și inflexiuni.
5. Tabelul de variație.
6. Trasarea graficului.
:::

:::example
Studiază funcția $f: \mathbb{R} \to \mathbb{R}$, $f(x) = x e^{-x}$.
???
Intersecții: $f(x) = 0 \iff x = 0$, deci graficul trece prin origine.
Limite: $\lim\limits_{x \to -\infty} f(x) = -\infty$, $\;\lim\limits_{x \to \infty} \dfrac{x}{e^x} = 0$, deci $y = 0$ este asimptotă orizontală spre $+\infty$.
$f'(x) = e^{-x}(1 - x)$: crește pe $(-\infty, 1]$, scade pe $[1, \infty)$, maxim $f(1) = \dfrac{1}{e}$.
$f''(x) = e^{-x}(x - 2)$: concavă pe $(-\infty, 2]$, convexă pe $[2, \infty)$, inflexiune în $\left(2, \dfrac{2}{e^2}\right)$.
:::

## Demonstrarea inegalităților

:::rule
Pentru a arăta că $f(x) \ge g(x)$ pe un interval, studiem $h = f - g$: aflăm minimul lui $h$ și arătăm că este $\ge 0$.
:::

:::example
Arată că $e^x \ge x + 1$ pentru orice $x \in \mathbb{R}$.
???
$h(x) = e^x - x - 1$, $h'(x) = e^x - 1$, care este negativă pentru $x < 0$ și pozitivă pentru $x > 0$. Deci $h$ are minimul în 0, $h(0) = 0$. Așadar $h(x) \ge 0$.
:::

:::example
Arată că $\ln x \le x - 1$ pentru orice $x > 0$.
???
$h(x) = x - 1 - \ln x$, $h'(x) = 1 - \dfrac{1}{x} = \dfrac{x - 1}{x}$. $h$ scade pe $(0, 1]$, crește pe $[1, \infty)$, minimul $h(1) = 0$. Deci $h \ge 0$.
:::

## Probleme de optim

:::example
Dintr-o foaie pătrată cu latura 30 cm se taie în colțuri pătrate de latură $x$ și se îndoaie marginile pentru a forma o cutie fără capac. Pentru ce $x$ volumul este maxim?
???
$V(x) = x(30 - 2x)^2$, $x \in (0, 15)$. $\;V'(x) = (30 - 2x)^2 - 4x(30 - 2x) = (30 - 2x)(30 - 6x)$.
Pe $(0, 15)$, $V' = 0 \iff x = 5$. $V'$ trece din $+$ în $-$, deci maximul este în $x = 5$ cm, cu $V = 5 \cdot 400 = 2\,000\ \text{cm}^3$.
:::
