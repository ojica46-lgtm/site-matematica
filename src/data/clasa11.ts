import type { Chapter, Level, LessonRef } from './types';
import { S } from './clasa9';

// Clasa a XI-a, după programele școlare în vigoare pentru fiecare profil (OMECI nr. 5099/2009 și OMEC nr. 3252/2006).
// Teoria este comună profilelor și se află în src/content/liceu/<id>.md.
const PROGRAMA_XI = 'Programa școlară pentru matematică, clasa a XI-a (programele în vigoare pentru fiecare profil)';

const ch = (id: string, title: string, icon: string, color: string, lessons: LessonRef[]): Chapter => ({ id, title, icon, color, lessons });

const algebra = (full: boolean) =>
  ch('matrice', 'Matrice, determinanți, sisteme liniare', '🧮', '#5b4cf0', [
    S('matrice', 'Matrice. Operații cu matrice'),
    S('determinanti', 'Determinanți'),
    S('matrice-inversa', 'Matrice inversabile. Ecuații matriceale'),
    ...(full ? [S('rang-matrice', 'Rangul unei matrice')] : []),
    S('sisteme-cramer', 'Sisteme liniare. Regula lui Cramer'),
    ...(full ? [S('sisteme-rouche', 'Teorema lui Rouché. Metoda lui Gauss')] : []),
  ]);

const limite = (siruri: boolean) =>
  ch('limite', 'Limite și continuitate', '♾️', '#0ea5a4', [
    ...(siruri ? [S('limite-siruri', 'Limite de șiruri')] : []),
    S('limite-functii', 'Limite de funcții'),
    S('asimptote', 'Asimptote'),
    S('continuitate', 'Funcții continue'),
  ]);

const derivabile = (teoreme: boolean) =>
  ch('derivabile', 'Funcții derivabile', '📈', '#3b82f6', [
    S('derivata', 'Derivata unei funcții. Tangenta'),
    S('reguli-derivare', 'Reguli de derivare'),
    ...(teoreme ? [S('teoreme-derivabile', 'Teoremele Fermat, Rolle, Lagrange')] : []),
    S('regula-lhospital', "Regula lui l'Hospital"),
    S('studiul-functiilor', 'Studiul funcțiilor cu ajutorul derivatelor'),
  ]);

const level = (profile: Level['profile'], chapters: Chapter[]): Level => ({ grade: 11, profile, available: true, programa: PROGRAMA_XI, chapters });

export const clasa11m1 = level('m1', [algebra(true), limite(true), derivabile(true)]);
export const clasa11m2 = level('m2', [algebra(false), limite(true), derivabile(true)]);
export const clasa11m3 = level('m3', [algebra(false), limite(false), derivabile(false)]);
export const clasa11m4 = level('m4', [
  ch('structuri', 'Structuri algebrice', '🔗', '#8b5cf6', [
    S('legi-compozitie', 'Legi de compoziție. Proprietăți'),
    S('grupuri', 'Monoid. Grup'),
    S('inele-corpuri', 'Inel. Corp'),
  ]),
]);
