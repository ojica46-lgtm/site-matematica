import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { findLesson, getLevel, parseLevelKey } from '../data/curriculum';
import { getLessonBySource, lessonSource } from '../lib/content';
import { LessonBlocks } from '../components/LessonBlocks';
import { RichText } from '../components/RichText';
import { useLessonProgress } from '../lib/storage';
import { gradeLabel } from '../data/profiles';
import { NotFound } from './NotFound';

export function LessonPage() {
  const { level: key = '', lessonId = '' } = useParams();
  const parsed = parseLevelKey(key);
  const { isDone, toggle } = useLessonProgress();
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setProgress(max > 0 ? Math.min(1, h.scrollTop / max) : 0);
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, [lessonId]);
  if (!parsed) return <NotFound />;
  const level = getLevel(parsed.grade, parsed.profile);
  const found = findLesson(level, lessonId);
  if (!found) return <NotFound />;
  const content = getLessonBySource(lessonSource(parsed.grade, parsed.profile, found.lesson));
  const toc = content?.blocks.filter((b) => b.t === 'h2') ?? [];
  const doneKey = `${key}/${lessonId}`;
  const done = isDone(doneKey);

  return (
    <div className="lesson-page" style={{ ['--accent' as string]: found.chapter.color }}>
      <div className="read-progress" style={{ transform: `scaleX(${progress})` }} />
      <header className="lesson-hero">
        <div className="container narrow">
          <Link to={`/clasa/${key}`} className="back-link">← {gradeLabel(parsed.grade)} · {found.chapter.title}</Link>
          <div className="lesson-meta">
            <span className="chapter-icon sm">{found.chapter.icon}</span> Lecția {found.index + 1} din {found.total}
          </div>
          <h1>{found.lesson.title}</h1>
          {content?.meta.summary && <p className="lesson-summary"><RichText text={content.meta.summary} /></p>}
          {toc.length > 1 && (
            <nav className="toc" aria-label="Cuprins">
              {toc.map((b) => b.t === 'h2' && (
                <a key={b.id} href={`#${b.id}`} onClick={(e) => { e.preventDefault(); document.getElementById(b.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }}>
                  {b.text.replace(/\$/g, '')}
                </a>
              ))}
            </nav>
          )}
        </div>
      </header>
      <article className="container narrow lesson-body">
        {content ? <LessonBlocks blocks={content.blocks} /> : <p className="muted">Teoria pentru această lecție este în lucru.</p>}

        <div className="lesson-end reveal">
          <button className={`btn ${done ? 'btn-success' : 'btn-soft'}`} onClick={() => toggle(doneKey)}>
            {done ? '✓ Lecție învățată' : 'Marchează lecția ca învățată'}
          </button>
          {found.lesson.generator && (
            <Link className="btn btn-primary" to={`/exercitii?clasa=${key}&lectie=${lessonId}`}>
              🎯 Exersează această lecție
            </Link>
          )}
        </div>
        <div className="prev-next">
          {found.prev ? (
            <Link to={`/clasa/${key}/${found.prev.lesson.id}`} className="pn prev">
              <small>← Lecția anterioară</small>
              <span>{found.prev.lesson.title}</span>
            </Link>
          ) : <span />}
          {found.next ? (
            <Link to={`/clasa/${key}/${found.next.lesson.id}`} className="pn next">
              <small>Lecția următoare →</small>
              <span>{found.next.lesson.title}</span>
            </Link>
          ) : <span />}
        </div>
      </article>
    </div>
  );
}
