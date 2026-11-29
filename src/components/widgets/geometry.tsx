import { useRef, useState, type PointerEvent as RPE } from 'react';
import { Math as TeX } from '../Math';
import { Slider } from '.';
import { frac, fmul, fdiv, toDecimalString, parseNumber, type Frac } from '../../lib/num';

function useSvgDrag(onMove: (x: number, y: number) => void) {
  const ref = useRef<SVGSVGElement>(null);
  const dragging = useRef(false);
  const toLocal = (e: RPE<SVGSVGElement>) => {
    const svg = ref.current!;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const p = pt.matrixTransform(svg.getScreenCTM()!.inverse());
    return p;
  };
  return {
    ref,
    onPointerDown: (e: RPE<SVGSVGElement>) => { dragging.current = true; (e.target as Element).setPointerCapture?.(e.pointerId); const p = toLocal(e); onMove(p.x, p.y); },
    onPointerMove: (e: RPE<SVGSVGElement>) => { if (dragging.current) { const p = toLocal(e); onMove(p.x, p.y); } },
    onPointerUp: () => { dragging.current = false; },
  };
}

export function AngleWidget() {
  const [deg, setDeg] = useState(50);
  const cx = 150, cy = 160, R = 120;
  const drag = useSvgDrag((x, y) => {
    let a = (Math.atan2(cy - y, x - cx) * 180) / Math.PI;
    if (a < 0) a = a < -90 ? 180 : 0;
    setDeg(Math.round(a));
  });
  const rad = (deg * Math.PI) / 180;
  const bx = cx + R * Math.cos(rad), by = cy - R * Math.sin(rad);
  const type = deg === 0 ? 'nul' : deg < 90 ? 'ascuțit' : deg === 90 ? 'drept' : deg < 180 ? 'obtuz' : 'alungit';
  const ar = 34;
  const arc = deg === 0 ? '' : `M ${cx + ar} ${cy} A ${ar} ${ar} 0 ${deg > 180 ? 1 : 0} 0 ${cx + ar * Math.cos(rad)} ${cy - ar * Math.sin(rad)}`;
  return (
    <div>
      <svg viewBox="0 0 300 190" className="geo-svg touch" {...drag}>
        {/* raportor */}
        <path d={`M ${cx - R} ${cy} A ${R} ${R} 0 0 1 ${cx + R} ${cy}`} className="protractor" />
        {Array.from({ length: 19 }, (_, k) => {
          const a = (k * 10 * Math.PI) / 180;
          return <line key={k} x1={cx + (R - 8) * Math.cos(a)} y1={cy - (R - 8) * Math.sin(a)} x2={cx + R * Math.cos(a)} y2={cy - R * Math.sin(a)} className="tick" />;
        })}
        {deg === 90 ? <path d={`M ${cx + 18} ${cy} L ${cx + 18} ${cy - 18} L ${cx} ${cy - 18}`} className="arc" /> : <path d={arc} className="arc" />}
        <line x1={cx} y1={cy} x2={cx + R + 10} y2={cy} className="ray" />
        <line x1={cx} y1={cy} x2={bx} y2={by} className="ray ray-move" />
        <circle cx={bx} cy={by} r={11} className="handle" />
        <circle cx={cx} cy={cy} r={4} className="vertex" />
        <text x={cx - 6} y={cy + 20} className="lbl">O</text>
        <text x={cx + R + 4} y={cy + 18} className="lbl">A</text>
        <text x={bx + (Math.cos(rad) >= 0 ? 12 : -22)} y={by - 8} className="lbl">B</text>
      </svg>
      <p className="widget-result center">
        <TeX tex={`m(\\sphericalangle AOB) = ${deg}^\\circ`} /> → unghi <b className="hl">{type}</b>
      </p>
      <p className="muted small center">Trage de punctul B.</p>
    </div>
  );
}

export function SegmentSymmetryWidget() {
  const [ax, setAx] = useState(60);
  const [ay, setAy] = useState(60);
  const ox = 160, oy = 110;
  const drag = useSvgDrag((x, y) => { setAx(Math.max(10, Math.min(310, x))); setAy(Math.max(10, Math.min(210, y))); });
  const bx = 2 * ox - ax, by = 2 * oy - ay;
  const len = Math.round(Math.hypot(ax - ox, ay - oy) / 10);
  return (
    <div>
      <svg viewBox="0 0 320 220" className="geo-svg touch" {...drag}>
        <line x1={ax} y1={ay} x2={bx} y2={by} className="seg" />
        <circle cx={ox} cy={oy} r={5} className="vertex" />
        <text x={ox + 8} y={oy - 8} className="lbl">O</text>
        <circle cx={ax} cy={ay} r={11} className="handle" />
        <text x={ax + 12} y={ay - 10} className="lbl">A</text>
        <circle cx={bx} cy={by} r={6} className="point2" />
        <text x={bx + 10} y={by + 18} className="lbl">A′</text>
      </svg>
      <p className="widget-result center">
        <TeX tex={`OA = OA' \\approx ${len}\\text{ unități}`} />, deci O este mijlocul segmentului <TeX tex="AA'" />.
      </p>
      <p className="muted small center">Trage punctul A oriunde: simetricul lui se mută singur.</p>
    </div>
  );
}

