---
summary: Sfera și bila, secțiuni plane în sferă, aria sferei și volumul sferei, cu probleme în care corpurile sunt înscrise unele în altele.
---

## Sfera

:::def
**Sfera** de centru $O$ și rază $R$ este mulțimea punctelor din spațiu situate la distanța $R$ de $O$. **Corpul sferic** (bila) este sfera împreună cu interiorul ei.
:::

:::prop Secțiuni în sferă
Orice plan care intersectează sfera o taie după un **cerc**. Dacă planul este la distanța $d < R$ de centru, raza cercului de secțiune este
$$r = \sqrt{R^2 - d^2}$$
Planul care trece prin centru taie sfera după un **cerc mare**, cu raza $R$.
:::

:::example
O sferă cu raza de 13 cm este secționată de un plan aflat la 5 cm de centru. Află raza secțiunii.
???
$r = \sqrt{169 - 25} = \sqrt{144} = 12$ cm.
:::

## Aria și volumul

:::rule
$$\mathcal{A} = 4\pi R^2 \qquad V = \frac{4\pi R^3}{3}$$
:::

:::example
Află aria și volumul unei sfere cu raza de 3 cm.
???
$\mathcal{A} = 4\pi \cdot 9 = 36\pi\ \text{cm}^2$.
$V = \dfrac{4\pi \cdot 27}{3} = 36\pi\ \text{cm}^3$.
:::

:::example
Volumul unei sfere este $288\pi\ \text{cm}^3$. Află raza.
???
$\dfrac{4\pi R^3}{3} = 288\pi$, deci $R^3 = 216$ și $R = 6$ cm.
:::

:::fun
Arhimede a descoperit că sfera înscrisă într-un cilindru echilateral are volumul egal cu $\dfrac{2}{3}$ din volumul cilindrului. A fost atât de mândru de descoperire încât a cerut ca pe mormântul lui să fie desenate o sferă și un cilindru.
:::

## Corpuri înscrise

:::example
O sferă este înscrisă într-un cub cu muchia de 10 cm (este tangentă la toate fețele). Află volumul sferei.
???
Diametrul sferei este egal cu muchia cubului: $2R = 10$, deci $R = 5$ cm.
$V = \dfrac{4\pi \cdot 125}{3} = \dfrac{500\pi}{3}\ \text{cm}^3$.
:::

:::example
Un cub cu muchia de 4 cm este înscris într-o sferă (vârfurile lui sunt pe sferă). Află raza sferei.
???
Diametrul sferei este diagonala cubului: $2R = 4\sqrt{3}$, deci $R = 2\sqrt{3}$ cm.
:::

## Rezumat: formulele corpurilor rotunde

| Corpul | Aria laterală | Volumul |
|---|---|---|
| cilindru | $2\pi R G$ | $\pi R^2 G$ |
| con | $\pi R G$ | $\dfrac{\pi R^2 h}{3}$ |
| trunchi de con | $\pi G(R + r)$ | $\dfrac{\pi h}{3}(R^2 + r^2 + Rr)$ |
| sferă | $4\pi R^2$ (aria sferei) | $\dfrac{4\pi R^3}{3}$ |
