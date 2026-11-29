import { useState } from 'react';
import { Math as TeX } from '../Math';
import { Slider } from '.';
import { gcd } from '../../lib/num';

function Pie({ parts, filled, size = 92 }: { parts: number; filled: number; size?: number }) {
  const r = size / 2 - 3;
  const c = size / 2;
  const slices = [];
  for (let k = 0; k < parts; k++) {
    const a0 = (k / parts) * 2 * Math.PI - Math.PI / 2;
    const a1 = ((k + 1) / parts) * 2 * Math.PI - Math.PI / 2;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const d =
      parts === 1
        ? `M ${c} ${c - r} A ${r} ${r} 0 1 1 ${c - 0.01} ${c - r} Z`
        : `M ${c} ${c} L ${c + r * Math.cos(a0)} ${c + r * Math.sin(a0)} A ${r} ${r} 0 ${large} 1 ${c + r * Math.cos(a1)} ${c + r * Math.sin(a1)} Z`;
    slices.push(<path key={k} d={d} className={`pie-slice ${k < filled ? 'on' : ''}`} style={{ transitionDelay: `${k * 25}ms` }} />);
  }
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="pie">
      {slices}
    </svg>
  );
}

export function FractionWidget() {
  const [a, setA] = useState(3);
  const [b, setB] = useState(4);
  const pies = Math.max(1, Math.ceil(a / b));
  const type = a < b ? 'subunitară' : a === b ? 'echiunitară' : 'supraunitară';
  const sign = a < b ? '<' : a === b ? '=' : '>';
  const whole = Math.floor(a / b);
  const rest = a % b;
  return (
    <div>
      <Slider label="Numărătorul:" value={a} min={0} max={20} onChange={setA} />
      <Slider label="Numitorul:" value={b} min={1} max={12} onChange={setB} />
      <div className="pies">
        {Array.from({ length: pies }, (_, k) => (
          <Pie key={k} parts={b} filled={Math.min(b, Math.max(0, a - k * b))} />
        ))}
      </div>
      <div className="formula">
        <TeX display tex={`\\dfrac{${a}}{${b}} ${sign} 1`} />
      </div>
      <p className="widget-result">
        Întregul a fost împărțit în <b>{b}</b> părți egale și am luat <b>{a}</b>. Fracția este <b className="hl">{type}</b>.
        {a > b && rest !== 0 && (
          <>
            {' '}Conține <b>{whole}</b> {whole === 1 ? 'întreg' : 'întregi'} și încă <TeX tex={`\\frac{${rest}}{${b}}`} />: <TeX tex={`\\dfrac{${a}}{${b}} = ${whole}\\dfrac{${rest}}{${b}}`} />.
          </>
        )}
        {a > b && rest === 0 && <> Este egală cu numărul natural {whole}.</>}
      </p>
    </div>
  );
}

export function EquivalentWidget() {
  const [a, setA] = useState(2);
  const [b, setB] = useState(3);
  const [k, setK] = useState(2);
  const aa = Math.min(a, b);
  return (
    <div>
      <Slider label="Fracția de pornire, numărător:" value={aa} min={1} max={b} onChange={setA} />
      <Slider label="numitor:" value={b} min={2} max={6} onChange={(v) => { setB(v); if (a > v) setA(v); }} />
      <Slider label="Amplificăm cu:" value={k} min={1} max={5} onChange={setK} />
      <div className="bars">
        <Bar parts={b} filled={aa} label={`\\frac{${aa}}{${b}}`} />
        <Bar parts={b * k} filled={aa * k} label={`\\frac{${aa * k}}{${b * k}}`} />
      </div>
      <div className="formula">
        <TeX display tex={`\\dfrac{${aa}}{${b}} = \\dfrac{${aa}\\cdot ${k}}{${b}\\cdot ${k}} = \\dfrac{${aa * k}}{${b * k}}`} />
      </div>
      <p className="muted small">
        Partea colorată are aceeași lungime: fracțiile sunt egale. {gcd(aa, b) > 1 ? `Atenție: ${aa}/${b} se poate simplifica cu ${gcd(aa, b)}.` : ''}
      </p>
    </div>
  );
}

function Bar({ parts, filled, label }: { parts: number; filled: number; label: string }) {
  return (
    <div className="bar-row">
      <div className="fbar">
        {Array.from({ length: parts }, (_, k) => (
          <span key={k} className={k < filled ? 'on' : ''} style={{ transitionDelay: `${k * 20}ms` }} />
        ))}
      </div>
      <span className="bar-label">
        <TeX tex={label} />
      </span>
    </div>
  );
}

export function PlaceValueWidget() {
  const [raw, setRaw] = useState('3 052,407');
  const clean = raw.replace(/\s/g, '').replace('.', ',');
  const m = clean.match(/^(\d{0,4}),?(\d{0,3})$/);
  const ip = (m?.[1] || '0').padStart(4, ' ');
  const fp = (m?.[2] || '').padEnd(3, ' ');
  const heads = ['mii', 'sute', 'zeci', 'unități', 'zecimi', 'sutimi', 'miimi'];
  const cells = [...ip.split(''), ...fp.split('')];
  return (
    <div>
      <input className="input big-input" inputMode="decimal" value={raw} onChange={(e) => setRaw(e.target.value)} aria-label="Fracția zecimală" />
      {!m && <p className="bad small">Scrie un număr cu cel mult 4 cifre la partea întreagă și 3 zecimale, ex. 25,08</p>}
      <div className="place-table">
        {heads.map((h, k) => (
          <div key={h} className={`pv ${k >= 4 ? 'frac' : ''}`}>
            <span className="pv-h">{h}</span>
            <span className="pv-d">{m ? cells[k].trim() : ''}</span>
            {k === 3 && <span className="pv-comma">,</span>}
          </div>
        ))}
      </div>
      <p className="muted small">Partea întreagă e în stânga virgulei, partea zecimală în dreapta. Fiecare ordin e de 10 ori mai mic decât cel din stânga lui.</p>
    </div>
  );
}

export function PercentWidget() {
  const [p, setP] = useState(35);
  const [n, setN] = useState(80);
  const val = (p * n) / 100;
  return (
    <div>
      <Slider label="Procentul:" value={p} min={0} max={100} onChange={setP} />
      <Slider label="Din numărul:" value={n} min={0} max={500} step={10} onChange={setN} />
      <div className="grid100">
        {Array.from({ length: 100 }, (_, k) => (
          <span key={k} className={k < p ? 'on' : ''} />
        ))}
      </div>
      <div className="formula">
        <TeX display tex={`${p}\\% \\text{ din } ${n} = \\dfrac{${p}}{100}\\cdot ${n} = ${String(val).replace('.', ',')}`} />
      </div>
    </div>
  );
}
