---
summary: Rezolvarea triunghiului dreptunghic, adică aflarea tuturor laturilor și unghiurilor din date minime, cu teorema lui Pitagora și funcții trigonometrice.
---

## Ce înseamnă rezolvarea triunghiului

:::def
A **rezolva un triunghi dreptunghic** înseamnă a afla lungimile tuturor laturilor și măsurile tuturor unghiurilor, cunoscând două elemente, dintre care cel puțin unul este o latură.
:::

:::rule Instrumente
- Suma unghiurilor ascuțite: $B + C = 90^\circ$.
- Teorema lui Pitagora: $a^2 = b^2 + c^2$ (ipotenuza $a$, catetele $b$, $c$).
- Funcțiile trigonometrice: $b = a \sin B = a \cos C$, $\;c = a \cos B$, $\;b = c\,\text{tg}\, B$.
:::

## Cazul 1: ipotenuza și un unghi ascuțit

:::example
În $\triangle ABC$, $m(\sphericalangle A) = 90^\circ$, $BC = 12$ cm, $m(\sphericalangle B) = 30^\circ$. Rezolvă triunghiul.
???
$m(\sphericalangle C) = 60^\circ$.
$AC = BC \cdot \sin B = 12 \cdot \dfrac{1}{2} = 6$ cm (cateta opusă unghiului de $30^\circ$).
$AB = BC \cdot \cos B = 12 \cdot \dfrac{\sqrt{3}}{2} = 6\sqrt{3}$ cm.
:::

## Cazul 2: o catetă și un unghi ascuțit

:::example
În $\triangle ABC$, $m(\sphericalangle A) = 90^\circ$, $AB = 5$ cm, $m(\sphericalangle B) = 45^\circ$. Rezolvă triunghiul.
???
$m(\sphericalangle C) = 45^\circ$, deci triunghiul este dreptunghic isoscel: $AC = AB = 5$ cm.
$BC = 5\sqrt{2}$ cm.
:::

:::example
În $\triangle ABC$, $m(\sphericalangle A) = 90^\circ$, $AC = 9$ cm, $m(\sphericalangle B) = 60^\circ$. Află $AB$ și $BC$.
???
$\text{tg}\, B = \dfrac{AC}{AB}$, deci $AB = \dfrac{9}{\sqrt{3}} = 3\sqrt{3}$ cm.
$\sin B = \dfrac{AC}{BC}$, deci $BC = \dfrac{9}{\sqrt{3}/2} = \dfrac{18}{\sqrt{3}} = 6\sqrt{3}$ cm.
:::

## Cazul 3: două laturi

:::example
În $\triangle ABC$, $m(\sphericalangle A) = 90^\circ$, $AB = 4\sqrt{3}$ cm, $AC = 4$ cm. Rezolvă triunghiul.
???
$BC = \sqrt{48 + 16} = \sqrt{64} = 8$ cm.
$\sin B = \dfrac{AC}{BC} = \dfrac{4}{8} = \dfrac{1}{2}$, deci $m(\sphericalangle B) = 30^\circ$ și $m(\sphericalangle C) = 60^\circ$.
:::

## Probleme practice

:::example
O scară de 5 m este sprijinită de un perete și formează cu solul un unghi de $60^\circ$. La ce înălțime atinge scara peretele?
???
Scara este ipotenuza, înălțimea este cateta opusă unghiului de $60^\circ$:
$h = 5 \cdot \sin 60^\circ = \dfrac{5\sqrt{3}}{2} \approx 4{,}33$ m.
:::

:::example
Un trapez isoscel are bazele de 16 cm și 10 cm, iar unghiurile ascuțite de $45^\circ$. Află înălțimea și aria.
???
Proiecția laturii neparalele pe baza mare: $\dfrac{16 - 10}{2} = 3$ cm. Cu unghiul de $45^\circ$, triunghiul format este dreptunghic isoscel, deci $h = 3$ cm.
$\mathcal{A} = \dfrac{(16 + 10) \cdot 3}{2} = 39\ \text{cm}^2$.
:::

:::tip
Desenează întotdeauna triunghiul, marchează unghiul drept și datele. Alege funcția trigonometrică care leagă **ce știi** de **ce cauți**.
:::
