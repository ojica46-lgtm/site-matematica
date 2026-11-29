// Modelul de date pentru toată materia (clasele 5–12, pe profile la liceu).

export type ProfileId = 'gimnaziu' | 'm1' | 'm2' | 'm3' | 'm4';

export type Profile = {
  id: ProfileId;
  short: string;
  name: string;
  description: string;
};

export type LessonRef = {
  id: string; // unic în cadrul clasei, ex. "fractii-echivalente"
  title: string;
  /** id-ul generatorului de exerciții (dacă există) */
  generator?: string;
  /** teoria luată din alt fișier: "folder/id" (ex. "liceu/progresii"), pentru lecții comune mai multor profile */
  src?: string;
};

export type Chapter = {
  id: string;
  title: string;
  icon: string;
  color: string; // culoare de accent pentru capitol
  lessons: LessonRef[];
};

export type Level = {
  grade: number;
  profile: ProfileId;
  available: boolean;
  chapters: Chapter[];
  programa?: string;
};
