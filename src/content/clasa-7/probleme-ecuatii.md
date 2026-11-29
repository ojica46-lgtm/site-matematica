---
summary: Etapele rezolvării problemelor cu ajutorul ecuațiilor și sistemelor de ecuații, cu probleme de numere, de vârste, de mișcare și de amestec.
---

## Etapele rezolvării

:::rule
1. **Citim atent** problema și stabilim ce se cere.
2. **Alegem necunoscutele** și le notăm.
3. **Scriem ecuația** (sau sistemul) cu ajutorul datelor.
4. **Rezolvăm** ecuația (sistemul).
5. **Verificăm** soluția în enunțul problemei (nu doar în ecuație!) și **formulăm răspunsul**.
:::

:::note
Soluția trebuie să aibă sens în contextul problemei: un număr de persoane trebuie să fie natural, o lungime pozitivă etc.
:::

## Probleme cu o necunoscută

:::example
Perimetrul unui dreptunghi este 46 cm, iar lungimea este cu 7 cm mai mare decât lățimea. Află dimensiunile.
???
Fie $l$ lățimea; lungimea este $l + 7$.
$2(l + l + 7) = 46$, deci $2l + 7 = 23$, $l = 8$ cm și $L = 15$ cm.
:::

:::example
Un biciclist parcurge un drum în 3 ore. Dacă ar merge cu 5 km/h mai repede, l-ar parcurge în 2 ore. Ce lungime are drumul?
???
Fie $v$ viteza. Distanța este aceeași: $3v = 2(v + 5)$, deci $3v = 2v + 10$ și $v = 10$ km/h.
Drumul are $3 \cdot 10 = 30$ km.
:::

## Probleme cu sisteme

:::example
Într-o curte sunt găini și iepuri: în total 20 de capete și 56 de picioare. Câte găini și câți iepuri sunt?
???
Fie $g$ găinile și $i$ iepurii.
$\begin{cases} g + i = 20 \\ 2g + 4i = 56 \end{cases}$
Din prima, $g = 20 - i$. Înlocuim: $40 - 2i + 4i = 56$, deci $2i = 16$ și $i = 8$, $g = 12$.
Sunt 12 găini și 8 iepuri. Verificare: $24 + 32 = 56$ picioare. ✓
:::

:::example
2 caiete și 3 pixuri costă 19 lei, iar 3 caiete și 2 pixuri costă 21 de lei. Cât costă un caiet și cât un pix?
???
$\begin{cases} 2c + 3p = 19 \\ 3c + 2p = 21 \end{cases}$
Adunând: $5c + 5p = 40$, deci $c + p = 8$.
Scăzând prima din a doua: $c - p = 2$.
De aici $c = 5$ lei și $p = 3$ lei.
:::

:::example
Suma a două numere este 60, iar dacă îl împărțim pe cel mare la cel mic obținem câtul 3 și restul 4. Află numerele.
???
$\begin{cases} a + b = 60 \\ a = 3b + 4 \end{cases}$ (cu $b > 4$).
$3b + 4 + b = 60$, deci $4b = 56$, $b = 14$ și $a = 46$.
Verificare: $46 = 3 \cdot 14 + 4$, iar restul $4 < 14$. ✓
:::

## Probleme de amestec

:::example
Câți litri de soluție de concentrație $20\%$ și câți de concentrație $50\%$ trebuie amestecați pentru a obține 30 de litri de soluție de concentrație $30\%$?
???
Fie $x$ litri de $20\%$ și $y$ litri de $50\%$.
$\begin{cases} x + y = 30 \\ 0{,}2x + 0{,}5y = 0{,}3 \cdot 30 = 9 \end{cases}$
Din prima, $x = 30 - y$: $6 - 0{,}2y + 0{,}5y = 9$, deci $0{,}3y = 3$ și $y = 10$, $x = 20$.
Se amestecă 20 de litri de $20\%$ cu 10 litri de $50\%$.
:::
