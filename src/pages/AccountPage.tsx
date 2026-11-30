import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ACCOUNTS_READY } from '../config';
import { isTeacher, useAuth } from '../lib/auth';
import { displayLogin, loginToEmail, roError, supabase, type TestRow } from '../lib/supabase';

export const fmtDate = (iso: string) => {
  try {
    return new Date(iso).toLocaleString('ro-RO', { dateStyle: 'medium', timeStyle: 'short' });
  } catch {
    return iso;
  }
};

export function AccountPage() {
  const { ready, session, profile } = useAuth();
  if (!ACCOUNTS_READY)
    return (
      <div className="container narrow page-pad">
        <h1>Contul meu</h1>
        <p className="muted">Conturile vor fi disponibile în curând.</p>
      </div>
    );
  if (!ready) return <div className="container narrow page-pad"><p className="muted">Se încarcă…</p></div>;
  return (
    <div className="container narrow page-pad">
      {!session ? <AuthForms /> : !profile ? <NoProfile /> : <Dashboard />}
    </div>
  );
}

function AuthForms() {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  return (
    <div className="auth-card ex-card">
      <div className="auth-tabs">
        <button className={`chip ${mode === 'login' ? 'active' : ''}`} onClick={() => setMode('login')}>Intră în cont</button>
        <button className={`chip ${mode === 'register' ? 'active' : ''}`} onClick={() => setMode('register')}>Cere acces</button>
      </div>
      {mode === 'login' ? <LoginForm /> : <RegisterForm />}
    </div>
  );
}

function LoginForm() {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setErr('');
    const { error } = await supabase!.auth.signInWithPassword({ email: loginToEmail(login), password });
    if (error) setErr(roError(error));
    setBusy(false);
  };
  return (
    <form className="auth-form" onSubmit={submit}>
      <h1>Intră în cont</h1>
      <label className="field">
        <span className="field-label">Nume de utilizator</span>
        <input className="input" value={login} onChange={(e) => setLogin(e.target.value)} autoComplete="username" autoCapitalize="none" required />
      </label>
      <label className="field">
        <span className="field-label">Parola</span>
        <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" required />
      </label>
      {err && <p className="bad">{err}</p>}
      <button className="btn btn-primary btn-lg" disabled={busy}>{busy ? 'Se verifică…' : 'Intră'}</button>
      <p className="muted small">Ți-ai uitat parola? Spune-i profesoarei: ea îți poate pune una nouă.</p>
    </form>
  );
}

/** „popescu.ana” → „Popescu Ana” (numele afișat profesoarei). */
const nameFromLogin = (login: string) =>
  login.trim().split(/[._-]+/).filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1).toLowerCase()).join(' ');

function RegisterForm() {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [password2, setPassword2] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const clean = login.trim().toLowerCase();
  const looksLikeName = /^[a-zăâîșțşţ-]+\.[a-zăâîșțşţ.-]+$/.test(clean);
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setErr('');
    if (clean.length < 3) return setErr('Numele de utilizator trebuie să aibă cel puțin 3 caractere.');
    if (!/^[a-z0-9ăâîșțşţ._-]+$/.test(clean)) return setErr('Folosește doar litere, cifre, punct sau cratimă, fără spații. De exemplu: popescu.ana');
    if (password.length < 6) return setErr('Parola trebuie să aibă cel puțin 6 caractere.');
    if (password !== password2) return setErr('Parolele nu coincid.');
    setBusy(true);
    const { error } = await supabase!.auth.signUp({
      email: loginToEmail(clean),
      password,
      options: { data: { full_name: nameFromLogin(clean) } },
    });
    if (error) setErr(roError(error));
    setBusy(false);
  };
  return (
    <form className="auth-form" onSubmit={submit}>
      <h1>Cere acces</h1>
      <p className="muted small">Alege un nume de utilizator și o parolă. Profesoara îți aprobă cererea, apoi intri oricând cu ele.</p>
      <label className="field">
        <span className="field-label">Nume de utilizator</span>
        <input className="input" value={login} onChange={(e) => setLogin(e.target.value)} autoComplete="username" autoCapitalize="none" spellCheck={false} placeholder="nume.prenume" required />
        <span className="muted small">{clean && !looksLikeName ? 'Recomandat: numele și prenumele tău, cu punct între ele (ex. popescu.ana), ca profesoara să te recunoască.' : 'De preferat nume.prenume, ex. popescu.ana'}</span>
      </label>
      <label className="field">
        <span className="field-label">Parola (minim 6 caractere)</span>
        <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" required />
      </label>
      <label className="field">
        <span className="field-label">Repetă parola</span>
        <input className="input" type="password" value={password2} onChange={(e) => setPassword2(e.target.value)} autoComplete="new-password" required />
      </label>
      {err && <p className="bad">{err}</p>}
      <button className="btn btn-primary btn-lg" disabled={busy}>{busy ? 'Se trimite…' : 'Cere acces'}</button>
    </form>
  );
}

