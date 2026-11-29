import { describe, expect, it } from 'vitest';
import { parseNumber, toDecimalString, frac, feq } from '../src/lib/num';
import { checkAnswer } from '../src/exercises/check';

describe('numere', () => {
  it('parsează formele românești', () => {
    expect(feq(parseNumber('2,5')!, frac(5, 2))).toBe(true);
    expect(feq(parseNumber('2.5')!, frac(5, 2))).toBe(true);
    expect(feq(parseNumber('3/4')!, frac(3, 4))).toBe(true);
    expect(feq(parseNumber('0,(3)')!, frac(1, 3))).toBe(true);
    expect(feq(parseNumber('1,2(3)')!, frac(37, 30))).toBe(true);
    expect(feq(parseNumber('0,1(6)')!, frac(1, 6))).toBe(true);
    expect(parseNumber('abc')).toBeNull();
    expect(parseNumber('3/0')).toBeNull();
  });
  it('transformă în zecimal cu perioadă', () => {
    expect(toDecimalString(frac(1, 3)).text).toBe('0,(3)');
    expect(toDecimalString(frac(1, 6)).text).toBe('0,1(6)');
    expect(toDecimalString(frac(7, 4)).text).toBe('1,75');
    expect(toDecimalString(frac(4, 11)).text).toBe('0,(36)');
    expect(toDecimalString(frac(5, 1)).text).toBe('5');
  });
  it('cere fracție ireductibilă', () => {
    const a = { kind: 'fields' as const, fields: [{ value: frac(1, 2), irreducible: true }] };
    expect(checkAnswer(a, ['1/2']).ok).toBe(true);
    expect(checkAnswer(a, ['2/4']).ok).toBe(false);
    expect(checkAnswer(a, ['0,5']).ok).toBe(true);
  });
});
