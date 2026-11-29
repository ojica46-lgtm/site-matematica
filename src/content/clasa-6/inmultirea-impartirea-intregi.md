---
summary: Regula semnelor la înmulțirea și împărțirea numerelor întregi, proprietățile înmulțirii, divizibilitatea în ℤ.
---

## Înmulțirea numerelor întregi

:::rule Regula semnelor
Înmulțim modulele. Semnul produsului este:
- **plus**, dacă factorii au **același semn**;
- **minus**, dacă factorii au **semne diferite**.
$$(+)\cdot(+) = + \qquad (-)\cdot(-) = + \qquad (+)\cdot(-) = - \qquad (-)\cdot(+) = -$$
:::

:::example
$(+4) \cdot (+6) = 24$
$(-4) \cdot (-6) = 24$
$(-4) \cdot 6 = -24$
$7 \cdot (-3) = -21$
:::

:::rule Produsul mai multor factori
Un produs de numere nenule este **pozitiv** dacă are un număr **par** de factori negativi și **negativ** dacă are un număr **impar** de factori negativi.
:::

:::example
$(-2) \cdot (-3) \cdot (-5) = -30$ (trei factori negativi, număr impar).
$(-1) \cdot (-2) \cdot 3 \cdot (-4) \cdot (-5) = 120$ (patru factori negativi).
:::

## Proprietățile înmulțirii

:::prop
Pentru orice numere întregi $a, b, c$:
- **comutativitate**: $a \cdot b = b \cdot a$;
- **asociativitate**: $(a \cdot b) \cdot c = a \cdot (b \cdot c)$;
- **element neutru**: $a \cdot 1 = a$;
- $a \cdot 0 = 0$;
- **distributivitate** față de adunare și scădere: $a(b + c) = ab + ac$ și $a(b - c) = ab - ac$.
:::

:::example
Calculează inteligent: $(-25) \cdot 17 \cdot 4$.
???
$(-25) \cdot 4 \cdot 17 = (-100) \cdot 17 = -1\,700$.
:::

:::example
Dă factor comun: $(-7) \cdot 13 + (-7) \cdot 87$.
???
$(-7)(13 + 87) = (-7) \cdot 100 = -700$.
:::

## Împărțirea numerelor întregi

:::rule
Împărțirea $a : b$ (cu $b \ne 0$) se poate face în $\mathbb{Z}$ când $a$ se divide cu $b$. Împărțim modulele și aplicăm **aceeași regulă a semnelor** ca la înmulțire.
:::

:::example
$(-36) : (-4) = 9$
$(-36) : 4 = -9$
$36 : (-4) = -9$
$0 : (-5) = 0$
:::

:::note
Împărțirea la 0 **nu** are sens.
:::

## Divizibilitatea în ℤ

:::def
Numărul întreg $a$ se divide cu numărul întreg $b$ dacă există un număr întreg $c$ astfel încât $a = b \cdot c$.
:::

:::example
Divizorii întregi ai lui 6 sunt $\pm 1, \pm 2, \pm 3, \pm 6$, adică 8 divizori: $-6, -3, -2, -1, 1, 2, 3, 6$.
:::

:::example
Află numerele întregi $x$ pentru care $\dfrac{12}{x - 1}$ este număr întreg.
???
$x - 1$ trebuie să fie divizor întreg al lui 12: $x - 1 \in \{\pm 1, \pm 2, \pm 3, \pm 4, \pm 6, \pm 12\}$.
Adunând 1: $x \in \{-11, -5, -3, -2, -1, 0, 2, 3, 4, 5, 7, 13\}$.
:::
