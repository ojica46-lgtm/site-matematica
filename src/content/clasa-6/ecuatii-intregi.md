---
summary: Rezolvarea ecuațiilor și inecuațiilor în mulțimea numerelor întregi și probleme care se rezolvă cu ajutorul ecuațiilor.
---

## Ecuații în ℤ

:::def
O **ecuație** este o egalitate care conține o necunoscută. A **rezolva** ecuația înseamnă a afla toate valorile necunoscutei (din mulțimea dată) pentru care egalitatea este adevărată. Acestea formează **mulțimea soluțiilor**, notată $S$.
:::

:::rule Transformări care păstrează soluțiile
- Putem **aduna** sau **scădea** același număr în ambii membri.
- Putem **înmulți** sau **împărți** ambii membri cu același număr **nenul**.
- Un termen poate trece dintr-un membru în celălalt **schimbându-și semnul**.
:::

:::example
Rezolvă în $\mathbb{Z}$: $x + 9 = 4$.
???
$x = 4 - 9 = -5$. $\;S = \{-5\}$.
:::

:::example
Rezolvă în $\mathbb{Z}$: $3x - 7 = -19$.
???
$3x = -19 + 7 = -12$, deci $x = -12 : 3 = -4$. $\;S = \{-4\}$.
Verificare: $3 \cdot (-4) - 7 = -12 - 7 = -19$. ✓
:::

:::example
Rezolvă în $\mathbb{Z}$: $5(x - 2) = 2x + 11$.
???
$5x - 10 = 2x + 11$, deci $5x - 2x = 11 + 10$, adică $3x = 21$ și $x = 7$. $\;S = \{7\}$.
:::

:::note
Dacă soluția găsită nu este în mulțimea cerută, ecuația nu are soluții acolo. De exemplu, $2x = 5$ nu are soluții în $\mathbb{Z}$: $S = \varnothing$.
:::

## Inecuații în ℤ

:::def
O **inecuație** este o inegalitate ($<$, $>$, $\le$, $\ge$) care conține o necunoscută.
:::

:::rule
- Putem aduna sau scădea același număr în ambii membri; sensul inegalității **se păstrează**.
- Putem înmulți sau împărți ambii membri cu un număr **pozitiv**; sensul **se păstrează**.
- Dacă înmulțim sau împărțim cu un număr **negativ**, sensul inegalității **se schimbă**.
:::

:::example
Rezolvă în $\mathbb{Z}$: $2x + 3 < 11$.
???
$2x < 8$, deci $x < 4$. Soluțiile întregi: $S = \{\ldots, 1, 2, 3\}$, adică $S = \{x \in \mathbb{Z} \mid x < 4\}$.
:::

:::example
Rezolvă în $\mathbb{Z}$: $-3x \ge 12$.
???
Împărțim la $-3$ (număr negativ), deci schimbăm sensul: $x \le -4$.
$S = \{\ldots, -6, -5, -4\}$.
:::

:::example
Află numerele întregi $x$ pentru care $-2 < x \le 3$.
???
$S = \{-1, 0, 1, 2, 3\}$.
:::

:::example
Rezolvă în $\mathbb{Z}$: $|x| < 3$.
???
Numerele întregi aflate la distanță mai mică decât 3 de origine: $S = \{-2, -1, 0, 1, 2\}$.
:::

## Probleme

:::rule Pașii rezolvării unei probleme cu ecuații
1. Notăm necunoscuta cu o literă.
2. Scriem ecuația folosind datele problemei.
3. Rezolvăm ecuația.
4. Verificăm soluția și formulăm răspunsul.
:::

:::example
La ora 6 temperatura era de $-8^\circ$C. Până la prânz a crescut cu un număr de grade, iar apoi, seara, a scăzut cu $5^\circ$C, ajungând la $-1^\circ$C. Cu câte grade a crescut temperatura până la prânz?
???
Fie $x$ creșterea. $-8 + x - 5 = -1$, deci $x - 13 = -1$ și $x = 12$.
Temperatura a crescut cu $12^\circ$C (la prânz erau $+4^\circ$C).
:::

:::example
Suma a trei numere întregi consecutive este $-33$. Află numerele.
???
Numerele: $n - 1$, $n$, $n + 1$. Suma: $3n = -33$, deci $n = -11$.
Numerele sunt $-12$, $-11$, $-10$.
:::
