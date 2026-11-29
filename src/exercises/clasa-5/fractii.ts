import type { Generator } from '../types';
import { choice, field, fields, fixedChoice, fracAns, num } from '../helpers';
import { fadd, fdiv, fmul, fpow, frac, fsub, gcd, lcm, texF, texFrac, type Frac } from '../../lib/num';
import type { Rng } from '../../lib/rng';

const tf = texFrac;

/** fracție aleatoare a/b cu b în [2, maxD] */
const randFrac = (r: Rng, maxD = 12, proper = true): Frac => {
  const b = r.int(2, maxD);
  const a = proper ? r.int(1, b - 1) : r.int(1, 3 * b);
  return frac(a, b);
};
const coprimePair = (r: Rng, maxD: number) => {
  let a = 1, b = 2;
  do { b = r.int(2, maxD); a = r.int(1, 3 * b); } while (gcd(a, b) !== 1 || a % b === 0);
  return [a, b];
};

export const fractii: Generator = (d, r) => {
  if (d === 1) {
    const b = r.int(2, 15);
    const kind = r.int(0, 2);
    const a = kind === 0 ? r.int(1, b - 1) : kind === 1 ? b : r.int(b + 1, 3 * b);
    const names = ['subunitară', 'echiunitară', 'supraunitară'];
    return {
      prompt: `Cum este fracția $${tf(a, b)}$?`,
      answer: fixedChoice(names, kind),
      hint: 'Compară numărătorul cu numitorul.',
      solution: [`Numărătorul ${a} este ${kind === 0 ? 'mai mic decât' : kind === 1 ? 'egal cu' : 'mai mare decât'} numitorul ${b}, deci fracția este **${names[kind]}** (${kind === 0 ? '< 1' : kind === 1 ? '= 1' : '> 1'}).`],
    };
  }
  if (d === 2) {
    if (r.chance(0.5)) {
      const p = r.pick([5, 10, 20, 25, 30, 40, 50, 60, 75, 80, 4, 12, 35, 45]);
      return {
        prompt: `Scrie procentul $${p}\\%$ ca fracție ordinară ireductibilă.`,
        answer: fracAns(frac(p, 100), { format: 'fraction' }),
        hint: `$${p}\\% = \\dfrac{${p}}{100}$. Apoi simplifică.`,
        solution: [`$${p}\\% = ${tf(p, 100)} = ${texF(frac(p, 100))}$ (am simplificat cu ${gcd(p, 100)}).`],
      };
    }
    const b = r.int(3, 12), up = b + r.int(3, 8);
    return {
      prompt: `Câte numere naturale $x$, cu $x < ${up}$, fac fracția $\\dfrac{x}{${b}}$ supraunitară?`,
      answer: num(up - b - 1),
      hint: `Supraunitară înseamnă $x > ${b}$.`,
      solution: [`Trebuie $${b} < x < ${up}$, deci $x \\in \\{${Array.from({ length: up - b - 1 }, (_, i) => b + 1 + i).join(', ')}\\}$.`, `Sunt **${up - b - 1}** valori.`],
    };
  }
  const lo = r.int(2, 6), hi = lo + r.int(3, 7);
  const vals = Array.from({ length: hi - lo - 1 }, (_, i) => lo + 1 + i);
  return {
    prompt: `Câte numere naturale $x$ fac fracția $\\dfrac{x}{${hi}}$ subunitară și, în același timp, fracția $\\dfrac{x}{${lo}}$ supraunitară?`,
    answer: num(vals.length),
    solution: [`$\\dfrac{x}{${hi}}$ subunitară ⇒ $x < ${hi}$.`, `$\\dfrac{x}{${lo}}$ supraunitară ⇒ $x > ${lo}$.`, `Deci $x \\in \\{${vals.join(', ')}\\}$: **${vals.length}** valori.`],
  };
};

