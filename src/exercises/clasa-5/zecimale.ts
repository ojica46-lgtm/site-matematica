import type { Generator } from '../types';
import { fixedChoice, fracAns, num, choice } from '../helpers';
import { dec, fadd, fdiv, fmul, fpow, frac, fsub, gcd, texF, toDecimalString, type Frac } from '../../lib/num';
import type { Rng } from '../../lib/rng';

const D = (f: Frac) => toDecimalString(f).text; // "2,35" (sau periodic "0,(3)")
const rd = (r: Rng, maxInt: number, places: number): Frac => dec(r.int(1, maxInt * 10 ** places), places);
const decAns = (f: Frac, suffix?: string) => num(f, { format: 'decimal', placeholder: 'ex. 2,5', suffix });

export const fractiiZecimale: Generator = (d, r) => {
  if (d === 1) {
    if (r.chance(0.5)) {
      const p = r.int(1, 3);
      const n = r.int(1, 10 ** (p + 1));
      return {
        prompt: `Scrie fracția $\\dfrac{${n}}{${10 ** p}}$ ca fracție zecimală.`,
        answer: decAns(frac(n, 10 ** p)),
        hint: `Numitorul are ${p} ${p === 1 ? 'zero' : 'zerouri'}, deci rezultatul are ${p} ${p === 1 ? 'zecimală' : 'zecimale'}.`,
        solution: [`$\\dfrac{${n}}{${10 ** p}} = ${D(frac(n, 10 ** p))}$`],
      };
    }
    const places = r.int(1, 3);
    let digitsInt = r.int(1, 99 * 10 ** places);
    if (digitsInt % 10 === 0) digitsInt += r.int(1, 9);
    const x = dec(digitsInt, places);
    const t = toDecimalString(x);
    const digits = t.pre;
    const pos = r.int(0, digits.length - 1);
    const name = ['zecimilor', 'sutimilor', 'miimilor'][pos];
    return {
      prompt: `Care este cifra **${name}** în numărul $${t.text}$?`,
      answer: num(Number(digits[pos])),
      solution: [`După virgulă avem, în ordine: zecimi, sutimi, miimi.`, `Cifra ${name} este **${digits[pos]}**.`],
    };
  }
  if (d === 2) {
    if (r.chance(0.5)) {
      const a = rd(r, 20, r.int(1, 3));
      let b = rd(r, 20, r.int(1, 3));
      if (r.chance(0.5)) b = fadd(a, dec(r.pick([1, -1]) * r.int(1, 9), 2));
      if (b.n <= 0) b = dec(5, 1);
      const s = Math.sign(a.n * b.d - b.n * a.d);
      return {
        prompt: 'Compară numerele:',
        display: `${D(a)} \\;\\square\\; ${D(b)}`,
        answer: fixedChoice(['$<$', '$=$', '$>$'], s < 0 ? 0 : s === 0 ? 1 : 2),
        hint: 'Compară întâi părțile întregi, apoi zecimile, sutimile...',
        solution: [`Completăm cu zerouri ca să aibă același număr de zecimale și comparăm cifră cu cifră.`, `$${D(a)} ${s < 0 ? '<' : s > 0 ? '>' : '='} ${D(b)}$`],
      };
    }
    const places = r.int(1, 2);
    const x = dec(r.int(10001, 99999), 3);
    const step = 10 ** (3 - places);
    const rounded = Math.floor((x.n * (1000 / x.d) + step / 2) / step) * step;
    const res = frac(rounded, 1000);
    const intNum = x.n * (1000 / x.d);
    const nextDigit = Math.floor(intNum / (step / 10)) % 10;
    return {
      prompt: `Rotunjește numărul $${D(x)}$ la ${places === 1 ? '**zecimi**' : '**sutimi**'}.`,
      answer: num(res, { placeholder: 'ex. 2,5' }),
      hint: `Uită-te la cifra ${places === 1 ? 'sutimilor' : 'miimilor'}.`,
      solution: [`Cifra ${places === 1 ? 'sutimilor' : 'miimilor'} este ${nextDigit}, ${nextDigit >= 5 ? 'deci rotunjim în sus' : 'deci rotunjim în jos'}.`, `Rezultat: $${D(res)}$${toDecimalString(res).pre.length < places ? ` (se poate scrie și ${D(res)}${'0'.repeat(places - toDecimalString(res).pre.length)})` : ''}.`],
    };
  }
  const p = r.int(1, 3);
  let n = r.int(1, 10 ** p * 3);
  while (n % 10 === 0) n++;
  const f = frac(n, 10 ** p);
  return {
    prompt: `Scrie numărul $${D(f)}$ ca fracție ordinară ireductibilă.`,
    answer: fracAns(f, { format: 'fraction' }),
    hint: `Scrie-l ca fracție cu numitorul ${10 ** p}, apoi simplifică.`,
    solution: [`$${D(f)} = \\dfrac{${n}}{${10 ** p}}$`, gcd(n, 10 ** p) > 1 ? `Simplificăm cu ${gcd(n, 10 ** p)}: $${texF(f)}$` : 'Fracția este deja ireductibilă.'],
  };
};