export function RectangleWidget() {
  const [L, setL] = useState(6);
  const [l, setl] = useState(4);
  return (
    <div>
      <Slider label="Lungimea L (cm):" value={L} min={1} max={12} onChange={setL} />
      <Slider label="Lățimea l (cm):" value={l} min={1} max={8} onChange={setl} />
      <div className="rect-grid" style={{ gridTemplateColumns: `repeat(${L}, 1fr)`, aspectRatio: `${L} / ${l}` }}>
        {Array.from({ length: L * l }, (_, k) => (
          <span key={k} style={{ animationDelay: `${k * 6}ms` }} />
        ))}
      </div>
      <div className="formula">
        <TeX display tex={`P = 2\\cdot(L+l) = 2\\cdot(${L}+${l}) = ${2 * (L + l)}\\text{ cm}`} />
        <TeX display tex={`A = L\\cdot l = ${L}\\cdot ${l} = ${L * l}\\text{ cm}^2`} />
      </div>
      <p className="muted small">Fiecare pătrățel are 1 cm². Aria = câte pătrățele încap. {L === l ? 'Acum e un pătrat!' : ''}</p>
    </div>
  );
}

const SHAPES: { name: string; axes: string; svg: JSX.Element; lines: [number, number, number, number][] }[] = [
  { name: 'Pătrat', axes: '4 axe', svg: <rect x="40" y="40" width="120" height="120" />, lines: [[100, 20, 100, 180], [20, 100, 180, 100], [30, 30, 170, 170], [170, 30, 30, 170]] },
  { name: 'Dreptunghi', axes: '2 axe', svg: <rect x="20" y="55" width="160" height="90" />, lines: [[100, 35, 100, 165], [5, 100, 195, 100]] },
  { name: 'Triunghi echilateral', axes: '3 axe', svg: <polygon points="100,27 175,157 25,157" />, lines: [[100, 15, 100, 175], [175, 157, 40, 79], [25, 157, 160, 79]] },
  { name: 'Cerc', axes: 'o infinitate de axe (orice diametru)', svg: <circle cx="100" cy="100" r="75" />, lines: [[100, 10, 100, 190], [10, 100, 190, 100], [36, 36, 164, 164], [164, 36, 36, 164]] },
  { name: 'Inimă', axes: '1 axă', svg: <path d="M100 165 C 30 115 20 70 55 50 C 80 37 95 55 100 68 C 105 55 120 37 145 50 C 180 70 170 115 100 165 Z" />, lines: [[100, 25, 100, 180]] },
  { name: 'Paralelogram oarecare', axes: 'nicio axă', svg: <polygon points="60,60 180,60 140,140 20,140" />, lines: [] },
];

