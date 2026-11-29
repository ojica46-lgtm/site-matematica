import { DESIGN_PICKER } from '../config';
import { useEffect, useState } from 'react';

export const DESIGNS = [
  { id: '', name: 'Actual (violet)' },
  { id: 'caiet', name: 'Caiet cu pătrățele' },
  { id: 'tabla', name: 'Tablă cu cretă' },
  { id: 'joaca', name: 'Joacă (culori vii)' },
  { id: 'curat', name: 'Curat (minimalist)' },
];

const KEY = 'mate.design';

export function applyStoredDesign() {
  let d = 'caiet';
  try {
    const q = new URLSearchParams(window.location.search).get('design');
    if (DESIGN_PICKER) d = q ?? localStorage.getItem(KEY) ?? 'caiet';
  } catch { /* ignore */ }
  setDesign(d);
}

function setDesign(d: string) {
  if (d) document.documentElement.setAttribute('data-design', d);
  else document.documentElement.removeAttribute('data-design');
  try { localStorage.setItem(KEY, d); } catch { /* ignore */ }
}

export function DesignPicker() {
  const [open, setOpen] = useState(false);
  const [cur, setCur] = useState(() => document.documentElement.getAttribute('data-design') ?? '');
  useEffect(() => setDesign(cur), [cur]);
  return (
    <div className="design-picker">
      {open && (
        <div className="design-picker-list">
          {DESIGNS.map((d) => (
            <button key={d.id} className={d.id === cur ? 'on' : ''} onClick={() => { setCur(d.id); setOpen(false); }}>
              {d.name}
            </button>
          ))}
        </div>
      )}
      <button className="design-picker-toggle" onClick={() => setOpen((o) => !o)}>🎨 Design</button>
    </div>
  );
}
