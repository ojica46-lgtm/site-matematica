import type { Level } from './types';

// Clasa a V-a, după programa școlară aprobată prin OMEN nr. 3393/28.02.2017.
// Fiecare lecție are teoria în src/content/clasa-5/<id>.md și generatorul în src/exercises/clasa-5.
const L = (id: string, title: string) => ({ id, title, generator: `5/${id}` });

export const clasa5: Level = {
  grade: 5,
  profile: 'gimnaziu',
  available: true,
  programa: 'Programa școlară pentru matematică, clasele V–VIII, OMEN nr. 3393/28.02.2017',
  chapters: [
    {
      id: 'numere-naturale',
      title: 'Numere naturale',
      icon: '🔢',
      color: '#5b4cf0',
      lessons: [
        L('scrierea-numerelor', 'Scrierea, citirea, compararea și rotunjirea numerelor naturale'),
        L('adunarea-scaderea', 'Adunarea și scăderea numerelor naturale'),
        L('inmultirea', 'Înmulțirea numerelor naturale. Factor comun'),
        L('impartirea', 'Împărțirea numerelor naturale. Media aritmetică'),
        L('puteri', 'Puterea cu exponent natural'),
        L('baze-de-numeratie', 'Scrierea în baza 10 și în baza 2'),
        L('ordinea-operatiilor', 'Ordinea efectuării operațiilor'),
        L('metode-aritmetice', 'Metode aritmetice de rezolvare a problemelor'),
      ],
    },
    {
      id: 'divizibilitate',
      title: 'Divizibilitate',
      icon: '🧩',
      color: '#0ea5a4',
      lessons: [
        L('divizori-multipli', 'Divizor, multiplu. Divizori și multipli comuni'),
        L('criterii-divizibilitate', 'Criterii de divizibilitate cu 2, 5, 10ⁿ, 3 și 9'),
        L('numere-prime', 'Numere prime și numere compuse'),
      ],
    },
    {
      id: 'fractii-ordinare',
      title: 'Fracții ordinare',
      icon: '🍕',
      color: '#f97316',
      lessons: [
        L('fractii', 'Fracții ordinare. Fracții subunitare, echiunitare, supraunitare'),
        L('fractii-echivalente', 'Fracții echivalente. Compararea fracțiilor'),
        L('intregi', 'Introducerea și scoaterea întregilor'),
        L('amplificare-simplificare', 'Amplificarea și simplificarea fracțiilor'),
        L('adunarea-fractiilor', 'Aducerea la numitor comun. Adunarea și scăderea fracțiilor'),
        L('inmultirea-fractiilor', 'Înmulțirea, puterea și împărțirea fracțiilor'),
        L('fractii-dintr-un-numar', 'Fracții dintr-un număr. Procente'),
      ],
    },
    {
      id: 'fractii-zecimale',
      title: 'Fracții zecimale',
      icon: '🎯',
      color: '#e11d74',
      lessons: [
        L('fractii-zecimale', 'Fracții zecimale. Scriere, comparare, aproximare'),
        L('adunarea-zecimalelor', 'Adunarea și scăderea fracțiilor zecimale'),
        L('inmultirea-zecimalelor', 'Înmulțirea fracțiilor zecimale'),
        L('impartirea-zecimalelor', 'Împărțirea fracțiilor zecimale'),
        L('fractii-periodice', 'Transformarea fracțiilor ordinare în fracții zecimale. Fracții periodice'),
        L('numere-rationale', 'Numere raționale pozitive. Ordinea operațiilor'),
        L('probleme-unitati', 'Probleme cu unități de măsură'),
      ],
    },
    {
      id: 'organizarea-datelor',
      title: 'Organizarea datelor',
      icon: '📊',
      color: '#16a34a',
      lessons: [L('organizarea-datelor', 'Date statistice: tabele, grafice, frecvență, medie')],
    },
    {
      id: 'geometrie',
      title: 'Elemente de geometrie și unități de măsură',
      icon: '📐',
      color: '#2563eb',
      lessons: [
        L('figuri-geometrice', 'Punct, dreaptă, plan, semidreaptă, segment'),
        L('pozitii-relative', 'Poziții relative ale punctelor și dreptelor'),
        L('segmente', 'Lungimea unui segment. Mijlocul unui segment. Simetria față de un punct'),
        L('unghiuri', 'Unghiul. Măsura unui unghi. Clasificarea unghiurilor'),
        L('calcule-unghiuri', 'Calcule cu măsuri de unghiuri'),
        L('simetrie', 'Figuri congruente. Axa de simetrie'),
        L('unitati-masura', 'Unități de măsură pentru lungime, arie și volum'),
      ],
    },
  ],
};
