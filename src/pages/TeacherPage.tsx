import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { buildTest, decodeTest, encodeTest } from '../exercises/test';
import { findLesson, getLevel, parseLevelKey } from '../data/curriculum';
import { TestItem } from '../components/TestPanel';
import { ACCOUNTS_READY } from '../config';
import { isTeacher, useAuth } from '../lib/auth';
import { BUCKET, roError, supabase, type Profile, type TestRow } from '../lib/supabase';
import { fmtDate } from './AccountPage';

const generatorFor = (levelKey: string, lessonId: string) => {
  const p = parseLevelKey(levelKey);
  if (!p) return undefined;
  return findLesson(getLevel(p.grade, p.profile), lessonId)?.lesson.generator;
};

type Tab = 'teste' | 'elevi' | 'cod';

/** Panoul profesoarei. Fără conturi configurate rămâne doar verificarea după cod. */
export function TeacherPage() {
  const { ready, profile } = useAuth();
  const [params, setParams] = useSearchParams();
  const tab = (params.get('tab') as Tab) || 'teste';

  if (!ACCOUNTS_READY) return <div className="container narrow page-pad"><CodeLookup /></div>;
  if (!ready) return <div className="container narrow page-pad"><p className="muted">Se încarcă…</p></div>;
  if (!isTeacher(profile))
    return (
      <div className="container narrow page-pad">
        <h1>Panoul profesoarei</h1>
        <p className="muted">Această pagină este doar pentru contul profesoarei.</p>
        <Link className="btn btn-primary" to="/cont">Intră în cont</Link>
      </div>
    );

  const go = (t: Tab) => setParams({ tab: t });
  return (
    <div className="container page-pad">
      <h1>Panoul profesoarei</h1>
      <div className="mode-tabs" role="tablist">
        <button role="tab" aria-selected={tab === 'teste'} className={tab === 'teste' ? 'active' : ''} onClick={() => go('teste')}>📥 Teste primite</button>
        <button role="tab" aria-selected={tab === 'elevi'} className={tab === 'elevi' ? 'active' : ''} onClick={() => go('elevi')}>👥 Elevi</button>
        <button role="tab" aria-selected={tab === 'cod'} className={tab === 'cod' ? 'active' : ''} onClick={() => go('cod')}>🔎 După cod</button>
      </div>
      {tab === 'teste' ? <SubmittedTests /> : tab === 'elevi' ? <Students /> : <CodeLookup />}
    </div>
  );
}

type TestWithStudent = TestRow & { profiles: Pick<Profile, 'full_name' | 'school_class'> | null };

