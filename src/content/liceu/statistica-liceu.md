---
summary: Prelucrarea datelor statistice, frecvențe absolute și relative, media, mediana, modulul, dispersia și abaterea medie pătratică.
---

## Date statistice

:::def
O **serie statistică** este o listă de valori ale unei caracteristici măsurate pe o populație. **Frecvența absolută** $n_i$ a unei valori este numărul de apariții, iar **frecvența relativă** este $f_i = \dfrac{n_i}{n}$, unde $n$ este numărul total de date. Frecvențele relative se exprimă des în procente.
:::

:::example
Notele a 20 de elevi: nota 6 de 3 ori, 7 de 5 ori, 8 de 6 ori, 9 de 4 ori, 10 de 2 ori. Află frecvența relativă a notei 8.
???
$f = \dfrac{6}{20} = 0{,}3 = 30\%$.
:::

## Indicatori de poziție

:::def
- **Media aritmetică**: $\bar{x} = \dfrac{x_1 + x_2 + \ldots + x_n}{n}$. Dacă valorile $x_i$ apar cu frecvențele $n_i$: $\bar{x} = \dfrac{\sum n_i x_i}{\sum n_i}$.
- **Mediana**: valoarea din mijlocul seriei ordonate crescător (pentru un număr par de date, media celor două valori din mijloc).
- **Modul** (valoarea modală): valoarea cu frecvența cea mai mare.
:::

:::example
Pentru seria de note de mai sus, calculează media, mediana și modul.
???
$\bar{x} = \dfrac{3 \cdot 6 + 5 \cdot 7 + 6 \cdot 8 + 4 \cdot 9 + 2 \cdot 10}{20} = \dfrac{157}{20} = 7{,}85$.
Mediana: sunt 20 de date, cele din mijloc sunt a 10-a și a 11-a. Primele 8 sunt note de 6 și 7, iar notele 9–14 sunt de 8, deci mediana este 8.
Modul este 8 (apare de 6 ori).
:::

:::note
Media este sensibilă la valori extreme, mediana nu. De aceea, pentru salarii se raportează adesea mediana: câteva salarii foarte mari ridică mult media.
:::

## Indicatori de împrăștiere

:::def
- **Amplitudinea**: diferența dintre valoarea maximă și cea minimă.
- **Dispersia**: $\sigma^2 = \dfrac{(x_1 - \bar{x})^2 + \ldots + (x_n - \bar{x})^2}{n}$.
- **Abaterea medie pătratică** (abaterea standard): $\sigma = \sqrt{\sigma^2}$.
:::

:::rule Formula de calcul
$$\sigma^2 = \frac{x_1^2 + x_2^2 + \ldots + x_n^2}{n} - \bar{x}^2$$
:::

:::example
Calculează media și abaterea medie pătratică pentru datele 2, 4, 4, 4, 5, 5, 7, 9.
???
$\bar{x} = \dfrac{40}{8} = 5$. Abaterile la pătrat: $9, 1, 1, 1, 0, 0, 4, 16$, cu suma 32.
$\sigma^2 = \dfrac{32}{8} = 4$, deci $\sigma = 2$.
:::

:::tip Ce arată abaterea standard
Cu cât $\sigma$ este mai mic, cu atât datele sunt mai grupate în jurul mediei. Două clase pot avea aceeași medie, dar una cu note toate apropiate de medie și alta cu note foarte diferite.
:::

## Reprezentări grafice

:::note
Datele se pot reprezenta prin **tabele de frecvențe**, **diagrame cu bare** (pentru valori discrete), **histograme** (pentru date grupate pe intervale), **diagrame circulare** (unghiul sectorului este $f_i \cdot 360°$) și **poligonul frecvențelor**.
:::

:::example
Într-o diagramă circulară, ce unghi corespunde unei categorii cu frecvența relativă 25%?
???
$0{,}25 \cdot 360° = 90°$.
:::