export const fractiiEchivalente: Generator = (d, r) => {
  if (d === 1) {
    const [a, b] = coprimePair(r, 9);
    const k = r.int(2, 9);
    return {
      prompt: 'Află $x$ astfel încât fracțiile să fie egale:',
      display: `\\dfrac{${a}}{${b}} = \\dfrac{x}{${b * k}}`,
      answer: num(a * k),
      hint: `Cu cât am înmulțit numitorul ${b} ca să obținem ${b * k}?`,
      solution: [`$${b * k} = ${b}\\cdot ${k}$, deci și numărătorul se înmulțește cu ${k}.`, `$x = ${a}\\cdot ${k} = ${a * k}$`],
    };
  }
  if (d === 2) {
    const same = r.chance(0.5);
    let a: number, b: number, c: number, e: number;
    if (same) { b = r.int(3, 20); a = r.int(1, 2 * b); c = r.int(1, 2 * b); while (c === a) c = r.int(1, 2 * b); e = b; }
    else { a = r.int(1, 12); b = r.int(2, 20); e = r.int(2, 20); while (e === b) e = r.int(2, 20); c = a; }
    const s = Math.sign(a * e - c * b);
    const sym = s < 0 ? '<' : s > 0 ? '>' : '=';
    return {
      prompt: 'Compară fracțiile:',
      display: `\\dfrac{${a}}{${b}} \\;\\square\\; \\dfrac{${c}}{${e}}`,
      answer: fixedChoice(['$<$', '$=$', '$>$'], s < 0 ? 0 : s === 0 ? 1 : 2),
      hint: same ? 'Același numitor: e mai mare fracția cu numărătorul mai mare.' : 'Același numărător: e mai mare fracția cu numitorul mai mic.',
      solution: [same ? `Au același numitor, comparăm numărătorii: $${a} ${sym} ${c}$.` : `Au același numărător, deci e mai mare cea cu numitorul mai mic. $${b}$ vs. $${e}$.`, `$${tf(a, b)} ${sym} ${tf(c, e)}$`],
    };
  }
  if (r.chance(0.5)) {
    const f1 = randFrac(r, 15, false), f2 = randFrac(r, 15, false);
    const s = Math.sign(f1.n * f2.d - f2.n * f1.d);
    const sym = s < 0 ? '<' : s > 0 ? '>' : '=';
    return {
      prompt: 'Compară fracțiile:',
      display: `\\dfrac{${f1.n}}{${f1.d}} \\;\\square\\; \\dfrac{${f2.n}}{${f2.d}}`,
      answer: fixedChoice(['$<$', '$=$', '$>$'], s < 0 ? 0 : s === 0 ? 1 : 2),
      hint: 'Adu fracțiile la același numitor (sau compară produsele „în cruce”).',
      solution: [
        `Numitor comun ${lcm(f1.d, f2.d)}: $${tf(f1.n, f1.d)} = ${tf(f1.n * (lcm(f1.d, f2.d) / f1.d), lcm(f1.d, f2.d))}$ și $${tf(f2.n, f2.d)} = ${tf(f2.n * (lcm(f1.d, f2.d) / f2.d), lcm(f1.d, f2.d))}$.`,
        `Deci $${tf(f1.n, f1.d)} ${sym} ${tf(f2.n, f2.d)}$.`,
      ],
    };
  }
  const [a, b] = coprimePair(r, 9);
  const k = r.int(2, 8);
  return {
    prompt: 'Află $x$ astfel încât fracțiile să fie echivalente:',
    display: `\\dfrac{${a}}{${b}} = \\dfrac{${a * k}}{x}`,
    answer: num(b * k),
    hint: 'Două fracții $\\frac{a}{b}$ și $\\frac{c}{d}$ sunt echivalente dacă $a\\cdot d = b\\cdot c$.',
    solution: [`$${a}\\cdot x = ${b}\\cdot ${a * k} = ${a * b * k}$`, `$x = ${a * b * k} : ${a} = ${b * k}$`],
  };
};

