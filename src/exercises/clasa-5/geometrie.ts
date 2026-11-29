import type { Generator, Exercise } from '../types';
import { choice, field, fields, fixedChoice, num } from '../helpers';
import { dec, frac, toDecimalString, type Frac } from '../../lib/num';
import type { Rng } from '../../lib/rng';

const D = (f: Frac) => toDecimalString(f).text;
type MC = { q: string; ok: string; bad: string[]; why: string };
const fromPool = (r: Rng, pool: MC[]): Exercise => {
  const m = r.pick(pool);
  return { prompt: m.q, answer: choice(r, m.ok, m.bad), solution: [m.why] };
};

export const organizareaDatelor: Generator = (d, r) => {
  const cats = r.pick([
    { title: 'Tabelul arată notele obținute de elevii unei clase la un test.', head: 'Nota', keys: ['5', '6', '7', '8', '9', '10'] },
    { title: 'Elevii unei clase au spus care este culoarea lor preferată. Tabelul arată câți elevi au ales fiecare culoare.', head: 'Culoarea', keys: ['roșu', 'albastru', 'verde', 'galben', 'mov'] },
    { title: 'Elevii unei clase au spus care este sportul lor preferat. Tabelul arată câți elevi au ales fiecare sport.', head: 'Sportul', keys: ['fotbal', 'baschet', 'înot', 'tenis', 'handbal'] },
  ]);
  const freq = cats.keys.map(() => r.int(1, 9));
  // un singur maxim, ca răspunsul să fie unic
  const mx = Math.max(...freq);
  if (freq.filter((f) => f === mx).length > 1) return organizareaDatelor(d, r);
  const table = `\\begin{array}{|l|${'c|'.repeat(cats.keys.length)}}\\hline \\text{${cats.head}} & ${cats.keys.map((k) => `\\text{${k}}`).join(' & ')} \\\\ \\hline \\text{Frecvența} & ${freq.join(' & ')} \\\\ \\hline \\end{array}`;
  const total = freq.reduce((a, b) => a + b, 0);
  if (d === 1) {
    if (r.chance(0.5)) {
      return { prompt: `${cats.title} Câți elevi sunt în total?`, display: table, answer: num(total), solution: [`Adunăm frecvențele: $${freq.join(' + ')} = ${total}$.`] };
    }
    const top = cats.keys[freq.indexOf(mx)];
    return { prompt: `${cats.title} Care valoare are frecvența cea mai mare?`, display: table, answer: choice(r, top, cats.keys.filter((k) => k !== top).slice(0, 3)), solution: [`Cea mai mare frecvență este ${mx}, la „${top}”.`] };
  }
  if (d === 2 || cats.head !== 'Nota') {
    const i = r.int(0, cats.keys.length - 1), j = (i + r.int(1, cats.keys.length - 1)) % cats.keys.length;
    if (r.chance(0.5) || cats.head !== 'Nota') {
      return {
        prompt: `${cats.title} Cu câți elevi mai mulți au ales „${cats.keys[i]}” decât „${cats.keys[j]}”? (Dacă sunt mai puțini, scrie diferența dintre ei.)`,
        display: table,
        answer: num(Math.abs(freq[i] - freq[j])),
        solution: [`„${cats.keys[i]}”: ${freq[i]}, „${cats.keys[j]}”: ${freq[j]}.`, `Diferența: $${Math.max(freq[i], freq[j])} - ${Math.min(freq[i], freq[j])} = ${Math.abs(freq[i] - freq[j])}$.`],
      };
    }
  }
  // media notelor
  const notes = cats.keys.map(Number);
  const sum = notes.reduce((s, n, k) => s + n * freq[k], 0);
  const mean = frac(sum, total);
  const r2 = toDecimalString(mean);
  const rounded = frac(Math.round((sum * 100) / total), 100);
  const exact = !r2.period && r2.pre.length <= 2;
  return {
    prompt: `Tabelul arată notele obținute de elevii unei clase la un test. Calculează media notelor${exact ? '' : ', rotunjită la sutimi'}.`,
    display: table,
    answer: num(exact ? mean : rounded, { placeholder: 'ex. 7,25' }),
    hint: 'Înmulțește fiecare notă cu frecvența ei, adună, apoi împarte la numărul total de elevi.',
    solution: [
      `Suma notelor: $${notes.map((n, k) => `${n}\\cdot ${freq[k]}`).join(' + ')} = ${sum}$.`,
      `Numărul elevilor: $${total}$.`,
      `Media: $${sum} : ${total} = ${r2.text}$${exact ? '' : ` $\\approx ${D(rounded)}$`}.`,
    ],
  };
};

