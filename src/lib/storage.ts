import { useCallback, useEffect, useState } from 'react';

// Date salvate doar local, în browserul elevului (progres, ultima clasă aleasă).
const read = <T,>(key: string, fallback: T): T => {
  try {
    const v = localStorage.getItem(key);
    return v ? (JSON.parse(v) as T) : fallback;
  } catch {
    return fallback;
  }
};
const write = (key: string, value: unknown) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new CustomEvent('mate-storage', { detail: key }));
  } catch {
    /* fără stocare: nimic */
  }
};

export function useStored<T>(key: string, fallback: T): [T, (v: T) => void] {
  const [value, setValue] = useState<T>(() => read(key, fallback));
  useEffect(() => {
    const on = (e: Event) => {
      if ((e as CustomEvent).detail === key) setValue(read(key, fallback));
    };
    window.addEventListener('mate-storage', on);
    return () => window.removeEventListener('mate-storage', on);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  const set = useCallback((v: T) => { setValue(v); write(key, v); }, [key]);
  return [value, set];
}

export function useLessonProgress() {
  const [done, setDone] = useStored<string[]>('mate.done', []);
  const toggle = (key: string) => setDone(done.includes(key) ? done.filter((d) => d !== key) : [...done, key]);
  return { done, isDone: (key: string) => done.includes(key), toggle };
}

export type Choice = { grade: number; profile: string } | null;
export const useLastChoice = () => useStored<Choice>('mate.choice', null);
