import { describe, expect, it } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import katex from 'katex';
import { parseLesson, type Block } from '../src/lib/lessonParser';
import { LEVELS } from '../src/data/curriculum';
import { contentFolder } from '../src/lib/content';
import { fixDecimalComma } from '../src/components/Math';

const WIDGETS = ['rotunjire', 'impartire', 'puteri', 'baza2', 'divizibilitate', 'ciur', 'fractie', 'echivalente', 'zecimal', 'procente', 'unghi', 'simetric', 'dreptunghi', 'axe', 'unitati', 'drepte', 'grafic'];

const texts = (blocks: Block[]): string[] =>
  blocks.flatMap((b) => {
    switch (b.t) {
      case 'h2': case 'h3': case 'p': return [b.text];
      case 'ul': case 'ol': return b.items;
      case 'table': return [...b.head, ...b.rows.flat()];
      case 'box': return [b.title, ...texts(b.body), ...(b.solution ? texts(b.solution) : [])];
      default: return [];
    }
  });
const maths = (blocks: Block[]): string[] =>
  blocks.flatMap((b) => (b.t === 'math' ? [b.tex] : b.t === 'box' ? [...maths(b.body), ...(b.solution ? maths(b.solution) : [])] : []));
const widgets = (blocks: Block[]): string[] =>
  blocks.flatMap((b) => (b.t === 'widget' ? [b.name] : b.t === 'box' ? widgets(b.body) : []));

for (const lv of LEVELS)
describe(`teoria ${lv.grade} ${lv.profile}`, () => {
  for (const ch of lv.chapters)
    for (const l of ch.lessons) {
      it(l.id, () => {
        const path = `src/content/${l.src ?? `${contentFolder(lv.grade, lv.profile)}/${l.id}`}.md`;
        expect(existsSync(path), `lipsește ${path}`).toBe(true);
        const p = parseLesson(readFileSync(path, 'utf8'));
        expect(p.meta.summary, 'lipsește summary').toBeTruthy();
        const all = texts(p.blocks);
        for (const t of all) {
          const dollars = (t.match(/\$/g) ?? []).length;
          expect(dollars % 2, `$ neîmperecheat în: ${t}`).toBe(0);
          for (const m of t.matchAll(/\$([^$]+)\$/g)) katex.renderToString(fixDecimalComma(m[1]), { throwOnError: true, strict: false });
          expect(t).not.toMatch(/:::|\?\?\?/);
          expect(t.replace(/\$[^$]*\$/g, ''), `backslash în afara formulelor: ${t}`).not.toMatch(/\\/);
        }
        for (const m of maths(p.blocks)) katex.renderToString(fixDecimalComma(m), { throwOnError: true, strict: false, displayMode: true });
        for (const w of widgets(p.blocks)) expect(WIDGETS).toContain(w);
      });
    }
});
