import { Fragment, type ReactNode } from 'react';
import { Math } from './Math';

// Text cu $formule$, **îngroșat** și _accent_. "\$" = semnul dolar.
export function RichText({ text }: { text: string }) {
  return <>{renderRich(text)}</>;
}

export function renderRich(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\$([^$]+)\$|\*\*([^*]+)\*\*|_([^_]+)_/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(<Fragment key={k++}>{text.slice(last, m.index)}</Fragment>);
    if (m[1] !== undefined) out.push(<Math key={k++} tex={m[1]} />);
    else if (m[2] !== undefined) out.push(<strong key={k++}>{renderRich(m[2])}</strong>);
    else out.push(<em key={k++}>{renderRich(m[3])}</em>);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(<Fragment key={k++}>{text.slice(last)}</Fragment>);
  return out;
}
