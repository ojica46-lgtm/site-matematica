import { useState } from 'react';
import type { Block, BoxKind } from '../lib/lessonParser';
import { Math } from './Math';
import { RichText } from './RichText';
import { Widget } from './widgets';

const BOX_META: Record<BoxKind, { label: string; icon: string }> = {
  def: { label: 'Definiție', icon: '📘' },
  prop: { label: 'Proprietate', icon: '🔑' },
  rule: { label: 'Reține', icon: '⭐' },
  example: { label: 'Exemplu', icon: '✏️' },
  note: { label: 'Atenție', icon: '⚠️' },
  tip: { label: 'Truc', icon: '💡' },
  fun: { label: 'Știai că?', icon: '🌟' },
};

export function LessonBlocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => (
        <BlockView key={i} block={b} />
      ))}
    </>
  );
}

function BlockView({ block: b }: { block: Block }) {
  switch (b.t) {
    case 'h2':
      return (
        <h2 id={b.id} className="lesson-h2 reveal">
          <RichText text={b.text} />
        </h2>
      );
    case 'h3':
      return (
        <h3 className="lesson-h3">
          <RichText text={b.text} />
        </h3>
      );
    case 'p':
      return (
        <p>
          <RichText text={b.text} />
        </p>
      );
    case 'ul':
    case 'ol': {
      const Tag = b.t;
      return (
        <Tag className="lesson-list">
          {b.items.map((it, i) => (
            <li key={i}>
              <RichText text={it} />
            </li>
          ))}
        </Tag>
      );
    }
    case 'math':
      return (
        <div className="formula">
          <Math tex={b.tex} display />
        </div>
      );
    case 'table':
      return (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                {b.head.map((h, i) => (
                  <th key={i}>
                    <RichText text={h} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r, i) => (
                <tr key={i}>
                  {r.map((c, j) => (
                    <td key={j}>
                      <RichText text={c} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'box':
      return <Box kind={b.kind} title={b.title} body={b.body} solution={b.solution} />;
    case 'widget':
      return <Widget name={b.name} props={b.props} />;
  }
}

function Box({ kind, title, body, solution }: { kind: BoxKind; title: string; body: Block[]; solution?: Block[] }) {
  const [open, setOpen] = useState(false);
  const meta = BOX_META[kind];
  return (
    <div className={`box box-${kind} reveal`}>
      <div className="box-head">
        <span className="box-icon" aria-hidden>
          {meta.icon}
        </span>
        <span className="box-label">{meta.label}</span>
        {title && (
          <span className="box-title">
            <RichText text={title} />
          </span>
        )}
      </div>
      <div className="box-body">
        <LessonBlocks blocks={body} />
        {solution && (
          <>
            <button className={`btn btn-soft solution-toggle ${open ? 'open' : ''}`} onClick={() => setOpen(!open)} aria-expanded={open}>
              {open ? 'Ascunde rezolvarea' : 'Vezi rezolvarea'}
              <span className="chev" aria-hidden>
                ▾
              </span>
            </button>
            <div className={`solution ${open ? 'open' : ''}`}>
              <div className="solution-inner">
                <LessonBlocks blocks={solution} />
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
