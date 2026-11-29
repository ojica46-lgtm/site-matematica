---
summary: Ce înseamnă scrierea în baza 10, cum descompunem un număr după ordine și cum scriem numerele în baza 2.
---

## Scrierea în baza 10

Folosim zece cifre și fiecare ordin este de **10 ori** mai mare decât cel din dreapta lui: 10 unități fac o zece, 10 zeci fac o sută și așa mai departe. De aceea sistemul nostru de numerație se numește **zecimal** (în **baza 10**).

:::rule Descompunerea în baza 10
$$\overline{ab} = a\cdot 10 + b$$
$$\overline{abc} = a\cdot 100 + b\cdot 10 + c$$
$$\overline{abcd} = a\cdot 1\,000 + b\cdot 100 + c\cdot 10 + d$$
:::

Cu puteri ale lui 10:
$$4\,307 = 4\cdot 10^3 + 3\cdot 10^2 + 0\cdot 10^1 + 7\cdot 10^0$$

:::example
Arată că $\overline{ab} + \overline{ba}$ se împarte la $11$.
???
$$\overline{ab} + \overline{ba} = (10a + b) + (10b + a) = 11a + 11b = 11\cdot (a + b)$$
Rezultatul este un produs în care un factor este 11, deci se împarte la 11.
:::

## Scrierea în baza 2

Calculatoarele folosesc doar două cifre: $0$ și $1$ (curent sau lipsă de curent). În **baza 2** (sistemul **binar**), fiecare ordin este de **2 ori** mai mare decât cel din dreapta lui:

| ... | $2^5$ | $2^4$ | $2^3$ | $2^2$ | $2^1$ | $2^0$ |
|---|---|---|---|---|---|---|
| ... | 32 | 16 | 8 | 4 | 2 | 1 |

Un număr scris în baza 2 se notează cu indicele $(2)$: $\overline{1101}_{(2)}$.

::widget baza2

## Din baza 2 în baza 10

Înmulțim fiecare cifră cu puterea lui 2 corespunzătoare poziției și adunăm.

:::example
Scrie în baza 10 numărul $\overline{101101}_{(2)}$.
???
$$\overline{101101}_{(2)} = 1\cdot 2^5 + 0\cdot 2^4 + 1\cdot 2^3 + 1\cdot 2^2 + 0\cdot 2^1 + 1\cdot 2^0$$
$$= 32 + 8 + 4 + 1 = 45$$
:::

## Din baza 10 în baza 2

:::rule Metoda împărțirilor succesive
Împărțim numărul la 2, apoi câtul la 2, și tot așa, până obținem câtul 0. Resturile, citite **de jos în sus**, formează scrierea în baza 2.
:::

:::example
Scrie numărul $19$ în baza 2.
???
| Împărțirea | Câtul | Restul |
|---|---|---|
| $19 : 2$ | 9 | **1** |
| $9 : 2$ | 4 | **1** |
| $4 : 2$ | 2 | **0** |
| $2 : 2$ | 1 | **0** |
| $1 : 2$ | 0 | **1** |

Citim resturile de jos în sus: $19 = \overline{10011}_{(2)}$.
Verificare: $16 + 2 + 1 = 19$.
:::

:::tip A doua metodă
Scrie numărul ca sumă de puteri ale lui 2, pornind de la cea mai mare care încape: $19 = 16 + 2 + 1$. Pune cifra 1 la pozițiile $2^4$, $2^1$, $2^0$ și 0 în rest: $\overline{10011}_{(2)}$.
:::

:::note
În clasa a V-a scriem numere în baza 2 și le transformăm în baza 10, dar **nu** facem operații direct în baza 2.
:::
