---
summary: Împărțirea exactă, împărțirea cu rest, teorema împărțirii cu rest și media aritmetică.
---

## Împărțirea cu rest zero

$$a : b = c \quad \text{dacă } c\cdot b = a \quad (b \neq 0)$$

$a$ se numește **deîmpărțit**, $b$ **împărțitor**, iar $c$ **cât**. Împărțirea este operația inversă înmulțirii.

:::note Nu se împarte la zero!
Împărțirea la $0$ **nu are sens**. În schimb, $0 : b = 0$ pentru orice $b \neq 0$.
:::

:::prop
- $a : 1 = a$
- $a : a = 1$, pentru $a \neq 0$
- Împărțirea nu este comutativă: $12 : 4 = 3$, dar $4 : 12$ nu dă un număr natural.
:::

:::tip
Ca să împărțim la $10$, $100$, $1\,000$ un număr care se termină cu cel puțin atâtea zerouri, tăiem zerourile de la sfârșit: $45\,000 : 100 = 450$.
:::

## Împărțirea cu rest

Nu orice împărțire „iese exact”. Dacă împărțim $23$ bomboane la $5$ copii, fiecare primește $4$ și rămân $3$.

::widget impartire

:::def Teorema împărțirii cu rest
Pentru orice numere naturale $D$ și $Î$, cu $Î \neq 0$, există și sunt unice numerele naturale $C$ și $R$ astfel încât:
$$D = Î\cdot C + R, \qquad R < Î$$
$D$ = deîmpărțitul, $Î$ = împărțitorul, $C$ = câtul, $R$ = restul.
:::

:::rule
Restul este întotdeauna **mai mic decât împărțitorul**. La împărțirea la $5$, restul poate fi doar $0, 1, 2, 3$ sau $4$.
:::

:::example
Împarte $158$ la $7$.
???
$7\cdot 22 = 154$ și $7\cdot 23 = 161 > 158$. Deci câtul este $22$, iar restul este $158 - 154 = 4$.
$$158 = 7\cdot 22 + 4, \quad 4 < 7$$
:::

:::example
Care este cel mai mare număr natural care, împărțit la $9$, dă câtul $12$?
???
Ca numărul să fie cât mai mare, restul trebuie să fie cât mai mare: cel mult $8$.
$$D = 9\cdot 12 + 8 = 116$$
:::

## Media aritmetică

:::def
**Media aritmetică** a mai multor numere este suma lor împărțită la câte numere sunt.
$$m_a = \dfrac{a + b}{2} \qquad m_a = \dfrac{a + b + c}{3} \qquad \ldots$$
:::

:::example
Un elev are notele $8$, $9$, $10$ și $9$. Care este media lui?
???
$$m_a = \dfrac{8 + 9 + 10 + 9}{4} = \dfrac{36}{4} = 9$$
:::

:::fun
Media aritmetică a două numere se află pe axă **exact la mijloc** între ele. De exemplu, media lui $4$ și $10$ este $7$, care e la distanța $3$ de fiecare.
:::
