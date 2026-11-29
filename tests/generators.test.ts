import { describe, expect, it } from 'vitest';
import { GENERATORS } from '../src/exercises';
import { clasa5 } from '../src/data/clasa5';
import { makeRng } from '../src/lib/rng';
import { checkAnswer } from '../src/exercises/check';
import { toDecimalString, frac } from '../src/lib/num';
import katex from 'katex';
import { fixDecimalComma } from '../src/components/Math';
import { buildTest, decodeTest, encodeTest } from '../src/exercises/test';

const texOf = (s: string) => Array.from(s.matchAll(/\$([^$]+)\$/g)).map((m) => m[1]);
const renderOk = (tex: string) => {
  katex.renderToString(fixDecimalComma(tex), { throwOnError: true, strict: false });
};

describe('fiecare lecție are generator', () => {
  for (const ch of clasa5.chapters) for (const l of ch.lessons) it(l.id, () => expect(GENERATORS[l.generator!]).toBeTypeOf('function'));
});

describe('generatoarele produc exerciții valide', () => {
  for (const [id, gen] of Object.entries(GENERATORS)) {
    it(id, () => {
      for (const d of [1, 2, 3] as const) {
        for (let s = 1; s <= 300; s++) {
          const ex = gen(d, makeRng(s * 7919 + d));
          expect(ex.prompt.length).toBeGreaterThan(5);
          expect(ex.solution.length).toBeGreaterThan(0);
          const all = [ex.prompt, ex.hint ?? '', ...ex.solution].join(' ');
          expect(all, `${id} d${d} s${s}: NaN/undefined în text`).not.toMatch(/NaN|undefined|Infinity|\[object/);
          if (ex.display) { expect(ex.display).not.toMatch(/NaN|undefined/); renderOk(ex.display); }
          for (const t of texOf(all)) renderOk(t);
          const a = ex.answer;
          if (a.kind === 'choice') {
            expect(a.correct).toBeGreaterThanOrEqual(0);
            expect(a.correct).toBeLessThan(a.options.length);
            expect(new Set(a.options).size, `${id}: variante duplicate ${a.options}`).toBe(a.options.length);
            expect(a.options.length).toBeGreaterThanOrEqual(2);
            a.options.forEach((o) => texOf(o).forEach(renderOk));
            expect(checkAnswer(a, [String(a.correct)]).ok).toBe(true);
          } else if (a.kind === 'text') {
            expect(checkAnswer(a, [a.accepted[0]]).ok).toBe(true);
          } else {
            for (const f of a.fields) {
              expect(Number.isFinite(f.value.n) && Number.isFinite(f.value.d) && f.value.d > 0, `${id} d${d}: valoare invalidă`).toBe(true);
              expect(f.value.n, `${id} d${d} s${s}: răspuns negativ`).toBeGreaterThanOrEqual(0);
            }
            // răspunsul corect, scris cum l-ar scrie elevul, trebuie acceptat
            const inputs = a.fields.map((f) => {
              const t = toDecimalString(frac(f.value.n, f.value.d));
              if (f.format === 'fraction' || (f.format !== 'decimal' && t.period && f.value.d !== 1)) return f.value.d === 1 ? String(f.value.n) : `${f.value.n}/${f.value.d}`;
              return t.text;
            });
            const res = checkAnswer(a, inputs);
            expect(res.ok, `${id} d${d} s${s}: răspunsul corect ${inputs} respins (${res.message})`).toBe(true);
          }
        }
      }
    });
  }
});

describe('teste pe foaie', () => {
  it('același cod dă același test', () => {
    const spec = { level: '5', lessonId: 'puteri', generator: '5/puteri', difficulty: 'mix' as const, seed: 123456 };
    const code = encodeTest(spec);
    const back = decodeTest(code, (lv, id) => (lv === '5' ? `5/${id}` : undefined))!;
    expect(back).toEqual(spec);
    expect(JSON.stringify(buildTest(back))).toBe(JSON.stringify(buildTest(spec)));
    expect(buildTest(spec)).toHaveLength(10);
  });
});
