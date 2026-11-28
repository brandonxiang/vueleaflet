import { describe, expect, it, vi } from 'vite-plus/test';
import {
  type GeoJSON as LeafletGeoJSON,
  type Layer,
  GeoJSON,
  LatLng,
  Marker,
} from 'leaflet';
import { createTrackedGeoJsonOptions, syncGeoJsonFeatures } from './geojson';

const createFeature = (id: string) => ({
  type: 'Feature' as const,
  id,
  properties: {},
  geometry: {
    type: 'Point' as const,
    coordinates: [0, 0],
  },
});

describe('geojson feature sync', () => {
  it('tracks feature layers through onEachFeature', () => {
    const featureLayers = new Map<string | number, Layer>();
    const layer = {} as Layer;
    const onEachFeature = vi.fn();
    const options = createTrackedGeoJsonOptions(
      featureLayers,
      'id',
      onEachFeature
    );
    const feature = createFeature('a');

    options.onEachFeature(feature, layer);

    expect(featureLayers.get('a')).toBe(layer);
    expect(onEachFeature).toHaveBeenCalledWith(feature, layer);
  });

  it('adds and removes FeatureCollection members by id', () => {
    const oldLayer = {} as Layer;
    const featureLayers = new Map<string | number, Layer>([['old', oldLayer]]);
    const layer = {
      clearLayers: vi.fn(),
      addData: vi.fn(),
      removeLayer: vi.fn(),
    } as unknown as LeafletGeoJSON;
    const geojson = {
      type: 'FeatureCollection' as const,
      features: [createFeature('next')],
    };

    syncGeoJsonFeatures(layer, geojson, featureLayers, 'id');

    expect(layer.removeLayer).toHaveBeenCalledWith(oldLayer);
    expect(layer.addData).toHaveBeenCalledWith(geojson.features[0]);
    expect(layer.clearLayers).not.toHaveBeenCalled();
  });

  it('replaces a feature with the same numeric property id and tracks the new layer', () => {
    const featureLayers = new Map<string | number, Layer>();
    const original = {
      ...createFeature('unused'),
      id: undefined,
      properties: { key: 0 },
    };
    const layer = new GeoJSON(
      original,
      createTrackedGeoJsonOptions(featureLayers, 'key')
    );
    const previous = featureLayers.get(0);
    expect(previous).toBeDefined();

    const moved = {
      ...original,
      geometry: { type: 'Point' as const, coordinates: [5, 48] },
    };
    syncGeoJsonFeatures(
      layer,
      { type: 'FeatureCollection', features: [moved] },
      featureLayers,
      'key'
    );

    const current = featureLayers.get(0);
    expect(current).toBeInstanceOf(Marker);
    expect(current).not.toBe(previous);
    expect(layer.getLayers()).toEqual([current]);
    expect((current as Marker).getLatLng()).toEqual(new LatLng(48, 5));
  });

  it('falls back to full refresh when feature ids are missing', () => {
    const featureLayers = new Map<string | number, Layer>();
    const layer = {
      clearLayers: vi.fn(),
      addData: vi.fn(),
      removeLayer: vi.fn(),
    } as unknown as LeafletGeoJSON;
    const geojson = {
      type: 'FeatureCollection' as const,
      features: [
        {
          type: 'Feature' as const,
          properties: {},
          geometry: {
            type: 'Point' as const,
            coordinates: [0, 0],
          },
        },
      ],
    };

    syncGeoJsonFeatures(layer, geojson, featureLayers, 'id');

    expect(layer.clearLayers).toHaveBeenCalled();
    expect(layer.addData).toHaveBeenCalledWith(geojson);
  });
});
