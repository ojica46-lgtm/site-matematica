---
summary: Organizarea datelor în tabele și grafice, media aritmetică a unor date și probabilitatea realizării unui eveniment.
---

## Organizarea datelor

Datele culese (note, temperaturi, rezultate ale unui sondaj) se organizează în **tabele** și se reprezintă prin **grafice**: grafice cu bare, diagrame circulare, grafice liniare.

:::example
Notele obținute de 20 de elevi la un test:

| Nota | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|
| Număr de elevi | 1 | 2 | 4 | 6 | 4 | 3 |

Cel mai des întâlnită notă este 8 (6 elevi).
:::

::widget grafic

:::rule Media aritmetică a datelor
Adunăm toate valorile și împărțim la numărul lor. Când o valoare apare de mai multe ori, o înmulțim cu numărul de apariții.
:::

:::example
Calculează media notelor din tabelul de mai sus.
???
Suma notelor: $5 \cdot 1 + 6 \cdot 2 + 7 \cdot 4 + 8 \cdot 6 + 9 \cdot 4 + 10 \cdot 3 = 5 + 12 + 28 + 48 + 36 + 30 = 159$.
Media: $159 : 20 = 7{,}95$.
:::

:::tip Diagrama circulară
Într-o diagramă circulară, întregul cerc are $360^\circ$ și reprezintă $100\%$. O categorie care reprezintă $25\%$ din date ocupă un sector de $25\%$ din $360^\circ = 90^\circ$.
:::

## Probabilități

Un **experiment aleator** are mai multe rezultate posibile și nu știm dinainte care va apărea: aruncarea unui zar, a unei monede, extragerea unei bile dintr-o urnă.

:::def
Dacă toate rezultatele posibile au aceleași șanse, **probabilitatea** realizării unui eveniment $A$ este
$$P(A) = \frac{\text{numărul cazurilor favorabile}}{\text{numărul cazurilor posibile}}$$
:::

:::example
Se aruncă un zar. Care este probabilitatea să apară un număr par?
???
Cazuri posibile: 1, 2, 3, 4, 5, 6, adică 6.
Cazuri favorabile: 2, 4, 6, adică 3.
$P = \dfrac{3}{6} = \dfrac{1}{2}$.
:::

:::prop
- Probabilitatea este un număr între 0 și 1: $0 \le P(A) \le 1$.
- Un eveniment **imposibil** are probabilitatea 0 (de exemplu, să apară 7 la zar).
- Un eveniment **sigur** are probabilitatea 1 (să apară un număr mai mic decât 7).
:::

:::example
Într-o urnă sunt 5 bile roșii, 3 albe și 2 negre. Se extrage o bilă. Care este probabilitatea ca ea să nu fie neagră?
???
Cazuri posibile: $5 + 3 + 2 = 10$. Bile care nu sunt negre: $5 + 3 = 8$.
$P = \dfrac{8}{10} = \dfrac{4}{5} = 0{,}8 = 80\%$.
:::

:::example
Care este probabilitatea ca, alegând la întâmplare un număr de două cifre, acesta să fie divizibil cu 10?
???
Numere de două cifre: de la 10 la 99, adică 90 de numere.
Divizibile cu 10: 10, 20, ..., 90, adică 9 numere.
$P = \dfrac{9}{90} = \dfrac{1}{10}$.
:::