export const figuriGeometrice: Generator = (d, r) => {
  if (d === 1)
    return fromPool(r, [
      { q: 'Cum se notează segmentul cu capetele $A$ și $B$?', ok: '$[AB]$', bad: ['$AB$ (dreapta)', '$[AB$', '$(AB$'], why: 'Segmentul închis cu capetele A și B se notează $[AB]$. $AB$ fără paranteze este dreapta AB.' },
      { q: 'Câte drepte trec prin două puncte distincte?', ok: 'exact una', bad: ['niciuna', 'două', 'o infinitate'], why: 'Prin două puncte distincte trece o dreaptă și numai una.' },
      { q: 'Câte drepte trec printr-un punct?', ok: 'o infinitate', bad: ['exact una', 'două', 'niciuna'], why: 'Printr-un punct putem duce oricâte drepte (o infinitate).' },
      { q: 'Ce figură geometrică are un singur capăt (originea) și este nemărginită în cealaltă parte?', ok: 'semidreapta', bad: ['segmentul', 'dreapta', 'punctul'], why: 'Semidreapta are o origine și se prelungește nelimitat într-o singură direcție.' },
      { q: 'O dreaptă împarte planul în:', ok: 'două semiplane', bad: ['două semidrepte', 'trei semiplane', 'două segmente'], why: 'O dreaptă împarte planul în două semiplane; dreapta este frontiera lor.' },
      { q: 'Cum se notează semidreapta închisă cu originea $O$ care trece prin $A$?', ok: '$[OA$', bad: ['$(OA$', '$[OA]$', '$OA$'], why: '$[OA$ este semidreapta închisă (conține originea O). $(OA$ este semidreapta deschisă (fără O).' },
    ]);
  if (d === 2) {
    const n = r.int(3, 9);
    return {
      prompt: `Pe o dreaptă se iau $${n}$ puncte distincte. Câte segmente au capetele în aceste puncte?`,
      answer: num((n * (n - 1)) / 2),
      hint: 'Fiecare punct se unește cu fiecare dintre celelalte. Atenție să nu numeri un segment de două ori.',
      solution: [`Fiecare dintre cele ${n} puncte formează segment cu celelalte ${n - 1}: $${n}\\cdot ${n - 1} = ${n * (n - 1)}$.`, `Fiecare segment a fost numărat de două ori ($[AB]$ și $[BA]$), deci sunt $${n * (n - 1)} : 2 = ${(n * (n - 1)) / 2}$ segmente.`],
    };
  }
  const n = r.int(4, 12);
  return {
    prompt: `Se dau $${n}$ puncte, oricare trei necoliniare. Câte drepte determină ele?`,
    answer: num((n * (n - 1)) / 2),
    hint: 'Orice două puncte determină o dreaptă și nicio dreaptă nu conține trei dintre puncte.',
    solution: [`Fiecare pereche de puncte determină o dreaptă diferită.`, `Numărul perechilor: $\\dfrac{${n}\\cdot ${n - 1}}{2} = ${(n * (n - 1)) / 2}$.`],
  };
};