export const intregi: Generator = (d, r) => {
  const b = d === 1 ? r.int(2, 9) : r.int(3, 15);
  const w = d === 1 ? r.int(1, 5) : r.int(2, 12);
  const rest = r.int(1, b - 1);
  const a = w * b + rest;
  if ((d === 1 && r.chance(0.7)) || (d >= 2 && r.chance(0.5))) {
    return {
      prompt: `Scoate întregii din fracția $${tf(a, b)}$. Scrie numărul întregilor și fracția care rămâne.`,
      answer: fields(field(w, { label: 'întregi' }), field(frac(rest, b), { label: 'fracția rămasă', placeholder: 'ex. 2/5' })),
      hint: `Împarte ${a} la ${b}: câtul = întregii, restul = noul numărător.`,
      solution: [`$${a} : ${b} = ${w}$ rest $${rest}$.`, `$${tf(a, b)} = ${w}${tf(rest, b)}$`],
    };
  }
  const nb = d === 3 ? r.int(5, 25) : b;
  let nr = d === 3 ? r.int(1, nb - 1) : rest;
  while (gcd(nr, nb) !== 1) nr = nr === 1 ? 1 : nr - 1;
  const nw = d === 3 ? r.int(3, 20) : w;
  return {
    prompt: `Introdu întregii în fracție: scrie $${nw}${tf(nr, nb)}$ ca fracție supraunitară.`,
    answer: num(frac(nw * nb + nr, nb), { format: 'fraction', placeholder: 'ex. 17/5' }),
    hint: 'Înmulțești întregii cu numitorul și aduni numărătorul.',
    solution: [`$${nw}${tf(nr, nb)} = \\dfrac{${nw}\\cdot ${nb} + ${nr}}{${nb}} = ${tf(nw * nb + nr, nb)}$`],
  };
};

export const amplificareSimplificare: Generator = (d, r) => {
  if (d === 1) {
    const [a, b] = coprimePair(r, 12);
    const k = r.int(2, 9);
    return {
      prompt: `Simplifică fracția până obții o fracție ireductibilă:`,
      display: tf(a * k, b * k),
      answer: fracAns(frac(a, b), { format: 'fraction' }),
      hint: `Caută un divizor comun al lui ${a * k} și ${b * k}.`,
      solution: [`Împărțim numărătorul și numitorul la ${k}: $${tf(a * k, b * k)} = ${tf(a, b)}$.`, `$(${a}, ${b}) = 1$, deci fracția obținută este ireductibilă.`],
    };
  }
  if (d === 2) {
    if (r.chance(0.5)) {
      const [a, b] = coprimePair(r, 10);
      const k = r.int(2, 12);
      return {
        prompt: `Amplifică fracția $${tf(a, b)}$ astfel încât să aibă numitorul $${b * k}$. Ce numărător obții?`,
        answer: num(a * k),
        solution: [`Amplificăm cu $${b * k} : ${b} = ${k}$.`, `$${tf(a, b)} = \\dfrac{${a}\\cdot ${k}}{${b}\\cdot ${k}} = ${tf(a * k, b * k)}$`],
      };
    }
    const [a, b] = coprimePair(r, 12);
    const k = r.pick([12, 15, 18, 20, 24, 30, 36]);
    return {
      prompt: `Simplifică fracția până obții o fracție ireductibilă:`,
      display: tf(a * k, b * k),
      answer: fracAns(frac(a, b), { format: 'fraction' }),
      hint: 'Poți simplifica în mai mulți pași (cu 2, cu 3, ...) sau direct cu cel mai mare divizor comun.',
      solution: [`Cel mai mare divizor comun este $(${a * k}, ${b * k}) = ${k}$.`, `$${tf(a * k, b * k)} = ${tf(a, b)}$`],
    };
  }
  if (r.chance(0.5)) {
    const g = r.int(2, 15);
    let x = 0, y = 0;
    do { x = r.int(2, 12); y = r.int(2, 12); } while (gcd(x, y) !== 1 || x === y);
    const corr = `$${tf(x * g, y * g)}$`;
    const pairs = [[x * g + 1, y * g], [x * g, y * g + g], [x, y * g]].filter(([n, dd]) => n * y !== dd * x);
    return {
      prompt: `Care dintre fracțiile următoare este egală cu $${tf(x, y)}$?`,
      answer: choice(r, corr, pairs.map(([n, dd]) => `$${tf(n, dd)}$`)),
      solution: [`$${tf(x * g, y * g)}$ se simplifică cu ${g} și dă $${tf(x, y)}$.`],
    };
  }
  let a = 0, b = 0;
  do { a = r.int(4, 20); b = r.int(4, 20); } while (a === b || gcd(a, b) === 1 || a % b === 0 || b % a === 0);
  const L = lcm(a, b);
  return {
    prompt: `Care este cel mai mic numitor comun al fracțiilor $${tf(1, a)}$ și $${tf(1, b)}$?`,
    answer: num(L),
    hint: 'Cel mai mic numitor comun este cel mai mic multiplu comun al numitorilor.',
    solution: [`Multiplii lui ${Math.max(a, b)}: $${Array.from({ length: L / Math.max(a, b) }, (_, i) => Math.max(a, b) * (i + 1)).join(', ')}$...`, `Primul care se împarte și la ${Math.min(a, b)} este $${L}$, deci $[${a}, ${b}] = ${L}$.`],
  };
};

