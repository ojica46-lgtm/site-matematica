import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { buildTest, encodeTest, type TestDifficulty, type TestSpec } from '../exercises/test';
import { randomSeed } from '../lib/rng';
import { isTeacher, useAuth } from '../lib/auth';
import { BUCKET, compressImage, roError, supabase, type TestRow } from '../lib/supabase';
import { fmtDate } from '../pages/AccountPage';
import { TestItem } from './TestPanel';

const MAX_PHOTOS = 3;
const CHANGED = 'mate-test-changed';
const notifyChanged = () => window.dispatchEvent(new Event(CHANGED));

export const DIFS: { v: TestDifficulty; label: string }[] = [
  { v: 1, label: 'Ușor' },
  { v: 2, label: 'Mediu' },
  { v: 3, label: 'Greu' },
  { v: 'mix', label: 'Mixt (4 ușoare, 4 medii, 2 grele)' },
];

/** Testul deschis al elevului logat (din baza de date). */
export function useOpenTest() {
  const { session } = useAuth();
  const [test, setTest] = useState<TestRow | null>(null);
  const [loaded, setLoaded] = useState(false);
  const load = useCallback(async () => {
    if (!supabase || !session) {
      setTest(null);
      setLoaded(true);
      return;
    }
    const { data } = await supabase.from('tests').select('*').eq('student_id', session.user.id).is('finished_at', null).maybeSingle();
    setTest((data as TestRow) ?? null);
    setLoaded(true);
  }, [session]);
  useEffect(() => {
    load();
    window.addEventListener(CHANGED, load);
    return () => window.removeEventListener(CHANGED, load);
  }, [load]);
  return { test, loaded };
}

export function OnlineTestPanel({ level, lesson }: { level: string; lesson: { id: string; title: string; generator?: string } | null }) {
  const { ready, session, profile } = useAuth();
  const { test, loaded } = useOpenTest();

  if (!ready || (session && (!profile || !loaded))) return <p className="muted">Se încarcă…</p>;
  if (!session)
    return (
      <div className="ex-card test-start">
        <div className="ex-num">Teste</div>
        <p>Ca să dai un test ai nevoie de un cont aprobat de profesoară. Testul și pozele cu foaia ajung direct la ea.</p>
        <div className="row-buttons"><Link className="btn btn-primary btn-lg" to="/cont">Intră în cont sau fă-ți unul</Link></div>
      </div>
    );
  if (isTeacher(profile))
    return (
      <div className="ex-card test-start">
        <p>Testele trimise de elevi le găsești în panoul tău.</p>
        <div className="row-buttons"><Link className="btn btn-primary" to="/profesor">Panoul profesoarei</Link></div>
      </div>
    );
  if (profile?.status !== 'approved')
    return <div className="test-info">⏳ Contul tău așteaptă aprobarea profesoarei. După aprobare vei putea da teste.</div>;

  return test ? <OpenTest test={test} /> : <StartTest level={level} lesson={lesson} />;
}

function StartTest({ level, lesson }: { level: string; lesson: { id: string; title: string; generator?: string } | null }) {
  const [dif, setDif] = useState<TestDifficulty>('mix');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  if (!lesson) return <p className="muted">Alege mai sus lecția pentru care vrei testul.</p>;
  const start = async () => {
    if (!lesson.generator) return;
    setBusy(true);
    setErr('');
    const spec: TestSpec = { level, lessonId: lesson.id, generator: lesson.generator, difficulty: dif, seed: randomSeed() };
    const { error } = await supabase!.from('tests').insert({ code: encodeTest(spec), spec, title: lesson.title });
    if (error) setErr(roError(error));
    else notifyChanged();
    setBusy(false);
  };
  return (
    <div className="test-start ex-card">
      <div className="ex-num">Test nou · {lesson.title}</div>
      <p>Primești <b>10 exerciții</b> de rezolvat pe foaie. Odată început, testul rămâne același până îl trimiți, chiar dacă închizi pagina sau intri de pe alt telefon.</p>
      <div className="field">
        <span className="field-label">Dificultatea testului</span>
        <div className="diff-chips">
          {DIFS.map((d) => (
            <button key={String(d.v)} className={`chip ${dif === d.v ? 'active' : ''}`} onClick={() => setDif(d.v)}>{d.label}</button>
          ))}
        </div>
      </div>
      {err && <p className="bad">{err}</p>}
      <div className="row-buttons">
        <button className="btn btn-primary btn-lg" disabled={!lesson.generator || busy} onClick={start}>{busy ? 'Se pregătește…' : 'Începe testul'}</button>
        <Link className="btn btn-ghost" to="/cont">Testele mele și notele</Link>
      </div>
    </div>
  );
}

type Photo = { path: string; url: string };

