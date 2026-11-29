---
summary: Limita unui șir, șiruri convergente și divergente, operații cu limite, cazuri de nedeterminare, criteriul cleștelui, Weierstrass și numărul e.
---

## Limita unui șir

:::def
Șirul $(a_n)$ are **limita** $\ell \in \mathbb{R}$ dacă pentru orice $\varepsilon > 0$ există un rang $N$ astfel încât $\left|a_n - \ell\right| < \varepsilon$ pentru orice $n \ge N$. Scriem $\lim\limits_{n \to \infty} a_n = \ell$, iar șirul se numește **convergent**.
:::

:::def
$\lim\limits_{n \to \infty} a_n = +\infty$ dacă pentru orice $M > 0$ există $N$ cu $a_n > M$ pentru $n \ge N$ (analog pentru $-\infty$). Un șir care nu are limită finită se numește **divergent**.
:::

:::note
Intuitiv, termenii unui șir convergent „se apropie oricât de mult” de $\ell$, de la un rang încolo. Șirul $(-1)^n$ nu are limită, iar $n^2$ are limita $+\infty$.
:::

:::prop
- Limita unui șir, dacă există, este unică.
- Orice șir convergent este mărginit.
- **Teorema lui Weierstrass**: orice șir monoton și mărginit este convergent.
:::

## Limite remarcabile

:::rule
$$\lim_{n \to \infty} \frac{1}{n^k} = 0 \;(k > 0), \qquad \lim_{n \to \infty} q^n = \begin{cases} 0, & q \in (-1, 1) \\ 1, & q = 1 \\ +\infty, & q > 1 \\ \text{nu există}, & q \le -1 \end{cases}$$
$$\lim_{n \to \infty} \left(1 + \frac{1}{n}\right)^n = e \approx 2{,}718$$
:::

## Operații cu limite

:::rule
Dacă $a_n \to a$ și $b_n \to b$ (finite): $a_n \pm b_n \to a \pm b$, $\;a_n b_n \to ab$, $\;\dfrac{a_n}{b_n} \to \dfrac{a}{b}$ ($b \ne 0$).
Regulile se extind la limite infinite, cu excepția **cazurilor de nedeterminare**:
$$\infty - \infty, \quad 0 \cdot \infty, \quad \frac{0}{0}, \quad \frac{\infty}{\infty}, \quad 1^\infty, \quad \infty^0, \quad 0^0$$
:::

## Ridicarea nedeterminărilor

:::rule Raport de polinoame
Pentru $\dfrac{a_p n^p + \ldots}{b_q n^q + \ldots}$ dăm factor comun forțat puterea cea mai mare:
- $p < q$: limita este 0;
- $p = q$: limita este $\dfrac{a_p}{b_q}$;
- $p > q$: limita este $\pm\infty$, după semnul lui $\dfrac{a_p}{b_q}$.
:::

:::example
Calculează $\lim\limits_{n \to \infty} \dfrac{3n^2 + n}{2n^2 - 5}$.
???
Gradele sunt egale, deci limita este $\dfrac{3}{2}$.
:::

:::example
Calculează $\lim\limits_{n \to \infty} \left(\sqrt{n^2 + 4n} - n\right)$.
???
Amplificăm cu conjugata: $\dfrac{n^2 + 4n - n^2}{\sqrt{n^2 + 4n} + n} = \dfrac{4n}{n\left(\sqrt{1 + \frac{4}{n}} + 1\right)} \to \dfrac{4}{2} = 2$.
:::

:::rule Cazul 1 la infinit
Dacă $a_n \to 0$, $a_n \ne 0$, atunci $\left(1 + a_n\right)^{\frac{1}{a_n}} \to e$. În general, $\lim (1 + a_n)^{b_n} = e^{\lim a_n b_n}$ când $a_n \to 0$.
:::

:::example
Calculează $\lim\limits_{n \to \infty} \left(1 + \dfrac{2}{n}\right)^n$.
???
$a_n = \dfrac{2}{n} \to 0$, $b_n = n$, iar $a_n b_n = 2$. Limita este $e^2$.
:::

## Criterii de convergență

:::rule Criteriul cleștelui
Dacă $a_n \le b_n \le c_n$ de la un rang încolo și $a_n \to \ell$, $c_n \to \ell$, atunci $b_n \to \ell$.
:::

:::example
Calculează $\lim\limits_{n \to \infty} \dfrac{\sin n}{n}$.
???
$-\dfrac{1}{n} \le \dfrac{\sin n}{n} \le \dfrac{1}{n}$ și ambele margini tind la 0, deci limita este 0.
:::

:::rule Criteriul raportului
Dacă $a_n > 0$ și $\dfrac{a_{n+1}}{a_n} \to \ell < 1$, atunci $a_n \to 0$.
:::

:::rule Lema Stolz–Cesàro
Dacă $(b_n)$ este strict crescător cu $b_n \to +\infty$ și $\dfrac{a_{n+1} - a_n}{b_{n+1} - b_n} \to \ell$, atunci $\dfrac{a_n}{b_n} \to \ell$.
:::

:::example
Calculează $\lim\limits_{n \to \infty} \dfrac{1 + 2 + \ldots + n}{n^2}$.
???
$1 + 2 + \ldots + n = \dfrac{n(n + 1)}{2}$, deci raportul este $\dfrac{n^2 + n}{2n^2} \to \dfrac{1}{2}$.
:::
