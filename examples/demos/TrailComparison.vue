<script setup lang="ts">
import { type LatLngTuple, type MapOptions, LatLng } from 'leaflet';
import { ref } from 'vue';
import {
  LControlScale,
  LMap,
  LMarker,
  LPolyline,
  LTileLayer,
  LTooltip,
} from '../../src';
import 'leaflet/dist/leaflet.css';

const mapOptions: MapOptions = {
  center: [54.579, -3.131],
  zoom: 12,
  scrollWheelZoom: false,
};
const attribution =
  '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
const shore: LatLngTuple[] = [
  [54.5961, -3.1388],
  [54.5934, -3.1358],
  [54.5892, -3.1332],
  [54.5852, -3.1305],
  [54.5814, -3.1307],
  [54.5772, -3.1325],
];
const extension: LatLngTuple[] = [
  ...shore,
  [54.5734, -3.1303],
  [54.5691, -3.1263],
  [54.5659, -3.1227],
  [54.5629, -3.1162],
];
type Route = {
  id: string;
  name: string;
  color: string;
  points: LatLngTuple[];
  stops: { label: string; index: number }[];
};
const routes: Route[] = [
  {
    id: 'shore',
    name: 'Lakeside walk',
    color: '#176447',
    points: shore,
    stops: [
      { label: 'Start · Keswick', index: 0 },
      { label: 'Finish · Lakeside viewpoint', index: shore.length - 1 },
    ],
  },
  {
    id: 'woodland',
    name: 'Woodland extension',
    color: '#5144a0',
    points: extension,
    stops: [
      { label: 'Start · Keswick', index: 0 },
      { label: 'Waypoint · Lakeside viewpoint', index: shore.length - 1 },
      { label: 'Finish · Woodland viewpoint', index: extension.length - 1 },
    ],
  },
];
const route = ref(routes[0]);

function distance(points: LatLngTuple[]) {
  const meters = points
    .slice(1)
    .reduce(
      (total, point, index) =>
        total + new LatLng(points[index]).distanceTo(new LatLng(point)),
      0
    );
  return `${(meters / 1000).toFixed(1)} km`;
}
</script>

<template>
  <LMap
    id="trails-example"
    :options="mapOptions"
    style="height: 350px"
    role="region"
    aria-label="Compare two example trails near Derwentwater"
  >
    <LTileLayer
      url-template="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      :options="{ attribution }"
    />
    <LPolyline
      :latlngs="route.points"
      :options="{ color: route.color, weight: 5 }"
    />
    <LMarker
      v-for="stop in route.stops"
      :id="`${route.id}-${stop.index}`"
      :key="`${route.id}-${stop.index}`"
      :position="route.points[stop.index]"
      :options="{ title: stop.label, alt: stop.label }"
    >
      <LTooltip :options="{ content: stop.label, direction: 'top' }" />
    </LMarker>
    <LControlScale :options="{ imperial: false }" />
  </LMap>
  <div class="demo-controls">
    <div class="demo-buttons" role="group" aria-label="Compare routes">
      <button
        v-for="item in routes"
        :key="item.id"
        type="button"
        :aria-pressed="item.id === route.id"
        @click="route = item"
      >
        {{ item.name }} · {{ distance(item.points) }}
      </button>
    </div>
    <p aria-live="polite">
      <strong>{{ route.name }}</strong> · {{ distance(route.points) }} ·
      {{ route.stops.length }} marked stops
    </p>
    <small
      >Hover or focus a pin to view its label. Distances follow the sample
      lines; these are not navigation routes.</small
    >
  </div>
</template>
