---
summary: Reprezentarea și interpretarea dependențelor dintre mărimi prin tabele, diagrame și grafice, frecvențe și poligonul frecvențelor.
---

## Dependențe între mărimi

Multe mărimi depind una de alta: prețul plătit depinde de cantitatea cumpărată, distanța parcursă depinde de timp, temperatura depinde de ora din zi. O astfel de legătură se numește **dependență funcțională**.

:::rule Moduri de reprezentare
- **Tabel**: valorile corespunzătoare sunt scrise pe două rânduri (sau coloane).
- **Diagramă**: prin săgeți între două mulțimi.
- **Grafic**: perechile de valori sunt puncte într-un sistem de axe ortogonale.
- **Formulă**: o regulă de calcul, de exemplu $y = 3x$.
:::

:::example
Un kilogram de mere costă 4 lei. Reprezintă prin tabel și formulă dependența prețului $y$ de cantitatea $x$.
???
| $x$ (kg) | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| $y$ (lei) | 4 | 8 | 12 | 16 | 20 |

Formula: $y = 4x$. Punctele $(1, 4), (2, 8), \ldots$ reprezentate în sistemul de axe sunt situate pe o dreaptă care trece prin origine (mărimi direct proporționale).
:::

## Citirea unui grafic

:::example
Graficul temperaturii pe parcursul unei zile arată: la ora 6 erau $-2^\circ$C, la ora 12 erau $8^\circ$C, la ora 18 erau $3^\circ$C. Ce putem spune?
???
Între orele 6 și 12 temperatura a crescut cu $10^\circ$C, iar între 12 și 18 a scăzut cu $5^\circ$C. Temperatura maximă (dintre valorile citite) a fost la ora 12.
:::

## Frecvențe

:::def
Pentru un set de date:
- **frecvența absolută** a unei valori este numărul de apariții ale ei;
- **frecvența relativă** este raportul dintre frecvența absolută și numărul total de date (se exprimă adesea în procente).
:::

:::example
La un test, 25 de elevi au obținut notele: 6 (3 elevi), 7 (5 elevi), 8 (8 elevi), 9 (6 elevi), 10 (3 elevi). Calculează frecvențele relative.
???
| Nota | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|
| Frecvența absolută | 3 | 5 | 8 | 6 | 3 |
| Frecvența relativă | $12\%$ | $20\%$ | $32\%$ | $24\%$ | $12\%$ |

Suma frecvențelor relative este $100\%$.
:::

## Poligonul frecvențelor

:::def
**Poligonul frecvențelor** se obține reprezentând în sistemul de axe punctele (valoare, frecvență) și unindu-le, în ordine, prin segmente.
:::

:::example
Pentru tabelul de mai sus, punctele sunt $(6, 3)$, $(7, 5)$, $(8, 8)$, $(9, 6)$, $(10, 3)$. Linia frântă care le unește este poligonul frecvențelor; vârful ei cel mai înalt arată nota cea mai frecventă, 8.
:::

::widget grafic

:::tip
Graficul cu bare (histograma) și poligonul frecvențelor arată aceleași date. Poligonul se obține unind mijloacele părților de sus ale barelor.
:::
