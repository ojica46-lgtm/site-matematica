import { useEffect, useState } from 'react';
import { Math as TeX } from '../Math';
import { Slider } from '.';
import { digitSum, isPrime } from '../../lib/num';

export function RoundingWidget() {
  const [n, setN] = useState(2_647);
  const [step, setStep] = useState(100);
  const lo = Math.floor(n / step) * step;
  const hi = lo + step;
  const rounded = n - lo >= step / 2 ? hi : lo;
  const pos = ((n - lo) / step) * 100;
  const names: Record<number, string> = { 10: 'zeci', 100: 'sute', 1000: 'mii' };
  return (
    <div>
      <Slider label="Numărul:" value={n} min={0} max={9999} onChange={setN} />
      <div className="seg-buttons">
        {[10, 100, 1000].map((s) => (
          <button key={s} className={`chip ${s === step ? 'active' : ''}`} onClick={() => setStep(s)}>
            la {names[s]}
          </button>
        ))}
      </div>
      <div className="numline">
        <div className="numline-track" />
        <div className="numline-mid" style={{ left: '50%' }} />
        <div className={`numline-end left ${rounded === lo ? 'win' : ''}`}>{lo}</div>
        <div className={`numline-end right ${rounded === hi ? 'win' : ''}`}>{hi}</div>
        <div className="numline-point" style={{ left: `${pos}%` }}>
          <span>{n}</span>
        </div>
      </div>
      <p className="widget-result">
        Aproximare prin lipsă: <b>{lo}</b> · prin adaos: <b>{n === lo ? lo : hi}</b> · rotunjire la {names[step]}: <b className="hl">{rounded}</b>
      </p>
      <p className="muted small">Mijlocul intervalului este {lo + step / 2}. De la mijloc în sus rotunjim în sus.</p>
    </div>
  );
}

export function DivisionWidget() {
  const [d, setD] = useState(23);
  const [i, setI] = useState(5);
  const c = Math.floor(d / i);
  const r = d % i;
  return (
    <div>
      <Slider label="Deîmpărțitul D =" value={d} min={0} max={60} onChange={setD} />
      <Slider label="Împărțitorul Î =" value={i} min={1} max={9} onChange={setI} />
      <div className="dots-grid">
        {Array.from({ length: c }, (_, row) => (
          <div className="dots-row" key={row} style={{ animationDelay: `${row * 40}ms` }}>
            {Array.from({ length: i }, (_, k) => (
              <span className="dot" key={k} />
            ))}
            <span className="dots-tag">grupa {row + 1}</span>
          </div>
        ))}
        {r > 0 && (
          <div className="dots-row rest">
            {Array.from({ length: r }, (_, k) => (
              <span className="dot rest" key={k} />
            ))}
            <span className="dots-tag">rest</span>
          </div>
        )}
      </div>
      <div className="formula">
        <TeX display tex={`${d} = ${i}\\cdot ${c} + ${r},\\quad ${r} < ${i}`} />
      </div>
      <p className="widget-result">
        Câtul este <b>{c}</b>, restul este <b>{r}</b>. {r === 0 ? `Împărțirea este exactă: ${d} se împarte exact la ${i}.` : ''}
      </p>
    </div>
  );
}

export function PowerWidget() {
  const [b, setB] = useState(2);
  const [e, setE] = useState(3);
  const expansion = e === 0 ? '' : Array(e).fill(b).join('\\cdot ');
  const value = b ** e;
  return (
    <div>
      <Slider label="Baza:" value={b} min={0} max={10} onChange={setB} />
      <Slider label="Exponentul:" value={e} min={0} max={6} onChange={setE} />
      <div className="formula big">
        {b === 0 && e === 0 ? (
          <TeX display tex={`0^0 \\text{ nu are sens}`} />
        ) : e === 0 ? (
          <TeX display tex={`${b}^0 = 1`} />
        ) : (
          <TeX display tex={`${b}^{${e}} = ${e > 1 ? expansion + ' = ' : ''}${value}`} />
        )}
      </div>
      {e === 2 && b > 0 && b <= 10 && (
        <div className="square-viz" style={{ gridTemplateColumns: `repeat(${b}, 1fr)` }}>
          {Array.from({ length: b * b }, (_, k) => (
            <span key={k} style={{ animationDelay: `${k * 8}ms` }} />
          ))}
        </div>
      )}
      <p className="muted small">
        {e === 2 ? 'Exponentul 2: „pătratul” numărului, adică numărul de pătrățele dintr-un pătrat cu latura egală cu baza.' : e === 3 ? 'Exponentul 3: „cubul” numărului.' : e === 0 && b !== 0 ? 'Orice număr nenul la puterea 0 este 1.' : e === 1 ? 'Orice număr la puterea 1 este chiar numărul.' : ' '}
      </p>
    </div>
  );
}

