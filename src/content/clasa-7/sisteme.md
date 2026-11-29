---
summary: Sisteme de două ecuații liniare cu două necunoscute, rezolvarea prin metoda substituției și prin metoda reducerii.
---

## Ce este un sistem

:::def
Un **sistem de două ecuații liniare cu două necunoscute** are forma
$$\begin{cases} a_1 x + b_1 y = c_1 \\ a_2 x + b_2 y = c_2 \end{cases}$$
O **soluție** a sistemului este o pereche ordonată de numere $(x, y)$ care verifică **ambele** ecuații.
:::

:::example
Perechea $(3, 1)$ este soluție a sistemului $\begin{cases} x + y = 4 \\ x - y = 2 \end{cases}$, pentru că $3 + 1 = 4$ și $3 - 1 = 2$.
:::

## Metoda substituției

:::rule
1. Din una dintre ecuații exprimăm o necunoscută în funcție de cealaltă.
2. Înlocuim (substituim) expresia obținută în cealaltă ecuație și obținem o ecuație cu o singură necunoscută.
3. O rezolvăm, apoi aflăm și cealaltă necunoscută.
:::

:::example
Rezolvă: $\begin{cases} x + 2y = 7 \\ 3x - y = 7 \end{cases}$
???
Din prima ecuație: $x = 7 - 2y$.
Înlocuim în a doua: $3(7 - 2y) - y = 7$, deci $21 - 6y - y = 7$, adică $-7y = -14$ și $y = 2$.
$x = 7 - 4 = 3$. Soluția: $(x, y) = (3, 2)$.
Verificare: $3 + 4 = 7$ și $9 - 2 = 7$. ✓
:::

## Metoda reducerii

:::rule
1. Înmulțim ecuațiile (dacă e nevoie) cu numere convenabile, astfel încât coeficienții uneia dintre necunoscute să devină **opuși**.
2. Adunăm ecuațiile membru cu membru; acea necunoscută se „reduce”.
3. Rezolvăm ecuația obținută, apoi aflăm cealaltă necunoscută.
:::

:::example
Rezolvă: $\begin{cases} 2x + 3y = 12 \\ 5x - 2y = 11 \end{cases}$
???
Înmulțim prima ecuație cu 2 și a doua cu 3:
$4x + 6y = 24$ și $15x - 6y = 33$.
Adunăm: $19x = 57$, deci $x = 3$.
Din prima ecuație: $6 + 3y = 12$, deci $y = 2$. Soluția: $(3, 2)$.
:::

:::tip Ce metodă aleg?
Substituția e comodă când o necunoscută are coeficientul 1 sau $-1$. Reducerea e mai rapidă când coeficienții sunt numere mai mari sau sunt deja opuși.
:::

## Câte soluții poate avea un sistem

:::prop
Un sistem de două ecuații liniare cu două necunoscute poate avea:
- **o singură soluție** (sistem compatibil determinat);
- **o infinitate de soluții** (sistem compatibil nedeterminat), de exemplu $\begin{cases} x + y = 2 \\ 2x + 2y = 4 \end{cases}$;
- **nicio soluție** (sistem incompatibil), de exemplu $\begin{cases} x + y = 2 \\ x + y = 5 \end{cases}$.
:::

:::example
Rezolvă: $\begin{cases} \dfrac{x}{2} + \dfrac{y}{3} = 3 \\ x - y = 1 \end{cases}$
???
Înmulțim prima ecuație cu 6: $3x + 2y = 18$.
Din a doua: $x = y + 1$. Substituim: $3(y + 1) + 2y = 18$, deci $5y = 15$ și $y = 3$, $x = 4$.
Soluția: $(4, 3)$.
:::