export const adunareaZecimalelor: Generator = (d, r) => {
  if (d === 1) {
    const a = rd(r, 50, 1), b = rd(r, 50, 1);
    const plus = r.chance(0.5) || a.n * b.d === b.n * a.d;
    const [x, y] = plus || a.n * b.d > b.n * a.d ? [a, b] : [b, a];
    const res = plus ? fadd(x, y) : fsub(x, y);
    return { prompt: 'Calculează:', display: `${D(x)} ${plus ? '+' : '-'} ${D(y)}`, answer: decAns(res), hint: 'Scrie numerele unul sub altul, cu virgula sub virgulă.', solution: [`Așezăm virgula sub virgulă și calculăm ca la numerele naturale.`, `$${D(x)} ${plus ? '+' : '-'} ${D(y)} = ${D(res)}$`] };
  }
  if (d === 2) {
    const a = rd(r, 100, r.int(1, 3)), b = rd(r, 100, r.int(1, 3));
    if (r.chance(0.5)) {
      const s = fadd(a, b);
      return { prompt: 'Află $x$:', display: `x + ${D(a)} = ${D(s)}`, answer: decAns(b), solution: [`$x = ${D(s)} - ${D(a)}$`, `$x = ${D(b)}$`] };
    }
    const [x, y] = a.n * b.d >= b.n * a.d ? [a, b] : [b, a];
    const res = fsub(x, y);
    if (res.n === 0) return adunareaZecimalelor(d, r);
    return { prompt: 'Calculează:', display: `${D(x)} - ${D(y)}`, answer: decAns(res), hint: 'Completează cu zerouri ca să aibă același număr de zecimale.', solution: [`$${D(x)} - ${D(y)} = ${D(res)}$`] };
  }
  const a = rd(r, 30, 2), b = rd(r, 30, 1), c = rd(r, 20, 3);
  let res = fsub(fadd(a, b), c);
  if (res.n <= 0) return adunareaZecimalelor(d, r);
  if (r.chance(0.5)) {
    return { prompt: 'Calculează:', display: `${D(a)} + ${D(b)} - ${D(c)}`, answer: decAns(res), solution: [`$${D(a)} + ${D(b)} = ${D(fadd(a, b))}$`, `$${D(fadd(a, b))} - ${D(c)} = ${D(res)}$`] };
  }
  res = fadd(fsub(fadd(a, b), c), dec(0, 0));
  const tot = fadd(a, b);
  return {
    prompt: 'Află $x$:',
    display: `${D(tot)} - x = ${D(res)}`,
    answer: decAns(c),
    hint: 'Scăzătorul = descăzutul − diferența.',
    solution: [`$x = ${D(tot)} - ${D(res)}$`, `$x = ${D(c)}$`],
  };
};

