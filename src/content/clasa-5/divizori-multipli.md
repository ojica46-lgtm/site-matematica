---
summary: Ce înseamnă că un număr divide alt număr, ce sunt divizorii și multiplii, divizorii comuni și multiplii comuni.
---

## Divizibilitatea

:::def
Spunem că numărul natural $a$ este **divizibil** cu numărul natural $b$ dacă există un număr natural $c$ astfel încât $a = b\cdot c$.
:::

Același lucru se poate spune în mai multe feluri, toate cu același înțeles:
- $a$ este **divizibil** cu $b$, și scriem $a \;\vdots\; b$;
- $b$ **divide** pe $a$, și scriem $b \mid a$;
- $b$ este **divizor** al lui $a$;
- $a$ este **multiplu** al lui $b$.

:::example
$24 = 6\cdot 4$, deci $24 \;\vdots\; 6$, $\;6 \mid 24$, 6 este divizor al lui 24, iar 24 este multiplu al lui 6.
:::

:::tip
Pe scurt: $b \mid a$ exact atunci când împărțirea $a : b$ are **restul 0**. De exemplu, $5 \nmid 23$, pentru că $23 = 5\cdot 4 + 3$ (restul 3).
:::

## Divizorii unui număr

Mulțimea divizorilor lui $n$ se notează $D_n$.

:::rule Cum găsim divizorii
Căutăm **perechi** de numere care înmulțite dau $n$, începând cu $1$:
$$36 = 1\cdot 36 = 2\cdot 18 = 3\cdot 12 = 4\cdot 9 = 6\cdot 6$$
$$D_{36} = \{1, 2, 3, 4, 6, 9, 12, 18, 36\}$$
Ne oprim când factorii încep să se repete.
:::

:::prop
- $1$ este divizor al oricărui număr natural.
- Orice număr natural nenul este divizor al lui însuși: $n \mid n$.
- $1$ și $n$ se numesc **divizori improprii** ai lui $n$; ceilalți divizori se numesc **divizori proprii**.
- $0$ este divizibil cu orice număr natural: $0 = b\cdot 0$.
- Niciun număr nenul nu este divizibil cu $0$.
:::

## Multiplii unui număr

Mulțimea multiplilor lui $n$ se notează $M_n$. Multiplii lui $n$ sunt $n\cdot 0, n\cdot 1, n\cdot 2, n\cdot 3, \ldots$

$$M_6 = \{0, 6, 12, 18, 24, 30, \ldots\}$$

:::note
Un număr nenul are un număr **finit** de divizori, dar o infinitate de multipli.
:::

:::example
Câți multipli ai lui 7 sunt între 30 și 100?
???
Primul multiplu mai mare decât 30 este $35 = 7\cdot 5$, ultimul mai mic decât 100 este $98 = 7\cdot 14$.
Sunt $14 - 5 + 1 = 10$ multipli: $35, 42, 49, \ldots, 98$.
:::

## Divizori comuni. Multipli comuni

:::def
Un număr care este divizor atât al lui $a$, cât și al lui $b$ se numește **divizor comun** al lor. Cel mai mare dintre ei se numește **cel mai mare divizor comun** și se notează $(a, b)$.
:::

:::example
Află divizorii comuni ai numerelor 18 și 24.
???
$D_{18} = \{1, 2, 3, 6, 9, 18\}$
$D_{24} = \{1, 2, 3, 4, 6, 8, 12, 24\}$
Divizorii comuni: $\{1, 2, 3, 6\}$. Cel mai mare divizor comun: $(18, 24) = 6$.
:::

:::def
Un număr care este multiplu atât al lui $a$, cât și al lui $b$ se numește **multiplu comun**. Cel mai mic multiplu comun **nenul** se notează $[a, b]$.
:::

:::example
Află $[6, 8]$.
???
$M_6 = \{0, 6, 12, 18, 24, 30, \ldots\}$
$M_8 = \{0, 8, 16, 24, 32, \ldots\}$
Cel mai mic multiplu comun nenul este $[6, 8] = 24$.
:::

:::fun
În clasa a V-a găsim $(a, b)$ și $[a, b]$ scriind divizorii și multiplii. În clasa a VI-a vei învăța o metodă mai rapidă, cu descompunerea în factori primi.
:::
