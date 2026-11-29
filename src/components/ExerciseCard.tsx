import { useEffect, useRef, useState } from 'react';
import type { Exercise } from '../exercises/types';
import { checkAnswer, isFilled, type CheckResult } from '../exercises/check';
import { RichText } from './RichText';
import { Math as TeX } from './Math';

const PRAISE = ['Corect! 🎉', 'Bravo! 🌟', 'Excelent! 💪', 'Perfect! ✨', 'Așa da! 🚀'];

export function ExerciseCard({ ex, index, onResult, onNext }: { ex: Exercise; index: number; onResult: (ok: boolean, firstTry: boolean) => void; onNext: () => void }) {
  const n = ex.answer.kind === 'fields' ? ex.answer.fields.length : 1;
  const [inputs, setInputs] = useState<string[]>(Array(n).fill(''));
  const [res, setRes] = useState<CheckResult | null>(null);
  const [tries, setTries] = useState(0);
  const [solved, setSolved] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [showSol, setShowSol] = useState(false);
  const [shake, setShake] = useState(false);
  const firstInput = useRef<HTMLInputElement>(null);
  const reported = useRef(false);

  useEffect(() => {
    setInputs(Array(n).fill(''));
    setRes(null);
    setTries(0);
    setSolved(false);
    setShowHint(false);
    setShowSol(false);
    reported.current = false;
    // nu fura focusul pe telefon (ar deschide tastatura)
    if (window.matchMedia('(pointer: fine)').matches) firstInput.current?.focus();
  }, [ex, n]);

  const check = (vals = inputs) => {
    if (solved || !isFilled(ex.answer, vals)) return;
    const r = checkAnswer(ex.answer, vals);
    setRes(r);
    setTries((t) => t + 1);
    if (r.ok) {
      setSolved(true);
      if (!reported.current) { reported.current = true; onResult(true, tries === 0 && !showSol); }
    } else {
      setShake(true);
      setTimeout(() => setShake(false), 450);
      if (!reported.current && tries === 0) { /* raportăm doar la final */ }
    }
  };
  const giveUp = () => {
    setShowSol(true);
    if (!reported.current) { reported.current = true; onResult(false, false); }
  };

  const set = (i: number, v: string) => {
    const next = inputs.map((x, j) => (j === i ? v : x));
    setInputs(next);
    if (res && !res.ok) setRes(null);
  };

  return (
    <div className={`ex-card ${solved ? 'solved' : ''} ${shake ? 'shake' : ''}`}>
      <div className="ex-num">Exercițiul {index}</div>
      <div className="ex-prompt">
        <RichText text={ex.prompt} />
      </div>
      {ex.display && (
        <div className="formula ex-display">
          <TeX display tex={ex.display} />
        </div>
      )}

      <form className="ex-answer" onSubmit={(e) => { e.preventDefault(); check(); }}>
        {ex.answer.kind === 'choice' && (
          <div className="choices">
            {ex.answer.options.map((o, i) => {
              const picked = inputs[0] === String(i);
              const state = solved && i === (ex.answer as { correct: number }).correct ? 'right' : picked && res && !res.ok ? 'wrong' : '';
              return (
                <button type="button" key={i} disabled={solved} className={`choice ${picked ? 'picked' : ''} ${state}`} onClick={() => { const v = [String(i)]; setInputs(v); check(v); }}>
                  <span className="choice-letter">{String.fromCharCode(97 + i)}</span>
                  <span><RichText text={o} /></span>
                </button>
              );
            })}
          </div>
        )}
        {ex.answer.kind === 'text' && (
          <label className="field">
            {ex.answer.label && <span className="field-label"><RichText text={ex.answer.label} /></span>}
            <input ref={firstInput} className="input" value={inputs[0]} disabled={solved} placeholder={ex.answer.placeholder ?? 'Răspunsul tău'} onChange={(e) => set(0, e.target.value)} autoComplete="off" />
          </label>
        )}
        {ex.answer.kind === 'fields' && (
          <div className="fields">
            {ex.answer.fields.map((f, i) => (
              <label key={i} className={`field ${res?.perField && !res.ok ? (res.perField[i] ? 'f-ok' : 'f-bad') : ''}`}>
                {f.label && <span className="field-label"><RichText text={f.label} /></span>}
                <span className="field-row">
                  <input
                    ref={i === 0 ? firstInput : undefined}
                    className="input"
                    inputMode="text"
                    value={inputs[i]}
                    disabled={solved}
                    placeholder={f.placeholder ?? 'răspuns'}
                    onChange={(e) => set(i, e.target.value)}
                    autoComplete="off"
                    autoCapitalize="off"
                  />
                  {f.suffix && <span className="field-suffix"><RichText text={f.suffix} /></span>}
                </span>
              </label>
            ))}
          </div>
        )}
        {ex.answer.kind !== 'choice' && !solved && (
          <button type="submit" className="btn btn-primary" disabled={!isFilled(ex.answer, inputs)}>
            Verifică
          </button>
        )}
      </form>

      {res && (
        <div className={`feedback ${res.ok ? 'ok' : 'bad'}`} role="status">
          {res.ok ? PRAISE[(index + tries) % PRAISE.length] : res.message ?? (tries >= 2 ? 'Încă nu e bine. Uită-te la indiciu sau la rezolvare.' : 'Nu e corect. Mai încearcă!')}
        </div>
      )}
      {ex.answer.kind === 'fields' && !solved && (
        <p className="muted small hint-format">Poți scrie numere întregi, zecimale cu virgulă (2,5) sau fracții cu bară (3/4).</p>
      )}

      <div className="ex-tools">
        {ex.hint && !solved && (
          <button className="btn btn-ghost" onClick={() => setShowHint(!showHint)}>💡 {showHint ? 'Ascunde indiciul' : 'Indiciu'}</button>
        )}
        <button className="btn btn-ghost" onClick={() => (showSol ? setShowSol(false) : giveUp())}>📝 {showSol ? 'Ascunde rezolvarea' : 'Rezolvarea'}</button>
        {(solved || showSol) && (
          <button className="btn btn-primary next-btn" onClick={onNext}>Următorul →</button>
        )}
      </div>
      {showHint && ex.hint && (
        <div className="hint pop-in">
          <RichText text={ex.hint} />
        </div>
      )}
      {showSol && (
        <ol className="solution-steps pop-in">
          {ex.solution.map((s, i) => (
            <li key={i}><RichText text={s} /></li>
          ))}
        </ol>
      )}
      {solved && !showSol && (
        <button className="link-btn small" onClick={() => setShowSol(true)}>Vezi și rezolvarea completă</button>
      )}
      {solved && <Burst />}
    </div>
  );
}

function Burst() {
  return (
    <div className="burst" aria-hidden>
      {Array.from({ length: 14 }, (_, i) => (
        <span key={i} style={{ ['--a' as string]: `${(i / 14) * 360}deg`, ['--c' as string]: `hsl(${(i * 47) % 360} 85% 60%)` }} />
      ))}
    </div>
  );
}