export const pozitiiRelative: Generator = (d, r) => {
  if (d === 1)
    return fromPool(r, [
      { q: 'Două drepte care au exact un punct comun sunt:', ok: 'concurente', bad: ['paralele', 'confundate', 'coliniare'], why: 'Dreptele cu un singur punct comun se numesc concurente.' },
      { q: 'Două drepte distincte din plan care nu au niciun punct comun sunt:', ok: 'paralele', bad: ['concurente', 'perpendiculare', 'coliniare'], why: 'Două drepte distincte din plan fără puncte comune sunt paralele: $a \\parallel b$.' },
      { q: 'Trei puncte situate pe aceeași dreaptă se numesc:', ok: 'coliniare', bad: ['concurente', 'paralele', 'congruente'], why: 'Punctele situate pe o aceeași dreaptă sunt coliniare.' },
      { q: 'Dacă punctul $A$ se află pe dreapta $d$, scriem:', ok: '$A \\in d$', bad: ['$A \\notin d$', '$A \\parallel d$', '$A = d$'], why: '„Aparține” se notează $\\in$: $A \\in d$.' },
      { q: 'Câte puncte comune pot avea cel mult două drepte distincte?', ok: 'unul', bad: ['două', 'niciunul, întotdeauna', 'o infinitate'], why: 'Dacă ar avea două puncte comune, ar coincide (prin două puncte trece o singură dreaptă). Deci două drepte distincte au cel mult un punct comun.' },
    ]);
  if (d === 2) {
    const n = r.int(3, 8);
    return {
      prompt: `Câte puncte de intersecție pot avea **cel mult** $${n}$ drepte distincte din plan?`,
      answer: num((n * (n - 1)) / 2),
      hint: 'Două drepte se intersectează în cel mult un punct. Câte perechi de drepte sunt?',
      solution: [`Fiecare pereche de drepte dă cel mult un punct; numărul maxim se obține când oricare două sunt concurente și oricare trei nu trec prin același punct.`, `Perechi: $\\dfrac{${n}\\cdot ${n - 1}}{2} = ${(n * (n - 1)) / 2}$.`],
    };
  }
  const n = r.int(5, 10), k = r.int(3, n - 1);
  const tot = (n * (n - 1)) / 2 - (k * (k - 1)) / 2 + 1;
  return {
    prompt: `Se dau $${n}$ puncte, dintre care exact $${k}$ sunt coliniare (pe aceeași dreaptă), iar în rest oricare trei sunt necoliniare. Câte drepte determină punctele?`,
    answer: num(tot),
    hint: 'Numără ca și cum oricare trei ar fi necoliniare, apoi corectează pentru cele coliniare.',
    solution: [
      `Dacă oricare trei ar fi necoliniare: $\\dfrac{${n}\\cdot ${n - 1}}{2} = ${(n * (n - 1)) / 2}$ drepte.`,
      `Cele ${k} puncte coliniare ar fi dat $\\dfrac{${k}\\cdot ${k - 1}}{2} = ${(k * (k - 1)) / 2}$ drepte, dar ele determină una singură.`,
      `Total: $${(n * (n - 1)) / 2} - ${(k * (k - 1)) / 2} + 1 = ${tot}$ drepte.`,
    ],
  };
};