function OpenTest({ test }: { test: TestRow }) {
  const { session } = useAuth();
  const exercises = useMemo(() => buildTest(test.spec), [test.spec]);
  const prefix = `${session!.user.id}/${test.id}`;
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [busy, setBusy] = useState('');
  const [err, setErr] = useState('');
  const [confirming, setConfirming] = useState(false);
  const [done, setDone] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  const loadPhotos = useCallback(async () => {
    const st = supabase!.storage.from(BUCKET);
    const { data } = await st.list(prefix, { sortBy: { column: 'created_at', order: 'asc' } });
    const paths = (data ?? []).filter((f) => f.name && !f.name.startsWith('.')).map((f) => `${prefix}/${f.name}`);
    if (!paths.length) return setPhotos([]);
    const { data: signed } = await st.createSignedUrls(paths, 3600);
    setPhotos(paths.map((p, i) => ({ path: p, url: signed?.[i]?.signedUrl ?? '' })));
  }, [prefix]);
  useEffect(() => { loadPhotos(); }, [loadPhotos]);

  const upload = async (files: FileList | null) => {
    if (!files?.length) return;
    setErr('');
    const room = MAX_PHOTOS - photos.length;
    const list = Array.from(files).slice(0, room);
    if (files.length > room) setErr(`Poți trimite cel mult ${MAX_PHOTOS} poze. Am luat doar primele ${room}.`);
    try {
      for (let i = 0; i < list.length; i++) {
        setBusy(`Se încarcă poza ${i + 1} din ${list.length}…`);
        const blob = await compressImage(list[i]);
        const ext = blob.type === 'image/png' ? 'png' : blob.type === 'image/webp' ? 'webp' : 'jpg';
        const { error } = await supabase!.storage.from(BUCKET).upload(`${prefix}/${Date.now()}-${i}.${ext}`, blob, { contentType: blob.type || 'image/jpeg' });
        if (error) throw error;
      }
    } catch (e) {
      setErr(roError(e));
    }
    setBusy('');
    if (input.current) input.current.value = '';
    loadPhotos();
  };

  const remove = async (path: string) => {
    setBusy('Se șterge…');
    const { error } = await supabase!.storage.from(BUCKET).remove([path]);
    if (error) setErr(roError(error));
    setBusy('');
    loadPhotos();
  };

  const finish = async () => {
    setBusy('Se trimite…');
    setErr('');
    const { error } = await supabase!.rpc('finish_test', { p_test: test.id, p_photos: photos.map((p) => p.path) });
    setBusy('');
    if (error) {
      setErr(roError(error));
      setConfirming(false);
      return;
    }
    setDone(true);
    setTimeout(notifyChanged, 2500);
  };

  if (done)
    return (
      <div className="test-sheet center pop-in">
        <div className="big-emoji">🎉</div>
        <h2>Test trimis!</h2>
        <p className="muted">Profesoara îl va corecta. Nota și observațiile apar în <Link to="/cont">contul tău</Link>.</p>
      </div>
    );

  return (
    <div className="test-sheet">
      <div className="test-head">
        <div>
          <div className="ex-num">Test în desfășurare</div>
          <h2>{test.title}</h2>
          <p className="muted small">Început: {fmtDate(test.started_at)} · Dificultate: {DIFS.find((d) => d.v === test.spec.difficulty)?.label}</p>
        </div>
        <div className="test-code" title="Codul testului"><small>cod test</small><b>{test.code}</b></div>
      </div>
      <div className="test-info">
        ✍️ Rezolvă exercițiile <b>pe foaie</b>, cu toate calculele. Testul e salvat în contul tău: îl regăsești aici, neschimbat, până îl trimiți.
      </div>
      <ol className="test-list">
        {exercises.map((ex, i) => <TestItem key={i} ex={ex} n={i + 1} />)}
      </ol>

      <div className="upload-box">
        <div className="upload-icon">📷</div>
        <div className="grow">
          <b>Pozele cu foaia ({photos.length}/{MAX_PHOTOS})</b>
          <p className="muted small">Fotografiază foile cu lumină bună, drept de sus, ca să se citească tot. Poți pune 1–3 poze.</p>
          {photos.length > 0 && (
            <div className="photo-grid">
              {photos.map((p, i) => (
                <figure key={p.path} className="photo-thumb">
                  <a href={p.url} target="_blank" rel="noreferrer"><img src={p.url} alt={`Poza ${i + 1}`} /></a>
                  <button className="photo-del" onClick={() => remove(p.path)} disabled={!!busy} aria-label={`Șterge poza ${i + 1}`}>✕</button>
                </figure>
              ))}
            </div>
          )}
          <input ref={input} type="file" accept="image/*" multiple hidden onChange={(e) => upload(e.target.files)} />
          {photos.length < MAX_PHOTOS && (
            <button className="btn btn-soft" disabled={!!busy} onClick={() => input.current?.click()}>
              {photos.length ? 'Adaugă încă o poză' : 'Fotografiază / alege poze'}
            </button>
          )}
          {busy && <p className="muted small">{busy}</p>}
        </div>
      </div>
      {err && <p className="bad">{err}</p>}

      <div className="test-finish">
        {!confirming ? (
          <button className="btn btn-primary btn-lg" disabled={!photos.length || !!busy} onClick={() => setConfirming(true)}>
            {photos.length ? 'Trimite testul profesoarei' : 'Încarcă întâi pozele'}
          </button>
        ) : (
          <div className="confirm pop-in">
            <p><b>Sigur ai terminat?</b> După trimitere, testul se închide și pozele nu mai pot fi schimbate.</p>
            <div className="row-buttons center">
              <button className="btn btn-ghost" onClick={() => setConfirming(false)}>Nu, mă mai uit</button>
              <button className="btn btn-primary" disabled={!!busy} onClick={finish}>Da, trimite</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
