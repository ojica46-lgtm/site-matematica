import type { Generator } from '../types';
import { choice, num, yesNo } from '../helpers';
import { digitSum, divisors, gcd, isPrime, lcm } from '../../lib/num';

const set = (a: number[]) => `\\{${a.join(', ')}\\}`;

export const divizoriMultipli: Generator = (d, r) => {
  if (d === 1) {
    if (r.chance(0.5)) {
      const b = r.int(2, 12);
      const yes = r.chance(0.5);
      const a = yes ? b * r.int(2, 15) : b * r.int(2, 15) + r.int(1, b - 1);
      return {
        prompt: `Este $${b}$ un divizor al lui $${a}$?`,
        answer: yesNo(yes),
        solution: yes ? [`$${a} = ${b}\\cdot ${a / b}$, deci $${b} \\mid ${a}$ (${b} divide ${a}).`] : [`$${a} = ${b}\\cdot ${Math.floor(a / b)} + ${a % b}$: restul nu este 0, deci $${b}$ nu divide $${a}$.`],
      };
    }
    const n = r.pick([6, 8, 10, 12, 15, 16, 18, 20, 24, 28, 30, 36]);
    const ds = divisors(n);
    return {
      prompt: `Câți divizori naturali are numărul $${n}$?`,
      answer: num(ds.length),
      hint: 'Caută divizorii în perechi: $1\\cdot ' + n + '$, $2\\cdot \\ldots$',
      solution: [`$D_{${n}} = ${set(ds)}$`, `Are **${ds.length}** divizori.`],
    };
  }
  if (d === 2) {
    const t = r.int(0, 2);
    if (t === 0) {
      const k = r.int(3, 12), a = r.int(10, 60), b = a + r.int(30, 120);
      const cnt = Math.floor(b / k) - Math.floor((a - 1) / k);
      const first = Math.ceil(a / k) * k, last = Math.floor(b / k) * k;
      return {
        prompt: `Câți multipli ai lui $${k}$ se află între $${a}$ și $${b}$ (inclusiv)?`,
        answer: num(cnt),
        hint: `Găsește primul și ultimul multiplu al lui ${k} din interval.`,
        solution: [`Primul multiplu: $${first} = ${k}\\cdot ${first / k}$, ultimul: $${last} = ${k}\\cdot ${last / k}$.`, `Numărul lor: $${last / k} - ${first / k} + 1 = ${cnt}$.`],
      };
    }
    if (t === 1) {
      const g = r.pick([2, 3, 4, 5, 6]);
      let x = r.int(2, 9), y = r.int(2, 9);
      while (gcd(x, y) !== 1 || x === y) { x = r.int(2, 9); y = r.int(2, 9); }
      const a = g * x, b = g * y;
      const da = divisors(a), db = divisors(b), common = da.filter((v) => db.includes(v));
      return {
        prompt: `Care este cel mai mare divizor comun al numerelor $${a}$ și $${b}$?`,
        answer: num(g),
        hint: 'Scrie mulțimile divizorilor și caută cel mai mare element comun.',
        solution: [`$D_{${a}} = ${set(da)}$`, `$D_{${b}} = ${set(db)}$`, `Divizorii comuni: $${set(common)}$, deci $(${a}, ${b}) = ${g}$.`],
      };
    }
    const k = r.int(3, 9);
    const m = r.int(1, 4);
    const opts = [k * r.int(3, 20), k * r.int(3, 20) + r.int(1, k - 1), k * r.int(3, 20) + r.int(1, k - 1), k * r.int(3, 20) + r.int(1, k - 1)];
    void m;
    return {
      prompt: `Care dintre numerele următoare este multiplu al lui $${k}$?`,
      answer: choice(r, `$${opts[0]}$`, opts.slice(1).map((o) => `$${o}$`)),
      solution: [`$${opts[0]} = ${k}\\cdot ${opts[0] / k}$, deci este multiplu al lui ${k}. Celelalte dau rest nenul la împărțirea la ${k}.`],
    };
  }
  const t = r.int(0, 2);
  if (t === 0) {
    const k = r.int(6, 40);
    const cnt = Math.floor(999 / k) - Math.floor(99 / k);
    const first = Math.ceil(100 / k) * k, last = Math.floor(999 / k) * k;
    return {
      prompt: `Câte numere naturale de **trei cifre** sunt multipli ai lui $${k}$?`,
      answer: num(cnt),
      solution: [`Cel mai mic: $${first} = ${k}\\cdot ${first / k}$; cel mai mare: $${last} = ${k}\\cdot ${last / k}$.`, `Sunt $${last / k} - ${first / k} + 1 = ${cnt}$ multipli.`],
    };
  }
  if (t === 1) {
    let a = 0, b = 0;
    do { a = r.int(12, 60); b = r.int(12, 60); } while (a === b || gcd(a, b) < 2);
    const common = divisors(gcd(a, b));
    return {
      prompt: `Câți divizori comuni au numerele $${a}$ și $${b}$?`,
      answer: num(common.length),
      solution: [`$D_{${a}} = ${set(divisors(a))}$`, `$D_{${b}} = ${set(divisors(b))}$`, `Divizorii comuni: $${set(common)}$, adică **${common.length}**.`],
    };
  }
  let a = 0, b = 0;
  do { a = r.int(4, 18); b = r.int(4, 18); } while (a === b || lcm(a, b) > 120 || a % b === 0 || b % a === 0);
  const L = lcm(a, b);
  const ma = Array.from({ length: L / a }, (_, i) => a * (i + 1));
  return {
    prompt: `Care este cel mai mic multiplu comun nenul al numerelor $${a}$ și $${b}$?`,
    answer: num(L),
    hint: `Scrie multiplii nenuli ai lui ${a} și verifică pe rând care se împarte și la ${b}.`,
    solution: [`Multiplii nenuli ai lui ${a}: $${ma.join(', ')}, \\ldots$`, `Primul care se împarte și la ${b} este $${L}$, deci $[${a}, ${b}] = ${L}$.`],
  };
};

