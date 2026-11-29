import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { buildTest, decodeTest, encodeTest } from '../exercises/test';
import { findLesson, getLevel, parseLevelKey } from '../data/curriculum';
import { TestItem } from '../components/TestPanel';

const generatorFor = (levelKey: string, lessonId: string) => {
  const p = parseLevelKey(levelKey);
  if (!p) return undefined;
  return findLesson(getLevel(p.grade, p.profile), lessonId)?.lesson.generator;
};

/** Pagina profesoarei: introduce codul testului și vede aceleași exerciții, cu răspunsuri.
 *  Nu are link din meniu. Când apar conturile, va fi accesibilă doar contului de profesor. */
export function TeacherPage() {
  const [params, setParams] = useSearchParams();
  const [raw, setRaw] = useState(params.get('cod') ?? '');
  const code = params.get('cod') ?? '';
  const spec = useMemo(() => (code ? decodeTest(code, generatorFor) : null), [code]);
  const exercises = useMemo(() => (spec ? buildTest(spec) : []), [spec]);
  const title = spec ? (() => { const p = parseLevelKey(spec.level)!; return findLesson(getLevel(p.grade, p.profile), spec.lessonId)?.lesson.title; })() : '';

  return (
    <div className="container narrow page-pad">
      <h1>Verificare test</h1>
      <p className="muted">Scrie codul testului primit de la elev ca să vezi exercițiile lui, cu răspunsuri și rezolvări.</p>
      <form className="unit-row teacher-form" onSubmit={(e) => { e.preventDefault(); setParams({ cod: raw.trim().toUpperCase() }); }}>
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
