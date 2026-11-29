import { parseLesson, type ParsedLesson } from './lessonParser';

const files = import.meta.glob('../content/**/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

const cache = new Map<string, ParsedLesson>();

/** Teoria unei lecții: grade = 5, profile = 'gimnaziu', id = id-ul lecției */
export function getLessonContent(levelFolder: string, lessonId: string): ParsedLesson | null {
  const key = `../content/${levelFolder}/${lessonId}.md`;
  if (cache.has(key)) return cache.get(key)!;
  const raw = files[key];
  if (!raw) return null;
  const parsed = parseLesson(raw);
  cache.set(key, parsed);
  return parsed;
}

/** Calea fișierului de teorie pentru o lecție (folder/id). */
export const lessonSource = (grade: number, profile: string, lesson: { id: string; src?: string }) =>
  lesson.src ?? `${contentFolder(grade, profile)}/${lesson.id}`;

export function getLessonBySource(source: string): ParsedLesson | null {
  const i = source.lastIndexOf('/');
  return getLessonContent(source.slice(0, i), source.slice(i + 1));
}

export const contentFolder = (grade: number, profile: string) => (profile === 'gimnaziu' ? `clasa-${grade}` : `clasa-${grade}-${profile}`);
