import { getGenerator } from '.';
import { makeRng } from '../lib/rng';
import type { Difficulty, Exercise } from './types';

export const TEST_SIZE = 10;
export type TestDifficulty = Difficulty | 'mix';

/** Mixt: 4 ușoare, 4 medii, 2 grele */
const plan = (d: TestDifficulty): Difficulty[] => (d === 'mix' ? [1, 1, 1, 1, 2, 2, 2, 2, 3, 3] : Array(TEST_SIZE).fill(d));

export type TestSpec = { level: string; lessonId: string; generator: string; difficulty: TestDifficulty; seed: number };

/** Același cod → exact aceleași exerciții (profesoara poate regenera testul cu răspunsuri). */
export function buildTest(spec: TestSpec): Exercise[] {
  const gen = getGenerator(spec.generator);
  if (!gen) return [];
  const rng = makeRng(spec.seed);
  const seen = new Set<string>();
  return plan(spec.difficulty).map((d) => {
    let ex = gen(d, rng);
    for (let i = 0; i < 15 && seen.has(ex.prompt + ex.display); i++) ex = gen(d, rng);
    seen.add(ex.prompt + ex.display);
    return ex;
  });
}

const DIF_CODE: Record<string, TestDifficulty> = { u: 1, m: 2, g: 3, x: 'mix' };
const DIF_TO: Record<string, string> = { 1: 'u', 2: 'm', 3: 'g', mix: 'x' };

export const encodeTest = (s: TestSpec) => `${s.level}.${s.lessonId}.${DIF_TO[String(s.difficulty)]}.${s.seed.toString(36)}`.toUpperCase();

export function decodeTest(code: string, generatorFor: (level: string, lessonId: string) => string | undefined): TestSpec | null {
  const parts = code.trim().toLowerCase().split('.');
  if (parts.length !== 4) return null;
  const [level, lessonId, dif, seed36] = parts;
  const difficulty = DIF_CODE[dif];
  const seed = parseInt(seed36, 36);
  const generator = generatorFor(level, lessonId);
  if (!difficulty || !Number.isFinite(seed) || !generator) return null;
  return { level, lessonId, generator, difficulty, seed };
}
