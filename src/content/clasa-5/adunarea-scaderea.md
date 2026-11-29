---
summary: Adunarea și scăderea numerelor naturale, proprietățile adunării și cum le folosim ca să calculăm mai repede.
---

## Adunarea

$$a + b = s$$

Numerele $a$ și $b$ se numesc **termeni**, iar rezultatul $s$ se numește **sumă**.

:::prop Proprietățile adunării
- **Comutativitatea:** ordinea termenilor nu schimbă suma: $a + b = b + a$.
- **Asociativitatea:** putem grupa termenii cum vrem: $(a + b) + c = a + (b + c)$.
- **Elementul neutru** este $0$: $a + 0 = 0 + a = a$.
:::

:::tip
Cele două proprietăți ne ajută să calculăm „în cap”: grupăm termenii care dau numere rotunde.
$$37 + 128 + 63 = (37 + 63) + 128 = 100 + 128 = 228$$
:::

## Scăderea

$$a - b = d, \quad \text{unde } a \geq b$$

$a$ se numește **descăzut**, $b$ se numește **scăzător**, iar $d$ este **diferența**. În mulțimea numerelor naturale, scăderea $a - b$ se poate face doar dacă $a \geq b$.

:::rule Proba
Scăderea se verifică prin adunare: $a - b = d$ înseamnă $d + b = a$.
:::

:::note
Scăderea **nu** este comutativă: $10 - 3 = 7$, dar $3 - 10$ nu se poate calcula în $\mathbb{N}$. Nici asociativă nu este: $(10 - 5) - 2 = 3$, iar $10 - (5 - 2) = 7$.
:::

## Aflarea unui termen necunoscut

:::rule
- Un **termen necunoscut** al unei sume = suma − celălalt termen: din $x + 25 = 70$ obținem $x = 70 - 25 = 45$.
- **Descăzutul necunoscut** = diferența + scăzătorul: din $x - 18 = 30$ obținem $x = 30 + 18 = 48$.
- **Scăzătorul necunoscut** = descăzutul − diferența: din $50 - x = 12$ obținem $x = 50 - 12 = 38$.
:::

:::example
Află $x$ din $x + 1\,250 = 4\,000$.
???
$x = 4\,000 - 1\,250 = 2\,750$. Verificare: $2\,750 + 1\,250 = 4\,000$.
:::

## Suma lui Gauss

Se spune că marele matematician Carl Friedrich Gauss, pe când era elev, a calculat foarte repede suma $1 + 2 + 3 + \ldots + 100$. A observat că primul termen plus ultimul dau $101$, al doilea plus penultimul tot $101$ și tot așa. Sunt $50$ de astfel de perechi, deci suma este $50 \cdot 101 = 5\,050$.

:::rule Formula
$$1 + 2 + 3 + \ldots + n = \dfrac{n\cdot (n + 1)}{2}$$
Mai general, pentru o sumă de numere naturale consecutive:
$$\text{suma} = \dfrac{(\text{primul termen} + \text{ultimul termen})\cdot \text{numărul termenilor}}{2}$$
:::

:::example
Calculează $20 + 21 + 22 + \ldots + 59$.
???
Numărul termenilor: $59 - 20 + 1 = 40$.
$$S = \dfrac{(20 + 59)\cdot 40}{2} = \dfrac{79\cdot 40}{2} = 79\cdot 20 = 1\,580$$
:::

:::note
Numărul termenilor de la $a$ la $b$ (inclusiv) este $b - a + 1$, nu $b - a$. Verifică pe un exemplu mic: de la 3 la 5 sunt 3 numere (3, 4, 5), iar $5 - 3 + 1 = 3$.
:::
