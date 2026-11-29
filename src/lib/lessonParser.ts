// Parser minimal pentru fișierele de teorie (.md cu câteva extensii):
//   ## Titlu secțiune     ### Subtitlu
//   :::def Titlu ... :::   (def | prop | rule | example | note | tip | fun)
//   în :::example, linia "???" separă enunțul de rezolvare
//   ::widget nume {"json":"opțional"}
//   $$ formulă $$         $inline$  **bold**
//   - listă   1. listă numerotată   | tabel |

export type BoxKind = 'def' | 'prop' | 'rule' | 'example' | 'note' | 'tip' | 'fun';

export type Block =
  | { t: 'h2'; text: string; id: string }
  | { t: 'h3'; text: string }
  | { t: 'p'; text: string }
  | { t: 'ul'; items: string[] }
  | { t: 'ol'; items: string[] }
  | { t: 'math'; tex: string }
  | { t: 'table'; head: string[]; rows: string[][] }
  | { t: 'box'; kind: BoxKind; title: string; body: Block[]; solution?: Block[] }
  | { t: 'widget'; name: string; props: Record<string, unknown> };

export type ParsedLesson = { meta: Record<string, string>; blocks: Block[] };

export const slug = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

const BOX_KINDS = ['def', 'prop', 'rule', 'example', 'note', 'tip', 'fun'];

export function parseLesson(src: string): ParsedLesson {
  const meta: Record<string, string> = {};
  let text = src.replace(/\r\n/g, '\n');
  const fm = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (fm) {
    for (const line of fm[1].split('\n')) {
      const i = line.indexOf(':');
      if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
    }
    text = text.slice(fm[0].length);
  }
  return { meta, blocks: parseBlocks(text.split('\n')) };
}

function parseBlocks(lines: string[]): Block[] {
  const out: Block[] = [];
  let i = 0;
  let para: string[] = [];
  const flush = () => {
    if (para.length) out.push({ t: 'p', text: para.join(' ') });
    para = [];
  };
  while (i < lines.length) {
    const line = lines[i];
    const tr = line.trim();
    if (!tr) { flush(); i++; continue; }

    const box = tr.match(/^:::(\w+)\s*(.*)$/);
    if (box && BOX_KINDS.includes(box[1])) {
      flush();
      // caută ":::" de închidere, ținând cont de imbricare
      let depth = 1;
      const inner: string[] = [];
      i++;
      while (i < lines.length) {
        const l = lines[i].trim();
        if (/^:::\w+/.test(l)) depth++;
        else if (l === ':::') { depth--; if (depth === 0) break; }
        inner.push(lines[i]);
        i++;
      }
      i++;
      const sep = inner.findIndex((l) => l.trim() === '???');
      const body = sep >= 0 ? inner.slice(0, sep) : inner;
      const sol = sep >= 0 ? inner.slice(sep + 1) : undefined;
      out.push({ t: 'box', kind: box[1] as BoxKind, title: box[2], body: parseBlocks(body), solution: sol ? parseBlocks(sol) : undefined });
      continue;
    }
    const w = tr.match(/^::widget\s+([\w-]+)\s*(\{.*\})?\s*$/);
    if (w) {
      flush();
      out.push({ t: 'widget', name: w[1], props: w[2] ? JSON.parse(w[2]) : {} });
      i++;
      continue;
    }
    if (tr.startsWith('$$')) {
      flush();
      let tex = tr.slice(2);
      if (tex.endsWith('$$') && tex.length >= 2) {
        tex = tex.slice(0, -2);
        i++;
      } else {
        i++;
        while (i < lines.length && !lines[i].trim().endsWith('$$')) { tex += '\n' + lines[i]; i++; }
        if (i < lines.length) tex += '\n' + lines[i].trim().slice(0, -2);
        i++;
      }
      out.push({ t: 'math', tex: tex.trim() });
      continue;
    }
    const h = tr.match(/^(#{2,3})\s+(.*)$/);
    if (h) {
      flush();
      if (h[1] === '##') out.push({ t: 'h2', text: h[2], id: slug(h[2]) });
      else out.push({ t: 'h3', text: h[2] });
      i++;
      continue;
    }
    if (/^[-*]\s+/.test(tr) || /^\d+\.\s+/.test(tr)) {
      flush();
      const ordered = /^\d+\./.test(tr);
      const items: string[] = [];
      while (i < lines.length) {
        const l = lines[i].trim();
        const m = ordered ? l.match(/^\d+\.\s+(.*)$/) : l.match(/^[-*]\s+(.*)$/);
        if (m) items.push(m[1]);
        else if (l && items.length && /^\s{2,}/.test(lines[i])) items[items.length - 1] += ' ' + l;
        else break;
        i++;
      }
      out.push(ordered ? { t: 'ol', items } : { t: 'ul', items });
      continue;
    }
    if (tr.startsWith('|')) {
      flush();
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        const cells = lines[i].trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
        if (!cells.every((c) => /^:?-{2,}:?$/.test(c))) rows.push(cells);
        i++;
      }
      out.push({ t: 'table', head: rows[0] ?? [], rows: rows.slice(1) });
      continue;
    }
    para.push(tr);
    i++;
  }
  flush();
  return out;
}
