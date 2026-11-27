import { fileURLToPath } from 'node:url';
import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [vue()],
  resolve: {
    // The library bundle externalizes Vue. Use the fixture's RC runtime, not the repo's Vue 3.5.
    dedupe: ['vue', 'leaflet'],
    alias: {
      vueleaflet:
        process.env.VUELEAFLET_BUNDLE ??
        fileURLToPath(new URL('../../dist/vueleaflet.es.js', import.meta.url)),
    },
  },
});
