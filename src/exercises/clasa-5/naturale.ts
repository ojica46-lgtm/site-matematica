import type { Generator } from '../types';
import { choice, fixedChoice, fields, field, num } from '../helpers';
import { fmtInt } from '../../lib/num';

const roundTo = (n: number, step: number) => Math.floor((n + step / 2) / step) * step;
const STEP_NAME: Record<number, string> = { 10: 'zeci', 100: 'sute', 1000: 'mii', 10000: 'zeci de mii' };
const NEXT_RANK: Record<number, string> = { 10: 'unităților', 100: 'zecilor', 1000: 'sutelor', 10000: 'miilor' };
const RANK = ['unităților', 'zecilor', 'sutelor', 'miilor', 'zecilor de mii', 'sutelor de mii'];

export const scriereaNumerelor: Generator = (d, r) => {
  if (d === 1) {
    const t = r.int(0, 2);
    if (t === 0) {
      const n = r.int(1000, 99999);
      const k = r.int(0, String(n).length - 1);
      const digit = Math.floor(n / 10 ** k) % 10;
      return {
        prompt: `Care este cifra **${RANK[k]}** în numărul $${fmtInt(n)}$?`,
        answer: num(digit),
        hint: 'Numără pozițiile de la dreapta: unități, zeci, sute, mii...',
        solution: [`Citim cifrele de la dreapta la stânga: unități, zeci, sute, mii, zeci de mii.`, `Cifra ${RANK[k]} este **${digit}**.`],
      };
    }
    if (t === 1) {
      const step = r.pick([10, 100]);
      const n = r.int(101, 9999);
      const res = roundTo(n, step);
      return {
        prompt: `Rotunjește numărul $${fmtInt(n)}$ la **${STEP_NAME[step]}**.`,
        answer: num(res),
        hint: step === 10 ? 'Uită-te la cifra unităților: dacă e 5 sau mai mare, rotunjești în sus.' : 'Uită-te la cifra zecilor: dacă e 5 sau mai mare, rotunjești în sus.',
        solution: [
          `Ne uităm la cifra ${NEXT_RANK[step]}: ${Math.floor(n / (step / 10)) % 10}.`,
          Math.floor(n / (step / 10)) % 10 >= 5 ? 'Este cel puțin 5, deci rotunjim în sus.' : 'Este mai mică decât 5, deci rotunjim în jos.',
          `Rezultat: $${fmtInt(res)}$.`,
        ],
      };
    }
    const a = r.int(1000, 9999);
    let b = r.int(1000, 9999);
    if (b === a) b++;
    const big = Math.max(a, b);
    return {
      prompt: `Care număr este mai mare?`,
      answer: choice(r, `$${big}$`, [`$${Math.min(a, b)}$`]),
      solution: [`Au același număr de cifre, deci comparăm cifrele de la stânga la dreapta.`, `Primul loc unde diferă decide: $${big}$ este mai mare.`],
    };
  }
  if (d === 2) {
    const t = r.int(0, 2);
    if (t === 0) {
      const step = r.pick([100, 1000, 10000]);
      const n = r.int(10000, 999999);
      const res = roundTo(n, step);
      return {
        prompt: `Rotunjește numărul $${fmtInt(n)}$ la **${STEP_NAME[step]}**.`,
        answer: num(res),
        solution: [`Ne uităm la cifra ${NEXT_RANK[step]}: ${Math.floor(n / (step / 10)) % 10}.`, `${Math.floor(n / (step / 10)) % 10 >= 5 ? 'Este ≥ 5, rotunjim în sus' : 'Este < 5, rotunjim în jos'}: $${fmtInt(res)}$.`],
      };
    }
    if (t === 1) {
      const nd = r.int(3, 5);
      const kind = r.int(0, 3);
      const desc = ['cel mai mare număr natural', 'cel mai mic număr natural', 'cel mai mare număr natural cu cifre distincte', 'cel mai mic număr natural cu cifre distincte'][kind];
      let ans: number;
      if (kind === 0) ans = 10 ** nd - 1;
      else if (kind === 1) ans = 10 ** (nd - 1);
      else if (kind === 2) ans = Number('9876543210'.slice(0, nd));
      else ans = Number(('10' + '23456789').slice(0, nd));
      return {
        prompt: `Scrie ${desc} de **${nd} cifre**.`,
        answer: num(ans),
        hint: kind >= 2 ? 'Cifrele nu au voie să se repete. Prima cifră nu poate fi 0.' : 'Prima cifră nu poate fi 0.',
        solution: kind === 3 ? ['Prima cifră trebuie să fie cea mai mică cifră nenulă: 1.', 'Apoi punem cele mai mici cifre rămase, în ordine: 0, 2, 3, ...', `Rezultat: $${ans}$.`] : [`Rezultat: $${ans}$.`],
      };
    }
    const base = r.int(10, 98) * 100;
    const nums = r.shuffle([base + r.int(0, 9), base + r.int(10, 49), base + r.int(50, 99), base - r.int(1, 90)]);
    const uniq = Array.from(new Set(nums));
    const sorted = [...uniq].sort((x, y) => x - y);
    const wrong1 = [...sorted].reverse();
    const wrong2 = [sorted[1], sorted[0], ...sorted.slice(2)];
    const wrong3 = [...sorted.slice(0, -2), sorted[sorted.length - 1], sorted[sorted.length - 2]];
    const fmt = (a: number[]) => `$${a.join(' < ')}$`;
    return {
      prompt: `Care este ordonarea **crescătoare** corectă a numerelor $${uniq.join(';\\ ')}$?`,
      answer: choice(r, fmt(sorted), [fmt(wrong1), fmt(wrong2), fmt(wrong3)]),
      solution: [`Crescător înseamnă de la cel mai mic la cel mai mare.`, `Comparăm cifră cu cifră: ${fmt(sorted)}.`],
    };
  }
  const t = r.int(0, 2);
  if (t === 0) {
    const step = r.pick([10, 100]);
    const target = r.int(2, 90) * step;
    return {
      prompt: `Câte numere naturale se rotunjesc la ${STEP_NAME[step]} la $${fmtInt(target)}$?`,
      answer: num(step),
      hint: 'Găsește cel mai mic și cel mai mare număr care se rotunjesc la acest rezultat.',
      solution: [
        `Cel mai mic este $${target - step / 2}$, cel mai mare este $${target + step / 2 - 1}$.`,
        `Sunt $${target + step / 2 - 1} - ${target - step / 2} + 1 = ${step}$ numere.`,
      ],
    };
  }
  if (t === 1) {
    const c = r.int(0, 9);
    const pos = r.pick(['zecilor', 'unităților']);
    // numere de 3 cifre cu cifra dată pe poziția dată
    const ans = 9 * 10;
    return {
      prompt: `Câte numere naturale de **trei cifre** au cifra ${pos} egală cu $${c}$?`,
      answer: num(ans),
      hint: 'Numărul arată ca $\\overline{abc}$. Câte variante are fiecare cifră?',
      solution: ['Cifra sutelor poate fi 1, 2, ..., 9: 9 variante (nu poate fi 0).', `Cifra ${pos} este fixă: ${c}.`, `Cealaltă cifră poate fi 0, 1, ..., 9: 10 variante.`, `Total: $9 \\cdot 10 = 90$ numere.`],
    };
  }
  const a = r.int(2, 8);
  const n = a * 1000 + r.int(100, 999);
  const lo = Math.floor(n / 100) * 100;
  const hi = lo + 100;
  return {
    prompt: `Scrie aproximarea **prin lipsă** și aproximarea **prin adaos** la sute a numărului $${fmtInt(n)}$.`,
    answer: fields(field(lo, { label: 'prin lipsă' }), field(hi, { label: 'prin adaos' })),
    solution: [`Numărul se află între două sute consecutive: $${fmtInt(lo)} < ${fmtInt(n)} < ${fmtInt(hi)}$.`, `Prin lipsă: $${fmtInt(lo)}$, prin adaos: $${fmtInt(hi)}$.`],
  };
};