export const segmente: Generator = (d, r) => {
  if (d === 1) {
    if (r.chance(0.5)) {
      const ab = r.int(2, 30);
      return { prompt: `Punctul $M$ este mijlocul segmentului $[AB]$, iar $AB = ${ab}$ cm. Cât este $AM$?`, answer: num(frac(ab, 2), { suffix: 'cm' }), solution: [`Mijlocul împarte segmentul în două segmente congruente: $AM = MB = AB : 2$.`, `$AM = ${ab} : 2 = ${D(frac(ab, 2))}$ cm`] };
    }
    const ab = r.int(2, 20), bc = r.int(2, 20);
    return { prompt: `Punctele $A$, $B$, $C$ sunt coliniare, în această ordine. $AB = ${ab}$ cm și $BC = ${bc}$ cm. Cât este $AC$?`, answer: num(ab + bc, { suffix: 'cm' }), solution: [`$B$ este între $A$ și $C$, deci $AC = AB + BC$.`, `$AC = ${ab} + ${bc} = ${ab + bc}$ cm`] };
  }
  if (d === 2) {
    if (r.chance(0.5)) {
      const oa = dec(r.int(10, 150), 1);
      return { prompt: `Punctul $A'$ este simetricul punctului $A$ față de punctul $O$. Dacă $OA = ${D(oa)}$ cm, cât este $AA'$?`, answer: num(frac(oa.n * 2, oa.d), { suffix: 'cm' }), solution: [`$O$ este mijlocul segmentului $[AA']$, deci $AA' = 2\\cdot OA$.`, `$AA' = 2\\cdot ${D(oa)} = ${D(frac(oa.n * 2, oa.d))}$ cm`] };
    }
    const ac = r.int(10, 40), ab = r.int(2, ac - 2);
    return { prompt: `Punctele $A$, $B$, $C$ sunt coliniare, în această ordine. $AC = ${ac}$ cm și $AB = ${ab}$ cm. Cât este $BC$?`, answer: num(ac - ab, { suffix: 'cm' }), solution: [`$AC = AB + BC$, deci $BC = AC - AB$.`, `$BC = ${ac} - ${ab} = ${ac - ab}$ cm`] };
  }
  const ab = 2 * r.int(1, 8), bc = r.int(1, 12), cd = 2 * r.int(1, 8);
  return {
    prompt: `Punctele $A$, $B$, $C$, $D$ sunt coliniare, în această ordine, cu $AB = ${ab}$ cm, $BC = ${bc}$ cm, $CD = ${cd}$ cm. $M$ este mijlocul lui $[AB]$, iar $N$ este mijlocul lui $[CD]$. Calculează $MN$.`,
    answer: num(ab / 2 + bc + cd / 2, { suffix: 'cm' }),
    hint: 'Desenează! $MN = MB + BC + CN$.',
    solution: [`$MB = AB : 2 = ${ab / 2}$ cm, $CN = CD : 2 = ${cd / 2}$ cm.`, `$MN = MB + BC + CN = ${ab / 2} + ${bc} + ${cd / 2} = ${ab / 2 + bc + cd / 2}$ cm`],
  };
};

const angleType = (x: number) => (x === 0 ? 'nul' : x < 90 ? 'ascuțit' : x === 90 ? 'drept' : x < 180 ? 'obtuz' : 'alungit');