export function BinaryWidget() {
  const [bits, setBits] = useState([0, 0, 0, 0, 1, 1, 0, 1]);
  const weights = [128, 64, 32, 16, 8, 4, 2, 1];
  const value = bits.reduce((s, b, k) => s + b * weights[k], 0);
  const used = weights.filter((_, k) => bits[k]);
  const str = bits.join('').replace(/^0+(?=.)/, '');
  return (
    <div>
      <div className="bits">
        {bits.map((b, k) => (
          <button key={k} className={`bit ${b ? 'on' : ''}`} onClick={() => setBits(bits.map((x, j) => (j === k ? 1 - x : x)))}>
            <span className="bit-val">{b}</span>
            <span className="bit-w">
              <TeX tex={`2^{${7 - k}}`} />
            </span>
          </button>
        ))}
      </div>
      <div className="formula">
        <TeX display tex={`\\overline{${str}}_{(2)} = ${used.length ? used.join(' + ') : '0'}${used.length > 1 ? ' = ' + value : ''}`} />
      </div>
      <p className="muted small">Apasă pe cifre ca să le schimbi între 0 și 1.</p>
    </div>
  );
}

export function DivisibilityWidget() {
  const [raw, setRaw] = useState('2 340');
  const n = Number(raw.replace(/\D/g, '').slice(0, 12)) || 0;
  const s = String(n);
  const last = s[s.length - 1];
  const ds = digitSum(n);
  const rows = [
    { k: 2, ok: Number(last) % 2 === 0, why: `ultima cifră este ${last}${Number(last) % 2 === 0 ? ', cifră pară' : ', cifră impară'}` },
    { k: 5, ok: last === '0' || last === '5', why: `ultima cifră este ${last}` },
    { k: 10, ok: last === '0', why: `ultima cifră este ${last}` },
    { k: 100, ok: n % 100 === 0, why: `ultimele două cifre sunt ${s.slice(-2).padStart(2, '0')}` },
    { k: 3, ok: ds % 3 === 0, why: `suma cifrelor este ${ds}` },
    { k: 9, ok: ds % 9 === 0, why: `suma cifrelor este ${ds}` },
  ];
  return (
    <div>
      <input className="input big-input" inputMode="numeric" value={raw} onChange={(e) => setRaw(e.target.value)} aria-label="Numărul" />
      <div className="div-grid">
        {rows.map((r) => (
          <div key={r.k} className={`div-cell ${r.ok ? 'ok' : 'no'}`}>
            <div className="div-k">{r.ok ? `⋮ ${r.k}` : `⋮̸ ${r.k}`}</div>
            <div className="small">{r.why}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SieveWidget() {
  const [step, setStep] = useState(0); // câte prime am "trecut"
  const primes = [2, 3, 5, 7];
  const crossedBy = (k: number) => {
    for (let j = 0; j < step && j < primes.length; j++) if (k !== primes[j] && k % primes[j] === 0) return primes[j];
    return 0;
  };
  const [auto, setAuto] = useState(false);
  useEffect(() => {
    if (!auto) return;
    if (step >= 4) { setAuto(false); return; }
    const t = setTimeout(() => setStep((s) => s + 1), 900);
    return () => clearTimeout(t);
  }, [auto, step]);
  const colors: Record<number, string> = { 2: 'c2', 3: 'c3', 5: 'c5', 7: 'c7' };
  return (
    <div>
      <div className="sieve">
        {Array.from({ length: 100 }, (_, i) => i + 1).map((k) => {
          const by = crossedBy(k);
          const prime = step >= 4 && isPrime(k);
          return (
            <span key={k} className={`sv ${k === 1 ? 'one' : ''} ${by ? 'x ' + colors[by] : ''} ${prime ? 'prime' : ''} ${primes.slice(0, step).includes(k) ? 'prime' : ''}`}>
              {k}
            </span>
          );
        })}
      </div>
      <div className="row-buttons">
        <button className="btn btn-soft" onClick={() => setStep(0)}>De la capăt</button>
        <button className="btn btn-primary" onClick={() => setStep(Math.min(step + 1, 4))} disabled={step >= 4}>
          {step < 4 ? `Taie multiplii lui ${primes[step]}` : 'Gata!'}
        </button>
        <button className="btn btn-soft" onClick={() => setAuto(true)} disabled={step >= 4}>Animație</button>
      </div>
      <p className="muted small">
        {step === 0
          ? '1 nu este nici prim, nici compus. Pornim de la 2.'
          : step < 4
            ? `Am tăiat multiplii lui ${primes.slice(0, step).join(', ')} (fără numerele însele).`
            : 'Ce a rămas netăiat (în afară de 1) sunt cele 25 de numere prime mai mici decât 100.'}
      </p>
    </div>
  );
}