const stepsAdd = (f1: Frac, f2: Frac, op: '+' | '-'): string[] => {
  const L = lcm(f1.d, f2.d);
  const n1 = f1.n * (L / f1.d), n2 = f2.n * (L / f2.d);
  const res = op === '+' ? fadd(f1, f2) : fsub(f1, f2);
  const raw = op === '+' ? n1 + n2 : n1 - n2;
  const out = [];
  if (f1.d !== f2.d) {
    const conv = [f1, f2].filter((f) => f.d !== L).map((f) => `$${tf(f.n, f.d)} = ${tf(f.n * (L / f.d), L)}$`);
    out.push(`Numitorul comun este $${L}$: ${conv.join(', ')}.`);
  }
  out.push(`$${tf(n1, L)} ${op} ${tf(n2, L)} = ${tf(raw, L)}$${raw !== res.n || L !== res.d ? ` $= ${texF(res)}$ (simplificat)` : ''}`);
  return out;
};

export const adunareaFractiilor: Generator = (d, r) => {
  let f1: Frac, f2: Frac;
  if (d === 1) {
    const b = r.int(3, 15);
    const a1 = r.int(1, 2 * b), a2 = r.int(1, 2 * b);
    f1 = { n: a1, d: b };
    f2 = { n: a2, d: b };
  } else if (d === 2) {
    const b = r.int(2, 8), k = r.int(2, 4);
    f1 = frac(r.int(1, 2 * b), b);
    f2 = { n: r.int(1, 2 * b * k), d: b * k };
    if (r.chance(0.5)) [f1, f2] = [f2, f1];
  } else {
    f1 = randFrac(r, 12, false);
    f2 = randFrac(r, 12, false);
    if (f1.d === f2.d) f2 = frac(f2.n, f2.d + 1);
  }
  let op: '+' | '-' = r.chance(0.5) ? '+' : '-';
  if (op === '-' && f1.n * f2.d < f2.n * f1.d) [f1, f2] = [f2, f1];
  if (op === '-' && f1.n * f2.d === f2.n * f1.d) op = '+';
  const res = op === '+' ? fadd(f1, f2) : fsub(f1, f2);
  return {
    prompt: 'Calculează și scrie rezultatul ca fracție ireductibilă (sau număr natural):',
    display: `${tf(f1.n, f1.d)} ${op} ${tf(f2.n, f2.d)}`,
    answer: fracAns(res),
    hint: f1.d === f2.d ? 'Același numitor: aduni (scazi) numărătorii, numitorul rămâne.' : 'Adu fracțiile la același numitor.',
    solution: stepsAdd(f1, f2, op),
  };
};