export const adunareaScaderea: Generator = (d, r) => {
  if (d === 1) {
    const a = r.int(100, 999), b = r.int(100, 999);
    if (r.chance(0.5)) return { prompt: 'Calculează:', display: `${a} + ${b}`, answer: num(a + b), solution: [`Adunăm pe coloane, unități cu unități, zeci cu zeci, sute cu sute.`, `$${a} + ${b} = ${a + b}$`] };
    const [x, y] = a > b ? [a, b] : [b, a];
    return { prompt: 'Calculează:', display: `${x} - ${y}`, answer: num(x - y), solution: [`Scădem pe coloane; când nu ajunge, ne „împrumutăm” de la ordinul următor.`, `$${x} - ${y} = ${x - y}$`, `Verificare: $${x - y} + ${y} = ${x}$.`] };
  }
  if (d === 2) {
    const t = r.int(0, 2);
    const a = r.int(1000, 9999), b = r.int(1000, 9999);
    if (t === 0) {
      return { prompt: 'Află numărul necunoscut $x$:', display: `x + ${a} = ${a + b}`, answer: num(b), hint: 'Un termen necunoscut = suma − termenul cunoscut.', solution: [`$x = ${a + b} - ${a}$`, `$x = ${b}$`] };
    }
    if (t === 1) {
      const [x, y] = a > b ? [a, b] : [b, a];
      return { prompt: 'Află numărul necunoscut $x$:', display: `${x} - x = ${x - y}`, answer: num(y), hint: 'Scăzătorul = descăzutul − diferența.', solution: [`$x = ${x} - ${x - y}$`, `$x = ${y}$`] };
    }
    const p = r.int(11, 99), q = r.int(2, 9) * 100 - p;
    const s = r.int(100, 900);
    return {
      prompt: 'Calculează cât mai simplu, grupând convenabil termenii:',
      display: `${p} + ${s} + ${q}`,
      answer: num(p + q + s),
      hint: 'Caută doi termeni care adunați dau un număr „rotund”.',
      solution: [`Folosim comutativitatea și asociativitatea: $(${p} + ${q}) + ${s}$.`, `$= ${p + q} + ${s} = ${p + q + s}$`],
    };
  }
  if (r.chance(0.5)) {
    const n = r.int(20, 200);
    return {
      prompt: 'Calculează suma (suma lui Gauss):',
      display: `1 + 2 + 3 + \\ldots + ${n}`,
      answer: num((n * (n + 1)) / 2),
      hint: 'Formula: $1 + 2 + \\ldots + n = \\dfrac{n\\cdot(n+1)}{2}$.',
      solution: [`Folosim formula $1 + 2 + \\ldots + n = \\dfrac{n\\cdot(n+1)}{2}$.`, `$\\dfrac{${n}\\cdot ${n + 1}}{2} = \\dfrac{${n * (n + 1)}}{2} = ${(n * (n + 1)) / 2}$`],
    };
  }
  const a = r.int(5, 50), cnt = r.int(10, 60), b = a + cnt - 1;
  return {
    prompt: 'Calculează suma numerelor naturale consecutive:',
    display: `${a} + ${a + 1} + ${a + 2} + \\ldots + ${b}`,
    answer: num(((a + b) * cnt) / 2),
    hint: 'Numără termenii, apoi adună primul cu ultimul termen.',
    solution: [
      `Numărul termenilor: $${b} - ${a} + 1 = ${cnt}$.`,
      `Suma = (primul + ultimul) · numărul termenilor : 2 = $(${a} + ${b})\\cdot ${cnt} : 2$.`,
      `$= ${a + b}\\cdot ${cnt} : 2 = ${(a + b) * cnt} : 2 = ${((a + b) * cnt) / 2}$`,
    ],
  };
};

