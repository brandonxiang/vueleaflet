<script setup lang="ts">
import type { LatLngTuple, MapOptions, TooltipOptions } from 'leaflet';
import { computed, ref } from 'vue';
import {
  LControlFullscreen,
  LMap,
  LMarker,
  LPopup,
  LTileLayer,
  LTooltip,
} from '../../src';
import 'leaflet/dist/leaflet.css';

const stops: {
  id: string;
  name: string;
  point: LatLngTuple;
  walk: number;
  bike: number;
}[] = [
  {
    id: 'park',
    name: 'Jardin du Luxembourg',
    point: [48.8469, 2.3372],
    walk: 15,
    bike: 6,
  },
  {
    id: 'museum',
    name: 'Musée d’Orsay',
    point: [48.86, 2.3266],
    walk: 22,
    bike: 9,
  },
  {
    id: 'square',
    name: 'Place des Vosges',
    point: [48.8556, 2.3655],
    walk: 28,
    bike: 11,
  },
];
const overview: LatLngTuple = [48.855, 2.346];
const center = ref<LatLngTuple>([...overview]);
const zoom = ref(13);
const mode = ref<'walk' | 'bike'>('walk');
const modeLabel = computed(() =>
  mode.value === 'walk' ? 'Walking' : 'Cycling'
);
const translations: Record<string, string> = {
  'Enter fullscreen': 'Passer en plein écran',
  'Exit fullscreen': 'Quitter le plein écran',
};
const minZoom = 11;
const maxZoom = 17;
const mapOptions: MapOptions = {
  minZoom,
  maxZoom,
  scrollWheelZoom: false,
  translate: (text) => translations[text],
};
const popupOptions = { autoPan: false };
const tooltipOptions: TooltipOptions = { direction: 'top', offset: [0, -10] };
const tileOptions = {
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
};

function focus(point: LatLngTuple = overview, level = 13) {
  center.value = [...point];
  zoom.value = level;
}
</script>

<template>
  <div class="demo-toolbar">
    <button class="demo-button" type="button" @click="focus()">
      City overview
    </button>
    <button
      v-for="stop in stops"
      :key="stop.id"
      class="demo-button"
      type="button"
      @click="focus(stop.point, 15)"
    >
      {{ stop.name }}
    </button>
  </div>
  <LMap
    id="view-sync-example"
    v-model:center="center"
    v-model:zoom="zoom"
    :options="mapOptions"
    style="height: 350px"
    role="region"
    aria-label="Interactive map of Paris landmarks"
  >
    <LControlFullscreen />
    <LTileLayer
      url-template="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      :options="tileOptions"
    />
    <LMarker
      v-for="stop in stops"
      :id="`view-sync-${stop.id}`"
      :key="stop.id"
      :position="stop.point"
      :options="{ alt: stop.name }"
    >
      <LTooltip :options="tooltipOptions">
        {{ stop.name }} · {{ stop[mode] }} min
      </LTooltip>
      <LPopup :options="popupOptions">
        <strong>{{ stop.name }}</strong>
        <div>{{ modeLabel }} · {{ stop[mode] }} min (simulated)</div>
        <button type="button" @click="mode = mode === 'walk' ? 'bike' : 'walk'">
          Switch to {{ mode === 'walk' ? 'cycling' : 'walking' }}
        </button>
      </LPopup>
    </LMarker>
  </LMap>
  <div class="demo-toolbar">
    <label>
      Zoom {{ zoom }}
      <input v-model.number="zoom" type="range" :min="minZoom" :max="maxZoom" />
    </label>
    <p class="demo-note">
      Center: {{ center[0].toFixed(4) }}, {{ center[1].toFixed(4) }}
    </p>
  </div>
</template>
