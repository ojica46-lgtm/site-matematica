import type { ComponentType, ReactNode } from 'react';
import { RoundingWidget, DivisionWidget, PowerWidget, BinaryWidget, DivisibilityWidget, SieveWidget } from './numbers';
import { FractionWidget, EquivalentWidget, PlaceValueWidget, PercentWidget } from './fractions';
import { AngleWidget, SegmentSymmetryWidget, RectangleWidget, SymmetryAxesWidget, UnitWidget, LinesWidget } from './geometry';
import { BarChartWidget } from './data';

const REGISTRY: Record<string, { title: string; C: ComponentType<Record<string, unknown>> }> = {
  rotunjire: { title: 'Rotunjirea pe axa numerelor', C: RoundingWidget },
  impartire: { title: 'Împărțirea cu rest, cu bile', C: DivisionWidget },
  puteri: { title: 'Laboratorul de puteri', C: PowerWidget },
  baza2: { title: 'Comutatoare binare', C: BinaryWidget },
  divizibilitate: { title: 'Detectorul de divizibilitate', C: DivisibilityWidget },
  ciur: { title: 'Ciurul lui Eratostene', C: SieveWidget },
  fractie: { title: 'Construiește o fracție', C: FractionWidget },
  echivalente: { title: 'Fracții echivalente', C: EquivalentWidget },
  zecimal: { title: 'Tabelul ordinelor', C: PlaceValueWidget },
  procente: { title: 'Procente pe o grilă de 100', C: PercentWidget },
  unghi: { title: 'Rotește latura unghiului', C: AngleWidget },
  simetric: { title: 'Simetricul unui punct', C: SegmentSymmetryWidget },
  dreptunghi: { title: 'Perimetru și arie', C: RectangleWidget },
  axe: { title: 'Caută axele de simetrie', C: SymmetryAxesWidget },
  unitati: { title: 'Convertor de unități', C: UnitWidget },
  drepte: { title: 'Pozițiile a două drepte', C: LinesWidget },
  grafic: { title: 'Fă-ți propriul grafic', C: BarChartWidget },
};

export function Widget({ name, props }: { name: string; props: Record<string, unknown> }) {
  const w = REGISTRY[name];
  if (!w) return <div className="box box-note">Widget necunoscut: {name}</div>;
  return (
    <WidgetCard title={(props.title as string) ?? w.title}>
      <w.C {...props} />
    </WidgetCard>
  );
}

export function WidgetCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="widget reveal">
      <div className="widget-head">
        <span className="widget-badge">Interactiv</span>
        <span className="widget-title">{title}</span>
      </div>
      <div className="widget-body">{children}</div>
    </section>
  );
}

export function Slider({ label, value, min, max, step = 1, onChange }: { label: ReactNode; value: number; min: number; max: number; step?: number; onChange: (v: number) => void }) {
  return (
    <label className="slider">
      <span className="slider-label">
        {label} <b>{String(value).replace('.', ',')}</b>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </label>
  );
}