export const unghiuri: Generator = (d, r) => {
  if (d === 1) {
    const x = r.pick([r.int(1, 89), 90, r.int(91, 179), 180, r.int(1, 89), r.int(91, 179)]);
    const names = ['ascuțit', 'drept', 'obtuz', 'alungit'];
    const t = angleType(x);
    return {
      prompt: `Un unghi are măsura de $${x}^\\circ$. Ce fel de unghi este?`,
      answer: fixedChoice(names, names.indexOf(t)),
      solution: [`Ascuțit: între $0^\\circ$ și $90^\\circ$; drept: $90^\\circ$; obtuz: între $90^\\circ$ și $180^\\circ$; alungit: $180^\\circ$.`, `$${x}^\\circ$ → unghi **${t}**.`],
    };
  }
  if (d === 2) {
    if (r.chance(0.5)) {
      const h = r.int(1, 11);
      const a = 30 * h <= 180 ? 30 * h : 360 - 30 * h;
      return {
        prompt: `Ce unghi (cel mai mic) formează acele unui ceas la ora ${h}:00 fix?`,
        answer: num(a, { suffix: '°' }),
        hint: 'Cadranul are 12 diviziuni mari; între două cifre consecutive sunt $360^\\circ : 12 = 30^\\circ$.',
        solution: [`Între două cifre vecine sunt $30^\\circ$.`, `Acul mic e pe ${h}, cel mare pe 12: ${Math.min(h, 12 - h)} diviziuni, deci $${Math.min(h, 12 - h)}\\cdot 30^\\circ = ${a}^\\circ$.`],
      };
    }
    const x = r.int(10, 170);
    return {
      prompt: `O semidreaptă împarte un unghi alungit în două unghiuri. Unul dintre ele are $${x}^\\circ$. Câte grade are celălalt?`,
      answer: num(180 - x, { suffix: '°' }),
      solution: [`Unghiul alungit are $180^\\circ$.`, `$180^\\circ - ${x}^\\circ = ${180 - x}^\\circ$`],
    };
  }
  if (r.chance(0.5)) {
    const h = r.int(1, 11);
    const hour = 30 * h + 15, minute = 180;
    let a = Math.abs(minute - hour);
    if (a > 180) a = 360 - a;
    return {
      prompt: `Ce unghi (cel mai mic) formează acele unui ceas la ora ${h}:30?`,
      answer: num(a, { suffix: '°' }),
      hint: 'Atenție: la și jumătate, acul mic nu stă pe cifră, ci la jumătatea drumului spre cifra următoare.',
      solution: [`Acul mare e pe 6, adică la $180^\\circ$ de la 12.`, `Acul mic e la jumătatea dintre ${h} și ${h + 1}: $${h}\\cdot 30^\\circ + 15^\\circ = ${hour}^\\circ$ de la 12.`, `Diferența: $${Math.abs(minute - hour)}^\\circ$${Math.abs(minute - hour) > 180 ? `, iar unghiul mai mic este $360^\\circ - ${Math.abs(minute - hour)}^\\circ = ${a}^\\circ$` : ''}.`],
    };
  }
  const k = r.int(2, 5);
  const whole = r.pick([90, 180]);
  return {
    prompt: `Un unghi ${whole === 90 ? 'drept' : 'alungit'} este împărțit de semidrepte interioare în $${k}$ unghiuri congruente (egale). Câte grade are fiecare?`,
    answer: num(frac(whole, k), { suffix: '°' }),
    solution: [`Unghiul ${whole === 90 ? 'drept' : 'alungit'} are $${whole}^\\circ$.`, `$${whole}^\\circ : ${k} = ${D(frac(whole, k))}^\\circ$${whole % k ? ` $= ${Math.floor(whole / k)}^\\circ ${((whole % k) * 60) / k}'$` : ''}`],
  };
};

const gm = (g: number, m: number) => `${g}^\\circ ${m}'`;

export const calculeUnghiuri: Generator = (d, r) => {
  const ans = (tot: number) => fields(field(Math.floor(tot / 60), { suffix: '°', label: 'grade' }), field(tot % 60, { suffix: "'", label: 'minute' }));
  if (d === 1) {
    if (r.chance(0.5)) {
      const g = r.int(1, 5);
      return { prompt: `Câte minute are un unghi de $${g}^\\circ$?`, answer: num(g * 60, { suffix: "'" }), solution: [`$1^\\circ = 60'$`, `$${g}^\\circ = ${g}\\cdot 60' = ${g * 60}'$`] };
    }
    const a = r.int(10, 80), b = r.int(1, 29), c = r.int(10, 80), e = r.int(1, 29);
    return { prompt: 'Calculează:', display: `${gm(a, b)} + ${gm(c, e)}`, answer: ans((a + c) * 60 + b + e), solution: [`Adunăm separat gradele și minutele: $${a + c}^\\circ ${b + e}'$.`] };
  }
  if (d === 2) {
    if (r.chance(0.5)) {
      const a = r.int(10, 80), b = r.int(30, 59), c = r.int(10, 80), e = r.int(30, 59);
      const tot = (a + c) * 60 + b + e;
      return { prompt: 'Calculează:', display: `${gm(a, b)} + ${gm(c, e)}`, answer: ans(tot), hint: '60 de minute formează un grad.', solution: [`$${a + c}^\\circ ${b + e}'$, dar $${b + e}' = 1^\\circ ${b + e - 60}'$.`, `Rezultat: $${gm(Math.floor(tot / 60), tot % 60)}$`] };
    }
    const a = r.int(40, 120), b = r.int(0, 30), c = r.int(10, a - 5), e = r.int(b + 1, 59);
    const tot = a * 60 + b - (c * 60 + e);
    return { prompt: 'Calculează:', display: `${gm(a, b)} - ${gm(c, e)}`, answer: ans(tot), hint: 'Nu ajung minutele? Transformă un grad în 60 de minute.', solution: [`$${gm(a, b)} = ${gm(a - 1, b + 60)}$`, `$${gm(a - 1, b + 60)} - ${gm(c, e)} = ${gm(Math.floor(tot / 60), tot % 60)}$`] };
  }
  if (r.chance(0.5)) {
    const a = r.int(5, 40), b = r.int(10, 59), k = r.int(2, 4);
    const tot = (a * 60 + b) * k;
    if (tot >= 180 * 60) return calculeUnghiuri(d, r);
    return { prompt: 'Calculează:', display: `${gm(a, b)}\\cdot ${k}`, answer: ans(tot), solution: [`$${gm(a, b)}\\cdot ${k} = ${a * k}^\\circ ${b * k}'$`, `$${b * k}' = ${Math.floor((b * k) / 60)}^\\circ ${(b * k) % 60}'$, deci rezultatul este $${gm(Math.floor(tot / 60), tot % 60)}$.`] };
  }
  const k = r.int(2, 6);
  const q = r.int(10, 50) * 60 + r.int(0, 59); // rezultatul în minute
  const tot = q * k;
  const A = Math.floor(tot / 60), B = tot % 60;
  return {
    prompt: 'Calculează:',
    display: `${gm(A, B)} : ${k}`,
    answer: ans(q),
    hint: 'Împarte gradele; restul de grade îl transformi în minute și îl adaugi la minute.',
    solution: [`$${A}^\\circ : ${k} = ${Math.floor(A / k)}^\\circ$ rest $${A % k}^\\circ = ${(A % k) * 60}'$.`, `Minute: $(${(A % k) * 60}' + ${B}') : ${k} = ${(A % k) * 60 + B}' : ${k} = ${((A % k) * 60 + B) / k}'$.`, `Rezultat: $${gm(Math.floor(q / 60), q % 60)}$`],
  };
};

export const simetrie: Generator = (d, r) => {
  const pools: MC[][] = [
    [
      { q: 'Câte axe de simetrie are un pătrat?', ok: '4', bad: ['2', '1', '8'], why: 'Pătratul are 4 axe: cele două diagonale și cele două drepte care unesc mijloacele laturilor opuse.' },
      { q: 'Câte axe de simetrie are un dreptunghi care nu este pătrat?', ok: '2', bad: ['4', '1', '0'], why: 'Dreptunghiul are 2 axe: dreptele care unesc mijloacele laturilor opuse. Diagonalele NU sunt axe de simetrie (dacă nu e pătrat).' },
      { q: 'Câte axe de simetrie are un cerc?', ok: 'o infinitate', bad: ['1', '2', '4'], why: 'Orice dreaptă care trece prin centrul cercului este axă de simetrie.' },
      { q: 'Două segmente sunt congruente dacă:', ok: 'au aceeași lungime', bad: ['sunt paralele', 'au un capăt comun', 'sunt pe aceeași dreaptă'], why: 'Segmentele congruente au lungimi egale; prin suprapunere, coincid.' },
    ],
    [
      { q: 'Câte axe de simetrie are un triunghi echilateral?', ok: '3', bad: ['1', '6', '0'], why: 'Triunghiul echilateral are 3 axe, câte una prin fiecare vârf și mijlocul laturii opuse.' },
      { q: 'Care dintre literele următoare are o axă de simetrie verticală?', ok: 'A', bad: ['F', 'N', 'S'], why: 'Litera A (scrisă de tipar) se suprapune peste ea însăși dacă o pliem pe verticală, pe mijloc.' },
      { q: 'Care dintre literele următoare **nu** are nicio axă de simetrie?', ok: 'F', bad: ['H', 'O', 'T'], why: 'F nu se suprapune peste ea însăși prin nicio pliere. H, O, T au axe de simetrie.' },
      { q: 'Dreapta care trece prin mijlocul unui segment și este perpendiculară pe el este:', ok: 'axă de simetrie a segmentului', bad: ['paralelă cu segmentul', 'o semidreaptă', 'un unghi'], why: 'Mediatoarea segmentului (perpendiculara prin mijloc) este axă de simetrie: îndoind foaia pe ea, capetele se suprapun.' },
    ],
    [
      { q: 'Câte axe de simetrie are litera H (de tipar)?', ok: '2', bad: ['1', '0', '4'], why: 'H are o axă verticală și una orizontală.' },
      { q: 'Câte axe de simetrie are un unghi (cu laturile semidrepte)?', ok: '1', bad: ['2', '0', 'o infinitate'], why: 'Un unghi are o singură axă de simetrie: semidreapta care îl împarte în două unghiuri congruente (bisectoarea), prelungită.' },
      { q: 'Prin plierea foii după axa de simetrie, cele două părți ale figurii:', ok: 'se suprapun perfect', bad: ['devin paralele', 'se dublează', 'formează un unghi drept'], why: 'Axa de simetrie împarte figura în două părți care coincid prin suprapunere (pliere).' },
      { q: 'Câte axe de simetrie are un hexagon regulat (6 laturi egale și 6 unghiuri egale)?', ok: '6', bad: ['3', '2', '12'], why: 'Are 3 axe prin vârfuri opuse și 3 axe prin mijloacele laturilor opuse: 6 în total.' },
    ],
  ];
  return fromPool(r, pools[d - 1]);
};

export const unitatiMasura: Generator = (d, r) => {
  const LEN = ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'];
  if (d === 1) {
    if (r.chance(0.5)) {
      const i = r.int(3, 5), j = r.int(i + 1, 6);
      const v = dec(r.int(1, 999), r.int(0, 1));
      const res = frac(v.n * 10 ** (j - i), v.d);
      return { prompt: `Transformă: $${D(v)}\\ \\text{${LEN[i]}}$ = ? ${LEN[j]}`, answer: num(res, { suffix: LEN[j] }), hint: 'La lungimi, fiecare treaptă în jos înseamnă înmulțire cu 10.', solution: [`De la ${LEN[i]} la ${LEN[j]} coborâm ${j - i} ${j - i === 1 ? 'treaptă' : 'trepte'}: înmulțim cu $${10 ** (j - i)}$.`, `$${D(v)}\\cdot ${10 ** (j - i)} = ${D(res)}$ ${LEN[j]}`] };
    }
    const sq = r.chance(0.4);
    const L = r.int(2, 20), l = sq ? L : r.int(1, L - 1);
    return sq
      ? { prompt: `Un pătrat are latura de $${L}$ cm. Calculează perimetrul său.`, answer: num(4 * L, { suffix: 'cm' }), solution: [`$P = 4\\cdot l = 4\\cdot ${L} = ${4 * L}$ cm`] }
      : { prompt: `Un dreptunghi are lungimea de $${L}$ cm și lățimea de $${l}$ cm. Calculează perimetrul.`, answer: num(2 * (L + l), { suffix: 'cm' }), solution: [`$P = 2\\cdot (L + l) = 2\\cdot (${L} + ${l}) = ${2 * (L + l)}$ cm`] };
  }
  if (d === 2) {
    const t = r.int(0, 2);
    if (t === 0) {
      const L = r.int(2, 25), l = r.int(1, 15);
      return { prompt: `Un dreptunghi are lungimea de $${L}$ m și lățimea de $${l}$ m. Calculează aria lui.`, answer: num(L * l, { suffix: 'm²' }), solution: [`$A = L\\cdot l = ${L}\\cdot ${l} = ${L * l}\\ \\text{m}^2$`] };
    }
    if (t === 1) {
      const v = dec(r.int(1, 99), r.int(0, 1));
      const up = r.chance(0.5);
      const res = up ? frac(v.n, v.d * 100) : frac(v.n * 100, v.d);
      return up
        ? { prompt: `Transformă: $${D(v)}\\ \\text{dm}^2$ = ? m²`, answer: num(res, { suffix: 'm²' }), hint: 'La arii, o treaptă înseamnă 100.', solution: [`$1\\ \\text{m}^2 = 100\\ \\text{dm}^2$, deci împărțim la 100.`, `$${D(v)} : 100 = ${D(res)}\\ \\text{m}^2$`] }
        : { prompt: `Transformă: $${D(v)}\\ \\text{m}^2$ = ? dm²`, answer: num(res, { suffix: 'dm²' }), hint: 'La arii, o treaptă înseamnă 100.', solution: [`$1\\ \\text{m}^2 = 100\\ \\text{dm}^2$, deci înmulțim cu 100.`, `$${D(v)}\\cdot 100 = ${D(res)}\\ \\text{dm}^2$`] };
    }
    const P = 4 * r.int(2, 15);
    return { prompt: `Un pătrat are perimetrul de $${P}$ cm. Calculează aria lui.`, answer: num((P / 4) ** 2, { suffix: 'cm²' }), solution: [`Latura: $${P} : 4 = ${P / 4}$ cm.`, `Aria: $${P / 4}\\cdot ${P / 4} = ${(P / 4) ** 2}\\ \\text{cm}^2$`] };
  }
  const t = r.int(0, 2);
  if (t === 0) {
    const L = r.int(2, 12), l = r.int(2, 10), h = r.int(2, 10);
    return { prompt: `Un paralelipiped dreptunghic are dimensiunile $${L}$ dm, $${l}$ dm și $${h}$ dm. Câți litri de apă încap în el?`, answer: num(L * l * h, { suffix: 'l' }), hint: '$1\\ \\text{dm}^3 = 1$ litru.', solution: [`$V = L\\cdot l\\cdot h = ${L}\\cdot ${l}\\cdot ${h} = ${L * l * h}\\ \\text{dm}^3$`, `$1\\ \\text{dm}^3 = 1\\ \\text{l}$, deci încap $${L * l * h}$ litri.`] };
  }
  if (t === 1) {
    const a = r.int(2, 9);
    return { prompt: `Un cub are muchia de $${a}$ cm. Calculează volumul său.`, answer: num(a ** 3, { suffix: 'cm³' }), solution: [`$V = l^3 = ${a}^3 = ${a ** 3}\\ \\text{cm}^3$`] };
  }
  const L = r.int(10, 60), l = r.int(5, 40);
  const ari = frac(L * l, 100);
  return { prompt: `O grădină dreptunghiulară are lungimea de $${L}$ m și lățimea de $${l}$ m. Câți ari are grădina?`, answer: num(ari, { suffix: 'ari' }), hint: '$1\\ \\text{ar} = 1\\ \\text{dam}^2 = 100\\ \\text{m}^2$.', solution: [`$A = ${L}\\cdot ${l} = ${L * l}\\ \\text{m}^2$`, `$1\\ \\text{ar} = 100\\ \\text{m}^2$, deci $${L * l} : 100 = ${D(ari)}$ ari.`] };
};
