import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { ACCOUNTS_READY, SUPABASE_KEY, SUPABASE_URL, USERNAME_DOMAIN } from '../config';
import type { TestSpec } from '../exercises/test';

export const supabase: SupabaseClient | null = ACCOUNTS_READY
  ? createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false, storageKey: 'mate.auth' } })
  : null;

export type Profile = {
  id: string;
  full_name: string;
  school_class: string;
  username: string;
  role: 'student' | 'teacher';
  status: 'pending' | 'approved' | 'rejected';
  created_at: string;
};

export type TestRow = {
  id: string;
  student_id: string;
  code: string;
  spec: TestSpec & { difficulty: TestSpec['difficulty'] };
  title: string;
  started_at: string;
  finished_at: string | null;
  photos: string[];
  grade: string | null;
  feedback: string | null;
  reviewed_at: string | null;
};

export const BUCKET = 'foi';

/** „ana.pop” → ana.pop@elevi...; o adresă de email reală rămâne neschimbată. */
export function loginToEmail(login: string): string {
  const t = login.trim().toLowerCase();
  if (t.includes('@')) return t;
  const slug = t
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9._-]+/g, '.')
    .replace(/^\.+|\.+$/g, '');
  return `${slug}@${USERNAME_DOMAIN}`;
}

/** Ce afișăm ca nume de utilizator (fără domeniul intern). */
export const displayLogin = (email: string | undefined) => (email ?? '').replace(`@${USERNAME_DOMAIN}`, '');

/** Mesajele de eroare Supabase, pe românește. */
export function roError(e: unknown): string {
  const m = (e as { message?: string })?.message ?? String(e);
  if (/invalid login credentials/i.test(m)) return 'Nume de utilizator sau parolă greșite.';
  if (/already registered|already exists/i.test(m)) return 'Există deja un cont cu acest nume de utilizator.';
  if (/password should be at least/i.test(m)) return 'Parola trebuie să aibă cel puțin 6 caractere.';
  if (/invalid.*email|email.*invalid/i.test(m)) return 'Numele de utilizator poate conține doar litere, cifre, punct și cratimă.';
  if (/rate limit|too many/i.test(m)) return 'Prea multe încercări. Mai încearcă peste câteva minute.';
  if (/failed to fetch|network/i.test(m)) return 'Nu mă pot conecta la server. Verifică internetul.';
  if (/tests_one_active|duplicate key/i.test(m)) return 'Ai deja un test deschis. Termină-l pe acela întâi.';
  if (/row-level security|violates/i.test(m)) return 'Nu ai voie să faci asta (contul nu este încă aprobat?).';
  return m;
}

/** Micșorează poza înainte de încărcare (max. 1800 px, JPEG), ca să încapă rapid și să ocupe puțin. */
export async function compressImage(file: File, maxSide = 1800, quality = 0.82): Promise<Blob> {
  if (!file.type.startsWith('image/')) throw new Error('Fișierul ales nu este o poză.');
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, maxSide / Math.max(bmp.width, bmp.height));
    const w = Math.round(bmp.width * scale);
    const h = Math.round(bmp.height * scale);
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    canvas.getContext('2d')!.drawImage(bmp, 0, 0, w, h);
    const blob = await new Promise<Blob | null>((res) => canvas.toBlob(res, 'image/jpeg', quality));
    if (blob) return blob;
  } catch {
    /* formate pe care browserul nu le poate desena (ex. HEIC pe unele telefoane): trimitem originalul */
  }
  return file;
}
