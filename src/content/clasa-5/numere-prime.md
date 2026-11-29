---
summary: Numerele prime și numerele compuse, ciurul lui Eratostene și câteva proprietăți importante.
---

## Numere prime și numere compuse

:::def Număr prim
Un număr natural se numește **prim** dacă are **exact doi divizori**: pe $1$ și pe el însuși.
:::

:::def Număr compus
Un număr natural mai mare decât 1 care are **mai mult de doi divizori** se numește **compus**.
:::

:::example
- $7$ este prim: $D_7 = \{1, 7\}$.
- $15$ este compus: $D_{15} = \{1, 3, 5, 15\}$.
:::

:::note
Numerele $0$ și $1$ **nu sunt nici prime, nici compuse**. ($1$ are un singur divizor, iar $0$ are o infinitate de divizori.)
:::

## Ciurul lui Eratostene

Matematicianul grec Eratostene a găsit o metodă simplă pentru a afla numerele prime mai mici decât un număr dat:
1. Scriem numerele de la 2 la 100.
2. 2 este prim; tăiem toți ceilalți multipli ai lui 2.
3. Primul număr netăiat, 3, este prim; tăiem ceilalți multipli ai lui 3.
4. Continuăm cu 5, apoi cu 7.
5. Numerele rămase netăiate sunt prime.

::widget ciur

:::rule Numerele prime mai mici decât 100
$2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97$ (sunt 25).
:::

:::tip De ce ne oprim la 7?
Dacă un număr mai mic decât 100 ar fi compus, ar avea un divizor prim mai mic decât 10 (pentru că $11\cdot 11 = 121 > 100$). Singurele numere prime până la 10 sunt 2, 3, 5 și 7.
:::

## Proprietăți

:::prop
- $2$ este **singurul număr prim par**. Toate celelalte numere prime sunt impare.
- Există o **infinitate** de numere prime (a demonstrat Euclid, acum peste 2 000 de ani).
- Orice număr compus se poate scrie ca produs de numere prime (vei învăța asta în clasa a VI-a).
:::

:::example
Suma a două numere prime este 25. Care sunt numerele?
???
25 este impar. Suma a două numere impare este pară, deci unul dintre numere trebuie să fie par. Singurul număr prim par este 2.
Celălalt este $25 - 2 = 23$, care este prim. Numerele sunt **2 și 23**.
:::

:::rule Cum verificăm dacă un număr este prim
Încercăm să-l împărțim la numerele prime $2, 3, 5, 7, 11, \ldots$ cât timp pătratul lor nu depășește numărul. Dacă niciuna nu se împarte exact, numărul este prim.
:::

:::example
Este 91 prim?
???
91 nu se împarte la 2, 3 sau 5. Încercăm 7: $91 = 7\cdot 13$. Deci **91 este compus**. (Mulți cred greșit că 91 e prim!)
:::
