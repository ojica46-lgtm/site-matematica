---
summary: Numerele negative, mulțimea numerelor întregi, reprezentarea pe axă, opusul și modulul unui număr întreg, compararea numerelor întregi.
---

## De ce avem nevoie de numere negative

Iarna termometrul poate arăta $-5^\circ$C, adică 5 grade **sub** zero. Un lift poate coborî la etajul $-2$ (subsolul 2). Un cont bancar poate avea o datorie de $-300$ de lei. Pentru astfel de situații folosim **numerele negative**.

## Mulțimea numerelor întregi

:::def
Numerele $\ldots, -3, -2, -1, 0, 1, 2, 3, \ldots$ formează **mulțimea numerelor întregi**, notată cu $\mathbb{Z}$:
$$\mathbb{Z} = \{\ldots, -3, -2, -1, 0, 1, 2, 3, \ldots\}$$
:::

:::rule
- Numerele $1, 2, 3, \ldots$ (scrise și $+1, +2, +3, \ldots$) sunt **întregi pozitive**.
- Numerele $-1, -2, -3, \ldots$ sunt **întregi negative**.
- Numărul $0$ nu este nici pozitiv, nici negativ.
- $\mathbb{N} \subset \mathbb{Z}$: orice număr natural este și număr întreg.
- Se notează $\mathbb{Z}^* = \mathbb{Z} \setminus \{0\}$.
:::

## Reprezentarea pe axă

O **axă a numerelor** este o dreaptă pe care am fixat o **origine** $O$ (corespunzătoare lui 0), un **sens pozitiv** (de obicei spre dreapta) și o **unitate de măsură**. Numerele pozitive se reprezintă la dreapta originii, cele negative la stânga.

:::example
Punctul $A(-3)$ se află la 3 unități la stânga originii, iar $B(+2)$ la 2 unități la dreapta. Numărul asociat unui punct se numește **coordonata** punctului.
:::

## Opusul unui număr întreg

:::def
**Opusul** numărului întreg $a$ este numărul $-a$. Două numere opuse sunt situate pe axă la aceeași distanță de origine, de o parte și de alta a ei.
:::

:::example
Opusul lui 7 este $-7$; opusul lui $-4$ este $-(-4) = 4$; opusul lui 0 este 0.
:::

## Modulul unui număr întreg

:::def
**Modulul** (valoarea absolută) numărului întreg $a$ este distanța de la originea axei la punctul de coordonată $a$. Se notează $|a|$.
$$|a| = \begin{cases} a, & \text{dacă } a \ge 0 \\ -a, & \text{dacă } a < 0 \end{cases}$$
:::

:::example
$|5| = 5$, $\;|-5| = 5$, $\;|0| = 0$.
:::

:::prop
- $|a| \ge 0$ pentru orice $a$; $|a| = 0$ doar dacă $a = 0$.
- Două numere opuse au același modul: $|a| = |-a|$.
:::

:::example
Află numerele întregi $x$ pentru care $|x| = 6$.
???
Numerele aflate la distanța 6 de origine sunt $6$ și $-6$, deci $x \in \{-6, 6\}$.
:::

## Compararea numerelor întregi

:::rule
Pe axă, dintre două numere este mai mare cel situat **mai la dreapta**. De aici rezultă:
- orice număr pozitiv este mai mare decât 0 și decât orice număr negativ;
- orice număr negativ este mai mic decât 0;
- dintre două numere **negative**, este mai mare cel cu **modulul mai mic**.
:::

:::example
$-2 > -7$ (pentru că $|-2| = 2 < 7 = |-7|$), $\quad -100 < 1$, $\quad 0 > -3$.
:::

:::example
Ordonează crescător: $4, -6, 0, -1, 9, -10$.
???
$-10 < -6 < -1 < 0 < 4 < 9$.
:::

:::tip
Gândește-te la temperaturi: $-2^\circ$C este mai cald decât $-7^\circ$C. Deci $-2 > -7$.
:::
