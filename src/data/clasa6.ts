import type { Level } from './types';

// Clasa a VI-a, după programa școlară aprobată prin OMEN nr. 3393/28.02.2017.
// Teoria fiecărei lecții este în src/content/clasa-6/<id>.md.
const L = (id: string, title: string) => ({ id, title });

export const clasa6: Level = {
  grade: 6,
  profile: 'gimnaziu',
  available: true,
  programa: 'Programa școlară pentru matematică, clasele V–VIII, OMEN nr. 3393/28.02.2017',
  chapters: [
    {
      id: 'multimi',
      title: 'Mulțimi',
      icon: '🧺',
      color: '#5b4cf0',
      lessons: [
        L('multimi', 'Mulțimi: descriere, notații, relații'),
        L('operatii-multimi', 'Operații cu mulțimi'),
      ],
    },
    {
      id: 'divizibilitate',
      title: 'Divizibilitatea în ℕ',
      icon: '🧩',
      color: '#0ea5a4',
      lessons: [
        L('descompunere-factori-primi', 'Descompunerea în factori primi'),
        L('cmmdc-cmmmc', 'Cel mai mare divizor comun și cel mai mic multiplu comun'),
        L('proprietati-divizibilitate', 'Proprietăți ale divizibilității. Numere prime între ele'),
      ],
    },
    {
      id: 'rapoarte-proportii',
      title: 'Rapoarte și proporții',
      icon: '⚖️',
      color: '#f97316',
      lessons: [
        L('rapoarte', 'Rapoarte'),
        L('procente', 'Procente. Aflarea unui număr când știm p% din el'),
        L('proportii', 'Proporții. Proprietatea fundamentală'),
        L('sir-rapoarte-egale', 'Șir de rapoarte egale'),
        L('marimi-proportionale', 'Mărimi direct și invers proporționale. Regula de trei simplă'),
        L('date-probabilitati', 'Organizarea datelor. Probabilități'),
      ],
    },
    {
      id: 'numere-intregi',
      title: 'Numere întregi',
      icon: '🌡️',
      color: '#e11d74',
      lessons: [
        L('numere-intregi', 'Mulțimea numerelor întregi. Opus, modul, comparare'),
        L('adunarea-scaderea-intregi', 'Adunarea și scăderea numerelor întregi'),
        L('inmultirea-impartirea-intregi', 'Înmulțirea și împărțirea numerelor întregi'),
        L('puteri-intregi', 'Puterea cu exponent natural. Ordinea operațiilor'),
        L('ecuatii-intregi', 'Ecuații și inecuații în ℤ. Probleme'),
      ],
    },
    {
      id: 'numere-rationale',
      title: 'Numere raționale',
      icon: '½',
      color: '#16a34a',
      lessons: [
        L('numere-rationale', 'Mulțimea numerelor raționale. Opus, modul, comparare'),
        L('adunarea-scaderea-rationale', 'Adunarea și scăderea numerelor raționale'),
        L('inmultirea-impartirea-rationale', 'Înmulțirea și împărțirea numerelor raționale'),
        L('puteri-rationale', 'Puterea cu exponent întreg. Ordinea operațiilor'),
        L('ecuatii-rationale', 'Ecuații în ℚ. Probleme'),
      ],
    },
    {
      id: 'notiuni-geometrice',
      title: 'Noțiuni geometrice fundamentale',
      icon: '📐',
      color: '#2563eb',
      lessons: [
        L('unghiuri-adiacente', 'Unghiuri adiacente. Bisectoarea unui unghi'),
        L('unghiuri-complementare-suplementare', 'Unghiuri complementare și suplementare'),
        L('unghiuri-opuse-varf', 'Unghiuri opuse la vârf. Unghiuri în jurul unui punct'),
        L('drepte-paralele', 'Drepte paralele. Unghiuri formate de două drepte cu o secantă'),
        L('drepte-perpendiculare', 'Drepte perpendiculare. Mediatoarea. Simetria față de o dreaptă'),
        L('cercul', 'Cercul'),
      ],
    },
    {
      id: 'triunghiul',
      title: 'Triunghiul',
      icon: '🔺',
      color: '#9333ea',
      lessons: [
        L('triunghiul', 'Triunghiul: elemente, clasificare, perimetru'),
        L('suma-unghiurilor', 'Suma unghiurilor unui triunghi. Unghi exterior'),
        L('congruenta-triunghiurilor', 'Congruența triunghiurilor. Criteriile LUL, ULU, LLL'),
        L('congruenta-dreptunghice', 'Criterii de congruență a triunghiurilor dreptunghice'),
        L('metoda-triunghiurilor-congruente', 'Metoda triunghiurilor congruente'),
        L('linii-importante', 'Linii importante în triunghi'),
        L('triunghiul-isoscel', 'Triunghiul isoscel și triunghiul echilateral'),
        L('triunghiul-dreptunghic', 'Proprietăți ale triunghiului dreptunghic'),
      ],
    },
  ],
};
