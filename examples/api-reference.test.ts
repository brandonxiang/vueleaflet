import { describe, expect, it } from 'vitest';
import * as library from '../src';
import {
  gridLayerEvents,
  layerEvents,
  mapEvents,
  markerEvents,
} from '../src/utils/events';
import { sections } from './api-reference';
import { extensionApi } from './api-extensions';

const entries = sections.flatMap((section) => section.components);

describe('website component reference', () => {
  it('documents every exported wrapper and its prop requiredness', () => {
    const wrappers = Object.entries(library).filter(
      ([name, value]) => /^L[A-Z]/.test(name) && typeof value === 'object'
    );
    expect(entries.flatMap((entry) => entry.names).sort()).toEqual(
      wrappers.map(([name]) => name).sort()
    );

    for (const [name, component] of wrappers) {
      const entry = entries.find(({ names }) => names.includes(name));
      const props = (
        component as unknown as {
          props: Record<string, { required?: boolean }>;
        }
      ).props;
      const documented = Object.fromEntries(
        entry?.props?.map(([key, , required]) => [key, required]) ?? []
      );
      const implemented = Object.fromEntries(
        Object.entries(props).map(([key, options]) => [
          key,
          options.required === true,
        ])
      );
      expect(documented, name).toEqual(implemented);
    }
  });

  it('lists the Vue event sets from the Leaflet listener allowlists', () => {
    const events = (name: string) =>
      entries.find(({ names }) => names.includes(name))?.events;
    expect(events('LMap')).toEqual([
      ...mapEvents,
      'update:center',
      'update:zoom',
    ]);
    expect(events('LMarker')).toEqual(markerEvents);
    expect(events('LTileLayer')).toEqual(layerEvents);
    expect(events('LGridLayer')).toEqual(gridLayerEvents);
    expect(events('LNativeLayer')).toEqual(layerEvents);
    expect(events('LFeatureGroup')).toBeUndefined();
    expect(events('LPopup')).toBeUndefined();
  });

  it('lists the non-component runtime exports in the extension guide', () => {
    const names = new Set(entries.flatMap((entry) => entry.names));
    const signatures = extensionApi.map(({ signature }) => signature).join(' ');
    for (const name of Object.keys(library)) {
      if (!names.has(name)) expect(signatures).toContain(name);
    }
  });
});
