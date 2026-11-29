// Utilitare numerice exacte: cmmdc, cmmmc, fracții, formatare în stil românesc.

export const gcd = (a: number, b: number): number => {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a;
};
export const lcm = (a: number, b: number) => (a / gcd(a, b)) * b;

export type Frac = { n: number; d: number };
export const frac = (n: number, d = 1): Frac => {
  if (d === 0) throw new Error('numitor 0');
  if (d < 0) { n = -n; d = -d; }
  const g = gcd(n, d) || 1;
  return { n: n / g, d: d / g };
};
export const fadd = (a: Frac, b: Frac) => frac(a.n * b.d + b.n * a.d, a.d * b.d);
export const fsub = (a: Frac, b: Frac) => frac(a.n * b.d - b.n * a.d, a.d * b.d);
export const fmul = (a: Frac, b: Frac) => frac(a.n * b.n, a.d * b.d);
export const fdiv = (a: Frac, b: Frac) => frac(a.n * b.d, a.d * b.n);
export const fpow = (a: Frac, k: number) => frac(a.n ** k, a.d ** k);
export const feq = (a: Frac, b: Frac) => a.n * b.d === b.n * a.d;
export const fcmp = (a: Frac, b: Frac) => Math.sign(a.n * b.d - b.n * a.d);

/** Fracție zecimală dată prin cifre: dec(125, 2) = 1,25 */
export const dec = (int: number, places: number): Frac => frac(int, 10 ** places);

/** LaTeX pentru o fracție (neredusă dacă dai n, d separat). */
export const texFrac = (n: number, d: number) => (d === 1 ? `${n}` : `\\dfrac{${n}}{${d}}`);
export const texF = (f: Frac) => texFrac(f.n, f.d);

/** Număr cu separator zecimal virgulă; folosește doar pentru fracții zecimale finite. */
export function fmtDec(f: Frac): string {
  const r = toDecimalString(f);
  if (r.period) throw new Error('fracție periodică');
  return r.text;
}

/** Împărțire lungă: întoarce partea întreagă, cifrele neperiodice și perioada. */
export function toDecimalString(f: Frac): { text: string; intPart: number; pre: string; period: string } {
  const neg = f.n < 0;
  let n = Math.abs(f.n);
  const d = f.d;
  const intPart = Math.floor(n / d);
  let r = n % d;
  const seen = new Map<number, number>();
  let digits = '';
  while (r !== 0 && !seen.has(r)) {
    seen.set(r, digits.length);
    r *= 10;
    digits += Math.floor(r / d);
    r %= d;
  }
  let pre = digits;
  let period = '';
  if (r !== 0) {
    const i = seen.get(r)!;
    pre = digits.slice(0, i);
    period = digits.slice(i);
  }
  let text = (neg ? '-' : '') + intPart;
  if (pre || period) text += ',' + pre + (period ? `(${period})` : '');
  return { text, intPart, pre, period };
}

/** Text → valoare numerică exactă (acceptă 12, 2,5, 2.5, 3/4, 0,(3), 1 2/5 nu). */
export function parseNumber(raw: string): Frac | null {
  const s = raw.trim().replace(/\s+/g, '').replace(/·/g, '').replace('−', '-');
  if (!s) return null;
  let m = s.match(/^(-?\d+)\/(\d+)$/);
  if (m) {
    const d = Number(m[2]);
    return d === 0 ? null : frac(Number(m[1]), d);
  }
  m = s.match(/^(-?)(\d*)[.,](\d*)\((\d+)\)$/);
  if (m) {
    // fracție periodică: (abc...  - ab...) / (9..90..)
    const ip = m[2] || '0';
    const pre = m[3];
    const per = m[4];
    const all = Number(ip + pre + per);
    const without = Number(ip + pre);
    const den = Number('9'.repeat(per.length) + '0'.repeat(pre.length));
    const f = frac(all - without, den);
    return m[1] ? frac(-f.n, f.d) : f;
  }
  m = s.match(/^(-?)(\d+)(?:[.,](\d+))?$/);
  if (m) {
    const ip = m[2];
    const fp = m[3] ?? '';
    const f = frac(Number(ip + fp), 10 ** fp.length);
    return m[1] ? frac(-f.n, f.d) : f;
  }
  return null;
}

export const fmtInt = (n: number) => {
  // separator de mii: spațiu mic (doar pentru numere mari)
  const s = String(n);
  return s.length > 4 ? s.replace(/\B(?=(\d{3})+(?!\d))/g, '\\,') : s;
};
export const fmtIntPlain = (n: number) => {
  const s = String(n);
  return s.length > 4 ? s.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : s;
};

export function divisors(n: number): number[] {
  const r: number[] = [];
  for (let i = 1; i <= n; i++) if (n % i === 0) r.push(i);
  return r;
}
export const isPrime = (n: number) => {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;
  return true;
};
export const digitSum = (n: number) => String(n).split('').reduce((a, c) => a + Number(c), 0);