export const inmultireaZecimalelor: Generator = (d, r) => {
  if (d === 1) {
    if (r.chance(0.5)) {
      const a = rd(r, 99, r.int(1, 3)), p = r.pick([10, 100, 1000]);
      const res = fmul(a, frac(p));
      return { prompt: 'Calculează:', display: `${D(a)}\\cdot ${p}`, answer: decAns(res), hint: `Mutăm virgula cu ${String(p).length - 1} ${p === 10 ? 'poziție' : 'poziții'} spre dreapta.`, solution: [`Virgula se mută ${String(p).length - 1} ${p === 10 ? 'poziție' : 'poziții'} la dreapta: $${D(a)}\\cdot ${p} = ${D(res)}$`] };
    }
    const a = rd(r, 30, 1), k = r.int(2, 9);
    const res = fmul(a, frac(k));
    return { prompt: 'Calculează:', display: `${D(a)}\\cdot ${k}`, answer: decAns(res), solution: [`Înmulțim ca la numerele naturale și punem la rezultat atâtea zecimale câte are factorul zecimal.`, `$${D(a)}\\cdot ${k} = ${D(res)}$`] };
  }
  if (d === 2) {
    const a = rd(r, 20, 1), b = rd(r, 9, r.int(1, 2));
    const res = fmul(a, b);
    return { prompt: 'Calculează:', display: `${D(a)}\\cdot ${D(b)}`, answer: decAns(res), hint: 'Numărul de zecimale ale produsului = suma numerelor de zecimale ale factorilor.', solution: [`Înmulțim fără virgulă, apoi numărăm zecimalele: ${toDecimalString(a).pre.length} + ${toDecimalString(b).pre.length} = ${toDecimalString(a).pre.length + toDecimalString(b).pre.length}.`, `$${D(a)}\\cdot ${D(b)} = ${D(res)}$`] };
  }
  if (r.chance(0.5)) {
    const a = dec(r.int(1, 12), 1), k = r.int(2, 3);
    const res = fpow(a, k);
    return { prompt: 'Calculează:', display: `(${D(a)})^{${k}}`, answer: decAns(res), solution: [`$(${D(a)})^{${k}} = ${Array(k).fill(D(a)).join('\\cdot ')} = ${D(res)}$`] };
  }
  const a = rd(r, 10, 1), b = rd(r, 10, 1), c = rd(r, 10, 2);
  const res = fadd(fmul(a, b), c);
  return { prompt: 'Calculează:', display: `${D(a)}\\cdot ${D(b)} + ${D(c)}`, answer: decAns(res), solution: [`$${D(a)}\\cdot ${D(b)} = ${D(fmul(a, b))}$`, `$${D(fmul(a, b))} + ${D(c)} = ${D(res)}$`] };
};

export const impartireaZecimalelor: Generator = (d, r) => {
  if (d === 1) {
    if (r.chance(0.5)) {
      const k = r.int(2, 9), q = rd(r, 20, 1);
      const a = fmul(q, frac(k));
      return { prompt: 'Calculează:', display: `${D(a)} : ${k}`, answer: decAns(q), solution: [`Împărțim ca la numerele naturale; când trecem de virgulă, punem virgula la cât.`, `$${D(a)} : ${k} = ${D(q)}$`] };
    }
    const a = rd(r, 999, r.int(0, 2)), p = r.pick([10, 100, 1000]);
    const res = fdiv(a, frac(p));
    return { prompt: 'Calculează:', display: `${D(a)} : ${p}`, answer: decAns(res), hint: `Mutăm virgula cu ${String(p).length - 1} ${p === 10 ? 'poziție' : 'poziții'} spre stânga.`, solution: [`$${D(a)} : ${p} = ${D(res)}$`] };
  }
  if (d === 2) {
    const b = r.pick([2, 4, 5, 8, 20, 25]);
    let a = r.int(1, 99);
    while (a % b === 0) a++;
    const res = frac(a, b);
    return { prompt: 'Calculează (rezultatul ca fracție zecimală):', display: `${a} : ${b}`, answer: decAns(res), hint: 'Când nu se mai poate împărți, pui virgula la cât și adaugi un 0 la rest.', solution: [`$${a} : ${b} = ${D(res)}$`, `Verificare: $${D(res)}\\cdot ${b} = ${a}$`] };
  }
  let bn = r.int(2, 99);
  if (bn % 10 === 0) bn += r.int(1, 9);
  const q = rd(r, 30, 1), b = dec(bn, r.int(1, 2));
  const a = fmul(q, b);
  const pl = toDecimalString(b).pre.length;
  return {
    prompt: 'Calculează:',
    display: `${D(a)} : ${D(b)}`,
    answer: decAns(q),
    hint: 'Înmulțește ambele numere cu 10, 100... ca împărțitorul să devină număr natural.',
    solution: [`Înmulțim ambele numere cu $${10 ** pl}$: $${D(a)} : ${D(b)} = ${D(fmul(a, frac(10 ** pl)))} : ${D(fmul(b, frac(10 ** pl)))}$`, `$= ${D(q)}$`],
  };
};

