import katex from 'katex';
import { memo, useMemo } from 'react';

/** În formule, virgula zecimală (2,5) trebuie scrisă {,} ca să nu apară spațiu după ea. */
export const fixDecimalComma = (tex: string) => tex.replace(/(\d),(?=\d|\()/g, '$1{,}');

export const Math = memo(function Math({ tex, display = false }: { tex: string; display?: boolean }) {
  const html = useMemo(
    () =>
      katex.renderToString(fixDecimalComma(tex), {
        displayMode: display,
        throwOnError: false,
        strict: false,
        trust: false,
      }),
    [tex, display],
  );
  return <span className={display ? 'math-display' : 'math-inline'} dangerouslySetInnerHTML={{ __html: html }} />;
});
