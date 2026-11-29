import type { Generator, Exercise } from '../types';
import { num } from '../helpers';
import type { Rng } from '../../lib/rng';

// Ordinea efectuării operațiilor: construim expresia din valori alese astfel încât
// toate rezultatele intermediare să fie numere naturale.

export const ordineaOperatiilor: Generator = (d, r) => {
  if (d === 1) {
    const t = r.int(0, 2);
    const a = r.int(2, 60), b = r.int(2, 12), c = r.int(2, 12);
    if (t === 0)
      return { prompt: 'Calculează:', display: `${a} + ${b}\\cdot ${c}`, answer: num(a + b * c), hint: 'Înmulțirea se face înaintea adunării.', solution: [`Întâi înmulțirea: $${b}\\cdot ${c} = ${b * c}$.`, `Apoi adunarea: $${a} + ${b * c} = ${a + b * c}$.`] };
    if (t === 1) {
      const big = b * c + r.int(0, 50);
      return { prompt: 'Calculează:', display: `${big} - ${b}\\cdot ${c}`, answer: num(big - b * c), hint: 'Înmulțirea se face înaintea scăderii.', solution: [`$${b}\\cdot ${c} = ${b * c}$`, `$${big} - ${b * c} = ${big - b * c}$`] };
    }
    return { prompt: 'Calculează:', display: `${a} + ${b * c} : ${b}`, answer: num(a + c), hint: 'Împărțirea se face înaintea adunării.', solution: [`$${b * c} : ${b} = ${c}$`, `$${a} + ${c} = ${a + c}$`] };
  }
  if (d === 2) {
    const t = r.int(0, 2);
    if (t === 0) {
      const a = r.int(2, 9), b = r.int(2, 20), c = r.int(2, 20), e = r.int(1, a * (b + c));
      return { prompt: 'Calculează:', display: `${a}\\cdot (${b} + ${c}) - ${e}`, answer: num(a * (b + c) - e), hint: 'Întâi paranteza.', solution: [`$${b} + ${c} = ${b + c}$`, `$${a}\\cdot ${b + c} = ${a * (b + c)}$`, `$${a * (b + c)} - ${e} = ${a * (b + c) - e}$`] };
    }
    if (t === 1) {
      const a = r.int(2, 9), b = r.int(2, 9), c = r.int(2, 6), q = r.int(2, 9);
      const tot = a * a + b * q;
      return {
        prompt: 'Calculează:',
        display: `${a}^2 + ${b}\\cdot ${c * q} : ${c}`,
        answer: num(tot),
        hint: 'Ordinea: puteri, apoi înmulțiri și împărțiri (de la stânga la dreapta), apoi adunări și scăderi.',
        solution: [`$${a}^2 = ${a * a}$`, `$${b}\\cdot ${c * q} = ${b * c * q}$, apoi $${b * c * q} : ${c} = ${b * q}$`, `$${a * a} + ${b * q} = ${tot}$`],
      };
    }
    const x = r.int(2, 9), y = r.int(2, 9), dv = r.int(2, 9);
    const s = (x + y) * dv;
    return {
      prompt: 'Calculează:',
      display: `(${x * dv} + ${y * dv}) : ${dv} + ${x}\\cdot ${y}`,
      answer: num(x + y + x * y),
      solution: [`Paranteza: $${x * dv} + ${y * dv} = ${s}$`, `$${s} : ${dv} = ${x + y}$ și $${x}\\cdot ${y} = ${x * y}$`, `$${x + y} + ${x * y} = ${x + y + x * y}$`],
    };
  }
  return hardExpr(r);
};

