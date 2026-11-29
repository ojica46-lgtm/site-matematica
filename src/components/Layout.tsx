import { useEffect, type ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { DESIGN_PICKER, SITE } from '../config';
import { DesignPicker } from './DesignPicker';
import { useLastChoice, useStored } from '../lib/storage';
import { levelKey } from '../data/curriculum';
import type { ProfileId } from '../data/types';
import { useReveal } from './useReveal';
import { ACCOUNTS_READY } from '../config';
import { useAuth } from '../lib/auth';

export function Layout({ children }: { children: ReactNode }) {
  useReveal();
  const [theme, setTheme] = useStored<'auto' | 'light' | 'dark'>('mate.theme', 'auto');
  const [choice] = useLastChoice();
  const { profile } = useAuth();

  useEffect(() => {
    if (theme === 'auto') document.documentElement.removeAttribute('data-theme');
    else document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);
  const materieHref = choice ? `/clasa/${levelKey(choice.grade, choice.profile as ProfileId)}` : '/';
  const nextTheme = theme === 'auto' ? 'dark' : theme === 'dark' ? 'light' : 'auto';
  return (
    <div className="app">
      <header className="topbar">
        <div className="container topbar-inner">
          <Link to="/" className="brand">
            <span className="brand-logo">π</span>
            <span className="brand-text">
              <span className="brand-name">{SITE.name}</span>
              <span className="brand-sub">matematică pe înțelesul tău</span>
            </span>
          </Link>
          <nav className="topnav">
            <NavLink to="/" end>Acasă</NavLink>
            <NavLink to={materieHref}>Materie</NavLink>
            <NavLink to="/exercitii">Exerciții</NavLink>
            {ACCOUNTS_READY && <NavLink to={profile?.role === 'teacher' ? '/profesor' : '/cont'} className="nav-account">{profile ? `👤 ${profile.full_name}` : 'Intră în cont'}</NavLink>}
          </nav>
          <button className="icon-btn" onClick={() => setTheme(nextTheme)} aria-label="Schimbă tema" title={`Temă: ${theme === 'auto' ? 'automată' : theme === 'dark' ? 'întunecată' : 'luminoasă'}`}>
            {theme === 'dark' ? '🌙' : theme === 'light' ? '☀️' : '🌓'}
          </button>
        </div>
      </header>
      <main className="main">{children}</main>
      <footer className="footer">
        <div className="container">
          <p>
            <b>{SITE.name}</b> · materiale pregătite de prof. <b>{SITE.teacher}</b>, {SITE.teacherRole}.
          </p>
          <p className="muted small">Conținut aliniat la programa școlară de matematică în vigoare.</p>
        </div>
      </footer>
      {DESIGN_PICKER && <DesignPicker />}
      <nav className="bottomnav" aria-label="Navigare">
        <NavLink to="/" end><span>🏠</span>Acasă</NavLink>
        <NavLink to={materieHref}><span>📚</span>Materie</NavLink>
        <NavLink to="/exercitii"><span>🎯</span>Exerciții</NavLink>
        {ACCOUNTS_READY && <NavLink to={profile?.role === 'teacher' ? '/profesor' : '/cont'}><span>👤</span>{profile?.role === 'teacher' ? 'Panou' : 'Cont'}</NavLink>}
      </nav>
    </div>
  );
}
