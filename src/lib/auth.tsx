import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Session } from '@supabase/supabase-js';
import { supabase, type Profile } from './supabase';

type AuthState = {
  ready: boolean;
  session: Session | null;
  profile: Profile | null;
  profileLoading: boolean;
  profileError: string;
  refreshProfile: () => Promise<void>;
  signOut: () => Promise<void>;
};

const Ctx = createContext<AuthState>({ ready: true, session: null, profile: null, profileLoading: false, profileError: '', refreshProfile: async () => {}, signOut: async () => {} });

export function AuthProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(!supabase);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileError, setProfileError] = useState('');

  const loadProfile = useCallback(async (s: Session | null) => {
    if (!supabase || !s) {
      setProfile(null);
      return;
    }
    setProfileLoading(true);
    const { data, error } = await supabase.from('profiles').select('*').eq('id', s.user.id).maybeSingle();
    setProfileError(error ? `${error.code ?? ''} ${error.message}`.trim() : '');
    setProfile((data as Profile) ?? null);
    setProfileLoading(false);
  }, []);

  useEffect(() => {
    if (!supabase) return;
    let alive = true;
    supabase.auth.getSession().then(async ({ data }) => {
      if (!alive) return;
      setSession(data.session);
      await loadProfile(data.session);
      if (alive) setReady(true);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_ev, s) => {
      setSession(s);
      // în afara callback-ului, ca să nu blocăm clientul Supabase
      setTimeout(() => loadProfile(s), 0);
    });
    return () => {
      alive = false;
      sub.subscription.unsubscribe();
    };
  }, [loadProfile]);

  const value: AuthState = {
    ready,
    session,
    profile,
    profileLoading,
    profileError,
    refreshProfile: () => loadProfile(session),
    signOut: async () => {
      // „local”: iese din cont pe acest dispozitiv chiar dacă serverul nu răspunde
      try {
        await supabase?.auth.signOut({ scope: 'local' });
      } catch {
        /* ignorăm: curățăm oricum mai jos */
      }
      try {
        Object.keys(localStorage).filter((k) => k.startsWith('mate.auth')).forEach((k) => localStorage.removeItem(k));
      } catch {
        /* fără stocare */
      }
      setSession(null);
      setProfile(null);
    },
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useAuth = () => useContext(Ctx);

export const isApprovedStudent = (p: Profile | null) => p?.status === 'approved';
export const isTeacher = (p: Profile | null) => p?.role === 'teacher' && p.status === 'approved';