function Dashboard() {
  const { session, profile, refreshProfile, signOut } = useAuth();
  const [checking, setChecking] = useState(false);
  const p = profile!;
  return (
    <div className="account">
      <div className="account-head">
        <div>
          <div className="ex-num">{p.role === 'teacher' ? 'Profesoară' : 'Elev'}</div>
          <h1>{p.full_name}</h1>
          <p className="muted small">Utilizator: <b>{displayLogin(session?.user.email)}</b></p>
        </div>
        <button className="btn btn-ghost" onClick={signOut}>Ieși din cont</button>
      </div>

      {p.status === 'pending' && (
        <div className="test-info">
          ⏳ <b>Cererea ta de acces a fost trimisă și așteaptă aprobarea profesoarei.</b> Până atunci poți citi teoria și te poți antrena la exerciții.
          <div className="row-buttons">
            <button className="btn btn-soft" disabled={checking} onClick={async () => { setChecking(true); await refreshProfile(); setChecking(false); }}>
              {checking ? 'Verific…' : 'Verifică din nou'}
            </button>
          </div>
        </div>
      )}
      {p.status === 'rejected' && <div className="test-info">Contul nu a fost aprobat. Vorbește cu profesoara dacă e o greșeală.</div>}

      {isTeacher(p) && (
        <div className="row-buttons">
          <Link className="btn btn-primary btn-lg" to="/profesor">Deschide panoul profesoarei</Link>
        </div>
      )}
      {p.role === 'student' && p.status === 'approved' && <MyTests />}
      <ChangePassword />
    </div>
  );
}

function MyTests() {
  const [tests, setTests] = useState<TestRow[] | null>(null);
  useEffect(() => {
    supabase!.from('tests').select('*').order('started_at', { ascending: false }).limit(50).then(({ data }) => setTests((data as TestRow[]) ?? []));
  }, []);
  const open = tests?.find((t) => !t.finished_at);
  return (
    <div className="test-history">
      <div className="row-buttons">
        <Link className="btn btn-primary btn-lg" to="/exercitii?mod=test">{open ? 'Continuă testul deschis' : 'Începe un test'}</Link>
      </div>
      <h3>Testele mele</h3>
      {tests === null ? (
        <p className="muted">Se încarcă…</p>
      ) : tests.filter((t) => t.finished_at).length === 0 ? (
        <p className="muted">Încă nu ai trimis niciun test.</p>
      ) : (
        <ul>
          {tests.filter((t) => t.finished_at).map((t) => (
            <li key={t.id} className="my-test">
              <span>{t.title}</span>
              <span className="muted small">trimis {fmtDate(t.finished_at!)}</span>
              {t.grade ? <span className="grade-badge">Nota {t.grade}</span> : <span className="muted small">în corectare</span>}
              {t.feedback && <p className="feedback">💬 {t.feedback}</p>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function ChangePassword() {
  const [open, setOpen] = useState(false);
  const [pw, setPw] = useState('');
  const [pw2, setPw2] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setErr('');
    setMsg('');
    if (pw.length < 6) return setErr('Parola trebuie să aibă cel puțin 6 caractere.');
    if (pw !== pw2) return setErr('Parolele nu coincid.');
    setBusy(true);
    const { error } = await supabase!.auth.updateUser({ password: pw });
    setBusy(false);
    if (error) return setErr(roError(error));
    setMsg('Parola a fost schimbată. De acum intri cu parola nouă.');
    setPw('');
    setPw2('');
    setOpen(false);
  };
  return (
    <div className="change-pw">
      {msg && <p className="test-info">{msg}</p>}
      {!open ? (
        <button className="link-btn" onClick={() => setOpen(true)}>🔑 Schimbă parola</button>
      ) : (
        <form className="auth-form ex-card" onSubmit={submit}>
          <h3>Schimbă parola</h3>
          <label className="field">
            <span className="field-label">Parola nouă (minim 6 caractere)</span>
            <input className="input" type="password" value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="new-password" required />
          </label>
          <label className="field">
            <span className="field-label">Repetă parola nouă</span>
            <input className="input" type="password" value={pw2} onChange={(e) => setPw2(e.target.value)} autoComplete="new-password" required />
          </label>
          {err && <p className="bad">{err}</p>}
          <div className="row-buttons">
            <button className="btn btn-primary" disabled={busy}>{busy ? 'Se salvează…' : 'Salvează parola'}</button>
            <button type="button" className="btn btn-ghost" onClick={() => setOpen(false)}>Renunță</button>
          </div>
        </form>
      )}
    </div>
  );
}

function NoProfile() {
  const { profileLoading, profileError, refreshProfile, signOut } = useAuth();
  if (profileLoading) return <p className="muted">Se încarcă profilul…</p>;
  return (
    <div className="test-info">
      Contul există, dar profilul lui nu a fost găsit pe server. Dacă tocmai s-a configurat site-ul, încearcă din nou peste un minut.
      {profileError && <p className="muted small">Detalii: {profileError}</p>}
      <div className="row-buttons">
        <button className="btn btn-soft" onClick={refreshProfile}>Încearcă din nou</button>
        <button className="btn btn-ghost" onClick={signOut}>Ieși din cont</button>
      </div>
    </div>
  );
}
