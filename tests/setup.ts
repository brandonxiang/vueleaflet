import { vi } from 'vite-plus/test';

// jsdom has no layout engine or ResizeObserver. Leaflet 2 uses it for map sizing.
vi.stubGlobal(
  'ResizeObserver',
  class {
    observe() {}
    disconnect() {}
  }
);

vi.stubGlobal('matchMedia', () => ({ matches: false }));