export const inmultirea: Generator = (d, r) => {
  if (d === 1) {
    if (r.chance(0.5)) {
      const a = r.int(12, 99), b = r.int(2, 9);
      return { prompt: 'Calculează:', display: `${a}\\cdot ${b}`, answer: num(a * b), solution: [`$${a}\\cdot ${b} = ${a * b}$`] };
    }
    const a = r.int(2, 999), p = r.pick([10, 100, 1000]);
    return { prompt: 'Calculează:', display: `${a}\\cdot ${p}`, answer: num(a * p), hint: `Când înmulțim cu ${p}, adăugăm ${String(p).length - 1} zerouri la sfârșit.`, solution: [`Adăugăm ${String(p).length - 1} ${p === 10 ? 'zero' : 'zerouri'}: $${a}\\cdot ${p} = ${fmtInt(a * p)}$`] };
  }
  if (d === 2) {
    if (r.chance(0.5)) {
      const a = r.int(12, 99), b = r.int(12, 99);
      return { prompt: 'Calculează:', display: `${a}\\cdot ${b}`, answer: num(a * b), solution: [`$${a}\\cdot ${b} = ${a}\\cdot ${Math.floor(b / 10) * 10} + ${a}\\cdot ${b % 10} = ${a * Math.floor(b / 10) * 10} + ${a * (b % 10)} = ${a * b}$`] };
    }
    const a = r.int(3, 49);
    const s = r.pick([10, 100]);
    const b = r.int(1, s - 1), c = s - b;
    return {
      prompt: 'Calculează folosind factorul comun:',
      display: `${a}\\cdot ${b} + ${a}\\cdot ${c}`,
      answer: num(a * s),
      hint: 'Ce factor apare în ambii termeni?',
      solution: [`Factorul comun este ${a}: $${a}\\cdot ${b} + ${a}\\cdot ${c} = ${a}\\cdot (${b} + ${c})$.`, `$= ${a}\\cdot ${s} = ${a * s}$`],
    };
  }
  if (r.chance(0.5)) {
    const a = r.int(11, 99);
    const b = r.int(10, 90), c = r.int(10, 90), e = r.pick([100, 200, 300]) - b - c;
    if (e <= 0) return inmultirea(d, r);
    const s = b + c + e;
    return {
      prompt: 'Calculează folosind factorul comun:',
      display: `${a}\\cdot ${b} + ${a}\\cdot ${c} + ${a}\\cdot ${e}`,
      answer: num(a * s),
      solution: [`Scoatem factorul comun ${a}: $${a}\\cdot (${b} + ${c} + ${e})$.`, `$= ${a}\\cdot ${s} = ${fmtInt(a * s)}$`],
    };
  }
  const a = r.int(12, 60), b = r.int(110, 200), c = r.int(10, b - 10);
  return {
    prompt: 'Calculează folosind factorul comun:',
    display: `${a}\\cdot ${b} - ${a}\\cdot ${c}`,
    answer: num(a * (b - c)),
    solution: [`$${a}\\cdot ${b} - ${a}\\cdot ${c} = ${a}\\cdot (${b} - ${c})$`, `$= ${a}\\cdot ${b - c} = ${fmtInt(a * (b - c))}$`],
  };
};

