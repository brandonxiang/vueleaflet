import core from 'highlight.js/lib/core';
import bash from 'highlight.js/lib/languages/bash';
import css from 'highlight.js/lib/languages/css';
import typescript from 'highlight.js/lib/languages/typescript';
import xml from 'highlight.js/lib/languages/xml';

export type CodeLanguage = 'vue' | 'bash';
const highlighter = core.newInstance();

highlighter.registerLanguage('typescript', typescript);
highlighter.registerLanguage('css', css);
highlighter.registerLanguage('vue', (hljs) => {
  const grammar = xml(hljs);
  // The XML grammar embeds JavaScript. The TypeScript grammar also handles
  // plain JavaScript, so the same rule works for either kind of Vue script.
  for (const mode of grammar.contains ?? []) {
    if (typeof mode !== 'string' && mode.starts?.subLanguage === 'javascript') {
      mode.starts.subLanguage = 'typescript';
    }
  }
  return grammar;
});
highlighter.registerLanguage('bash', (hljs) => {
  const grammar = bash(hljs);
  // Bash recognizes builtins, but npm is an external command.
  grammar.contains?.unshift({ scope: 'built_in', match: /^\s*npm(?=\s)/m });
  return grammar;
});

export function highlightCode(source: string, language: CodeLanguage) {
  return highlighter.highlight(source, { language }).value;
}