function hardExpr(r: Rng): Exercise {
  if (r.chance(0.5)) {
    // [a + b·(c − e)] : f
    const f = r.int(2, 9);
    const b = r.int(2, 9), ce = r.int(2, 12), e = r.int(1, 30), c = ce + e;
    let a = r.int(10, 90);
    a += (f - ((a + b * ce) % f)) % f; // ca suma să se împartă exact la f
    const inner = a + b * ce;
    return {
      prompt: 'Calculează:',
      display: `\\left[${a} + ${b}\\cdot (${c} - ${e})\\right] : ${f}`,
      answer: num(inner / f),
      hint: 'Rezolvi întâi parantezele rotunde, apoi pe cele drepte.',
      solution: [`$${c} - ${e} = ${ce}$`, `$${b}\\cdot ${ce} = ${b * ce}$`, `$${a} + ${b * ce} = ${inner}$`, `$${inner} : ${f} = ${inner / f}$`],
    };
  }
  // {[2^k + a·b] : c − e} · f
  const k = r.int(2, 5), p = 2 ** k;
  const a = r.int(2, 9), c = r.int(2, 6);
  let b = r.int(2, 12);
  for (let tries = 0; (p + a * b) % c !== 0 && tries < 20; tries++) b++;
  if ((p + a * b) % c !== 0) return hardExpr(r);
  const q = (p + a * b) / c;
  const e = r.int(0, q - 1);
  const f = r.int(2, 5);
  return {
    prompt: 'Calculează:',
    display: `\\left\\{\\left[2^{${k}} + ${a}\\cdot ${b}\\right] : ${c} - ${e}\\right\\}\\cdot ${f}`,
    answer: num((q - e) * f),
    hint: 'Ordinea parantezelor: rotunde, drepte, acolade. În interior: puteri, apoi înmulțiri/împărțiri, apoi adunări/scăderi.',
    solution: [`$2^{${k}} = ${p}$ și $${a}\\cdot ${b} = ${a * b}$`, `Paranteza dreaptă: $${p} + ${a * b} = ${p + a * b}$`, `$${p + a * b} : ${c} = ${q}$, apoi $${q} - ${e} = ${q - e}$`, `$${q - e}\\cdot ${f} = ${(q - e) * f}$`],
  };
}

