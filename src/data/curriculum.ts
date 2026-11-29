import type { Level, ProfileId } from './types';
import { clasa5 } from './clasa5';
import { clasa6 } from './clasa6';
import { clasa7 } from './clasa7';
import { clasa8 } from './clasa8';
import { clasa9m1, clasa9m2, clasa9m3, clasa9m4 } from './clasa9';
import { clasa10m1, clasa10m2, clasa10m3, clasa10m4 } from './clasa10';
import { clasa11m1, clasa11m2, clasa11m3, clasa11m4 } from './clasa11';
import { clasa12m1, clasa12m2, clasa12m3, clasa12m4 } from './clasa12';
import { profilesFor } from './profiles';

export const GRADES = [5, 6, 7, 8, 9, 10, 11, 12];

export const LEVELS: Level[] = [clasa5, clasa6, clasa7, clasa8, clasa9m1, clasa9m2, clasa9m3, clasa9m4, clasa10m1, clasa10m2, clasa10m3, clasa10m4, clasa11m1, clasa11m2, clasa11m3, clasa11m4, clasa12m1, clasa12m2, clasa12m3, clasa12m4];

export function getLevel(grade: number, profile: ProfileId): Level {
  const found = LEVELS.find((l) => l.grade === grade && l.profile === profile);
  return found ?? { grade, profile, available: false, chapters: [] };
}

export const levelKey = (grade: number, profile: ProfileId) => (profile === 'gimnaziu' ? `${grade}` : `${grade}-${profile}`);

export function parseLevelKey(key: string): { grade: number; profile: ProfileId } | null {
  const m = key.match(/^(\d{1,2})(?:-(m[1-4]))?$/);
  if (!m) return null;
  const grade = Number(m[1]);
  if (!GRADES.includes(grade)) return null;
  const profile = (m[2] as ProfileId | undefined) ?? 'gimnaziu';
  if (!profilesFor(grade).includes(profile)) return null;
  return { grade, profile };
}

export const isGradeAvailable = (grade: number) => LEVELS.some((l) => l.grade === grade && l.available);

export function findLesson(level: Level, lessonId: string) {
  const flat = level.chapters.flatMap((c) => c.lessons.map((l) => ({ chapter: c, lesson: l })));
  const i = flat.findIndex((x) => x.lesson.id === lessonId);
  if (i < 0) return null;
  return { ...flat[i], prev: flat[i - 1] ?? null, next: flat[i + 1] ?? null, index: i, total: flat.length };
}
