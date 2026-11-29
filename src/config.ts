// Setări generale ale site-ului.
export const SITE = {
  name: 'Mate cu prof. Brim',
  teacher: 'Brim Alexandra Roxana',
  teacherRole: 'profesoară de matematică',
  tagline: 'Teoria explicată pe înțeles și exerciții generate pe loc, pentru fiecare lecție.',
};

// Conturi (Supabase). Cheia „publishable” / „anon” este publică prin natura ei: poate sta în site.
// Accesul la date este controlat de regulile din supabase/schema.sql, nu de cheie.
export const SUPABASE_URL = 'https://qogtfmuflajirwfowtpd.supabase.co';
export const SUPABASE_KEY = 'sb_publishable_mNeoxpa5EmitceLRcbNVfA_Abm5hxGQ';
export const ACCOUNTS_READY = Boolean(SUPABASE_URL && SUPABASE_KEY);

/** Numele de utilizator fără „@” devin adrese de forma <nume>@USERNAME_DOMAIN (nu se trimit emailuri). */
export const USERNAME_DOMAIN = 'elevi.matecuprofbrim.ro';

/** true: fără cont aprobat nu se vede nimic. false: teoria și antrenamentul sunt publice, testele cer cont. */
export const GATE_WHOLE_SITE = false;

/** Butonul de alegere a designului (temporar, cât alegem varianta). */
export const DESIGN_PICKER = false;
