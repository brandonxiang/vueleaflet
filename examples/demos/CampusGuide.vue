<script setup lang="ts">
import {
  type LatLngTuple,
  type LeafletEvent,
  type MapOptions,
  Rectangle,
  LayerGroup,
  type LeafletMap,
} from 'leaflet';
import { LControlLayers, LMap, LPolygon, LTileLayer } from '../../src';
import 'leaflet/dist/leaflet.css';

const mapOptions: MapOptions = {
  center: [51.7585, -1.2605],
  zoom: 16,
  scrollWheelZoom: false,
};
const attribution =
  '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
const boundary: LatLngTuple[] = [
  [51.75914, -1.26275],
  [51.7592, -1.25857],
  [51.75746, -1.25842],
  [51.75738, -1.26258],
];

function building(
  name: string,
  use: string,
  [lat, lng]: LatLngTuple,
  color: string
) {
  const content = document.createElement('div');
  const title = document.createElement('strong');
  title.textContent = name;
  content.append(title, document.createElement('br'), use);
  return new Rectangle(
    [
      [lat - 0.00018, lng - 0.0003],
      [lat + 0.00018, lng + 0.0003],
    ],
    { color, weight: 2, fillOpacity: 0.45 }
  ).bindPopup(content);
}

// The Vue layer control accepts ordinary Leaflet layers and layer groups.
const teaching = new LayerGroup([
  building(
    'Alder Hall',
    'Teaching · lecture rooms',
    [51.7587, -1.2618],
    '#175f46'
  ),
  building(
    'Fern Studio',
    'Teaching · design workshops',
    [51.75805, -1.26065],
    '#175f46'
  ),
]);
const dining = new LayerGroup([
  building(
    'Orchard Café',
    'Dining · coffee and snacks',
    [51.75853, -1.26005],
    '#98500f'
  ),
  building(
    'Common Table',
    'Dining · food hall',
    [51.75783, -1.26156],
    '#98500f'
  ),
]);
const parking = new LayerGroup([
  building(
    'North Lot',
    'Parking · visitor bays',
    [51.75892, -1.2593],
    '#4e4aa2'
  ),
  building(
    'South Lot',
    'Parking · accessible bays',
    [51.75772, -1.25925],
    '#4e4aa2'
  ),
]);
const overlays = { Teaching: teaching, Dining: dining, Parking: parking };
let initialized = false;

function addDefaultLayers(event: LeafletEvent) {
  if (initialized) return;
  initialized = true; // Adding each group will fire another layeradd event.
  const map = event.target as LeafletMap;
  map.addLayer(teaching).addLayer(dining);
}
</script>

<template>
  <LMap
    id="campus-example"
    :options="mapOptions"
    style="height: 350px"
    role="region"
    aria-label="Fictional campus map with a layer switcher"
    @layeradd="addDefaultLayers"
  >
    <LTileLayer
      url-template="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      :options="{ attribution }"
    />
    <LPolygon
      :latlngs="boundary"
      :options="{
        color: '#253b32',
        weight: 2,
        dashArray: '5 7',
        fill: false,
        interactive: false,
      }"
    />
    <LControlLayers :overlays="overlays" :options="{ collapsed: false }" />
  </LMap>
  <div class="demo-controls">
    <p>
      Use the map’s checkboxes to show or hide teaching, dining, and parking.
      Click a footprint to see what it represents.
    </p>
    <ul class="component-tags" aria-label="Layer colors">
      <li>Green · Teaching</li>
      <li>Amber · Dining</li>
      <li>Purple · Parking</li>
    </ul>
    <small>This sample campus and its buildings are fictional.</small>
  </div>
</template>
