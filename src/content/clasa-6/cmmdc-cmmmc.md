---
summary: Cel mai mare divizor comun și cel mai mic multiplu comun a două sau mai multe numere, calculate prin descompunere în factori primi, și probleme cu ele.
---

## Cel mai mare divizor comun (c.m.m.d.c.)

:::def
**Cel mai mare divizor comun** al numerelor naturale $a$ și $b$ (nu ambele nule) este cel mai mare număr natural care divide și pe $a$, și pe $b$. Se notează $(a, b)$.
:::

:::example
$D_{12} = \{1, 2, 3, 4, 6, 12\}$ și $D_{18} = \{1, 2, 3, 6, 9, 18\}$.
Divizorii comuni sunt 1, 2, 3, 6, deci $(12, 18) = 6$.
:::

:::rule Calculul c.m.m.d.c. prin descompunere
1. Descompunem numerele în factori primi.
2. Luăm **factorii primi comuni**, o singură dată, cu **cel mai mic exponent**.
3. Îi înmulțim.
:::

:::example
Calculează $(72, 120)$.
???
$72 = 2^3 \cdot 3^2$ și $120 = 2^3 \cdot 3 \cdot 5$.
Factorii comuni: 2 (exponent minim 3) și 3 (exponent minim 1).
$(72, 120) = 2^3 \cdot 3 = 24$.
:::

## Cel mai mic multiplu comun (c.m.m.m.c.)

:::def
**Cel mai mic multiplu comun** al numerelor naturale nenule $a$ și $b$ este cel mai mic număr natural **nenul** care este multiplu și al lui $a$, și al lui $b$. Se notează $[a, b]$.
:::

:::rule Calculul c.m.m.m.c. prin descompunere
1. Descompunem numerele în factori primi.
2. Luăm **factorii primi comuni și necomuni**, o singură dată, cu **cel mai mare exponent**.
3. Îi înmulțim.
:::

:::example
Calculează $[72, 120]$.
???
$72 = 2^3 \cdot 3^2$ și $120 = 2^3 \cdot 3 \cdot 5$.
Luăm $2^3$, $3^2$ și $5$: $[72, 120] = 8 \cdot 9 \cdot 5 = 360$.
:::

## Legătura dintre ele

:::prop
Pentru orice numere naturale nenule $a$ și $b$:
$$(a, b) \cdot [a, b] = a \cdot b$$
:::

:::example
Verificare: $(72, 120) \cdot [72, 120] = 24 \cdot 360 = 8\,640$ și $72 \cdot 120 = 8\,640$. ✓
:::

:::example
Calculează $(24, 36, 60)$ și $[24, 36, 60]$.
???
$24 = 2^3 \cdot 3$, $\;36 = 2^2 \cdot 3^2$, $\;60 = 2^2 \cdot 3 \cdot 5$.
$(24, 36, 60) = 2^2 \cdot 3 = 12$.
$[24, 36, 60] = 2^3 \cdot 3^2 \cdot 5 = 360$.
:::

## Probleme

:::tip Cum recunoști ce trebuie calculat
- Împărțim ceva **în grupe egale cât mai mari**, fără rest → **c.m.m.d.c.**
- Căutăm **cel mai mic număr** care se împarte exact la mai multe numere (sau momentul în care evenimente periodice se repetă împreună) → **c.m.m.m.c.**
:::

:::example
Avem 48 de mere și 60 de pere. Vrem să facem pachete identice, folosind toate fructele. Care este numărul maxim de pachete și ce conține fiecare?
???
Numărul de pachete trebuie să dividă și 48, și 60, iar noi îl vrem maxim: $(48, 60) = 12$ pachete.
Fiecare pachet conține $48 : 12 = 4$ mere și $60 : 12 = 5$ pere.
:::

:::example
Trei autobuze pleacă din aceeași stație la ora 7:00. Primul revine în stație la fiecare 12 minute, al doilea la 18 minute, al treilea la 30 de minute. La ce oră pleacă din nou toate trei împreună?
???
Căutăm cel mai mic număr nenul de minute multiplu de 12, 18 și 30.
$12 = 2^2 \cdot 3$, $\;18 = 2 \cdot 3^2$, $\;30 = 2 \cdot 3 \cdot 5$, deci $[12, 18, 30] = 2^2 \cdot 3^2 \cdot 5 = 180$ de minute, adică 3 ore.
Pleacă din nou împreună la ora 10:00.
:::

:::example
Află cel mai mic număr natural care împărțit la 6, la 8 și la 10 dă de fiecare dată restul 5.
???
Numărul minus 5 se împarte exact la 6, 8 și 10. $[6, 8, 10] = 120$.
Cel mai mic număr nenul cu această proprietate este $120 + 5 = 125$.
:::