function SubmittedTests() {
  const [tests, setTests] = useState<TestWithStudent[] | null>(null);
  const [filter, setFilter] = useState<'necorectate' | 'toate'>('necorectate');
  const [openId, setOpenId] = useState<string | null>(null);
  const [err, setErr] = useState('');

  const load = useCallback(async () => {
    const { data, error } = await supabase!
      .from('tests')
      .select('*, profiles(full_name, school_class)')
      .not('finished_at', 'is', null)
      .order('finished_at', { ascending: false })
      .limit(200);
    if (error) setErr(roError(error));
    setTests((data as TestWithStudent[]) ?? []);
  }, []);
  useEffect(() => { load(); }, [load]);

  const shown = (tests ?? []).filter((t) => filter === 'toate' || !t.reviewed_at);
  const open = tests?.find((t) => t.id === openId);
  if (open) return <TestReview test={open} onBack={() => setOpenId(null)} onSaved={load} />;

  return (
    <div>
      <div className="diff-chips">
        <button className={`chip ${filter === 'necorectate' ? 'active' : ''}`} onClick={() => setFilter('necorectate')}>De corectat ({(tests ?? []).filter((t) => !t.reviewed_at).length})</button>
        <button className={`chip ${filter === 'toate' ? 'active' : ''}`} onClick={() => setFilter('toate')}>Toate</button>
      </div>
      {err && <p className="bad">{err}</p>}
      {tests === null ? (
        <p className="muted">Se încarcă…</p>
      ) : shown.length === 0 ? (
        <p className="muted">{filter === 'necorectate' ? 'Nu ai teste de corectat. 🎉' : 'Niciun test trimis încă.'}</p>
      ) : (
        <ul className="teacher-list">
          {shown.map((t) => (
            <li key={t.id}>
              <button className="teacher-row" onClick={() => setOpenId(t.id)}>
                <span className="tr-main">
                  <b>{t.profiles?.full_name ?? 'Elev'}</b> <span className="muted small">· {t.profiles?.school_class}</span>
                  <span className="tr-sub">{t.title} · {t.photos.length} poze · {fmtDate(t.finished_at!)}</span>
                </span>
                {t.grade ? <span className="grade-badge">Nota {t.grade}</span> : <span className="tag-new">nou</span>}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function TestReview({ test, onBack, onSaved }: { test: TestWithStudent; onBack: () => void; onSaved: () => void }) {
  const exercises = useMemo(() => buildTest(test.spec), [test.spec]);
  const [urls, setUrls] = useState<string[]>([]);
  const [grade, setGrade] = useState(test.grade ?? '');
  const [feedback, setFeedback] = useState(test.feedback ?? '');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    if (!test.photos.length) return;
    supabase!.storage.from(BUCKET).createSignedUrls(test.photos, 3600).then(({ data }) => setUrls((data ?? []).map((d) => d.signedUrl ?? '')));
  }, [test.photos]);

  const save = async () => {
    setBusy(true);
    setMsg('');
    const { error } = await supabase!
      .from('tests')
      .update({ grade: grade.trim() || null, feedback: feedback.trim() || null, reviewed_at: grade.trim() || feedback.trim() ? new Date().toISOString() : null })
      .eq('id', test.id);
    setBusy(false);
    if (error) return setMsg(roError(error));
    setMsg('Salvat. Elevul vede nota în contul lui.');
    onSaved();
  };

  return (
    <div className="test-sheet">
      <button className="link-btn" onClick={onBack}>← înapoi la listă</button>
      <div className="test-head">
        <div>
          <div className="ex-num">{test.profiles?.full_name} · clasa {test.profiles?.school_class}</div>
          <h2>{test.title}</h2>
          <p className="muted small">Început {fmtDate(test.started_at)} · trimis {fmtDate(test.finished_at!)}</p>
        </div>
        <div className="test-code"><small>cod test</small><b>{test.code}</b></div>
      </div>

      <h3>Foile elevului</h3>
      <div className="photo-grid big">
        {urls.map((u, i) => (
          <a key={i} href={u} target="_blank" rel="noreferrer" className="photo-thumb"><img src={u} alt={`Foaia ${i + 1}`} /></a>
        ))}
      </div>

      <div className="grade-box">
        <label className="field">
          <span className="field-label">Nota</span>
          <input className="input grade-input" value={grade} onChange={(e) => setGrade(e.target.value)} placeholder="ex. 9" maxLength={6} />
        </label>
        <label className="field grow">
          <span className="field-label">Observații pentru elev (opțional)</span>
          <textarea className="input" rows={3} value={feedback} onChange={(e) => setFeedback(e.target.value)} placeholder="ex. Atenție la ordinea operațiilor la ex. 4." />
        </label>
        <button className="btn btn-primary" disabled={busy} onClick={save}>{busy ? 'Se salvează…' : 'Salvează nota'}</button>
        {msg && <p className="muted small">{msg}</p>}
      </div>

      <h3>Exercițiile, cu răspunsuri</h3>
      <ol className="test-list">
        {exercises.map((ex, i) => <TestItem key={i} ex={ex} n={i + 1} showAnswers />)}
      </ol>
    </div>
  );
}

function Students() {
  const [list, setList] = useState<Profile[] | null>(null);
  const [err, setErr] = useState('');
  const [pwFor, setPwFor] = useState<string | null>(null);
  const [pw, setPw] = useState('');
  const [msg, setMsg] = useState('');

  const load = useCallback(async () => {
    const { data, error } = await supabase!.from('profiles').select('*').eq('role', 'student').order('school_class').order('full_name');
    if (error) setErr(roError(error));
    setList((data as Profile[]) ?? []);
  }, []);
  useEffect(() => { load(); }, [load]);

  const setStatus = async (id: string, status: Profile['status']) => {
    const { error } = await supabase!.from('profiles').update({ status }).eq('id', id);
    if (error) setErr(roError(error));
    load();
  };
  const savePw = async (id: string) => {
    setMsg('');
    const { error } = await supabase!.rpc('teacher_set_password', { p_student: id, p_password: pw });
    if (error) return setMsg(roError(error));
    setMsg(`Parola a fost schimbată. Spune-i elevului parola nouă: ${pw}`);
    setPw('');
    setPwFor(null);
  };

  if (list === null) return <p className="muted">Se încarcă…</p>;
  const pending = list.filter((p) => p.status === 'pending');
  const approved = list.filter((p) => p.status === 'approved');
  const rejected = list.filter((p) => p.status === 'rejected');

  const row = (p: Profile, actions: ReactNode) => (
    <li key={p.id} className="student-row">
      <span className="tr-main"><b>{p.full_name}</b> <span className="muted small">· clasa {p.school_class || '—'} · din {fmtDate(p.created_at)}</span></span>
      <span className="row-buttons">{actions}</span>
      {pwFor === p.id && (
        <span className="pw-row">
          <input className="input" value={pw} onChange={(e) => setPw(e.target.value)} placeholder="parola nouă (min. 6)" />
          <button className="btn btn-primary" disabled={pw.length < 6} onClick={() => savePw(p.id)}>Salvează</button>
        </span>
      )}
    </li>
  );

  return (
    <div className="students">
      {err && <p className="bad">{err}</p>}
      {msg && <p className="test-info">{msg}</p>}
      <h3>Așteaptă aprobarea ({pending.length})</h3>
      {pending.length === 0 ? <p className="muted">Niciun cont nou.</p> : (
        <ul className="teacher-list">
          {pending.map((p) => row(p, <>
            <button className="btn btn-primary" onClick={() => setStatus(p.id, 'approved')}>Aprobă</button>
            <button className="btn btn-ghost" onClick={() => setStatus(p.id, 'rejected')}>Respinge</button>
          </>))}
        </ul>
      )}
      <h3>Elevi aprobați ({approved.length})</h3>
      {approved.length === 0 ? <p className="muted">Încă niciunul.</p> : (
        <ul className="teacher-list">
          {approved.map((p) => row(p, <>
            <button className="btn btn-soft" onClick={() => { setPwFor(pwFor === p.id ? null : p.id); setPw(''); }}>Parolă nouă</button>
            <button className="btn btn-ghost" onClick={() => setStatus(p.id, 'rejected')}>Blochează</button>
          </>))}
        </ul>
      )}
      {rejected.length > 0 && (
        <>
          <h3>Respinși sau blocați ({rejected.length})</h3>
          <ul className="teacher-list">
            {rejected.map((p) => row(p, <button className="btn btn-soft" onClick={() => setStatus(p.id, 'approved')}>Aprobă</button>))}
          </ul>
        </>
      )}
    </div>
  );
}

/** Profesoara introduce codul testului și vede aceleași exerciții, cu răspunsuri. */
function CodeLookup() {
  const [params, setParams] = useSearchParams();
  const [raw, setRaw] = useState(params.get('cod') ?? '');
  const code = params.get('cod') ?? '';
  const spec = useMemo(() => (code ? decodeTest(code, generatorFor) : null), [code]);
  const exercises = useMemo(() => (spec ? buildTest(spec) : []), [spec]);
  const title = spec ? (() => { const p = parseLevelKey(spec.level)!; return findLesson(getLevel(p.grade, p.profile), spec.lessonId)?.lesson.title; })() : '';

  return (
    <div>
      <h2>Verificare după cod</h2>
      <p className="muted">Scrie codul unui test ca să vezi exercițiile, cu răspunsuri și rezolvări.</p>
      <form className="unit-row teacher-form" onSubmit={(e) => { e.preventDefault(); setParams({ tab: 'cod', cod: raw.trim().toUpperCase() }); }}>
        <input className="input" value={raw} onChange={(e) => setRaw(e.target.value)} placeholder="ex. 5.PUTERI.X.1A2B3C" aria-label="Codul testului" />
        <button className="btn btn-primary" type="submit">Afișează</button>
      </form>
      {code && !spec && <p className="bad">Codul nu este valid. Verifică să fie scris complet, cu punctele.</p>}
      {spec && (
        <div className="test-sheet">
          <div className="test-head">
            <div>
              <div className="ex-num">Test cu răspunsuri</div>
              <h2>{title}</h2>
            </div>
            <div className="test-code"><small>cod test</small><b>{encodeTest(spec)}</b></div>
          </div>
          <ol className="test-list">
            {exercises.map((ex, i) => <TestItem key={i} ex={ex} n={i + 1} showAnswers />)}
          </ol>
        </div>
      )}
    </div>
  );
}
