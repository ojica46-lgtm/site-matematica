---
summary: Monoid, grup, grup abelian, exemple de grupuri, grupul claselor de resturi Zn, subgrupuri, ordinul unui element, morfisme și izomorfisme de grupuri.
---

## Monoid și grup

:::def
O mulțime $M$ cu o lege $*$ este **monoid** dacă legea este asociativă și are element neutru.
:::

:::def
$(G, *)$ este **grup** dacă:
1. legea este **asociativă**;
2. are **element neutru** $e$;
3. **orice element este simetrizabil**.
Dacă, în plus, legea este comutativă, grupul se numește **abelian** (comutativ).
:::

:::example
$(\mathbb{Z}, +)$, $(\mathbb{Q}, +)$, $(\mathbb{R}, +)$, $(\mathbb{C}, +)$, $(\mathbb{Q}^*, \cdot)$, $(\mathbb{R}^*, \cdot)$ sunt grupuri abeliene. $(\mathbb{N}, +)$ este doar monoid (2 nu are opus în $\mathbb{N}$). $(\mathcal{M}_2(\mathbb{R}), \cdot)$ este monoid necomutativ.
:::

:::example
Arată că $(\mathbb{R}, *)$, cu $x * y = x + y - 3$, este grup abelian.
???
Am verificat asociativitatea, comutativitatea, elementul neutru $e = 3$ și simetricul $x' = 6 - x \in \mathbb{R}$. Deci este grup abelian.
:::

:::prop
Într-un grup: elementul neutru și simetricul fiecărui element sunt unice; $(x * y)' = y' * x'$; se poate simplifica: $x * y = x * z \Rightarrow y = z$. Pe tabla unui grup finit, fiecare element apare o singură dată pe fiecare linie și coloană.
:::

## Grupul claselor de resturi

:::def
Pentru $n \ge 2$, $\mathbb{Z}_n = \{\hat{0}, \hat{1}, \ldots, \widehat{n - 1}\}$ este mulțimea claselor de resturi modulo $n$. Adunarea și înmulțirea se fac cu resturile: $\hat{a} + \hat{b} = \widehat{a + b}$, $\hat{a} \cdot \hat{b} = \widehat{ab}$.
:::

:::prop
$(\mathbb{Z}_n, +)$ este grup abelian cu $n$ elemente. Elementul $\hat{a}$ este inversabil la înmulțire $\iff$ $a$ și $n$ sunt prime între ele.
:::

:::example
În $\mathbb{Z}_7$, calculează $\hat{5} + \hat{4}$, $\hat{5} \cdot \hat{4}$ și inversul lui $\hat{3}$.
???
$\hat{5} + \hat{4} = \hat{9} = \hat{2}$. $\;\hat{5} \cdot \hat{4} = \widehat{20} = \hat{6}$. $\;\hat{3} \cdot \hat{5} = \widehat{15} = \hat{1}$, deci inversul lui $\hat{3}$ este $\hat{5}$.
:::

## Subgrupuri și ordinul unui element

:::def
$H \subseteq G$ este **subgrup** dacă este parte stabilă și $(H, *)$ este grup. Echivalent: $H \ne \varnothing$ și pentru orice $x, y \in H$, $x * y' \in H$.
:::

:::def
Ordinul unui element $x$ al unui grup finit este cel mai mic $n \ge 1$ cu $x^n = e$. **Ordinul grupului** este numărul elementelor sale.
:::

:::rule Teorema lui Lagrange
Într-un grup finit, ordinul oricărui subgrup și ordinul oricărui element divid ordinul grupului.
:::

## Morfisme și izomorfisme

:::def
Fie $(G, *)$ și $(H, \circ)$ grupuri. Funcția $f: G \to H$ este **morfism de grupuri** dacă
$$f(x * y) = f(x) \circ f(y) \quad \text{pentru orice } x, y \in G$$
Un morfism bijectiv se numește **izomorfism**.
:::

:::prop
Un morfism duce elementul neutru în elementul neutru și simetricul în simetric: $f(e_G) = e_H$, $f(x') = f(x)'$.
:::

:::example
Arată că $f: (\mathbb{R}, +) \to ((0, \infty), \cdot)$, $f(x) = 2^x$ este izomorfism.
???
$f(x + y) = 2^{x + y} = 2^x \cdot 2^y = f(x) f(y)$, deci este morfism. Funcția exponențială este bijectivă de la $\mathbb{R}$ la $(0, \infty)$, deci $f$ este izomorfism.
:::

:::example
Pentru $x * y = x + y - 3$ pe $\mathbb{R}$, arată că $f(x) = x + 3$ este izomorfism de la $(\mathbb{R}, +)$ la $(\mathbb{R}, *)$.
???
$f(x) * f(y) = (x + 3) + (y + 3) - 3 = x + y + 3 = f(x + y)$. $f$ este bijectivă (inversa $x - 3$), deci este izomorfism.
:::
