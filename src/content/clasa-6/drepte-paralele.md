---
summary: Drepte paralele, axioma paralelelor, unghiurile formate de două drepte cu o secantă și criteriile de paralelism.
---

## Drepte paralele

:::def
Două drepte distincte din plan se numesc **paralele** dacă nu au niciun punct comun. Scriem $a \parallel b$.
:::

:::prop Axioma paralelelor (axioma lui Euclid)
Printr-un punct exterior unei drepte se poate duce **o singură** paralelă la acea dreaptă.
:::

:::prop
Dacă $a \parallel b$ și $b \parallel c$, atunci $a \parallel c$ (două drepte paralele cu a treia sunt paralele între ele).
:::

## Unghiuri formate de două drepte cu o secantă

Două drepte $a$ și $b$ tăiate de o a treia dreaptă $c$ (numită **secantă**) formează 8 unghiuri, numerotate de obicei 1, 2, 3, 4 la intersecția cu $a$ și 5, 6, 7, 8 la intersecția cu $b$.

:::rule Perechi de unghiuri
- **Alterne interne**: situate între cele două drepte, de o parte și de alta a secantei.
- **Alterne externe**: situate în afara celor două drepte, de o parte și de alta a secantei.
- **Corespondente**: situate de aceeași parte a secantei, unul între drepte și celălalt în afara lor, „pe aceeași poziție” la fiecare intersecție.
- **Interne de aceeași parte a secantei**: amândouă între drepte, de aceeași parte a secantei.
- **Externe de aceeași parte a secantei**: amândouă în afara dreptelor, de aceeași parte a secantei.
:::

## Proprietăți ale dreptelor paralele

:::prop
Dacă două drepte **paralele** sunt tăiate de o secantă, atunci:
- unghiurile **alterne interne** sunt congruente;
- unghiurile **alterne externe** sunt congruente;
- unghiurile **corespondente** sunt congruente;
- unghiurile **interne de aceeași parte** a secantei sunt suplementare;
- unghiurile **externe de aceeași parte** a secantei sunt suplementare.
:::

:::example
Dreptele $a \parallel b$ sunt tăiate de secanta $c$. Unul dintre unghiurile formate are $62^\circ$. Află măsurile celor 8 unghiuri.
???
La fiecare intersecție, unghiurile sunt $62^\circ$ și $180^\circ - 62^\circ = 118^\circ$ (câte două din fiecare, opuse la vârf).
Pentru că $a \parallel b$, la a doua intersecție se repetă aceleași măsuri: patru unghiuri de $62^\circ$ și patru de $118^\circ$.
:::

## Criterii de paralelism

Proprietățile de mai sus funcționează și invers: ele ne ajută să **demonstrăm** că două drepte sunt paralele.

:::prop Criterii de paralelism
Două drepte tăiate de o secantă sunt **paralele** dacă:
- formează o pereche de unghiuri alterne interne congruente, **sau**
- formează o pereche de unghiuri alterne externe congruente, **sau**
- formează o pereche de unghiuri corespondente congruente, **sau**
- formează o pereche de unghiuri interne (sau externe) de aceeași parte a secantei suplementare.
:::

:::example
Dreptele $a$ și $b$ sunt tăiate de secanta $c$, iar două unghiuri interne de aceeași parte a secantei au măsurile $3x + 10^\circ$ și $2x + 20^\circ$. Pentru ce valoare a lui $x$ dreptele sunt paralele?
???
Trebuie ca unghiurile să fie suplementare: $3x + 10^\circ + 2x + 20^\circ = 180^\circ$, deci $5x = 150^\circ$ și $x = 30^\circ$.
:::

:::prop
Două drepte perpendiculare pe aceeași dreaptă sunt paralele între ele.
:::

:::tip Construcția paralelei
O paralelă printr-un punct $P$ la o dreaptă $d$ se construiește cu rigla și echerul: așezi echerul cu o latură pe $d$, pui rigla lipită de cealaltă latură, apoi glisezi echerul de-a lungul riglei până ajungi la $P$.
:::
