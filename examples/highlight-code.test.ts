import { describe, expect, it } from 'vitest';
import { highlightCode } from './highlight-code';

function render(source: string, language: 'vue' | 'bash') {
  const code = document.createElement('code');
  code.innerHTML = highlightCode(source, language);
  expect(code.textContent).toBe(source);
  return code;
}

describe('website syntax highlighting', () => {
  it('highlights Vue tags, TypeScript, and CSS without changing the source', () => {
    const code = render(
      `<script setup lang="ts">\nconst zoom: number = 13;\n</script>\n<template><LMap :zoom="zoom" /></template>\n<style>.map { height: 300px; }</style>`,
      'vue'
    );
    expect(code.querySelector('.hljs-keyword')?.textContent).toBe('const');
    expect(code.querySelector('.hljs-number')?.textContent).toBe('13');
    expect(
      [...code.querySelectorAll('.hljs-attr')].map((attr) => attr.textContent)
    ).toContain(':zoom');
    expect(code.querySelector('.hljs-selector-class')?.textContent).toBe(
      '.map'
    );
    expect(code.querySelector('script, template, style')).toBeNull();
  });

  it('renders markup in examples as text rather than as real elements', () => {
    const source =
      '<template><img src="x" alt="<b>example</b> & text" /></template>';
    const code = render(source, 'vue');
    expect(code.querySelector('img, b')).toBeNull();
    expect(code.querySelectorAll('.hljs-tag').length).toBeGreaterThan(0);
  });

  it('highlights npm in installation commands', () => {
    const code = render('npm install vueleaflet@3.0.3 vue@3 leaflet@1', 'bash');
    expect(code.querySelector('.hljs-built_in')?.textContent).toBe('npm');
  });
});