export const metodeAritmetice: Generator = (d, r) => {
  if (d === 1) {
    const items = r.pick([
      ['caiete', 'caiet'],
      ['pixuri', 'pix'],
      ['mere', 'măr'],
      ['bilete', 'bilet'],
    ]);
    const unit = r.int(2, 15), n = r.int(2, 9);
    let m = r.int(2, 12);
    if (m === n) m++;
    return {
      prompt: `${n} ${items[0]} costă ${n * unit} lei. Cât costă ${m} ${items[0]} de același fel?`,
      answer: num(m * unit, { suffix: 'lei' }),
      hint: `Află întâi cât costă un ${items[1]} (metoda reducerii la unitate).`,
      solution: [`Un ${items[1]} costă: $${n * unit} : ${n} = ${unit}$ lei.`, `${m} ${items[0]} costă: $${m}\\cdot ${unit} = ${m * unit}$ lei.`],
    };
  }
  if (d === 2) {
    const t = r.int(0, 2);
    if (t === 0) {
      const small = r.int(10, 200), diff = r.int(5, 100);
      const S = 2 * small + diff;
      return {
        prompt: `Suma a două numere este $${S}$, iar unul dintre ele este cu $${diff}$ mai mare decât celălalt. Află numărul **mai mic**.`,
        answer: num(small),
        hint: 'Metoda figurativă: desenează două segmente; unul are în plus o bucată de lungime egală cu diferența.',
        solution: [`Dacă scădem diferența din sumă, rămân două părți egale: $${S} - ${diff} = ${2 * small}$.`, `Numărul mai mic: $${2 * small} : 2 = ${small}$.`, `Verificare: $${small} + ${small + diff} = ${S}$.`],
      };
    }
    if (t === 1) {
      const small = r.int(5, 120), k = r.int(2, 6);
      const S = small * (k + 1);
      return {
        prompt: `Suma a două numere este $${S}$. Unul dintre numere este de $${k}$ ori mai mare decât celălalt. Află numărul **mai mare**.`,
        answer: num(small * k),
        hint: `Numărul mic = o parte, numărul mare = ${k} părți. Câte părți are suma?`,
        solution: [`Suma are $1 + ${k} = ${k + 1}$ părți egale.`, `O parte: $${S} : ${k + 1} = ${small}$ (numărul mic).`, `Numărul mare: $${small}\\cdot ${k} = ${small * k}$.`],
      };
    }
    const x = r.int(2, 30), a = r.int(2, 9), b = r.int(1, 40);
    const divs = [2, 3, 4, 5, 6, 7, 8, 9].filter((c) => (x * a + b) % c === 0);
    if (!divs.length) return metodeAritmetice(d, r);
    const c = r.pick(divs);
    const res = (x * a + b) / c;
    return {
      prompt: `M-am gândit la un număr. L-am înmulțit cu ${a}, am adunat ${b} la rezultat, apoi am împărțit totul la ${c} și am obținut $${res}$. La ce număr m-am gândit?`,
      answer: num(x),
      hint: 'Metoda mersului invers: pornești de la rezultat și faci operațiile inverse, în ordine inversă.',
      solution: [
        `Înainte de împărțirea la ${c}: $${res}\\cdot ${c} = ${res * c}$.`,
        `Înainte de adunarea lui ${b}: $${res * c} - ${b} = ${res * c - b}$.`,
        `Înainte de înmulțirea cu ${a}: $${res * c - b} : ${a} = ${x}$.`,
        `Verificare: $(${x}\\cdot ${a} + ${b}) : ${c} = ${res}$.`,
      ],
    };
  }
  if (r.chance(0.5)) {
    const [intro, sm, big, ps, pb, what1, what2] = r.pick([
      ['Într-o curte sunt găini și iepuri', 'găini', 'iepuri', 2, 4, 'capete', 'picioare'],
      ['Într-un garaj sunt biciclete și mașini', 'biciclete', 'mașini', 2, 4, 'vehicule', 'roți'],
      ['Într-o clasă sunt bănci de câte 2 locuri și mese de câte 4 locuri', 'bănci', 'mese', 2, 4, 'piese de mobilier', 'locuri'],
    ] as [string, string, string, number, number, string, string][]);
    const nb = r.int(3, 30), ns = r.int(3, 30), N = nb + ns, P = nb * pb + ns * ps;
    return {
      prompt: `${intro}. În total sunt ${N} ${what1} și ${P} ${what2}. Câte ${big} sunt?`,
      answer: num(nb),
      hint: `Metoda falsei ipoteze: presupune că toate sunt ${sm}.`,
      solution: [
        `Presupunem că toate cele ${N} sunt ${sm}: ar fi $${N}\\cdot ${ps} = ${N * ps}$ ${what2}.`,
        `Lipsesc $${P} - ${N * ps} = ${P - N * ps}$ ${what2}.`,
        `Fiecare dintre ${big} are cu $${pb} - ${ps} = ${pb - ps}$ ${what2} mai mult, deci sunt $${P - N * ps} : ${pb - ps} = ${nb}$ ${big}.`,
      ],
    };
  }
  const caiet = r.int(2, 12), pix = r.int(2, 9), a = r.int(2, 5), b = r.int(1, 4), b2 = b + r.int(1, 4);
  const A = a * caiet + b * pix, B = a * caiet + b2 * pix;
  const px = (k: number) => (k === 1 ? '1 pix' : `${k} pixuri`);
  return {
    prompt: `${a} caiete și ${px(b)} costă împreună ${A} lei. ${a} caiete și ${px(b2)}, de același fel, costă ${B} lei. Cât costă un caiet?`,
    answer: num(caiet, { suffix: 'lei' }),
    hint: 'Metoda comparației: ce diferă între cele două situații?',
    solution: [
      `Diferența dintre situații este de ${px(b2 - b)}, care costă $${B} - ${A} = ${B - A}$ lei.`,
      `Un pix costă $${B - A} : ${b2 - b} = ${pix}$ lei.`,
      `${a} caiete costă $${A} - ${b}\\cdot ${pix} = ${A - b * pix}$ lei, deci un caiet costă $${A - b * pix} : ${a} = ${caiet}$ lei.`,
    ],
  };
};
