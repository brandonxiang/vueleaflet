import { LatLngBounds, type LatLngBoundsExpression } from 'leaflet';

export const toLatLngBounds = (bounds: LatLngBoundsExpression): LatLngBounds =>
  new LatLngBounds(bounds);
