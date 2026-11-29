import { useState } from 'react';
import { Math as TeX } from '../Math';
import { frac, toDecimalString } from '../../lib/num';

export function BarChartWidget() {
  const [rows, setRows] = useState([
    { k: 'Luni', v: 4 },
    { k: 'Marți', v: 7 },
    { k: 'Miercuri', v: 5 },
    { k: 'Joi', v: 8 },
    { k: 'Vineri', v: 6 },
  ]);
  const max = 10;
  const sum = rows.reduce((s, r) => s + r.v, 0);
  const mean = toDecimalString(frac(sum, rows.length)).text;
  const set = (i: number, v: number) => setRows(rows.map((r, j) => (j === i ? { ...r, v: Math.max(0, Math.min(max, v)) } : r)));
  return (
    <div>
      <p className="muted small">Câte cărți au fost împrumutate la biblioteca școlii? Apasă + și − ca să schimbi datele.</p>
      <div className="chart">
        <div className="chart-mean" style={{ bottom: `${(sum / rows.length / max) * 100}%` }}>
          <span>media {mean}</span>
        </div>
        {rows.map((r) => (
          <div className="chart-col" key={r.k}>
            <div className="chart-bar" style={{ height: `${(r.v / max) * 100}%` }}>
              <span>{r.v}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="chart-labels">
        {rows.map((r, i) => (
          <div key={r.k} className="chart-label">
            <span>{r.k}</span>
            <div className="pm">
              <button onClick={() => set(i, r.v - 1)} aria-label={`scade ${r.k}`}>−</button>
              <button onClick={() => set(i, r.v + 1)} aria-label={`crește ${r.k}`}>+</button>
            </div>
          </div>
        ))}
      </div>
      <div className="formula">
        <TeX display tex={`m_a = \\dfrac{${rows.map((r) => r.v).join('+')}}{${rows.length}} = \\dfrac{${sum}}{${rows.length}} = ${mean}`} />
      </div>
    </div>
  );
}
