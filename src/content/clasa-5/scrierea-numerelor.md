---
summary: Cum scriem și citim numerele naturale, cum le comparăm și cum le aproximăm prin rotunjire.
---

## Numerele naturale

Numerele pe care le folosim când numărăm obiecte, $0, 1, 2, 3, 4, \ldots$, se numesc **numere naturale**. Ele formează mulțimea numerelor naturale, notată cu $\mathbb{N}$.

$$\mathbb{N} = \{0, 1, 2, 3, 4, 5, \ldots\}$$

Mulțimea numerelor naturale **nenule** (fără 0) se notează $\mathbb{N}^* = \{1, 2, 3, \ldots\}$.

:::rule
Orice număr natural are un **succesor** (numărul care urmează după el): succesorul lui $n$ este $n + 1$. Orice număr natural nenul are un **predecesor**: predecesorul lui $n$ este $n - 1$. Numărul $0$ nu are predecesor în $\mathbb{N}$.
:::

Nu există un „cel mai mare număr natural”: oricât de mare ar fi un număr, succesorul lui este și mai mare.

## Cifre, ordine și clase

Pentru a scrie numerele folosim cele **zece cifre**: $0, 1, 2, 3, 4, 5, 6, 7, 8, 9$. Locul pe care stă o cifră îi dă valoarea: în $555$, prima cifră 5 înseamnă 5 sute, a doua 5 zeci, a treia 5 unități. De aceea spunem că scrierea numerelor este **pozițională**.

| Clasa milioanelor | | | Clasa miilor | | | Clasa unităților | | |
|---|---|---|---|---|---|---|---|---|
| sute de milioane | zeci de milioane | milioane | sute de mii | zeci de mii | mii | sute | zeci | unități |
| 3 | 0 | 7 | 4 | 5 | 0 | 2 | 1 | 8 |

Numărul din tabel se scrie $307\,450\,218$ și se citește „trei sute șapte milioane patru sute cincizeci de mii două sute optsprezece”.

:::tip
Când scrii un număr mare, lasă un mic spațiu între clase (din 3 în 3 cifre, de la dreapta): $12\,500\,000$. Așa se citește mult mai ușor.
:::

:::note
Prima cifră din stânga a unui număr cu cel puțin două cifre nu poate fi $0$. De exemplu, $\overline{abc}$ este un număr de trei cifre doar dacă $a \neq 0$.
:::

Bara de deasupra, ca în $\overline{abc}$, arată că $a$, $b$, $c$ sunt **cifre** ale unui număr, nu se înmulțesc între ele.

## Axa numerelor

Numerele naturale se pot reprezenta pe o **axă**: o dreaptă pe care am ales un punct **origine** (corespunde lui 0), un **sens** (spre dreapta) și o **unitate de măsură** (distanța dintre 0 și 1).

Fiecărui număr natural îi corespunde un punct pe axă. Numărul se numește **coordonata** punctului. Cu cât un număr este mai mare, cu atât punctul lui e mai la dreapta.

## Compararea și ordonarea

Pentru două numere naturale $a$ și $b$ avem exact una dintre situațiile: $a < b$, $a = b$ sau $a > b$.

:::rule Cum comparăm două numere naturale
1. Numărul cu **mai multe cifre** este mai mare.
2. Dacă au **același număr de cifre**, comparăm cifrele de la stânga la dreapta; prima pereche de cifre diferite decide.
:::

:::example
Compară $48\,307$ cu $48\,370$.
???
Ambele au 5 cifre. Primele trei cifre sunt egale (4, 8, 3). La zeci: $0 < 7$. Deci $48\,307 < 48\,370$.
:::

**Ordonarea crescătoare** înseamnă să scriem numerele de la cel mai mic la cel mai mare; **descrescătoare**, de la cel mai mare la cel mai mic.

## Aproximări și rotunjiri

Uneori nu avem nevoie de numărul exact, ci de o valoare apropiată, mai ușor de reținut: „la meci au fost aproximativ $12\,000$ de spectatori”.

:::def Aproximare prin lipsă și prin adaos
Dacă $a < n < b$, unde $a$ și $b$ sunt zeci (sau sute, mii...) consecutive, atunci $a$ este **aproximarea prin lipsă**, iar $b$ este **aproximarea prin adaos** a lui $n$.
:::

De exemplu, $2\,647$ se află între $2\,600$ și $2\,700$. La sute, aproximarea prin lipsă este $2\,600$, iar cea prin adaos este $2\,700$.

:::rule Rotunjirea
Pentru a rotunji un număr la zeci (sute, mii...), ne uităm la cifra **imediat din dreapta** ordinului la care rotunjim:
- dacă este $0, 1, 2, 3$ sau $4$, păstrăm aproximarea **prin lipsă**;
- dacă este $5, 6, 7, 8$ sau $9$, luăm aproximarea **prin adaos**.
:::

::widget rotunjire

:::example
Rotunjește $2\,647$ la zeci, la sute și la mii.
???
- La zeci: cifra unităților este 7 ≥ 5, deci $2\,647 \approx 2\,650$.
- La sute: cifra zecilor este 4 < 5, deci $2\,647 \approx 2\,600$.
- La mii: cifra sutelor este 6 ≥ 5, deci $2\,647 \approx 3\,000$.
:::

:::note
Rotunjim întotdeauna pornind de la **numărul inițial**, nu de la o rotunjire făcută înainte. De exemplu, $1\,450$ rotunjit la mii este $1\,000$ (cifra sutelor este 4), chiar dacă $1\,450 \approx 1\,500$ la sute.
:::
