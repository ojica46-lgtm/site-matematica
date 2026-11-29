import { GENERATORS } from '../src/exercises';
import { makeRng } from '../src/lib/rng';
const only = process.argv[2];
for (const [id, g] of Object.entries(GENERATORS)) {
  if (only && !id.includes(only)) continue;
  for (const d of [1, 2, 3] as const) for (const s of [11, 222, 3333]) {
    const e = g(d, makeRng(s * 31 + d));
    const a = e.answer;
    const ans = a.kind === 'choice' ? `[${a.options.join(' | ')}] => ${a.options[a.correct]}` : a.kind === 'text' ? a.accepted[0] : a.fields.map((f) => `${f.label ?? ''}=${f.value.n}/${f.value.d}`).join(', ');
    console.log(`${id} d${d}: ${e.prompt} ${e.display ?? ''}\n    ANS: ${ans}\n    SOL: ${e.solution.join(' / ')}`);
  }
}
