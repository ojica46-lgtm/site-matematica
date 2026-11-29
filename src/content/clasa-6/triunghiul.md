---
summary: Triunghiul și elementele lui, clasificarea triunghiurilor după laturi și după unghiuri, perimetrul, construcția triunghiurilor și inegalitatea triunghiului.
---

## Ce este un triunghi

:::def
Fie $A$, $B$, $C$ trei puncte **necoliniare**. Figura formată din segmentele $[AB]$, $[BC]$, $[CA]$ se numește **triunghi** și se notează $\triangle ABC$.
:::

:::rule Elementele triunghiului
- **Vârfurile**: punctele $A$, $B$, $C$.
- **Laturile**: segmentele $[AB]$, $[BC]$, $[CA]$.
- **Unghiurile**: $\sphericalangle A = \sphericalangle BAC$, $\sphericalangle B = \sphericalangle ABC$, $\sphericalangle C = \sphericalangle ACB$.
- Latura $[BC]$ este **opusă** unghiului $A$; unghiul $A$ este **opus** laturii $[BC]$. Laturile $[AB]$ și $[AC]$ sunt **alăturate** unghiului $A$.
:::

## Perimetrul

:::def
**Perimetrul** triunghiului este suma lungimilor laturilor:
$$P_{\triangle ABC} = AB + BC + CA$$
:::

## Clasificarea triunghiurilor

:::rule După laturi
- **Scalen** (oarecare): laturile au lungimi diferite.
- **Isoscel**: are două laturi congruente (numite laturi congruente; a treia se numește bază).
- **Echilateral**: are toate laturile congruente.
:::

:::rule După unghiuri
- **Ascuțitunghic**: toate unghiurile sunt ascuțite.
- **Dreptunghic**: are un unghi drept. Laturile care formează unghiul drept se numesc **catete**, iar latura opusă unghiului drept se numește **ipotenuză**.
- **Obtuzunghic**: are un unghi obtuz.
:::

:::note
Un triunghi echilateral este și isoscel (are cu siguranță două laturi congruente). Un triunghi poate fi în același timp dreptunghic și isoscel.
:::

## Inegalitatea triunghiului

:::prop
În orice triunghi, lungimea fiecărei laturi este **mai mică decât suma** celorlalte două:
$$AB < AC + CB, \quad BC < BA + AC, \quad CA < CB + BA$$
:::

:::example
Pot fi 3 cm, 4 cm și 8 cm lungimile laturilor unui triunghi?
???
Nu: $8 > 3 + 4 = 7$. Cele două segmente scurte nu „ajung” să se întâlnească.
Cu 3 cm, 4 cm și 6 cm se poate ($6 < 7$).
:::

:::tip Verificare rapidă
Este suficient să verifici că **latura cea mai mare** este mai mică decât suma celorlalte două.
:::

## Construcția triunghiurilor

Un triunghi se poate construi (cu rigla, compasul și raportorul) dacă se cunosc:

:::rule
- **două laturi și unghiul dintre ele** (LUL);
- **o latură și cele două unghiuri alăturate ei** (ULU);
- **toate cele trei laturi** (LLL), dacă respectă inegalitatea triunghiului.
:::

:::example
Construiește triunghiul $ABC$ cu $AB = 5$ cm, $BC = 4$ cm, $AC = 3$ cm.
???
Trasează $[AB]$ de 5 cm. Cu centrul în $A$ trasează un arc de rază 3 cm; cu centrul în $B$ un arc de rază 4 cm. Punctul de intersecție al arcelor este $C$.
:::
