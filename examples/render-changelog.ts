import { Marked } from 'marked';

// Release notes come from the repository, not user input. Render raw HTML as
// text so Markdown remains the only supported way to author the website notes.
const changelog = new Marked({
  renderer: {
    html({ text }) {
      return text
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;');
    },
    heading({ depth, text, tokens }) {
      const version = /^(\d+\.\d+\.\d+(?:-[\w.-]+)?)\s/.exec(text)?.[1];
      const id =
        depth !== 2
          ? ''
          : version
            ? `v${version}`
            : /^(Unreleased|未发布)$/.test(text)
              ? 'unreleased'
              : '';
      const content = this.parser.parseInline(tokens);
      return `<h${depth}${id ? ` id="${id}"` : ''}>${content}</h${depth}>\n`;
    },
  },
});

export function renderChangelog(markdown: string) {
  return changelog.parse(markdown, { async: false });
}