export const criteriiDivizibilitate: Generator = (d, r) => {
  if (d === 1) {
    const k = r.pick([2, 5, 10, 3, 9]);
    let correct = 0;
    const wrong: number[] = [];
    while (!correct || wrong.length < 3) {
      const n = r.int(100, 9999);
      if (n % k === 0) { if (!correct) correct = n; }
      else if (wrong.length < 3 && !wrong.includes(n)) wrong.push(n);
    }
    const why =
      k === 2 ? 'ultima cifră este pară (0, 2, 4, 6, 8)' : k === 5 ? 'ultima cifră este 0 sau 5' : k === 10 ? 'ultima cifră este 0' : `suma cifrelor (${digitSum(correct)}) se împarte la ${k}`;
    return {
      prompt: `Care dintre numere este divizibil cu $${k}$?`,
      answer: choice(r, `$${correct}$`, wrong.map((w) => `$${w}$`)),
      solution: [`$${correct}$ este divizibil cu ${k} pentru că ${why}.`],
    };
  }
  if (d === 2) {
    // a doua cifră necunoscută: \overline{a x b} divizibil cu k
    const k = r.pick([3, 9]);
    const a = r.int(1, 9), b = r.int(0, 9);
    const vals = Array.from({ length: 10 }, (_, x) => x).filter((x) => (a + x + b) % k === 0);
    return {
      prompt: `Câte cifre $x$ există astfel încât numărul $\\overline{${a}x${b}}$ să fie divizibil cu $${k}$?`,
      answer: num(vals.length),
      hint: `Criteriul: suma cifrelor $${a} + x + ${b}$ trebuie să se împartă la ${k}.`,
      solution: [`Suma cifrelor: $${a} + x + ${b} = ${a + b} + x$ trebuie să fie multiplu de ${k}.`, `Cu $x$ de la 0 la 9, obținem $x \\in ${set(vals)}$.`, vals.length === 1 ? 'Există o singură valoare.' : `Sunt **${vals.length}** valori.`],
    };
  }
  // trei condiții
  const t = r.int(0, 1);
  if (t === 0) {
    const a = r.int(1, 9);
    const sols: string[] = [];
    for (let x = 0; x <= 9; x++) for (let y = 0; y <= 9; y++) {
      const n = Number(`${a}${x}${y}`);
      if (n % 2 === 0 && n % 9 === 0) sols.push(`${a}${x}${y}`);
    }
    return {
      prompt: `Câte numere de forma $\\overline{${a}xy}$ sunt divizibile **și cu 2, și cu 9**?`,
      answer: num(sols.length),
      hint: 'Divizibil cu 2: $y$ par. Divizibil cu 9: suma cifrelor se împarte la 9.',
      solution: [`$y \\in \\{0, 2, 4, 6, 8\\}$ și $${a} + x + y$ multiplu de 9.`, `Încercăm fiecare $y$ par și găsim: ${sols.join(', ')}.`, `Sunt **${sols.length}** numere.`],
    };
  }
  const b = r.int(1, 9);
  const sols: string[] = [];
  for (let x = 1; x <= 9; x++) for (let y = 0; y <= 9; y++) {
    const n = Number(`${x}${b}${y}`);
    if (n % 5 === 0 && n % 3 === 0) sols.push(`${x}${b}${y}`);
  }
  return {
    prompt: `Câte numere de forma $\\overline{x${b}y}$ sunt divizibile **și cu 3, și cu 5**?`,
    answer: num(sols.length),
    hint: 'Divizibil cu 5: $y$ este 0 sau 5. Apoi aplică criteriul cu 3.',
    solution: [`$y \\in \\{0, 5\\}$ și $x + ${b} + y$ multiplu de 3, cu $x \\neq 0$.`, `Numerele: ${sols.join(', ')}.`, `Sunt **${sols.length}** numere.`],
  };
};

