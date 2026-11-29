import type { ReactNode } from 'react';
import { AUTH_ENABLED } from '../config';

/** Punct unic de control al accesului. Acum lasă pe toată lumea să intre. */
export function AuthGate({ children }: { children: ReactNode }) {
  if (!AUTH_ENABLED) return <>{children}</>;
  // TODO: verificare cont aprobat de profesoară
  return <>{children}</>;
}