export const fractiiPeriodice: Generator = (d, r) => {
  if (d === 1) {
    if (r.chance(0.5)) {
      const b = r.pick([2, 4, 5, 8, 20, 25, 50]);
      let a = r.int(1, 3 * b);
      while (gcd(a, b) !== 1) a++;
      return { prompt: `Transformă în fracție zecimală: $\\dfrac{${a}}{${b}}$.`, answer: decAns(frac(a, b)), hint: `Amplifică fracția ca numitorul să devină 10, 100 sau 1000, ori împarte ${a} la ${b}.`, solution: [`$\\dfrac{${a}}{${b}} = ${a} : ${b} = ${D(frac(a, b))}$`] };
    }
    const finite = r.chance(0.5);
    let b: number;
    if (finite) b = r.pick([4, 8, 16, 20, 25, 40, 50]);
    else b = r.pick([3, 6, 7, 9, 11, 12, 15, 30]);
    let a = r.int(1, b - 1);
    while (gcd(a, b) !== 1) a = r.int(1, b - 1);
    return {
      prompt: `Fracția $\\dfrac{${a}}{${b}}$ se transformă într-o fracție zecimală:`,
      answer: fixedChoice(['finită', 'periodică'], finite ? 0 : 1),
      hint: 'Fracția ireductibilă dă fracție zecimală finită doar dacă numitorul are ca divizori primi numai pe 2 și 5.',
      solution: [`$\\dfrac{${a}}{${b}} = ${D(frac(a, b))}$, deci este fracție zecimală **${finite ? 'finită' : 'periodică'}**.`],
    };
  }
  if (d === 2) {
    const b = r.pick([3, 6, 9, 11, 12, 15, 18, 22, 7]);
    let a = r.int(1, 2 * b);
    while (gcd(a, b) !== 1 || a % b === 0) a++;
    const f = frac(a, b);
    const t = toDecimalString(f);
    return {
      prompt: `Transformă în fracție zecimală: $\\dfrac{${a}}{${b}}$. Scrie perioada între paranteze, de exemplu $0,(3)$ sau $1,2(6)$.`,
      answer: num(f, { format: 'decimal', placeholder: 'ex. 0,(3)' }),
      hint: `Împarte ${a} la ${b} până observi că resturile se repetă.`,
      solution: [`Împărțim $${a} : ${b}$: resturile încep să se repete, deci și cifrele câtului.`, `$\\dfrac{${a}}{${b}} = ${t.text}$`],
    };
  }
  // periodică → fracție ordinară
  const simple = r.chance(0.5);
  const ip = r.int(0, 3);
  const pre = simple ? '' : String(r.int(1, 9));
  let per = String(r.int(1, 98)).padStart(r.int(1, 2), '0');
  if (/^(\d)\1*$/.test(per) && per.length > 1) per = per[0];
  if (per === '9') per = '3';
  const all = Number(`${ip}${pre}${per}`);
  const without = Number(`${ip}${pre}`);
  const den = Number('9'.repeat(per.length) + '0'.repeat(pre.length));
  const f = frac(all - without, den);
  const text = `${ip},${pre}(${per})`;
  return {
    prompt: `Scrie fracția zecimală periodică $${text}$ ca fracție ordinară ireductibilă.`,
    answer: fracAns(f, { format: 'fraction' }),
    hint: simple ? 'Periodică simplă: la numărător numărul fără virgulă minus partea întreagă; la numitor atâția de 9 câte cifre are perioada.' : 'Periodică mixtă: la numitor atâția de 9 câte cifre are perioada, urmați de atâția 0 câte cifre are partea neperiodică.',
    solution: [
      `$${text} = \\dfrac{${all} - ${without}}{${den}} = \\dfrac{${all - without}}{${den}}$`,
      gcd(all - without, den) > 1 ? `Simplificăm cu ${gcd(all - without, den)}: $${texF(f)}$` : 'Fracția este ireductibilă.',
    ],
  };
};

