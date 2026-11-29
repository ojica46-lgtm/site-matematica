import { useMemo, useState } from 'react';
import { buildTest, encodeTest, type TestDifficulty, type TestSpec } from '../exercises/test';
import type { Exercise } from '../exercises/types';
import { randomSeed } from '../lib/rng';
import { useStored } from '../lib/storage';
import { RichText } from './RichText';
import { Math as TeX } from './Math';
import { frac, toDecimalString } from '../lib/num';
import { ACCOUNTS_READY } from '../config';
import { OnlineTestPanel, useOpenTest } from './OnlineTest';

export type ActiveTest = TestSpec & { title: string; startedAt: string };
export type DoneTest = { code: string; title: string; startedAt: string; finishedAt: string };

export const useActiveTest = () => useStored<ActiveTest | null>('mate.activeTest', null);
export const useTestHistory = () => useStored<DoneTest[]>('mate.testHistory', []);

const DIFS: { v: TestDifficulty; label: string }[] = [
  { v: 1, label: 'Ușor' },
  { v: 2, label: 'Mediu' },
  { v: 3, label: 'Greu' },
  { v: 'mix', label: 'Mixt (4 ușoare, 4 medii, 2 grele)' },
];

const fmtDate = (iso: string) => {
  try {
    return new Date(iso).toLocaleString('ro-RO', { dateStyle: 'medium', timeStyle: 'short' });
  } catch {
    return iso;
  }
};

type PanelProps = { level: string; lesson: { id: string; title: string; generator?: string } | null };

/** Cu conturi: testul e în baza de date. Fără: rămâne în browser (varianta veche). */
export function TestPanel(props: PanelProps) {
  return ACCOUNTS_READY ? <OnlineTestPanel {...props} /> : <LocalTestPanel {...props} />;
}

/** Titlul testului deschis (dacă există), pentru bannerul „ai un test început”. */
export function useCurrentTestTitle(): string | null {
  const [local] = useActiveTest();
  const { test } = useOpenTest();
  return ACCOUNTS_READY ? test?.title ?? null : local?.title ?? null;
}

