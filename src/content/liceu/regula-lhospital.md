---
summary: Regula lui l'Hospital pentru cazurile 0/0 și ∞/∞, aplicare repetată și reducerea celorlalte nedeterminări la aceste cazuri.
---

## Regula lui l'Hospital

:::rule
Fie $f, g$ derivabile pe o vecinătate a lui $x_0$ (cu excepția, eventual, a lui $x_0$), $g' \ne 0$ acolo. Dacă
$$\lim_{x \to x_0} f(x) = \lim_{x \to x_0} g(x) = 0 \quad \text{sau} \quad \lim_{x \to x_0} \left|g(x)\right| = +\infty$$
și există $\lim\limits_{x \to x_0} \dfrac{f'(x)}{g'(x)} = \ell$, atunci
$$\lim_{x \to x_0} \frac{f(x)}{g(x)} = \ell$$
Regula este valabilă și pentru $x_0 = \pm\infty$.
:::

:::note
Derivăm **separat** numărătorul și numitorul, nu raportul. Regula se aplică doar în cazurile $\dfrac{0}{0}$ și $\dfrac{\infty}{\infty}$.
:::

:::example
Calculează $\lim\limits_{x \to 0} \dfrac{e^x - 1 - x}{x^2}$.
???
Caz $\dfrac{0}{0}$. Aplicăm regula: $\lim\limits_{x \to 0} \dfrac{e^x - 1}{2x}$, tot $\dfrac{0}{0}$. Încă o dată: $\lim\limits_{x \to 0} \dfrac{e^x}{2} = \dfrac{1}{2}$.
:::

:::example
Calculează $\lim\limits_{x \to \infty} \dfrac{\ln x}{x}$ și $\lim\limits_{x \to \infty} \dfrac{x^2}{e^x}$.
???
$\dfrac{\infty}{\infty}$: $\lim\limits_{x \to \infty} \dfrac{\frac{1}{x}}{1} = 0$.
$\dfrac{\infty}{\infty}$ de două ori: $\lim\limits_{x \to \infty} \dfrac{2x}{e^x} = \lim\limits_{x \to \infty} \dfrac{2}{e^x} = 0$.
:::

## Celelalte cazuri de nedeterminare

:::rule
- $0 \cdot \infty$: scriem $f \cdot g = \dfrac{f}{\frac{1}{g}}$ și obținem $\dfrac{0}{0}$ sau $\dfrac{\infty}{\infty}$.
- $\infty - \infty$: aducem la același numitor sau dăm factor comun.
- $1^\infty$, $0^0$, $\infty^0$: scriem $f^g = e^{g \ln f}$ și calculăm limita exponentului.
:::

:::example
Calculează $\lim\limits_{x \searrow 0} x \ln x$.
???
Caz $0 \cdot (-\infty)$. $\;x \ln x = \dfrac{\ln x}{\frac{1}{x}}$, caz $\dfrac{\infty}{\infty}$. $\;\lim\limits_{x \searrow 0} \dfrac{\frac{1}{x}}{-\frac{1}{x^2}} = \lim\limits_{x \searrow 0} (-x) = 0$.
:::

:::example
Calculează $\lim\limits_{x \searrow 0} x^x$.
???
$x^x = e^{x \ln x}$, iar $x \ln x \to 0$ (exemplul anterior). Deci limita este $e^0 = 1$.
:::

:::example
Calculează $\lim\limits_{x \to 0} \left(\dfrac{1}{\sin x} - \dfrac{1}{x}\right)$.
???
$\dfrac{x - \sin x}{x \sin x}$, caz $\dfrac{0}{0}$. Derivăm: $\dfrac{1 - \cos x}{\sin x + x \cos x}$, tot $\dfrac{0}{0}$. Încă o dată: $\dfrac{\sin x}{2\cos x - x \sin x} \to \dfrac{0}{2} = 0$.
:::

:::tip
Înainte de l'Hospital, verifică dacă o limită remarcabilă sau o simplificare rezolvă problema mai repede.
:::
