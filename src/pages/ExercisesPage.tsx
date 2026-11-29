import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { GRADES, getLevel, isGradeAvailable, levelKey, parseLevelKey } from '../data/curriculum';
import { PROFILES, gradeLabel, profilesFor } from '../data/profiles';
import { DIFFICULTY_LABEL, type Difficulty, type Exercise } from '../exercises/types';
import { getGenerator } from '../exercises';
import { makeRng, randomSeed } from '../lib/rng';
import { ExerciseCard } from '../components/ExerciseCard';
import { useLastChoice } from '../lib/storage';
import { TestPanel, useCurrentTestTitle } from '../components/TestPanel';

export function ExercisesPage() {
  const [params, setParams] = useSearchParams();
  const [choice] = useLastChoice();
  const key = params.get('clasa') ?? (choice ? levelKey(choice.grade, choice.profile as never) : '5');
  const parsed = parseLevelKey(key) ?? { grade: 5, profile: 'gimnaziu' as const };
  const level = getLevel(parsed.grade, parsed.profile);
  // Doar lecțiile care au generator de exerciții.
  const exChapters = level.chapters.map((c) => ({ ...c, lessons: c.lessons.filter((l) => l.generator) })).filter((c) => c.lessons.length > 0);
  const lessons = exChapters.flatMap((c) => c.lessons.map((l) => ({ ...l, chapter: c })));
  const lessonId = params.get('lectie') ?? '';
  const lesson = lessons.find((l) => l.id === lessonId) ?? null;
  const diff = (Number(params.get('dif')) || 1) as Difficulty;
  const mode = params.get('mod') === 'test' ? 'test' : 'practice';
  const activeTitle = useCurrentTestTitle();
  const active = activeTitle ? { title: activeTitle } : null;

  const [seed, setSeed] = useState(randomSeed);
  const [count, setCount] = useState(1);
  const [stats, setStats] = useState({ ok: 0, total: 0, streak: 0, best: 0 });

  const update = (patch: Record<string, string | null>) => {
    const p = new URLSearchParams(params);
    Object.entries(patch).forEach(([k, v]) => (v === null ? p.delete(k) : p.set(k, v)));
    setParams(p, { replace: true });
    setSeed(randomSeed());
  };

  const exercise: Exercise | null = useMemo(() => {
    if (!lesson?.generator) return null;
    const gen = getGenerator(lesson.generator);
    if (!gen) return null;
    return gen(diff, makeRng(seed));
  }, [lesson, diff, seed]);

  const onResult = (ok: boolean) =>
    setStats((s) => {
      const streak = ok ? s.streak + 1 : 0;
      return { ok: s.ok + (ok ? 1 : 0), total: s.total + 1, streak, best: Math.max(s.best, streak) };
    });

  return (
    <div className="container page-pad ex-page">
      <h1>Exerciții</h1>
      <p className="muted">{mode === 'test' ? 'Un test are 10 exerciții de rezolvat pe foaie.' : 'Alege lecția și dificultatea. Primești exerciții noi de fiecare dată.'}</p>

      <div className="mode-tabs" role="tablist">
        <button role="tab" aria-selected={mode === 'practice'} className={mode === 'practice' ? 'active' : ''} onClick={() => update({ mod: null })}>🎯 Exersează</button>
        <button role="tab" aria-selected={mode === 'test'} className={mode === 'test' ? 'active' : ''} onClick={() => update({ mod: 'test' })}>
          📝 Test{active ? ' · început' : ' (10 ex.)'}
        </button>
      </div>

      {!(mode === 'test' && active) && (
      <div className={`ex-filters ${mode === 'test' ? 'two' : ''}`}>
        <label className="field">
          <span className="field-label">Clasa</span>
          <select className="input" value={key} onChange={(e) => update({ clasa: e.target.value, lectie: null })}>
            {GRADES.flatMap((g) =>
              profilesFor(g).map((p) => (
                <option key={levelKey(g, p)} value={levelKey(g, p)} disabled={!isGradeAvailable(g)}>
                  {gradeLabel(g)}{p !== 'gimnaziu' ? ` · ${PROFILES[p].short}` : ''}{!isGradeAvailable(g) ? ' (în curând)' : ''}
                </option>
              )),
            )}
          </select>
        </label>
        <label className="field grow">
          <span className="field-label">Lecția</span>
          <select className="input" value={lessonId} onChange={(e) => update({ lectie: e.target.value || null })}>
            <option value="">Alege lecția…</option>
            {exChapters.map((c) => (
              <optgroup key={c.id} label={c.title}>
                {c.lessons.map((l) => (
                  <option key={l.id} value={l.id}>{l.title}</option>
                ))}
              </optgroup>
            ))}
          </select>
        </label>
        {mode === 'practice' && (
        <div className="field">
          <span className="field-label">Dificultate</span>
          <div className="diff-chips">
            {([1, 2, 3] as Difficulty[]).map((d) => (
              <button key={d} className={`chip diff-${d} ${d === diff ? 'active' : ''}`} onClick={() => update({ dif: String(d) })}>
                {'●'.repeat(d)}{'○'.repeat(3 - d)} {DIFFICULTY_LABEL[d]}
              </button>
            ))}
          </div>
        </div>
        )}
      </div>
      )}

      {mode === 'test' ? (
        <TestPanel level={key} lesson={lesson} />
      ) : (
      <>
      {active && (
        <button className="banner" onClick={() => update({ mod: 'test' })}>
          📝 Ai un test început: <b>{active.title}</b>. Apasă ca să revii la el.
        </button>
      )}
      {stats.total > 0 && (
        <div className="stats pop-in">
          <span>✅ <b>{stats.ok}</b> / {stats.total} corecte</span>
          <span>🔥 serie: <b>{stats.streak}</b></span>
          <span>🏆 record: <b>{stats.best}</b></span>
        </div>
      )}

      {exChapters.length === 0 ? (
        <p className="muted">Exercițiile pentru această clasă vin în curând. Până atunci, teoria este disponibilă la Materie.</p>
      ) : !lesson ? (
        <div className="lesson-picker">
          {exChapters.map((c) => (
            <div key={c.id} className="mini-chapter" style={{ ['--accent' as string]: c.color }}>
              <h3>{c.icon} {c.title}</h3>
              <div className="mini-lessons">
                {c.lessons.map((l) => (
                  <button key={l.id} className="mini-lesson" onClick={() => update({ lectie: l.id })}>{l.title}</button>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : exercise ? (
        <div style={{ ['--accent' as string]: lesson.chapter.color }}>
          <div className="ex-context">
            <span>{lesson.chapter.icon} {lesson.title}</span>
            <Link to={`/clasa/${key}/${lesson.id}`} className="link-btn small">📖 recitește teoria</Link>
          </div>
          <ExerciseCard key={seed} ex={exercise} index={count} onResult={onResult} onNext={() => { setSeed(randomSeed()); setCount((c) => c + 1); }} />
        </div>
      ) : (
        <p className="muted">Pentru această lecție nu există încă generator de exerciții.</p>
      )}
      </>
      )}
    </div>
  );
}
