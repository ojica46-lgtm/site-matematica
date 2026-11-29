import type { Chapter, Level, LessonRef } from './types';

// Clasa a IX-a, după noua programă școlară aprobată prin OMEC nr. 3716/2026 (în vigoare din anul școlar 2026–2027).
// Teoria este comună profilelor și se află în src/content/liceu/<id>.md.
export const S = (id: string, title: string): LessonRef => ({ id, title, src: `liceu/${id}` });

const PROGRAMA_IX = 'Programa școlară pentru matematică, clasa a IX-a, OMEC nr. 3716/2026 (în vigoare din 2026–2027)';

const ch = (id: string, title: string, icon: string, color: string, lessons: LessonRef[]): Chapter => ({ id, title, icon, color, lessons });

const logica = ch('logica', 'Elemente de logică matematică', '🧠', '#5b4cf0', [S('logica', 'Propoziții, predicate, cuantificatori')]);
const multimeaR = ch('multimea-r', 'Mulțimea numerelor reale', 'ℝ', '#0ea5a4', [S('multimea-r', 'Numere reale, modul, parte întreagă')]);
const siruri = (withInductie: boolean) =>
  ch('siruri', withInductie ? 'Șiruri. Inducție matematică' : 'Progresii', '🔢', '#f59e0b', [
    ...(withInductie ? [S('siruri', 'Șiruri. Inducția matematică')] : []),
    S('progresii-aritmetice', 'Progresii aritmetice'),
    S('progresii-geometrice', 'Progresii geometrice'),
  ]);
const geometrieAnalitica = ch('geometrie-analitica', 'Elemente de geometrie analitică', '📍', '#ec4899', [
  S('reper-cartezian', 'Reper cartezian, distanță, mijlocul unui segment'),
  S('ecuatia-dreptei', 'Panta și ecuația dreptei'),
]);
const trigBaza = [
  S('cercul-trigonometric', 'Cercul trigonometric. Sin, cos, tg, ctg'),
  S('formule-trigonometrice', 'Formule trigonometrice'),
];

export const clasa9m1: Level = {
  grade: 9,
  profile: 'm1',
  available: true,
  programa: PROGRAMA_IX,
  chapters: [
    logica,
    multimeaR,
    siruri(true),
    geometrieAnalitica,
    ch('functii', 'Funcții', '📈', '#3b82f6', [
      S('functii-generalitati', 'Noțiunea de funcție. Proprietăți'),
      S('functii-compunere', 'Compunerea funcțiilor'),
      S('functii-bijective', 'Funcții injective, surjective, bijective. Inversa'),
      S('functii-speciale', 'Funcțiile modul, parte întreagă, parte fracționară'),
    ]),
    ch('functii-elementare', 'Funcția de gradul I și de gradul al II-lea', '〰️', '#22c55e', [
      S('functia-afina', 'Funcția de gradul I'),
      S('functia-gradul-2', 'Funcția de gradul al II-lea'),
      S('gradul-2-semn', 'Viète, semnul funcției, inecuații'),
      S('functia-putere-radical', 'Funcția putere și funcția radical'),
    ]),
    ch('trigonometrie', 'Trigonometrie', '📐', '#8b5cf6', [
      ...trigBaza,
      S('functii-trigonometrice', 'Funcții trigonometrice'),
      S('ecuatii-trigonometrice', 'Funcții inverse. Ecuații trigonometrice'),
      S('aplicatii-trigonometrie', 'Aplicații ale trigonometriei în geometrie'),
    ]),
  ],
};

export const clasa9m2: Level = {
  grade: 9,
  profile: 'm2',
  available: true,
  programa: PROGRAMA_IX,
  chapters: [
    multimeaR,
    logica,
    ch('polinoame', 'Polinoame cu coeficienți reali', '🧮', '#14b8a6', [S('polinoame-r', 'Polinoame. Împărțirea, schema lui Horner')]),
    siruri(false),
    geometrieAnalitica,
    ch('functii', 'Funcții', '📈', '#3b82f6', [
      S('functii-generalitati', 'Noțiunea de funcție. Proprietăți'),
      S('functia-afina', 'Funcția de gradul I'),
      S('functia-gradul-2', 'Funcția de gradul al II-lea'),
      S('gradul-2-semn', 'Viète, semnul funcției, inecuații'),
      S('functii-produs-cat', 'Funcții obținute prin înmulțire și împărțire'),
      S('functia-putere-radical', 'Funcția putere și funcția radical'),
    ]),
    ch('trigonometrie', 'Trigonometrie', '📐', '#8b5cf6', [
      ...trigBaza,
      S('aplicatii-trigonometrie', 'Aplicații ale trigonometriei în geometrie'),
    ]),
  ],
};

const trunchiComun = (profile: 'm3' | 'm4'): Level => ({
  grade: 9,
  profile,
  available: true,
  programa: PROGRAMA_IX,
  chapters: [
    logica,
    siruri(false),
    geometrieAnalitica,
    ch('functii', 'Funcții', '📈', '#3b82f6', [
      S('functii-generalitati', 'Noțiunea de funcție. Lecturi grafice'),
      S('functia-afina', 'Funcția de gradul I'),
      S('functia-gradul-2', 'Funcția de gradul al II-lea'),
      S('gradul-2-semn', 'Viète, semnul funcției, inecuații'),
      S('functii-produs-cat', 'Funcții obținute prin înmulțire și împărțire'),
      S('functia-putere-radical', 'Funcția radical de ordin 2'),
      S('functia-exponentiala', 'Funcția exponențială'),
      S('functia-logaritmica', 'Funcția logaritmică (ln, lg)'),
    ]),
    ch('trigonometrie', 'Elemente de trigonometrie', '📐', '#8b5cf6', trigBaza),
  ],
});

export const clasa9m3 = trunchiComun('m3');
export const clasa9m4 = trunchiComun('m4');
