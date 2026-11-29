---
summary: Indicatorii tendinței centrale ai unui set de date, media, mediana și modul, cu interpretarea lor.
---

## Date statistice

Când culegem date (note, înălțimi, temperaturi), vrem să le descriem printr-un număr reprezentativ. Pentru asta folosim **indicatorii tendinței centrale**: media, mediana și modul.

## Media

:::def
**Media** unui set de date $x_1, x_2, \ldots, x_n$ este media aritmetică a lor:
$$\bar{x} = \frac{x_1 + x_2 + \ldots + x_n}{n}$$
Dacă valoarea $x_i$ apare de $f_i$ ori (frecvența ei), media este o medie ponderată: $\bar{x} = \dfrac{x_1 f_1 + \ldots + x_k f_k}{f_1 + \ldots + f_k}$.
:::

:::example
Temperaturile maxime într-o săptămână au fost: $12, 15, 14, 10, 13, 15, 12$ grade. Calculează media.
???
Suma: $91$. Media: $91 : 7 = 13$ grade.
:::

## Mediana

:::def
**Mediana** este valoarea din mijloc a datelor **ordonate crescător**:
- dacă numărul datelor este **impar**, mediana este valoarea din mijloc;
- dacă numărul datelor este **par**, mediana este media aritmetică a celor două valori din mijloc.
:::

:::example
Află mediana temperaturilor de mai sus.
???
Ordonăm: $10, 12, 12, 13, 14, 15, 15$. Sunt 7 valori, deci mediana este a patra: $13$.
:::

:::example
Află mediana setului: $4, 8, 5, 10, 7, 6$.
???
Ordonăm: $4, 5, 6, 7, 8, 10$. Valorile din mijloc sunt 6 și 7, deci mediana este $\dfrac{6 + 7}{2} = 6{,}5$.
:::

## Modul

:::def
**Modul** (valoarea modală) este valoarea care apare **cel mai des** în setul de date. Un set poate avea mai multe moduri sau niciunul.
:::

:::example
Temperaturile $10, 12, 12, 13, 14, 15, 15$ au două moduri: 12 și 15 (fiecare apare de două ori).
:::

## De ce avem nevoie de toți trei

:::tip
Media este sensibilă la valorile extreme; mediana nu. Dacă într-o firmă patru angajați câștigă câte 4 000 de lei, iar directorul 40 000 de lei, media salariilor este $\dfrac{16\,000 + 40\,000}{5} = 11\,200$ lei, deși 4 din 5 oameni câștigă 4 000. Mediana, 4 000 de lei, descrie mai bine situația.
:::

:::example
Un elev are notele: 9, 10, 10, 8, 10, 3. Calculează media, mediana și modul.
???
Media: $\dfrac{50}{6} \approx 8{,}33$.
Ordonate: $3, 8, 9, 10, 10, 10$; mediana $\dfrac{9 + 10}{2} = 9{,}5$.
Modul: $10$.
Nota 3 trage media în jos mult mai tare decât mediana.
:::

## Amplitudinea

:::def
**Amplitudinea** unui set de date este diferența dintre valoarea cea mai mare și cea mai mică. Arată cât de „împrăștiate” sunt datele.
:::

:::example
Pentru temperaturile de mai sus, amplitudinea este $15 - 10 = 5$ grade.
:::
