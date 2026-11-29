import type { Rng } from '../lib/rng';

export type Difficulty = 1 | 2 | 3;
export const DIFFICULTY_LABEL: Record<Difficulty, string> = { 1: 'Ușor', 2: 'Mediu', 3: 'Greu' };

/** Un câmp de răspuns. value = valoarea exactă (n/d). */
export type Field = {
  label?: string;
  suffix?: string;
  /** număr: acceptă întregi, zecimale (virgulă sau punct), fracții a/b, periodice 0,(3) */
  value: { n: number; d: number };
  /** dacă e true, o fracție trebuie scrisă ireductibil */
  irreducible?: boolean;
  /** forma cerută: 'decimal' = fracție zecimală (cu virgulă), 'fraction' = a/b; implicit orice formă egală */
  format?: 'decimal' | 'fraction';
  placeholder?: string;
};

export type Answer =
  | { kind: 'fields'; fields: Field[] }
  | { kind: 'choice'; options: string[]; correct: number }
  | { kind: 'text'; accepted: string[]; placeholder?: string; label?: string };

export type Exercise = {
  /** text cu $formule$ și **bold** */
  prompt: string;
  /** formulă afișată separat sub enunț (opțional) */
  display?: string;
  answer: Answer;
  hint?: string;
  /** pașii rezolvării */
  solution: string[];
};

export type Generator = (difficulty: Difficulty, rng: Rng) => Exercise;