export const impartirea: Generator = (d, r) => {
  if (d === 1) {
    const b = r.int(2, 9), q = r.int(11, 99);
    return { prompt: 'Calculează:', display: `${b * q} : ${b}`, answer: num(q), hint: `Ce număr înmulțit cu ${b} dă ${b * q}?`, solution: [`$${b * q} : ${b} = ${q}$, pentru că $${q}\\cdot ${b} = ${b * q}$.`] };
  }
  if (d === 2) {
    if (r.chance(0.55)) {
      const b = r.int(3, 12), q = r.int(5, 99), rest = r.int(1, b - 1), D = b * q + rest;
      return {
        prompt: `Împarte $${D}$ la $${b}$. Scrie câtul și restul.`,
        answer: fields(field(q, { label: 'câtul' }), field(rest, { label: 'restul' })),
        hint: 'Restul trebuie să fie mai mic decât împărțitorul.',
        solution: [`Căutăm cel mai mare multiplu al lui ${b} care nu depășește ${D}: $${b}\\cdot ${q} = ${b * q}$.`, `Restul: $${D} - ${b * q} = ${rest}$, și $${rest} < ${b}$.`, `Verificare (teorema împărțirii cu rest): $${D} = ${b}\\cdot ${q} + ${rest}$.`],
      };
    }
    const k = r.pick([2, 3, 4]);
    const m = r.int(10, 60);
    const vals: number[] = [];
    for (let i = 0; i < k - 1; i++) vals.push(r.int(Math.max(1, m - 20), m + 20));
    const last = m * k - vals.reduce((a, b) => a + b, 0);
    if (last < 0) return impartirea(d, r);
    vals.push(last);
    return {
      prompt: `Calculează media aritmetică a numerelor $${vals.join(';\\ ')}$.`,
      answer: num(m),
      hint: 'Aduni numerele și împarți la câte sunt.',
      solution: [`$m_a = \\dfrac{${vals.join(' + ')}}{${k}} = \\dfrac{${m * k}}{${k}} = ${m}$`],
    };
  }
  const t = r.int(0, 2);
  if (t === 0) {
    const b = r.int(5, 25), q = r.int(10, 80), rest = r.int(0, b - 1);
    return {
      prompt: `La o împărțire, împărțitorul este $${b}$, câtul este $${q}$, iar restul este $${rest}$. Află deîmpărțitul.`,
      answer: num(b * q + rest),
      hint: 'Teorema împărțirii cu rest: $D = Î\\cdot C + R$.',
      solution: [`$D = Î\\cdot C + R = ${b}\\cdot ${q} + ${rest} = ${b * q} + ${rest} = ${b * q + rest}$`],
    };
  }
  if (t === 1) {
    const b = r.int(4, 15), q = r.int(3, 30);
    return {
      prompt: `Află cel mai mare număr natural care, împărțit la $${b}$, dă câtul $${q}$.`,
      answer: num(b * q + b - 1),
      hint: 'Ca numărul să fie cât mai mare, restul trebuie să fie cât mai mare. Cât poate fi restul cel mult?',
      solution: [`Restul este mai mic decât ${b}, deci cel mai mare rest posibil este ${b - 1}.`, `$D = ${b}\\cdot ${q} + ${b - 1} = ${b * q + b - 1}$`],
    };
  }
  const b = r.int(3, 9), q = r.int(5, 40);
  return {
    prompt: `Câte numere naturale dau câtul $${q}$ la împărțirea la $${b}$?`,
    answer: num(b),
    hint: 'Restul poate fi 0, 1, 2, ... până la împărțitor − 1.',
    solution: [`Numerele sunt de forma $${b}\\cdot ${q} + r$, cu $r \\in \\{0, 1, \\ldots, ${b - 1}\\}$.`, `Sunt ${b} valori pentru rest, deci **${b}** numere (de la ${b * q} la ${b * q + b - 1}).`],
  };
};

