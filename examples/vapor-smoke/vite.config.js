import { fileURLToPath } from 'node:url';
import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [vue()],
  resolve: {
    // Use the same Vue and Leaflet instances as the app when loading the externalized bundle.
    dedupe: ['vue', 'leaflet'],
    alias: {
      vueleaflet:
        process.env.VUELEAFLET_BUNDLE ??
        fileURLToPath(new URL('../../dist/vueleaflet.es.js', import.meta.url)),
    },
  },
});
