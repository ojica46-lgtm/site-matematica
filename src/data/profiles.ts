import type { Profile, ProfileId } from './types';

// Denumirile profilelor se schimbă doar aici.
export const PROFILES: Record<ProfileId, Profile> = {
  gimnaziu: { id: 'gimnaziu', short: 'Gimnaziu', name: 'Gimnaziu', description: 'Aceeași programă pentru toți elevii, clasele V–VIII.' },
  m1: { id: 'm1', short: 'M1', name: 'Matematică-informatică', description: 'Filiera teoretică, profil real, specializarea matematică-informatică.' },
  m2: { id: 'm2', short: 'M2', name: 'Științe ale naturii', description: 'Filiera teoretică, profil real, specializarea științe ale naturii.' },
  m3: { id: 'm3', short: 'M3', name: 'Tehnologic', description: 'Filiera tehnologică.' },
  m4: { id: 'm4', short: 'M4', name: 'Pedagogic', description: 'Filiera vocațională, profil pedagogic.' },
};

export const HIGHSCHOOL_PROFILES: ProfileId[] = ['m1', 'm2', 'm3', 'm4'];

export const isHighSchool = (grade: number) => grade >= 9;
export const profilesFor = (grade: number): ProfileId[] => (isHighSchool(grade) ? HIGHSCHOOL_PROFILES : ['gimnaziu']);

export const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
export const gradeLabel = (g: number) => `Clasa a ${ROMAN[g]}-a`;
