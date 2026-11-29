import type { Level } from './types';

// Clasa a VII-a, după programa școlară aprobată prin OMEN nr. 3393/28.02.2017.
// Teoria fiecărei lecții este în src/content/clasa-7/<id>.md.
const L = (id: string, title: string) => ({ id, title });

export const clasa7: Level = {
  grade: 7,
  profile: 'gimnaziu',
  available: true,
  programa: 'Programa școlară pentru matematică, clasele V–VIII, OMEN nr. 3393/28.02.2017',
  chapters: [
    {
      id: 'numere-reale',
      title: 'Mulțimea numerelor reale',
      icon: '√',
      color: '#5b4cf0',
      lessons: [
        L('radacina-patrata', 'Rădăcina pătrată. Estimarea rădăcinii pătrate'),
        L('numere-irationale', 'Numere iraționale. Mulțimea numerelor reale'),
        L('operatii-radicali', 'Reguli de calcul cu radicali. Înmulțirea și împărțirea'),
        L('adunarea-radicalilor', 'Adunarea și scăderea. Operații cu numere reale'),
        L('rationalizare', 'Raționalizarea numitorului'),
        L('medii', 'Media aritmetică ponderată. Media geometrică'),
        L('ecuatia-x2', 'Ecuații de forma x² = a'),
      ],
    },
    {
      id: 'ecuatii-sisteme',
      title: 'Ecuații și sisteme de ecuații liniare',
      icon: '⚖️',
      color: '#0ea5a4',
      lessons: [
        L('ecuatii-liniare', 'Ecuații de forma ax + b = 0 în ℝ'),
        L('sisteme', 'Sisteme de două ecuații cu două necunoscute'),
        L('probleme-ecuatii', 'Probleme care se rezolvă cu ecuații și sisteme'),
      ],
    },
    {
      id: 'organizarea-datelor',
      title: 'Elemente de organizare a datelor',
      icon: '📊',
      color: '#f97316',
      lessons: [
        L('produs-cartezian', 'Produs cartezian. Sistem de axe ortogonale'),
        L('distanta-plan', 'Distanța dintre două puncte în plan'),
        L('dependente-functionale', 'Dependențe funcționale. Tabele, diagrame, grafice'),
      ],
    },
    {
      id: 'patrulatere',
      title: 'Patrulatere',
      icon: '▱',
      color: '#e11d74',
      lessons: [
        L('patrulater-convex', 'Patrulaterul convex. Suma unghiurilor'),
        L('paralelogramul', 'Paralelogramul'),
        L('dreptunghiul', 'Dreptunghiul'),
        L('rombul', 'Rombul'),
        L('patratul', 'Pătratul'),
        L('trapezul', 'Trapezul'),
        L('arii', 'Arii: triunghi și patrulatere'),
      ],
    },
    {
      id: 'cercul',
      title: 'Cercul',
      icon: '⭕',
      color: '#16a34a',
      lessons: [
        L('unghi-inscris', 'Unghiul înscris în cerc'),
        L('coarde-tangente', 'Coarde și arce. Tangente dintr-un punct exterior'),
        L('poligoane-regulate', 'Poligoane regulate înscrise în cerc'),
        L('lungimea-cercului', 'Lungimea cercului și aria discului'),
      ],
    },
    {
      id: 'asemanare',
      title: 'Asemănarea triunghiurilor',
      icon: '🔍',
      color: '#2563eb',
      lessons: [
        L('segmente-proportionale', 'Segmente proporționale. Paralele echidistante'),
        L('teorema-thales', 'Teorema lui Thales și reciproca ei'),
        L('linia-mijlocie', 'Linia mijlocie în triunghi și în trapez'),
        L('triunghiuri-asemenea', 'Triunghiuri asemenea. Teorema fundamentală a asemănării'),
        L('criterii-asemanare', 'Criterii de asemănare a triunghiurilor'),
      ],
    },
    {
      id: 'relatii-metrice',
      title: 'Relații metrice în triunghiul dreptunghic',
      icon: '📏',
      color: '#9333ea',
      lessons: [
        L('teorema-inaltimii-catetei', 'Proiecții ortogonale. Teorema înălțimii și teorema catetei'),
        L('teorema-pitagora', 'Teorema lui Pitagora și reciproca ei'),
        L('trigonometrie', 'Sinus, cosinus, tangentă și cotangentă'),
        L('rezolvarea-triunghiului', 'Rezolvarea triunghiului dreptunghic'),
      ],
    },
  ],
};
