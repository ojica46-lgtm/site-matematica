import { feq, frac, parseNumber } from '../lib/num';
import type { Answer } from './types';

export type CheckResult = { ok: boolean; message?: string; perField?: boolean[] };

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, '').replace(/[()]/g, '');

export function checkAnswer(answer: Answer, inputs: string[]): CheckResult {
  if (answer.kind === 'choice') {
    const ok = Number(inputs[0]) === answer.correct;
    return { ok };
  }
  if (answer.kind === 'text') {
    const v = norm(inputs[0] ?? '');
    return { ok: answer.accepted.some((a) => norm(a) === v) };
  }
  const perField = answer.fields.map((f, i) => {
    const p = parseNumber(inputs[i] ?? '');
    if (!p) return false;
    if (!feq(p, frac(f.value.n, f.value.d))) return false;
    const rawIn = (inputs[i] ?? '').trim();
    if (f.format === 'decimal' && rawIn.includes('/')) return 'format-dec';
    if (f.format === 'fraction' && !rawIn.includes('/') && f.value.d !== 1) return 'format-frac';
    if (f.irreducible) {
      const m = (inputs[i] ?? '').trim().match(/^(\d+)\/(\d+)$/);
      if (m) {
        const r = frac(Number(m[1]), Number(m[2]));
        if (r.n !== Number(m[1])) return 'reducible';
      }
    }
    return true;
  });
  const has = (k: string) => perField.some((x) => x === k);
  return {
    ok: perField.every((x) => x === true),
    perField: perField.map((x) => x === true),
    message: has('reducible')
      ? 'Valoarea e bună, dar fracția se mai poate simplifica. Scrie-o ireductibil.'
      : has('format-dec')
        ? 'Valoarea e bună, dar aici se cere scrierea ca fracție zecimală (cu virgulă).'
        : has('format-frac')
          ? 'Valoarea e bună, dar aici se cere scrierea ca fracție ordinară (cu bară, de forma a/b).'
          : undefined,
  };
}

export const isFilled = (answer: Answer, inputs: string[]) =>
  answer.kind === 'fields' ? answer.fields.every((_, i) => (inputs[i] ?? '').trim() !== '') : (inputs[0] ?? '') !== '';
