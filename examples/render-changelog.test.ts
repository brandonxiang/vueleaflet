import { describe, expect, it } from 'vitest';
import english from '../CHANGELOG.md?raw';
import chinese from '../docs/changelog.zh-CN.md?raw';
import { renderChangelog } from './render-changelog';

function render(markdown: string) {
  const notes = document.createElement('article');
  notes.innerHTML = renderChangelog(markdown);
  return notes;
}

describe('website changelog', () => {
  it('keeps release links stable across languages', () => {
    const headings = (notes: HTMLElement) =>
      [...notes.querySelectorAll('h2')].map((heading) => heading.id);
    const en = render(english);
    const zh = render(chinese);

    expect(en.querySelector('h1')?.textContent).toBe('Changelog');
    expect(zh.querySelector('h1')?.textContent).toBe('更新日志');
    expect(headings(zh)).toEqual(headings(en));
    expect(headings(en)).toContain('unreleased');
    expect(headings(en)).toContain('v4.0.0-beta.2');
    expect(headings(en)).toContain('v4.0.0-beta.1');
    expect(headings(en)).toContain('v3.0.3');
  });

  it('does not insert raw HTML from Markdown', () => {
    const notes = render('## 1.2.3 — 2026-01-01\n\n<img src="x">');
    expect(notes.querySelector('img')).toBeNull();
    expect(notes.textContent).toContain('<img src="x">');
  });
});