export const puteri: Generator = (d, r) => {
  if (d === 1) {
    const t = r.int(0, 3);
    if (t === 3) {
      const a = r.int(2, 2025);
      const e = r.pick([0, 1]);
      return { prompt: 'Calculează:', display: `${a}^{${e}}`, answer: num(e === 0 ? 1 : a), solution: [e === 0 ? 'Orice număr nenul la puterea 0 este egal cu 1.' : 'Orice număr la puterea 1 este egal cu el însuși.', `$${a}^{${e}} = ${e === 0 ? 1 : a}$`] };
    }
    const [a, e] = r.pick([[2, r.int(2, 7)], [3, r.int(2, 4)], [r.int(4, 12), 2], [r.int(2, 6), 3], [10, r.int(2, 6)]] as [number, number][]);
    return { prompt: 'Calculează:', display: `${a}^{${e}}`, answer: num(a ** e), solution: [`$${a}^{${e}} = ${Array(e).fill(a).join('\\cdot ')} = ${fmtInt(a ** e)}$`] };
  }
  if (d === 2) {
    const a = r.pick([2, 3, 5, 7, 10, 13]);
    const m = r.int(2, 15), n = r.int(2, 15);
    const t = r.int(0, 2);
    if (t === 0) return { prompt: 'Scrie rezultatul ca o singură putere. Ce exponent obții?', display: `${a}^{${m}}\\cdot ${a}^{${n}} = ${a}^{\\,?}`, answer: num(m + n), hint: 'La înmulțirea puterilor cu aceeași bază, exponenții se adună.', solution: [`$${a}^{${m}}\\cdot ${a}^{${n}} = ${a}^{${m}+${n}} = ${a}^{${m + n}}$`] };
    if (t === 1) {
      const [big, small] = m >= n ? [m + 1, n] : [n + 1, m];
      return { prompt: 'Scrie rezultatul ca o singură putere. Ce exponent obții?', display: `${a}^{${big}} : ${a}^{${small}} = ${a}^{\\,?}`, answer: num(big - small), hint: 'La împărțirea puterilor cu aceeași bază, exponenții se scad.', solution: [`$${a}^{${big}} : ${a}^{${small}} = ${a}^{${big}-${small}} = ${a}^{${big - small}}$`] };
    }
    const m2 = r.int(2, 6), n2 = r.int(2, 6);
    return { prompt: 'Scrie rezultatul ca o singură putere. Ce exponent obții?', display: `\\left(${a}^{${m2}}\\right)^{${n2}} = ${a}^{\\,?}`, answer: num(m2 * n2), hint: 'La puterea unei puteri, exponenții se înmulțesc.', solution: [`$\\left(${a}^{${m2}}\\right)^{${n2}} = ${a}^{${m2}\\cdot ${n2}} = ${a}^{${m2 * n2}}$`] };
  }
  const t = r.int(0, 2);
  if (t === 0) {
    const base = r.pick([2, 3]);
    const p = r.int(4, 9), q = r.int(3, 8), s = p + q - r.int(1, 4);
    const v = base ** (p + q - s);
    return {
      prompt: 'Calculează:',
      display: `${base}^{${p}}\\cdot ${base}^{${q}} : ${base}^{${s}}`,
      answer: num(v),
      solution: [`$${base}^{${p}}\\cdot ${base}^{${q}} = ${base}^{${p + q}}$`, `$${base}^{${p + q}} : ${base}^{${s}} = ${base}^{${p + q - s}} = ${v}$`],
    };
  }
  if (t === 1) {
    // comparare: 2^(3k) cu 3^(2k)  => 8^k < 9^k
    const k = r.int(5, 40);
    const [b1, e1, b2, e2, nb1, nb2] = r.pick([
      [2, 3 * k, 3, 2 * k, 8, 9],
      [3, 3 * k, 5, 2 * k, 27, 25],
      [2, 4 * k, 3, 3 * k, 16, 27],
      [2, 5 * k, 5, 2 * k, 32, 25],
    ] as number[][]);
    const sign = nb1 < nb2 ? '<' : '>';
    const g = gcdLocal(e1, e2);
    return {
      prompt: `Compară numerele $a = ${b1}^{${e1}}$ și $b = ${b2}^{${e2}}$.`,
      answer: fixedChoice(['$a < b$', '$a = b$', '$a > b$'], sign === '<' ? 0 : 2),
      hint: 'Scrie ambele numere ca puteri cu **același exponent**.',
      solution: [
        `$a = ${b1}^{${e1}} = \\left(${b1}^{${e1 / g}}\\right)^{${g}} = ${nb1}^{${g}}$`,
        `$b = ${b2}^{${e2}} = \\left(${b2}^{${e2 / g}}\\right)^{${g}} = ${nb2}^{${g}}$`,
        `Au același exponent, deci comparăm bazele: $${nb1} ${sign} ${nb2}$, așadar $a ${sign} b$.`,
      ],
    };
  }
  const n = r.int(5, 99);
  const base = r.pick([2, 3, 7]);
  const cyc: Record<number, number[]> = { 2: [2, 4, 8, 6], 3: [3, 9, 7, 1], 7: [7, 9, 3, 1] };
  const u = cyc[base][(n - 1) % 4];
  return {
    prompt: `Care este ultima cifră a numărului $${base}^{${n}}$?`,
    answer: num(u),
    hint: `Calculează ultima cifră pentru $${base}^1, ${base}^2, ${base}^3, ${base}^4, ${base}^5$ și observă ce se repetă.`,
    solution: [
      `Ultimele cifre ale puterilor lui ${base} se repetă din 4 în 4: ${cyc[base].join(', ')}, ${cyc[base].join(', ')}, ...`,
      `$${n} = 4\\cdot ${Math.floor(n / 4)} + ${n % 4}$${n % 4 === 0 ? ', restul 0 corespunde poziției a 4-a din ciclu' : `, restul ${n % 4} ne duce la poziția ${n % 4} din ciclu`}.`,
      `Ultima cifră este **${u}**.`,
    ],
  };
};
const gcdLocal = (a: number, b: number): number => (b ? gcdLocal(b, a % b) : a);

