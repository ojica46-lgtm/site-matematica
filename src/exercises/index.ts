import type { Generator } from './types';
import { scriereaNumerelor, adunareaScaderea, inmultirea, impartirea, puteri, bazeNumeratie } from './clasa-5/naturale';
import { ordineaOperatiilor, metodeAritmetice } from './clasa-5/naturale2';
import { divizoriMultipli, criteriiDivizibilitate, numerePrime } from './clasa-5/divizibilitate';
import { fractii, fractiiEchivalente, intregi, amplificareSimplificare, adunareaFractiilor, inmultireaFractiilor, fractiiDintrUnNumar } from './clasa-5/fractii';
import { fractiiZecimale, adunareaZecimalelor, inmultireaZecimalelor, impartireaZecimalelor, fractiiPeriodice, numereRationale, problemeUnitati } from './clasa-5/zecimale';
import { organizareaDatelor, figuriGeometrice, pozitiiRelative, segmente, unghiuri, calculeUnghiuri, simetrie, unitatiMasura } from './clasa-5/geometrie';

export const GENERATORS: Record<string, Generator> = {
  '5/scrierea-numerelor': scriereaNumerelor,
  '5/adunarea-scaderea': adunareaScaderea,
  '5/inmultirea': inmultirea,
  '5/impartirea': impartirea,
  '5/puteri': puteri,
  '5/baze-de-numeratie': bazeNumeratie,
  '5/ordinea-operatiilor': ordineaOperatiilor,
  '5/metode-aritmetice': metodeAritmetice,
  '5/divizori-multipli': divizoriMultipli,
  '5/criterii-divizibilitate': criteriiDivizibilitate,
  '5/numere-prime': numerePrime,
  '5/fractii': fractii,
  '5/fractii-echivalente': fractiiEchivalente,
  '5/intregi': intregi,
  '5/amplificare-simplificare': amplificareSimplificare,
  '5/adunarea-fractiilor': adunareaFractiilor,
  '5/inmultirea-fractiilor': inmultireaFractiilor,
  '5/fractii-dintr-un-numar': fractiiDintrUnNumar,
  '5/fractii-zecimale': fractiiZecimale,
  '5/adunarea-zecimalelor': adunareaZecimalelor,
  '5/inmultirea-zecimalelor': inmultireaZecimalelor,
  '5/impartirea-zecimalelor': impartireaZecimalelor,
  '5/fractii-periodice': fractiiPeriodice,
  '5/numere-rationale': numereRationale,
  '5/probleme-unitati': problemeUnitati,
  '5/organizarea-datelor': organizareaDatelor,
  '5/figuri-geometrice': figuriGeometrice,
  '5/pozitii-relative': pozitiiRelative,
  '5/segmente': segmente,
  '5/unghiuri': unghiuri,
  '5/calcule-unghiuri': calculeUnghiuri,
  '5/simetrie': simetrie,
  '5/unitati-masura': unitatiMasura,
};

export const getGenerator = (id: string): Generator | undefined => GENERATORS[id];
