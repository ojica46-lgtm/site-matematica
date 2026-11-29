---
summary: Regulile de adunare a numerelor întregi cu același semn și cu semne diferite, proprietățile adunării, scăderea ca adunare cu opusul.
---

## Adunarea numerelor cu același semn

:::rule
Adunăm modulele și punem **semnul comun**.
:::

:::example
$(+5) + (+3) = +8$
$(-5) + (-3) = -8$
$-12 + (-9) = -21$
:::

:::tip
Gândește-te la bani: dacă ai o datorie de 5 lei și mai faci o datorie de 3 lei, ai o datorie de 8 lei.
:::

## Adunarea numerelor cu semne diferite

:::rule
Scădem modulul mai mic din modulul mai mare și punem **semnul numărului cu modulul mai mare**.
:::

:::example
$(+9) + (-4) = +5$ (pentru că $9 - 4 = 5$ și $9 > 4$)
$(-9) + (+4) = -5$
$-15 + 15 = 0$
:::

:::prop
Suma a două numere opuse este 0: $a + (-a) = 0$.
:::

## Proprietățile adunării

:::prop
Pentru orice numere întregi $a, b, c$:
- **comutativitate**: $a + b = b + a$;
- **asociativitate**: $(a + b) + c = a + (b + c)$;
- **element neutru**: $a + 0 = a$;
- **element opus**: $a + (-a) = 0$.
:::

:::tip Truc de calcul
Când ai multe numere de adunat, grupează separat pozitivele și negativele:
$7 + (-3) + 12 + (-8) + (-5) = (7 + 12) + (-3 - 8 - 5) = 19 + (-16) = 3$.
:::

## Scăderea numerelor întregi

:::rule
A scădea un număr înseamnă a aduna **opusul** lui:
$$a - b = a + (-b)$$
:::

:::example
$7 - 10 = 7 + (-10) = -3$
$-4 - 6 = -4 + (-6) = -10$
$5 - (-8) = 5 + 8 = 13$
$-3 - (-3) = -3 + 3 = 0$
:::

:::note
Atenție la $a - (-b) = a + b$: „minus minus” dă plus. În $\mathbb{Z}$ scăderea se poate face **întotdeauna**, chiar dacă descăzutul este mai mic decât scăzătorul.
:::

## Reguli de eliminare a parantezelor

:::rule
- O paranteză precedată de semnul $+$ se elimină păstrând semnele termenilor din ea: $a + (b - c) = a + b - c$.
- O paranteză precedată de semnul $-$ se elimină **schimbând** semnele tuturor termenilor din ea: $a - (b - c) = a - b + c$.
:::

:::example
Calculează $15 - (8 - 12) + (-6 + 2)$.
???
$15 - 8 + 12 - 6 + 2 = 15$.
Verificare cu parantezele: $8 - 12 = -4$, $-6 + 2 = -4$, deci $15 - (-4) + (-4) = 15 + 4 - 4 = 15$. ✓
:::
