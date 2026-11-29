import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GRADES, isGradeAvailable, levelKey } from '../data/curriculum';
import { PROFILES, ROMAN, isHighSchool, profilesFor } from '../data/profiles';
import type { ProfileId } from '../data/types';
import { SITE } from '../config';
import { useLastChoice } from '../lib/storage';
import { gradeLabel } from '../data/profiles';

const FLOATERS = ['π', '÷', '√', '½', '∠', '×', '%', '²', '∑', '=', '+', '△'];

export function HomePage() {
  const nav = useNavigate();
  const [choice, setChoice] = useLastChoice();
  const [grade, setGrade] = useState<number | null>(choice?.grade ?? null);
  const [profile, setProfile] = useState<ProfileId | null>((choice?.profile as ProfileId) ?? null);

  const pickGrade = (g: number) => {
    setGrade(g);
    if (!isHighSchool(g)) go(g, 'gimnaziu');
    else setProfile(null);
  };
  const go = (g: number, p: ProfileId) => {
    setChoice({ grade: g, profile: p });
    nav(`/clasa/${levelKey(g, p)}`);
  };

  return (
    <>
      <section className="hero">
        <div className="floaters" aria-hidden>
          {FLOATERS.map((f, i) => (
            <span key={i} style={{ left: `${(i * 83) % 100}%`, animationDelay: `${-i * 1.7}s`, animationDuration: `${14 + (i % 5) * 3}s`, fontSize: `${22 + (i % 4) * 10}px` }}>
              {f}
            </span>
          ))}
        </div>
        <div className="container hero-inner">
          <span className="pill">👩‍🏫 cu prof. {SITE.teacher}</span>
          <h1 className="hero-title">
            Matematica devine <span className="grad-text">simplă</span> când o înțelegi pas cu pas.
          </h1>
          <p className="hero-sub">{SITE.tagline}</p>
          {choice && (
            <Link to={`/clasa/${levelKey(choice.grade, choice.profile as ProfileId)}`} className="btn btn-primary btn-lg continue">
              Continuă la {gradeLabel(choice.grade).toLowerCase()}
              {choice.profile !== 'gimnaziu' ? ` · ${PROFILES[choice.profile as ProfileId].short}` : ''} →
            </Link>
          )}
        </div>
      </section>

      <section className="container picker" id="alege">
        <div className="step-title">
          <span className="step-num">1</span>
          <h2>În ce clasă ești?</h2>
        </div>
        <div className="grade-groups">
          {[
            { name: 'Gimnaziu', grades: GRADES.filter((g) => g <= 8) },
            { name: 'Liceu', grades: GRADES.filter((g) => g >= 9) },
          ].map((grp) => (
            <div key={grp.name} className="grade-group">
              <div className="grade-group-name">{grp.name}</div>
              <div className="grade-grid">
                {grp.grades.map((g) => {
                  const avail = isGradeAvailable(g) || (isHighSchool(g) && false);
                  return (
                    <button key={g} className={`grade-card ${grade === g ? 'selected' : ''} ${avail ? '' : 'soon'}`} onClick={() => pickGrade(g)}>
                      <span className="grade-roman">{ROMAN[g]}</span>
                      <span className="grade-word">clasa</span>
                      {!avail && <span className="soon-badge">în curând</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {grade !== null && isHighSchool(grade) && (
          <div className="profile-step pop-in">
            <div className="step-title">
              <span className="step-num">2</span>
              <h2>Ce matematică faci?</h2>
            </div>
            <div className="profile-grid">
              {profilesFor(grade).map((p) => (
                <button key={p} className={`profile-card ${profile === p ? 'selected' : ''}`} onClick={() => { setProfile(p); go(grade, p); }}>
                  <span className="profile-short">{PROFILES[p].short}</span>
                  <span className="profile-name">{PROFILES[p].name}</span>
                  <span className="profile-desc">{PROFILES[p].description}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </section>

      <section className="container features">
        {[
          { i: '📖', t: 'Teorie pe înțeles', d: 'Definiții, reguli și exemple rezolvate, pe lecții, exact ca la școală.' },
          { i: '🕹️', t: 'Interactiv', d: 'Glisezi, rotești, apeși: vezi cu ochii tăi cum funcționează matematica.' },
          { i: '🎯', t: 'Exerciții infinite', d: 'Alegi lecția și dificultatea, iar site-ul îți generează exerciții noi de fiecare dată.' },
          { i: '✅', t: 'Verificare pe loc', d: 'Afli imediat dacă ai răspuns corect și poți vedea rezolvarea pas cu pas.' },
        ].map((f) => (
          <div key={f.t} className="feature reveal">
            <span className="feature-icon">{f.i}</span>
            <h3>{f.t}</h3>
            <p>{f.d}</p>
          </div>
        ))}
      </section>
    </>
  );
}