/** Tab-ul de test (fără conturi): 10 exerciții de lucrat pe foaie. Testul rămâne același până la „Finalizează”. */
function LocalTestPanel({ level, lesson }: { level: string; lesson: { id: string; title: string; generator?: string } | null }) {
  const [active, setActive] = useActiveTest();
  const [history, setHistory] = useTestHistory();
  const [dif, setDif] = useState<TestDifficulty>('mix');
  const [confirming, setConfirming] = useState(false);

  const exercises = useMemo(() => (active ? buildTest(active) : []), [active]);

  if (active) {
    const code = encodeTest(active);
    const finish = () => {
      setHistory([{ code, title: active.title, startedAt: active.startedAt, finishedAt: new Date().toISOString() }, ...history].slice(0, 30));
      setActive(null);
      setConfirming(false);
    };
    return (
      <div className="test-sheet">
        <div className="test-head">
          <div>
            <div className="ex-num">Test în desfășurare</div>
            <h2>{active.title}</h2>
            <p className="muted small">Început: {fmtDate(active.startedAt)} · Dificultate: {DIFS.find((d) => d.v === active.difficulty)?.label}</p>
          </div>
          <div className="test-code" title="Codul testului">
            <small>cod test</small>
            <b>{code}</b>
          </div>
        </div>
        <div className="test-info">
          ✍️ Rezolvă exercițiile <b>pe foaie</b>, cu toate calculele. Testul rămâne salvat: dacă ieși din pagină, îl regăsești aici, neschimbat, până apeși „Finalizează”.
        </div>
        <ol className="test-list">
          {exercises.map((ex, i) => (
            <TestItem key={i} ex={ex} n={i + 1} />
          ))}
        </ol>

        <div className="upload-box">
          <div className="upload-icon">📷</div>
          <div>
            <b>Încarcă pozele cu foaia (2–3 poze)</b>
            <p className="muted small">În curând: aici vei putea fotografia foile, iar profesoara le va vedea în contul ei. Până atunci, trimite-i pozele așa cum v-ați înțeles, împreună cu codul testului: <b>{code}</b>.</p>
            <button className="btn btn-soft" disabled>Alege poze (în curând)</button>
          </div>
        </div>

        <div className="test-finish">
          {!confirming ? (
            <button className="btn btn-primary btn-lg" onClick={() => setConfirming(true)}>Finalizează testul</button>
          ) : (
            <div className="confirm pop-in">
              <p><b>Sigur ai terminat?</b> După finalizare, testul se închide și nu mai poate fi redeschis.</p>
              <div className="row-buttons center">
                <button className="btn btn-ghost" onClick={() => setConfirming(false)}>Nu, mă mai uit</button>
                <button className="btn btn-primary" onClick={finish}>Da, finalizez</button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div>
      {!lesson ? (
        <p className="muted">Alege mai sus lecția pentru care vrei testul.</p>
      ) : (
        <div className="test-start ex-card">
          <div className="ex-num">Test nou · {lesson.title}</div>
          <p>Primești <b>10 exerciții</b> de rezolvat pe foaie. Odată început, testul rămâne același până îl finalizezi.</p>
          <div className="field">
            <span className="field-label">Dificultatea testului</span>
            <div className="diff-chips">
              {DIFS.map((d) => (
                <button key={String(d.v)} className={`chip ${dif === d.v ? 'active' : ''}`} onClick={() => setDif(d.v)}>{d.label}</button>
              ))}
            </div>
          </div>
          <div className="row-buttons">
            <button
              className="btn btn-primary btn-lg"
              disabled={!lesson.generator}
              onClick={() => setActive({ level, lessonId: lesson.id, generator: lesson.generator!, difficulty: dif, seed: randomSeed(), title: lesson.title, startedAt: new Date().toISOString() })}
            >
              Începe testul
            </button>
          </div>
        </div>
      )}
      {history.length > 0 && (
        <div className="test-history">
          <h3>Testele tale finalizate</h3>
          <ul>
            {history.map((h) => (
              <li key={h.code + h.finishedAt}>
                <span>{h.title}</span>
                <span className="muted small">{fmtDate(h.finishedAt)}</span>
                <code>{h.code}</code>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export function TestItem({ ex, n, showAnswers = false }: { ex: Exercise; n: number; showAnswers?: boolean }) {
  return (
    <li className="test-item">
      <span className="test-n">{n}</span>
      <div className="test-body">
        <div><RichText text={ex.prompt} /></div>
        {ex.display && <div className="formula"><TeX display tex={ex.display} /></div>}
        {ex.answer.kind === 'choice' && (
          <ol className="test-choices" type="a">
            {ex.answer.options.map((o, i) => (
              <li key={i} className={showAnswers && i === (ex.answer as { correct: number }).correct ? 'right' : ''}><RichText text={o} /></li>
            ))}
          </ol>
        )}
        {showAnswers && <AnswerReveal ex={ex} />}
      </div>
    </li>
  );
}

function AnswerReveal({ ex }: { ex: Exercise }) {
  const a = ex.answer;
  const txt =
    a.kind === 'choice'
      ? `${String.fromCharCode(97 + a.correct)}) ${a.options[a.correct]}`
      : a.kind === 'text'
        ? a.accepted[0]
        : a.fields
            .map((f) => {
              const dt = toDecimalString(frac(f.value.n, f.value.d));
              const v = f.value.d === 1 ? String(f.value.n) : f.format === 'fraction' || dt.period ? `${f.value.n}/${f.value.d}` : dt.text;
              return `${f.label ? f.label + ': ' : ''}**${v}**${f.suffix ? ' ' + f.suffix : ''}`;
            })
            .join(' · ');
  return (
    <div className="answer-reveal">
      <b>Răspuns:</b> <RichText text={txt} />
      <ol className="solution-steps">{ex.solution.map((s, i) => <li key={i}><RichText text={s} /></li>)}</ol>
    </div>
  );
}