export const bazeNumeratie: Generator = (d, r) => {
  if (d === 1) {
    const n = r.int(3, 31);
    const bin = n.toString(2);
    const parts = bin.split('').map((c, i) => (c === '1' ? 2 ** (bin.length - 1 - i) : 0)).filter(Boolean);
    return {
      prompt: `Scrie în baza 10 numărul $\\overline{${bin}}_{(2)}$.`,
      answer: num(n),
      hint: 'Fiecare cifră 1 valorează o putere a lui 2: 1, 2, 4, 8, 16... de la dreapta la stânga.',
      solution: [`$\\overline{${bin}}_{(2)} = ${bin.split('').map((c, i) => `${c}\\cdot 2^{${bin.length - 1 - i}}`).join(' + ')}$`, `$= ${parts.join(' + ')} = ${n}$`],
    };
  }
  if (d === 2) {
    if (r.chance(0.5)) {
      const n = r.int(5, 63);
      const bin = n.toString(2);
      const steps: string[] = [];
      let x = n;
      while (x > 0) { steps.push(`$${x} : 2 = ${Math.floor(x / 2)}$ rest ${x % 2}`); x = Math.floor(x / 2); }
      return {
        prompt: `Scrie numărul $${n}$ în baza 2.`,
        answer: { kind: 'text', accepted: [bin, `${bin}(2)`, `${bin}_2`, `${bin}_(2)`], placeholder: 'ex. 1011' },
        hint: 'Împarte repetat la 2 și citește resturile de jos în sus.',
        solution: [...steps, `Citim resturile de jos în sus: $${n} = \\overline{${bin}}_{(2)}$.`],
      };
    }
    const a = r.int(1, 9), b = r.int(0, 9), c = r.int(0, 9);
    const n = 100 * a + 10 * b + c;
    return {
      prompt: `Completează scrierea în baza 10: $${n} = ${a}\\cdot 100 + ${b}\\cdot 10 + x$. Cât este $x$?`,
      answer: num(c),
      solution: [`$${n} = ${a}\\cdot 100 + ${b}\\cdot 10 + ${c}$, deci $x = ${c}$.`],
    };
  }
  if (r.chance(0.5)) {
    const s = r.int(5, 17);
    return {
      prompt: `Cifrele $a$ și $b$ (nenule) au suma $a + b = ${s}$. Calculează $\\overline{ab} + \\overline{ba}$.`,
      answer: num(11 * s),
      hint: 'Scrie $\\overline{ab} = 10a + b$ și $\\overline{ba} = 10b + a$.',
      solution: ['$\\overline{ab} + \\overline{ba} = (10a + b) + (10b + a) = 11a + 11b = 11\\cdot (a + b)$', `$= 11\\cdot ${s} = ${11 * s}$`],
    };
  }
  const n = r.int(64, 255);
  const bin = n.toString(2);
  return {
    prompt: `Scrie numărul $${n}$ în baza 2.`,
    answer: { kind: 'text', accepted: [bin, `${bin}(2)`, `${bin}_2`], placeholder: 'ex. 1011' },
    hint: 'Caută cea mai mare putere a lui 2 care încape în număr (128, 64, 32...).',
    solution: [`Descompunem în puteri ale lui 2: $${n} = ${bin.split('').map((c, i) => (c === '1' ? 2 ** (bin.length - 1 - i) : 0)).filter(Boolean).join(' + ')}$.`, `Deci $${n} = \\overline{${bin}}_{(2)}$.`],
  };
};
