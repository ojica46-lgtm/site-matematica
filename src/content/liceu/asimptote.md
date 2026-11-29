---
summary: Asimptotele graficului unei funcții, asimptote orizontale, oblice și verticale, cum se determină și exemple.
---

## Asimptota orizontală

:::def
Dreapta $y = \ell$ este **asimptotă orizontală** spre $+\infty$ la graficul lui $f$ dacă $\lim\limits_{x \to +\infty} f(x) = \ell \in \mathbb{R}$ (analog spre $-\infty$).
:::

:::example
Află asimptota orizontală a funcției $f(x) = \dfrac{2x + 1}{x - 3}$.
???
$\lim\limits_{x \to \pm\infty} \dfrac{2x + 1}{x - 3} = 2$, deci $y = 2$ este asimptotă orizontală spre $+\infty$ și spre $-\infty$.
:::

## Asimptota oblică

:::rule
Dreapta $y = mx + n$, cu $m \ne 0$, este **asimptotă oblică** spre $+\infty$ dacă
$$m = \lim_{x \to +\infty} \frac{f(x)}{x} \in \mathbb{R}^*, \qquad n = \lim_{x \to +\infty} \big(f(x) - mx\big) \in \mathbb{R}$$
(analog spre $-\infty$).
:::

:::note
Spre același capăt, graficul poate avea **sau** asimptotă orizontală, **sau** asimptotă oblică, nu ambele. Asimptota oblică se caută doar dacă limita lui $f$ este infinită.
:::

:::example
Află asimptota oblică a funcției $f(x) = \dfrac{x^2 + 1}{x}$.
???
$m = \lim\limits_{x \to \infty} \dfrac{x^2 + 1}{x^2} = 1$. $\;n = \lim\limits_{x \to \infty} \left(\dfrac{x^2 + 1}{x} - x\right) = \lim\limits_{x \to \infty} \dfrac{1}{x} = 0$.
Asimptota oblică este $y = x$ (spre $+\infty$ și spre $-\infty$).
:::

## Asimptota verticală

:::def
Dreapta $x = a$ este **asimptotă verticală** dacă cel puțin una dintre limitele laterale ale lui $f$ în $a$ este $+\infty$ sau $-\infty$.
:::

:::tip Unde căutăm
Asimptotele verticale se caută în punctele în care funcția nu este definită (de exemplu, rădăcinile numitorului) sau la capetele deschise ale domeniului.
:::

:::example
Află asimptotele verticale ale funcției $f(x) = \dfrac{x + 1}{x^2 - 4}$.
???
Numitorul se anulează în $\pm 2$.
În $x = 2$: numărătorul tinde la 3, numitorul la 0, deci limitele laterale sunt infinite. $x = 2$ este asimptotă verticală.
În $x = -2$: numărătorul tinde la $-1$, numitorul la 0, deci $x = -2$ este asimptotă verticală.
:::

:::example
Funcția $f: (0, \infty) \to \mathbb{R}$, $f(x) = \ln x$ are asimptota verticală $x = 0$, pentru că $\lim\limits_{x \searrow 0} \ln x = -\infty$. Funcția $e^x$ are asimptota orizontală $y = 0$ spre $-\infty$.
:::

:::note
Dacă numărătorul și numitorul se anulează în același punct, se simplifică întâi: $f(x) = \dfrac{x^2 - 1}{x - 1}$ nu are asimptotă verticală în 1, pentru că limita acolo este 2.
:::
