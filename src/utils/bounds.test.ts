import L from 'leaflet';
import { describe, expect, it } from 'vite-plus/test';
import { toLatLngBounds } from './bounds';

describe('toLatLngBounds', () => {
  it('preserves the identity of an existing Leaflet bounds instance', () => {
    const bounds = L.latLngBounds([48, 2], [52, 5]);

    expect(toLatLngBounds(bounds)).toBe(bounds);
  });

  it('normalizes corners supplied in reverse order', () => {
    const bounds = toLatLngBounds([
      [52, 5],
      [48, 2],
    ]);

    expect(bounds.getSouthWest()).toEqual(L.latLng(48, 2));
    expect(bounds.getNorthEast()).toEqual(L.latLng(52, 5));
  });
});
