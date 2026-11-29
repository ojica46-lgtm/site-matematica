---
summary: Adunarea și scăderea radicalilor asemenea, operații cu numere reale, factor comun și ordinea operațiilor cu radicali.
---

## Radicali asemenea

:::def
Expresiile de forma $a\sqrt{n}$ și $b\sqrt{n}$ (cu **același** număr sub radical) se numesc **radicali asemenea**.
:::

:::rule
Radicalii asemenea se adună și se scad la fel ca termenii asemenea: adunăm (scădem) coeficienții și păstrăm radicalul.
$$a\sqrt{n} + b\sqrt{n} = (a + b)\sqrt{n}$$
:::

:::example
$3\sqrt{2} + 5\sqrt{2} = 8\sqrt{2}$, $\quad 7\sqrt{3} - 10\sqrt{3} = -3\sqrt{3}$, $\quad \sqrt{5} + \sqrt{5} = 2\sqrt{5}$.
:::

:::tip
Dacă radicalii nu par asemenea, scoate factorii de sub radical: s-ar putea să devină asemenea.
:::

:::example
Calculează $\sqrt{12} + \sqrt{27} - \sqrt{48}$.
???
$\sqrt{12} = 2\sqrt{3}$, $\sqrt{27} = 3\sqrt{3}$, $\sqrt{48} = 4\sqrt{3}$.
$2\sqrt{3} + 3\sqrt{3} - 4\sqrt{3} = \sqrt{3}$.
:::

:::example
Calculează $\sqrt{50} - \sqrt{18} + \sqrt{8} + \sqrt{3}$.
???
$5\sqrt{2} - 3\sqrt{2} + 2\sqrt{2} + \sqrt{3} = 4\sqrt{2} + \sqrt{3}$.
Ultimul termen nu este asemenea cu ceilalți, deci rezultatul rămâne $4\sqrt{2} + \sqrt{3}$.
:::

## Proprietățile operațiilor în ℝ

:::prop
Adunarea și înmulțirea numerelor reale au aceleași proprietăți ca în $\mathbb{Q}$: comutativitate, asociativitate, element neutru (0, respectiv 1), opus, invers pentru numerele nenule și **distributivitatea** înmulțirii față de adunare:
$$a(b + c) = ab + ac$$
:::

:::example
Calculează $\sqrt{2}(\sqrt{8} - 3\sqrt{2})$.
???
$\sqrt{2} \cdot \sqrt{8} - 3\sqrt{2} \cdot \sqrt{2} = 4 - 3 \cdot 2 = 4 - 6 = -2$.
:::

:::example
Calculează $(2 + \sqrt{3})(1 - \sqrt{3})$.
???
$2 - 2\sqrt{3} + \sqrt{3} - 3 = -1 - \sqrt{3}$.
:::

## Factor comun

:::example
Dă factor comun: $\sqrt{6} + \sqrt{10}$.
???
$\sqrt{6} = \sqrt{2} \cdot \sqrt{3}$ și $\sqrt{10} = \sqrt{2} \cdot \sqrt{5}$, deci $\sqrt{6} + \sqrt{10} = \sqrt{2}(\sqrt{3} + \sqrt{5})$.
:::

## Ordinea operațiilor

:::example
Calculează $\left(\sqrt{75} - 2\sqrt{3}\right) : \sqrt{3} + \sqrt{2} \cdot \sqrt{32}$.
???
$\sqrt{75} - 2\sqrt{3} = 5\sqrt{3} - 2\sqrt{3} = 3\sqrt{3}$; $\;3\sqrt{3} : \sqrt{3} = 3$.
$\sqrt{2} \cdot \sqrt{32} = \sqrt{64} = 8$.
Rezultatul: $3 + 8 = 11$.
:::

:::note
$2 + 3\sqrt{5}$ **nu** este egal cu $5\sqrt{5}$! Un număr fără radical și un radical nu se pot aduna într-un singur termen.
:::