export const inmultireaFractiilor: Generator = (d, r) => {
  if (d === 1) {
    const f1 = randFrac(r, 9, false), f2 = randFrac(r, 9, false);
    const res = fmul(f1, f2);
    return {
      prompt: 'Calculează (rezultatul ireductibil):',
      display: `${texF(f1)}\\cdot ${texF(f2)}`,
      answer: fracAns(res),
      hint: 'Numărător cu numărător, numitor cu numitor. Poți simplifica înainte.',
      solution: [`$${texF(f1)}\\cdot ${texF(f2)} = \\dfrac{${f1.n}\\cdot ${f2.n}}{${f1.d}\\cdot ${f2.d}} = ${tf(f1.n * f2.n, f1.d * f2.d)}$${f1.n * f2.n !== res.n || f1.d * f2.d !== res.d ? ` $= ${texF(res)}$` : ''}`],
    };
  }
  if (d === 2) {
    if (r.chance(0.6)) {
      const f1 = randFrac(r, 9, false), f2 = randFrac(r, 9, false);
      const res = fdiv(f1, f2);
      return {
        prompt: 'Calculează (rezultatul ireductibil):',
        display: `${texF(f1)} : ${texF(f2)}`,
        answer: fracAns(res),
        hint: 'Împărțirea la o fracție = înmulțirea cu inversa ei.',
        solution: [`$${texF(f1)} : ${texF(f2)} = ${texF(f1)}\\cdot ${tf(f2.d, f2.n)}$`, `$= ${tf(f1.n * f2.d, f1.d * f2.n)}$${f1.n * f2.d !== res.n || f1.d * f2.n !== res.d ? ` $= ${texF(res)}$` : ''}`],
      };
    }
    const f = randFrac(r, 6, true);
    const k = r.int(2, 3);
    const res = fpow(f, k);
    return {
      prompt: 'Calculează:',
      display: `\\left(${texF(f)}\\right)^{${k}}`,
      answer: fracAns(res),
      solution: [`$\\left(${texF(f)}\\right)^{${k}} = \\dfrac{${f.n}^{${k}}}{${f.d}^{${k}}} = ${texF(res)}$`],
    };
  }
  // a/b · c/d : e/f
  const f1 = randFrac(r, 9, false), f2 = randFrac(r, 9, false), f3 = randFrac(r, 9, false);
  const p = fmul(f1, f2);
  const res = fdiv(p, f3);
  return {
    prompt: 'Calculează (rezultatul ireductibil):',
    display: `${texF(f1)}\\cdot ${texF(f2)} : ${texF(f3)}`,
    answer: fracAns(res),
    hint: 'Înmulțirea și împărțirea se fac în ordinea în care apar, de la stânga la dreapta.',
    solution: [`$${texF(f1)}\\cdot ${texF(f2)} = ${texF(p)}$`, `$${texF(p)} : ${texF(f3)} = ${texF(p)}\\cdot ${tf(f3.d, f3.n)} = ${texF(res)}$`],
  };
};

