import { defineConfig } from 'vite-plus';
import vue from '@vitejs/plugin-vue';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = fileURLToPath(new URL('.', import.meta.url));

// https://vitejs.dev/config/
export default defineConfig({
  test: {
    // Vitest v4 compatibility: preserve mock call history.
    // Remove after tests no longer rely on calls from setup or earlier tests.
    // https://viteplus.dev/guide/vitest-v5#remove-unneeded-compatibility-settings
    // https://vitest.dev/guide/migration/#clearmocks-is-enabled-by-default
    clearMocks: false,
  },
  resolve: {
    // Prefer the website's runtime over any standalone Vapor fixture install.
    dedupe: ['vue', 'leaflet'],
    alias: { vueleaflet: resolve(rootDir, 'src/index.ts') },
  },
  build: {
    outDir: 'build',
    rollupOptions: {
      input: {
        main: resolve(rootDir, 'index.html'),
        docs: resolve(rootDir, 'docs/index.html'),
        changelog: resolve(rootDir, 'changelog/index.html'),
        vapor: resolve(rootDir, 'vapor/index.html'),
      },
    },
  },
  plugins: [vue()],
});