export function SymmetryAxesWidget() {
  const [i, setI] = useState(0);
  const [show, setShow] = useState(false);
  const s = SHAPES[i];
  return (
    <div>
      <div className="seg-buttons wrap">
        {SHAPES.map((sh, k) => (
          <button key={sh.name} className={`chip ${k === i ? 'active' : ''}`} onClick={() => { setI(k); setShow(false); }}>
            {sh.name}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 200 200" className="geo-svg shape">
        <g className="shape-fill">{s.svg}</g>
        {show && s.lines.map((ln, k) => <line key={k} x1={ln[0]} y1={ln[1]} x2={ln[2]} y2={ln[3]} className="axis-line" style={{ animationDelay: `${k * 150}ms` }} />)}
      </svg>
      <div className="row-buttons center">
        <button className="btn btn-primary" onClick={() => setShow(!show)}>{show ? 'Ascunde axele' : 'Arată axele'}</button>
      </div>
      {show && <p className="widget-result center">{s.name}: <b className="hl">{s.axes}</b></p>}
    </div>
  );
}

type UnitCat = { name: string; units: string[]; base: number; tex: (u: string) => string; extra?: string };
const CATS: Record<string, UnitCat> = {
  lungime: { name: 'Lungime', units: ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'], base: 10, tex: (u) => `\\text{${u}}` },
  arie: { name: 'Arie', units: ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'], base: 100, tex: (u) => `\\text{${u}}^2`, extra: '1 ha = 1 hm², 1 ar = 1 dam²' },
  volum: { name: 'Volum', units: ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'], base: 1000, tex: (u) => `\\text{${u}}^3`, extra: '1 dm³ = 1 litru' },
  capacitate: { name: 'Capacitate', units: ['kl', 'hl', 'dal', 'l', 'dl', 'cl', 'ml'], base: 10, tex: (u) => `\\text{${u}}` },
  masa: { name: 'Masă', units: ['kg', 'hg', 'dag', 'g', 'dg', 'cg', 'mg'], base: 10, tex: (u) => `\\text{${u}}`, extra: '1 t = 1 000 kg, 1 q (chintal) = 100 kg' },
};

export function UnitWidget({ cat: initial = 'lungime' }: { cat?: string }) {
  const [cat, setCat] = useState(initial in CATS ? initial : 'lungime');
  const c = CATS[cat];
  const [from, setFrom] = useState(3);
  const [to, setTo] = useState(5);
  const [raw, setRaw] = useState('2,5');
  const v = parseNumber(raw);
  const steps = to - from;
  let result: Frac | null = null;
  if (v) {
    const f = frac(c.base ** Math.abs(steps));
    result = steps >= 0 ? fmul(v, f) : fdiv(v, f);
  }
  const fmt = (f: Frac) => {
    const r = toDecimalString(f);
    return r.period ? `\\approx ${r.text}` : r.text.replace(/\B(?=(\d{3})+(?!\d))(?![^,]*$)/g, '\\,');
  };
  const fmtSafe = (f: Frac) => {
    const r = toDecimalString(f);
    return r.text;
  };
  return (
    <div>
      <div className="seg-buttons wrap">
        {Object.entries(CATS).map(([k, x]) => (
          <button key={k} className={`chip ${k === cat ? 'active' : ''}`} onClick={() => setCat(k)}>{x.name}</button>
        ))}
      </div>
      <div className="unit-stairs">
        {c.units.map((u, k) => (
          <div key={u} className={`stair ${k === from ? 'from' : ''} ${k === to ? 'to' : ''}`} style={{ marginTop: `${k * 8}px` }}>
            <TeX tex={c.tex(u)} />
          </div>
        ))}
      </div>
      <div className="unit-row">
        <input className="input" inputMode="decimal" value={raw} onChange={(e) => setRaw(e.target.value)} aria-label="Valoarea" />
        <select className="input" value={from} onChange={(e) => setFrom(Number(e.target.value))} aria-label="Din">
          {c.units.map((u, k) => <option key={u} value={k}>{u}{cat === 'arie' ? '²' : cat === 'volum' ? '³' : ''}</option>)}
        </select>
        <span>→</span>
        <select className="input" value={to} onChange={(e) => setTo(Number(e.target.value))} aria-label="În">
          {c.units.map((u, k) => <option key={u} value={k}>{u}{cat === 'arie' ? '²' : cat === 'volum' ? '³' : ''}</option>)}
        </select>
      </div>
      {v && result && (
        <div className="formula">
          <TeX display tex={`${fmtSafe(v)}\\ ${c.tex(c.units[from])} = ${fmt(result)}\\ ${c.tex(c.units[to])}`} />
        </div>
      )}
      <p className="muted small">
        {steps === 0 ? 'Aceeași unitate.' : `${Math.abs(steps)} ${Math.abs(steps) === 1 ? 'treaptă' : 'trepte'} ${steps > 0 ? 'în jos: înmulțim' : 'în sus: împărțim'} cu ${c.base}${Math.abs(steps) > 1 ? ` de ${Math.abs(steps)} ori` : ''}.`}
        {c.extra ? ` ${c.extra}.` : ''}
      </p>
    </div>
  );
}

export function LinesWidget() {
  const [a, setA] = useState(20);
  const [shift, setShift] = useState(40);
  const rad = (a * Math.PI) / 180;
  const cx = 160, cy = 100;
  const dx = Math.cos(rad) * 200, dy = Math.sin(rad) * 200;
  const oy = cy - shift;
  const parallel = a === 0;
  const same = parallel && shift === 0;
  let ix = 0, iy = 0;
  if (!parallel) {
    // dreapta d: y = cy (orizontală); dreapta e trece prin (cx, oy) cu panta tan(a)
    // intersecție: cy = oy - tan(a)*(x-cx)
    ix = cx - (cy - oy) / Math.tan(rad);
    iy = cy;
  }
  return (
    <div>
      <Slider label="Înclinarea dreptei b (grade):" value={a} min={0} max={80} onChange={setA} />
      <Slider label="Mută dreapta b în sus:" value={shift} min={0} max={80} onChange={setShift} />
      <svg viewBox="0 0 320 200" className="geo-svg">
        <line x1={0} y1={cy} x2={320} y2={cy} className="ray" />
        <line x1={cx - dx} y1={oy + dy} x2={cx + dx} y2={oy - dy} className={`ray ray-move ${same ? 'same' : ''}`} />
        <text x={8} y={cy - 6} className="lbl">a</text>
        <text x={Math.min(300, cx + 120 * Math.cos(rad))} y={oy - 120 * Math.sin(rad) - 6} className="lbl">b</text>
        {!parallel && ix > -20 && ix < 340 && <circle cx={ix} cy={iy} r={6} className="handle" />}
      </svg>
      <p className="widget-result center">
        {same ? (
          <>Dreptele <b className="hl">coincid</b> (toate punctele sunt comune).</>
        ) : parallel ? (
          <>Dreptele sunt <b className="hl">paralele</b>: <TeX tex="a \parallel b" />, nu au niciun punct comun.</>
        ) : (
          <>Dreptele sunt <b className="hl">concurente</b>: au exact un punct comun.</>
        )}
      </p>
    </div>
  );
}