export const numereRationale: Generator = (d, r) => {
  if (d === 1) {
    const a = r.pick([frac(1, 2), frac(1, 4), frac(3, 4), frac(1, 5), frac(2, 5), frac(3, 10)]);
    const b = dec(r.int(1, 30), 1);
    const res = fadd(a, b);
    return {
      prompt: 'Calculează (poți scrie rezultatul ca fracție zecimală sau ca fracție ordinară):',
      display: `${texF(a)} + ${D(b)}`,
      answer: num(res),
      hint: 'Transformă fracția ordinară în fracție zecimală (sau invers).',
      solution: [`$${texF(a)} = ${D(a)}$`, `$${D(a)} + ${D(b)} = ${D(res)}$`],
    };
  }
  if (d === 2) {
    const vals = r.shuffle([dec(r.int(1, 99), 2), frac(r.int(1, 7), 8), dec(r.int(1, 9), 1), frac(r.int(1, 4), 5)]);
    const uniq = vals.filter((v, i) => vals.findIndex((w) => w.n * v.d === v.n * w.d) === i);
    if (uniq.length < 4) return numereRationale(d, r);
    const show = (f: Frac, i: number) => (i % 2 === 0 ? D(f) : texF(f));
    const labels = uniq.map((f, i) => show(f, i));
    const sorted = uniq.map((f, i) => ({ f, l: labels[i] })).sort((x, y) => x.f.n * y.f.d - y.f.n * x.f.d);
    const corr = sorted[sorted.length - 1];
    return {
      prompt: `Care este cel mai mare dintre numerele: $${labels.join(';\\ ')}$?`,
      answer: choice(r, `$${corr.l}$`, sorted.slice(0, -1).map((s) => `$${s.l}$`)),
      hint: 'Scrie toate numerele ca fracții zecimale.',
      solution: [`Scriem ca fracții zecimale: ${sorted.map((s) => `$${s.l} = ${D(s.f)}$`).join(', ')}.`, `Cel mai mare este $${corr.l}$.`],
    };
  }
  // (a + b/c) · d − e, cu rezultat frumos
  const a = dec(r.int(1, 30), 1);
  const bc = r.pick([frac(1, 2), frac(1, 4), frac(1, 5), frac(3, 4)]);
  const m = r.pick([2, 4, 5, 10]);
  const prod = fmul(fadd(a, bc), frac(m));
  const e = dec(r.int(1, Math.max(1, Math.floor((prod.n / prod.d) * 10) - 1)), 1);
  const res = fsub(prod, e);
  if (res.n < 0) return numereRationale(d, r);
  return {
    prompt: 'Calculează:',
    display: `\\left(${D(a)} + ${texF(bc)}\\right)\\cdot ${m} - ${D(e)}`,
    answer: num(res),
    hint: 'Paranteza întâi, apoi înmulțirea, apoi scăderea.',
    solution: [`$${texF(bc)} = ${D(bc)}$, deci paranteza este $${D(a)} + ${D(bc)} = ${D(fadd(a, bc))}$.`, `$${D(fadd(a, bc))}\\cdot ${m} = ${D(prod)}$`, `$${D(prod)} - ${D(e)} = ${D(res)}$`],
  };
};

const UNITS = {
  len: [['km', 1000], ['m', 1], ['dm', 0.1], ['cm', 0.01], ['mm', 0.001]] as const,
};
void UNITS;

