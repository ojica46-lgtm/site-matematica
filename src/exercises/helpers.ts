import { frac, type Frac, texF, toDecimalString } from '../lib/num';
import type { Answer, Field } from './types';

type FieldOpts = Omit<Field, 'value'>;

export const num = (v: number | Frac, opts: FieldOpts = {}): Answer => ({ kind: 'fields', fields: [field(v, opts)] });
export const field = (v: number | Frac, opts: FieldOpts = {}): Field => ({ value: typeof v === 'number' ? frac(v) : v, ...opts });
export const fields = (...f: Field[]): Answer => ({ kind: 'fields', fields: f });
export const fracAns = (v: Frac, opts: FieldOpts = {}): Answer => num(v, { irreducible: true, placeholder: 'ex. 3/4', ...opts });

/** Variante de răspuns amestecate; primul element din `opts` e cel corect. */
export function choice(rng: { shuffle<T>(a: readonly T[]): T[] }, correct: string, wrong: string[], keepOrder = false): Answer {
  const uniq = Array.from(new Set([correct, ...wrong.filter((w) => w !== correct)]));
  const options = keepOrder ? uniq : rng.shuffle(uniq);
  return { kind: 'choice', options, correct: options.indexOf(correct) };
}
/** Variante în ordine fixă (ex. <, =, >). */
export const fixedChoice = (options: string[], correct: number): Answer => ({ kind: 'choice', options, correct });
export const yesNo = (yes: boolean): Answer => ({ kind: 'choice', options: ['Da', 'Nu'], correct: yes ? 0 : 1 });

/** LaTeX pentru o valoare: zecimal dacă e finită și "decimal" e cerut, altfel fracție */
export const texVal = (f: Frac, asDecimal = false) => {
  if (asDecimal) {
    const r = toDecimalString(f);
    return r.text;
  }
  return texF(f);
};
/** Text simplu pentru valoare (zecimală cu virgulă dacă se poate) */
export const decText = (f: Frac) => toDecimalString(f).text;

export const cdot = '\\cdot ';
