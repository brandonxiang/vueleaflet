<script setup lang="ts">
import {
  EPSG3857,
  Point,
  WMSTileLayer,
  type LeafletEvent,
  type MapOptions,
} from 'leaflet';
import { computed, ref, shallowRef, watch } from 'vue';
import { LMap, LRectangle, LTileLayerWMS } from '../../src';
import 'leaflet/dist/leaflet.css';

const modes = [
  { label: 'Send a style', value: 'named', param: 'contours' },
  { label: 'Clear with null', value: 'null', param: null },
  { label: 'Clear with undefined', value: 'undefined', param: undefined },
] as const;
const mode = ref<(typeof modes)[number]['value']>('named');
const layer = shallowRef<WMSTileLayer>();
const tileX = 15;
const tileY = 11;
const tileZoom = 5;
const tile = Object.assign(new Point(tileX, tileY), { z: tileZoom });
const size = 256;
const northwest = new Point(tile.x * size, tile.y * size);
const southeast = northwest.add([size, size]);
const footprint = [
  EPSG3857.pointToLatLng(northwest, tile.z),
  EPSG3857.pointToLatLng(southeast, tile.z),
];
const mapOptions: MapOptions = {
  center: EPSG3857.pointToLatLng(northwest.add([size / 2, size / 2]), tile.z),
  zoom: tile.z,
  zoomControl: false,
  scrollWheelZoom: false,
  doubleClickZoom: false,
  boxZoom: false,
  pinchZoom: false,
  dragging: false,
  keyboard: false,
  attributionControl: false,
};
const options = computed(() => ({
  layers: 'demo_elevation',
  styles: modes.find((item) => item.value === mode.value)?.param,
  format: 'image/png',
  transparent: true,
  // Exclude the visible area so that Leaflet never sends imagery requests.
  bounds: [
    [-70, -170],
    [-65, -165],
  ] as [number, number][],
  noWrap: true,
}));
const url = ref('');
const stylesSent = computed(() =>
  url.value ? new URL(url.value).searchParams.get('styles') : null
);

function captureLayer({ target }: LeafletEvent) {
  if (target instanceof WMSTileLayer) layer.value = target;
}

// The Vue wrapper updates setParams before this post-render URL read.
watch(
  [layer, mode],
  () => {
    url.value = layer.value?.getTileUrl(tile) ?? '';
  },
  { flush: 'post' }
);
</script>

<template>
  <LMap
    id="wms-preview-example"
    :options="mapOptions"
    style="height: 300px; background: #e7eff1"
    role="region"
    aria-label="Map preview of one Web Mercator tile footprint"
  >
    <LRectangle
      :lat-lng-bounds="footprint"
      :options="{
        color: '#176447',
        weight: 2,
        dashArray: '6 4',
        fillOpacity: 0.12,
        interactive: false,
      }"
    />
    <LTileLayerWMS
      base-url="https://example.invalid/wms"
      :options="options"
      @add="captureLayer"
    />
  </LMap>
  <div class="demo-controls">
    <div
      class="demo-buttons"
      role="group"
      aria-label="Choose the WMS styles parameter"
    >
      <button
        v-for="item in modes"
        :key="item.value"
        type="button"
        :aria-pressed="mode === item.value"
        @click="mode = item.value"
      >
        {{ item.label }}
      </button>
    </div>
    <output aria-live="polite">{{
      stylesSent ? `styles=${stylesSent}` : 'styles omitted'
    }}</output>
    <label class="demo-export">
      Generated GetMap URL
      <textarea rows="3" readonly :value="url" spellcheck="false"></textarea>
    </label>
    <small
      >The square marks tile {{ tileZoom }}/{{ tileX }}/{{ tileY }}. Leaflet
      generates the URL and bounding box locally; no WMS server is
      contacted.</small
    >
  </div>
</template>