export const fractiiDintrUnNumar: Generator = (d, r) => {
  if (d === 1) {
    if (r.chance(0.5)) {
      let a = 1, b = 2;
      do { b = r.int(2, 9); a = r.int(1, b - 1); } while (gcd(a, b) !== 1);
      const k = r.int(2, 15);
      const N = b * k;
      return {
        prompt: `Calculează $${tf(a, b)}$ din $${N}$.`,
        answer: num(a * k),
        hint: `Împarte la numitor, apoi înmulțește cu numărătorul.`,
        solution: [`$${tf(a, b)}\\cdot ${N} = ${a}\\cdot (${N} : ${b}) = ${a}\\cdot ${k} = ${a * k}$`],
      };
    }
    const p = r.pick([10, 20, 25, 50, 5, 30, 40, 75]);
    const N = r.int(1, 20) * (100 / gcd(p, 100));
    return {
      prompt: `Calculează $${p}\\%$ din $${N}$.`,
      answer: num(frac(p * N, 100)),
      solution: [`$${p}\\%$ din $${N} = \\dfrac{${p}}{100}\\cdot ${N} = ${(p * N) / 100}$`],
    };
  }
  if (d === 2) {
    if (r.chance(0.5)) {
      let a = 0, b = 0;
      do { b = r.int(2, 9); a = r.int(1, b - 1); } while (gcd(a, b) !== 1);
      const k = r.int(2, 20);
      return {
        prompt: `$${tf(a, b)}$ dintr-un număr este $${a * k}$. Care este numărul?`,
        answer: num(b * k),
        hint: `Dacă ${a} părți înseamnă ${a * k}, cât înseamnă o parte?`,
        solution: [`O parte (adică $${tf(1, b)}$ din număr): $${a * k} : ${a} = ${k}$.`, `Numărul întreg ($${tf(b, b)}$): $${k}\\cdot ${b} = ${b * k}$.`],
      };
    }
    const price = r.int(2, 30) * 10, p = r.pick([10, 20, 25, 30, 50]);
    const up = r.chance(0.5);
    const delta = (price * p) / 100;
    return {
      prompt: `Un obiect costă $${price}$ lei. Prețul ${up ? 'crește' : 'scade'} cu $${p}\\%$. Care este noul preț?`,
      answer: num(frac(up ? price * 100 + price * p : price * 100 - price * p, 100), { suffix: 'lei' }),
      solution: [`$${p}\\%$ din $${price}$ = $\\dfrac{${p}}{100}\\cdot ${price} = ${String(delta).replace('.', ',')}$ lei.`, `Noul preț: $${price} ${up ? '+' : '-'} ${String(delta).replace('.', ',')} = ${String(up ? price + delta : price - delta).replace('.', ',')}$ lei.`],
    };
  }
  // problemă cu rest: ziua 1: a/b din total; ziua 2: c/e din rest; rămân R
  let a = 0, b = 0, c = 0, e = 0;
  do { b = r.int(2, 5); a = r.int(1, b - 1); e = r.int(2, 5); c = r.int(1, e - 1); } while (gcd(a, b) !== 1 || gcd(c, e) !== 1);
  const restFrac = fmul(frac(b - a, b), frac(e - c, e)); // ce rămâne din total
  let k = r.int(2, 8);
  while ((b - a) * (e - c) * k < 6) k++;
  const total = b * e * k; // toate cantitățile ies numere naturale
  const R = (b - a) * (e - c) * k;
  const day1 = a * e * k, day2 = c * (b - a) * k;
  return {
    prompt: `Un elev citește o carte. În prima zi citește $${tf(a, b)}$ din carte, a doua zi $${tf(c, e)}$ din ce i-a rămas, iar a treia zi termină ultimele $${R}$ pagini. Câte pagini are cartea?`,
    answer: num(total, { suffix: 'pagini' }),
    hint: 'Lucrează cu fracții din total sau folosește mersul invers de la ultima zi.',
    solution: [
      `După prima zi rămân $1 - ${tf(a, b)} = ${tf(b - a, b)}$ din carte.`,
      `A doua zi citește $${tf(c, e)}$ din rest, deci rămân $${tf(e - c, e)}$ din rest, adică $${tf(e - c, e)}\\cdot ${tf(b - a, b)} = ${texF(restFrac)}$ din carte.`,
      `$${texF(restFrac)}$ din carte înseamnă $${R}$ pagini, deci $${texF(frac(1, restFrac.d))}$ din carte înseamnă $${R} : ${restFrac.n} = ${R / restFrac.n}$ pagini, iar cartea are $${R / restFrac.n}\\cdot ${restFrac.d} = ${total}$ pagini.`,
      `Verificare: ziua 1: ${day1}, ziua 2: ${day2}, ziua 3: ${R}; total ${day1 + day2 + R}.`,
    ],
  };
};
