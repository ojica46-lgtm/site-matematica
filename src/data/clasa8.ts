import type { Level } from './types';

// Clasa a VIII-a, după programa școlară aprobată prin OMEN nr. 3393/28.02.2017.
// Teoria fiecărei lecții este în src/content/clasa-8/<id>.md.
const L = (id: string, title: string) => ({ id, title });

export const clasa8: Level = {
  grade: 8,
  profile: 'gimnaziu',
  available: true,
  programa: 'Programa școlară pentru matematică, clasele V–VIII, OMEN nr. 3393/28.02.2017',
  chapters: [
    {
      id: 'intervale-inecuatii',
      title: 'Intervale de numere reale. Inecuații',
      icon: '↔️',
      color: '#5b4cf0',
      lessons: [
        L('intervale', 'Intervale de numere reale'),
        L('operatii-intervale', 'Operații cu intervale'),
        L('inecuatii', 'Inecuații de forma ax + b ≥ 0 în ℝ'),
      ],
    },
    {
      id: 'calcul-algebric',
      title: 'Calcul algebric în ℝ',
      icon: '✖️',
      color: '#0ea5a4',
      lessons: [
        L('expresii-algebrice', 'Operații cu numere reale reprezentate prin litere'),
        L('formule-calcul', 'Formule de calcul prescurtat'),
        L('descompunere-factori', 'Descompunerea în factori'),
        L('restrangerea-patratului', 'Trinomul de gradul al II-lea. Restrângerea pătratului'),
      ],
    },
    {
      id: 'rapoarte-algebrice',
      title: 'Rapoarte de numere reale reprezentate prin litere',
      icon: '➗',
      color: '#f97316',
      lessons: [
        L('rapoarte-algebrice', 'Rapoarte algebrice. Amplificare și simplificare'),
        L('operatii-rapoarte', 'Operații cu rapoarte algebrice'),
      ],
    },
    {
      id: 'ecuatii',
      title: 'Ecuații de gradul al II-lea',
      icon: '²',
      color: '#e11d74',
      lessons: [L('ecuatia-gradul-2', 'Ecuația de forma ax² + bx + c = 0')],
    },
    {
      id: 'functii',
      title: 'Funcții. Elemente de statistică',
      icon: '📈',
      color: '#16a34a',
      lessons: [
        L('notiunea-functie', 'Noțiunea de funcție. Funcții definite pe mulțimi finite'),
        L('functia-liniara', 'Funcția f(x) = ax + b. Reprezentarea grafică'),
        L('statistica', 'Elemente de statistică: media, mediana, modul'),
      ],
    },
    {
      id: 'geometrie-spatiu',
      title: 'Elemente ale geometriei în spațiu',
      icon: '🧊',
      color: '#2563eb',
      lessons: [
        L('puncte-drepte-plane', 'Puncte, drepte, plane. Determinarea planului'),
        L('corpuri', 'Corpuri geometrice: descriere, reprezentare, desfășurare'),
        L('paralelism-spatiu', 'Paralelism în spațiu. Secțiuni paralele cu baza'),
        L('perpendicularitate', 'Dreaptă perpendiculară pe plan. Distanța de la un punct la un plan'),
        L('proiectii-plan', 'Proiecții pe plan. Unghiul dreptei cu planul. Teorema celor trei perpendiculare'),
        L('unghi-diedru', 'Unghi diedru. Unghiul a două plane. Plane perpendiculare'),
      ],
    },
    {
      id: 'arii-volume',
      title: 'Arii și volume',
      icon: '📦',
      color: '#9333ea',
      lessons: [
        L('prisma', 'Prisma dreaptă, paralelipipedul, cubul'),
        L('piramida', 'Piramida regulată'),
        L('trunchi-piramida', 'Trunchiul de piramidă regulată'),
        L('cilindrul', 'Cilindrul circular drept'),
        L('conul', 'Conul și trunchiul de con circular drept'),
        L('sfera', 'Sfera'),
      ],
    },
  ],
};