export const numerePrime: Generator = (d, r) => {
  if (d === 1) {
    const n = r.int(2, 60);
    const p = isPrime(n);
    const ds = divisors(n);
    return {
      prompt: `Este $${n}$ un număr prim?`,
      answer: yesNo(p),
      hint: 'Un număr prim are exact doi divizori: 1 și el însuși.',
      solution: [`$D_{${n}} = ${set(ds)}$`, p ? `Are exact doi divizori, deci este **prim**.` : `Are mai mult de doi divizori, deci este **compus**.`],
    };
  }
  if (d === 2) {
    if (r.chance(0.5)) {
      const a = r.int(1, 60), b = a + r.int(10, 30);
      const ps: number[] = [];
      for (let k = a; k <= b; k++) if (isPrime(k)) ps.push(k);
      return {
        prompt: `Câte numere prime sunt între $${a}$ și $${b}$ (inclusiv)?`,
        answer: num(ps.length),
        solution: [`Numerele prime din interval: ${ps.length ? ps.join(', ') : 'niciunul'}.`, `Sunt **${ps.length}**.`],
      };
    }
    const n = r.int(10, 90);
    let p = n + 1;
    while (!isPrime(p)) p++;
    return {
      prompt: `Care este cel mai mic număr prim mai mare decât $${n}$?`,
      answer: num(p),
      solution: Array.from({ length: p - n - 1 }, (_, i) => n + 1 + i).map((k) => `$${k}$ nu este prim (se împarte la ${divisors(k)[1]}).`).concat([`$${p}$ este prim.`]),
    };
  }
  if (r.chance(0.5)) {
    let q = 0;
    do q = r.int(20, 500); while (!isPrime(q) || q === 2);
    const S = q + 2;
    return {
      prompt: `Suma a două numere prime este $${S}$. Află cel mai mare dintre ele.`,
      answer: num(q),
      hint: 'Suma este impară. Când e suma a două numere impară?',
      solution: [`Suma a două numere impare este pară. Cum $${S}$ este impar, unul dintre numere este par.`, 'Singurul număr prim par este 2.', `Celălalt este $${S} - 2 = ${q}$ (care este prim).`],
    };
  }
  const c = r.pick([1, 3, 7, 9]);
  const ps: number[] = [];
  for (let k = 10 + c; k < 100; k += 10) if (isPrime(k)) ps.push(k);
  return {
    prompt: `Câte numere prime de **două cifre** au cifra unităților egală cu $${c}$?`,
    answer: num(ps.length),
    hint: `Verifică pe rând numerele ${10 + c}, ${20 + c}, ${30 + c}, ..., ${90 + c}.`,
    solution: [
      ...Array.from({ length: 9 }, (_, i) => 10 * (i + 1) + c).filter((k) => !isPrime(k)).map((k) => `$${k}$ este compus (se împarte la ${divisors(k)[1]}).`),
      `Rămân numerele prime: ${ps.join(', ')}, adică **${ps.length}**.`,
    ],
  };
};