export const problemeUnitati: Generator = (d, r) => {
  if (d === 1) {
    const t = r.int(0, 3);
    if (t === 0) {
      const v = dec(r.int(1, 99), 1);
      return { prompt: `Transformă: $${D(v)}\\ \\text{km}$ = ? m`, answer: num(fmul(v, frac(1000)), { suffix: 'm' }), solution: [`$1\\ \\text{km} = 1\\,000\\ \\text{m}$`, `$${D(v)}\\cdot 1\\,000 = ${D(fmul(v, frac(1000)))}$ m`] };
    }
    if (t === 1) {
      const v = r.int(100, 9999);
      return { prompt: `Transformă: $${v}\\ \\text{g}$ = ? kg`, answer: num(frac(v, 1000), { suffix: 'kg' }), solution: [`$1\\ \\text{kg} = 1\\,000\\ \\text{g}$`, `$${v} : 1\\,000 = ${D(frac(v, 1000))}$ kg`] };
    }
    if (t === 2) {
      const h = r.int(1, 5), m = r.pick([10, 15, 20, 30, 45, 50]);
      return { prompt: `Câte minute înseamnă $${h}$ ${h === 1 ? 'oră' : 'ore'} și $${m}$ minute?`, answer: num(h * 60 + m, { suffix: 'min' }), solution: [`$1\\ \\text{h} = 60\\ \\text{min}$`, `$${h}\\cdot 60 + ${m} = ${h * 60 + m}$ minute`] };
    }
    const lei = r.int(1, 50), bani = r.int(1, 99);
    return { prompt: `Scrie în lei: $${lei}$ lei și $${bani}$ bani.`, answer: num(dec(lei * 100 + bani, 2), { suffix: 'lei' }), solution: [`$1\\ \\text{leu} = 100\\ \\text{bani}$, deci ${bani} bani = $${D(dec(bani, 2))}$ lei.`, `Total: $${D(dec(lei * 100 + bani, 2))}$ lei`] };
  }
  if (d === 2) {
    if (r.chance(0.5)) {
      const kg = dec(r.int(2, 40), 1), price = r.int(3, 15);
      const tot = fmul(kg, frac(price));
      return { prompt: `Un kilogram de mere costă $${price}$ lei. Cât costă $${D(kg)}$ kg de mere?`, answer: num(tot, { suffix: 'lei' }), solution: [`$${D(kg)}\\cdot ${price} = ${D(tot)}$ lei`] };
    }
    const l = r.pick([1, 2, 3, 5]);
    const cup = r.pick([200, 250, 500]);
    return {
      prompt: `Câte pahare de $${cup}$ ml se pot umple dintr-o sticlă de $${l}$ ${l === 1 ? 'litru' : 'litri'}?`,
      answer: num((l * 1000) / cup, { suffix: 'pahare' }),
      solution: [`$${l}\\ \\text{l} = ${l * 1000}\\ \\text{ml}$`, `$${l * 1000} : ${cup} = ${(l * 1000) / cup}$ pahare`],
    };
  }
  if (r.chance(0.5)) {
    const speed = r.pick([4, 5, 6, 12, 15, 60, 80, 90]);
    const h = r.pick([frac(1, 2), frac(3, 2), frac(5, 2), frac(1, 4), frac(3, 4)]);
    const dist = fmul(frac(speed), h);
    const mins = fmul(h, frac(60));
    return {
      prompt: `Un vehicul parcurge $${speed}$ km într-o oră. Ce distanță parcurge în $${D(mins)}$ minute, cu aceeași viteză?`,
      answer: num(dist, { suffix: 'km' }),
      hint: `Transformă minutele în fracție de oră.`,
      solution: [`$${D(mins)}\\ \\text{min} = ${texF(h)}\\ \\text{h} = ${D(h)}\\ \\text{h}$`, `$${speed}\\cdot ${D(h)} = ${D(dist)}$ km`],
    };
  }
  const total = r.pick([2, 3, 4, 5]); // kg
  const pack = r.pick([125, 200, 250, 500]); // g
  const priceP = dec(r.int(20, 120), 1);
  const n = (total * 1000) / pack;
  if (!Number.isInteger(n)) return problemeUnitati(d, r);
  const cost = fmul(priceP, frac(n));
  return {
    prompt: `Un magazin vinde cafea în pachete de $${pack}$ g, cu $${D(priceP)}$ lei pachetul. Cât costă $${total}$ kg de cafea?`,
    answer: num(cost, { suffix: 'lei' }),
    solution: [`$${total}\\ \\text{kg} = ${total * 1000}\\ \\text{g}$, deci sunt $${total * 1000} : ${pack} = ${n}$ pachete.`, `$${n}\\cdot ${D(priceP)} = ${D(cost)}$ lei`],
  };
};
