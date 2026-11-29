import { Link, useParams } from 'react-router-dom';
import { getLevel, parseLevelKey, levelKey } from '../data/curriculum';
import { PROFILES, gradeLabel } from '../data/profiles';
import { useLastChoice, useLessonProgress } from '../lib/storage';
import { NotFound } from './NotFound';
import { useEffect } from 'react';

export function LevelPage() {
  const { level: key = '' } = useParams();
  const parsed = parseLevelKey(key);
  const [, setChoice] = useLastChoice();
  const { isDone } = useLessonProgress();
  useEffect(() => { if (parsed) setChoice({ grade: parsed.grade, profile: parsed.profile }); /* eslint-disable-next-line */ }, [key]);
  if (!parsed) return <NotFound />;
  const level = getLevel(parsed.grade, parsed.profile);
  const prof = PROFILES[parsed.profile];
  const all = level.chapters.flatMap((c) => c.lessons);
  const doneCount = all.filter((l) => isDone(`${key}/${l.id}`)).length;
  const pct = all.length ? Math.round((doneCount / all.length) * 100) : 0;

  return (
    <div className="container page-pad">
      <div className="level-head">
        <div>
          <Link to="/" className="back-link">← schimbă clasa</Link>
          <h1>
            {gradeLabel(parsed.grade)}
            {parsed.profile !== 'gimnaziu' && <span className="profile-tag">{prof.short} · {prof.name}</span>}
          </h1>
          {level.programa && <p className="muted small">{level.programa}</p>}
        </div>
        {level.available && (
          <div className="progress-ring" style={{ ['--p' as string]: pct }}>
            <span>{pct}%</span>
            <small>învățat</small>
          </div>
        )}
      </div>

      {!level.available ? (
        <div className="empty-state">
          <div className="big-emoji">🚧</div>
          <h2>Lucrăm la această clasă</h2>
          <p className="muted">Materia pentru {gradeLabel(parsed.grade).toLowerCase()} {parsed.profile !== 'gimnaziu' ? `(${prof.short})` : ''} va apărea aici în curând. Până atunci, poți încerca clasa a V-a.</p>
          <Link className="btn btn-primary" to="/clasa/5">Mergi la clasa a V-a</Link>
        </div>
      ) : (
        <>
          <div className="level-actions">
            <Link to={`/exercitii?clasa=${key}`} className="btn btn-primary">🎯 Exersează</Link>
          </div>
          <div className="chapters">
            {level.chapters.map((ch, ci) => (
              <section key={ch.id} className="chapter reveal" style={{ ['--accent' as string]: ch.color }}>
                <div className="chapter-head">
                  <span className="chapter-icon">{ch.icon}</span>
                  <div>
                    <div className="chapter-num">Capitolul {ci + 1}</div>
                    <h2>{ch.title}</h2>
                  </div>
                </div>
                <ol className="lesson-list-cards">
                  {ch.lessons.map((l) => {
                    const done = isDone(`${key}/${l.id}`);
                    return (
                      <li key={l.id}>
                        <Link to={`/clasa/${levelKey(parsed.grade, parsed.profile)}/${l.id}`} className={`lesson-card ${done ? 'done' : ''}`}>
                          <span className="lesson-check">{done ? '✓' : ''}</span>
                          <span className="lesson-title">{l.title}</span>
                          <span className="lesson-arrow">→</span>
                        </Link>
                      </li>
                    );
                  })}
                </ol>
              </section>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
