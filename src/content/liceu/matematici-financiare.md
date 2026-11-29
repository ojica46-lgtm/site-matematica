---
summary: Procente, majorări și reduceri succesive, TVA, dobânda simplă și dobânda compusă, credite și economii.
---

## Procente

:::rule
- $p\%$ din $N$ este $\dfrac{p}{100} \cdot N$.
- O **majorare** cu $p\%$ înmulțește valoarea cu $1 + \dfrac{p}{100}$, iar o **reducere** cu $p\%$ o înmulțește cu $1 - \dfrac{p}{100}$.
:::

:::example
Un produs costă 200 de lei. Prețul crește cu 10%, apoi scade cu 10%. Cât costă la final?
???
$200 \cdot 1{,}1 \cdot 0{,}9 = 198$ lei. Prețul final este mai mic decât cel inițial, pentru că a doua procentare se aplică unei sume mai mari.
:::

:::note
Majorările și reducerile succesive **nu** se adună. O creștere de 10% urmată de una de 20% înseamnă $1{,}1 \cdot 1{,}2 = 1{,}32$, adică o creștere totală de 32%, nu de 30%.
:::

## TVA

:::rule
Dacă prețul fără TVA este $P$ și cota este $t\%$, prețul cu TVA este $P\left(1 + \dfrac{t}{100}\right)$. Invers, din prețul cu TVA $P'$ obținem $P = \dfrac{P'}{1 + \frac{t}{100}}$.
:::

:::example
Un produs costă 238 de lei cu TVA de 19%. Cât este prețul fără TVA și cât este TVA-ul?
???
$P = \dfrac{238}{1{,}19} = 200$ lei, iar TVA-ul este $38$ de lei.
:::

## Dobânda simplă

:::rule
Pentru o sumă $S_0$ depusă cu dobânda anuală $p\%$, timp de $n$ ani, cu dobânda calculată doar la suma inițială:
$$D = S_0 \cdot \frac{p}{100} \cdot n, \qquad S_n = S_0\left(1 + \frac{p \cdot n}{100}\right)$$
:::

:::example
Ce dobândă simplă aduc 5 000 de lei depuși 3 ani cu 4% pe an?
???
$D = 5\,000 \cdot 0{,}04 \cdot 3 = 600$ lei.
:::

## Dobânda compusă

:::rule
Dacă dobânda se adaugă la sumă în fiecare an („se capitalizează”), după $n$ ani suma devine
$$S_n = S_0\left(1 + \frac{p}{100}\right)^n$$
Sumele de la an la an formează o progresie geometrică cu rația $1 + \dfrac{p}{100}$.
:::

:::example
Se depun 10 000 de lei cu dobândă compusă de 5% pe an. Ce sumă va fi după 2 ani?
???
$S_2 = 10\,000 \cdot 1{,}05^2 = 10\,000 \cdot 1{,}1025 = 11\,025$ lei.
:::

:::example
Cu ce procent anual (dobândă compusă) devine o sumă de 1,21 ori mai mare în 2 ani?
???
$\left(1 + \dfrac{p}{100}\right)^2 = 1{,}21$, deci $1 + \dfrac{p}{100} = 1{,}1$ și $p = 10$.
:::

:::tip
Pentru durate lungi, diferența dintre dobânda simplă și cea compusă devine mare: la 10% pe an, în 20 de ani dobânda simplă triplează suma, iar cea compusă o înmulțește cu aproape 6,7.
:::

## Credite

:::note
La un credit, **DAE** (dobânda anuală efectivă) include toate costurile (dobândă, comisioane) și este indicatorul corect pentru compararea ofertelor. Rata lunară se calculează din suma împrumutată, dobândă și număr de luni.
:::

:::example
Un credit de 12 000 de lei se rambursează în 12 rate egale cu dobândă simplă de 10% pe an, calculată la suma inițială. Cât este o rată?
???
Dobânda pe un an este $1\,200$ de lei, deci totalul de plată este $13\,200$ de lei, iar o rată este $1\,100$ de lei.
:::
