import type { Chapter, Level, LessonRef } from './types';
import { S } from './clasa9';

// Clasa a X-a, după programele școlare în vigoare pentru fiecare profil (OMECI nr. 5099/09.09.2009).
// Teoria este comună profilelor și se află în src/content/liceu/<id>.md.
const PROGRAMA_X = 'Programa școlară pentru matematică, clasa a X-a, OMECI nr. 5099/2009';

const ch = (id: string, title: string, icon: string, color: string, lessons: LessonRef[]): Chapter => ({ id, title, icon, color, lessons });

const numere = (complexe: boolean, trig: boolean) =>
  ch('multimi-numere', 'Mulțimi de numere', '🔢', '#5b4cf0', [
    S('puteri-radicali', 'Puteri și radicali'),
    S('logaritmi', 'Logaritmi'),
    ...(complexe ? [S('numere-complexe', 'Numere complexe în formă algebrică')] : []),
    ...(trig ? [S('numere-complexe-trigonometrica', 'Numere complexe în formă trigonometrică')] : []),
  ]);

const functiiEcuatii = (opts: { bijective: boolean; trig: boolean }) =>
  ch('functii-ecuatii', 'Funcții și ecuații', '📈', '#3b82f6', [
    ...(opts.bijective ? [S('functii-bijective', 'Funcții injective, surjective, bijective. Inversa')] : []),
    S('functia-putere-radical', 'Funcția putere și funcția radical'),
    S('functia-exponentiala', 'Funcția exponențială'),
    S('functia-logaritmica', 'Funcția logaritmică'),
    ...(opts.trig ? [S('functii-trigonometrice', 'Funcții trigonometrice directe')] : []),
    S('ecuatii-irationale', 'Ecuații iraționale'),
    S('ecuatii-exponentiale-logaritmice', 'Ecuații exponențiale și logaritmice'),
    ...(opts.trig ? [S('ecuatii-trigonometrice', 'Funcții trigonometrice inverse. Ecuații trigonometrice')] : []),
  ]);

const numarare = (binom: boolean) =>
  ch('numarare', 'Metode de numărare', '🎲', '#f59e0b', [
    S('metode-numarare', 'Permutări, aranjamente, combinări'),
    ...(binom ? [S('binomul-newton', 'Binomul lui Newton')] : []),
  ]);

const financiare = ch('financiare', 'Matematici financiare. Statistică. Probabilități', '💰', '#22c55e', [
  S('matematici-financiare', 'Procente, dobânzi, TVA'),
  S('statistica-liceu', 'Statistică: medie, mediană, dispersie'),
  S('probabilitati', 'Probabilități'),
]);

const geometrie = (cuVectori: boolean) =>
  ch('geometrie', 'Geometrie', '📍', '#ec4899', [
    ...(cuVectori ? [S('vectori', 'Vectori în plan. Produsul scalar')] : []),
    S('reper-cartezian', 'Reper cartezian, distanța dintre două puncte'),
    S('ecuatia-dreptei', 'Ecuații ale dreptei. Paralelism, perpendicularitate, distanțe'),
  ]);

const level = (profile: Level['profile'], chapters: Chapter[]): Level => ({ grade: 10, profile, available: true, programa: PROGRAMA_X, chapters });

export const clasa10m1 = level('m1', [numere(true, true), functiiEcuatii({ bijective: true, trig: true }), numarare(true), financiare, geometrie(true)]);
export const clasa10m2 = level('m2', [numere(true, false), functiiEcuatii({ bijective: true, trig: false }), numarare(true), financiare, geometrie(true)]);
export const clasa10m3 = level('m3', [numere(true, false), functiiEcuatii({ bijective: true, trig: true }), numarare(false), financiare, geometrie(false)]);
export const clasa10m4 = level('m4', [numere(false, false), functiiEcuatii({ bijective: false, trig: false }), numarare(false), financiare, geometrie(false)]);
