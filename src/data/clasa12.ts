import type { Chapter, Level, LessonRef } from './types';
import { S } from './clasa9';

// Clasa a XII-a, după programele școlare în vigoare pentru fiecare profil.
// Teoria este comună profilelor și se află în src/content/liceu/<id>.md.
const PROGRAMA_XII = 'Programa școlară pentru matematică, clasa a XII-a (programele în vigoare pentru fiecare profil)';

const ch = (id: string, title: string, icon: string, color: string, lessons: LessonRef[]): Chapter => ({ id, title, icon, color, lessons });

const structuri = ch('structuri', 'Grupuri', '🔗', '#8b5cf6', [
  S('legi-compozitie', 'Legi de compoziție. Proprietăți'),
  S('grupuri', 'Grupuri. Morfisme de grupuri'),
]);
const inele = ch('inele', 'Inele, corpuri, polinoame', '🧮', '#5b4cf0', [
  S('inele-corpuri', 'Inele și corpuri'),
  S('polinoame', 'Polinoame cu coeficienți într-un corp'),
]);
const integrale = ch('integrale', 'Primitive și integrale', '∫', '#0ea5a4', [
  S('primitive', 'Primitive'),
  S('integrala-definita', 'Integrala definită. Formula Leibniz–Newton'),
  S('metode-integrare', 'Metode de calcul al integralelor'),
  S('aplicatii-integrala', 'Aplicații: arii și volume'),
]);

const level = (profile: Level['profile'], chapters: Chapter[]): Level => ({ grade: 12, profile, available: true, programa: PROGRAMA_XII, chapters });

export const clasa12m1 = level('m1', [structuri, inele, integrale]);
export const clasa12m2 = level('m2', [structuri, inele, integrale]);
export const clasa12m3 = level('m3', [structuri, inele, integrale]);
export const clasa12m4 = level('m4', [
  ch('matrice', 'Matrice, determinanți, sisteme liniare', '🧮', '#5b4cf0', [
    S('matrice', 'Matrice. Operații cu matrice'),
    S('determinanti', 'Determinanți'),
    S('matrice-inversa', 'Matrice inversabile. Ecuații matriceale'),
    S('sisteme-cramer', 'Sisteme liniare. Regula lui Cramer'),
  ]),
]);
