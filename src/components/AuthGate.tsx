import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { ACCOUNTS_READY, GATE_WHOLE_SITE } from '../config';
import { useAuth } from '../lib/auth';
import { AccountPage } from '../pages/AccountPage';

/** Dacă GATE_WHOLE_SITE e activ, fără cont aprobat se vede doar pagina de cont. */
export function AuthGate({ children }: { children: ReactNode }) {
  const { ready, profile } = useAuth();
  const { pathname } = useLocation();
  if (!ACCOUNTS_READY || !GATE_WHOLE_SITE || pathname === '/cont') return <>{children}</>;
  if (!ready) return null;
  if (profile?.status === 'approved') return <>{children}</>;
  return <AccountPage />;
}
