import type {
  Circle,
  CircleMarker,
  CircleOptions,
  Marker,
  MarkerOptions,
  Path,
  PathOptions,
  TileLayer,
  TileLayerOptions,
} from 'leaflet';

export const updatePathOptions = <TLayer extends Path>(
  layer: TLayer | null,
  options?: PathOptions
) => {
  if (layer && options) {
    layer.setStyle(options);
  }
};

export const updateCircleOptions = (
  layer: Circle | CircleMarker | null,
  options?: CircleOptions
) => {
  updatePathOptions(layer, options);

  if (layer && options?.radius !== undefined && 'setRadius' in layer) {
    layer.setRadius(options.radius);
  }
};

export const updateMarkerOptions = (
  marker: Marker | null,
  options?: MarkerOptions
) => {
  if (!marker || !options) return;

  if (options.icon && options.icon !== marker.options?.icon) {
    marker.setIcon(options.icon);
  }

  if (
    options.rotation !== undefined &&
    options.rotation !== marker.getRotation()
  ) {
    marker.setRotation(options.rotation);
  }

  if (options.opacity !== undefined) {
    marker.setOpacity(options.opacity);
  }

  if (options.zIndexOffset !== undefined) {
    marker.setZIndexOffset(options.zIndexOffset);
  }

  if (options.draggable !== undefined && marker.dragging) {
    if (options.draggable) {
      marker.dragging.enable();
    } else {
      marker.dragging.disable();
    }
  }
};

export const updateTileLayerOptions = (
  tileLayer: TileLayer | null,
  options?: TileLayerOptions
) => {
  if (!tileLayer || !options) return;

  if (options.opacity !== undefined) {
    tileLayer.setOpacity(options.opacity);
  }

  if (options.zIndex !== undefined) {
    tileLayer.setZIndex(options.zIndex);
  }
};
