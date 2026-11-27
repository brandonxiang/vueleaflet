<script setup lang="ts">
import type { LatLngTuple, MapOptions } from 'leaflet';
import { computed, ref } from 'vue';
import { LLayerGroup, LMap, LMarker, LPopup, LTileLayer } from '../../src';
import 'leaflet/dist/leaflet.css';

type Amenity = 'wifi' | 'outdoor';
const filters: { id: Amenity; label: string }[] = [
  { id: 'wifi', label: 'Wi-Fi' },
  { id: 'outdoor', label: 'Outdoor seating' },
];
const cafes: {
  id: string;
  name: string;
  point: LatLngTuple;
  amenities: Amenity[];
}[] = [
  {
    id: 'market',
    name: 'Market Street Coffee',
    point: [47.6095, -122.3415],
    amenities: ['wifi', 'outdoor'],
  },
  {
    id: 'pine',
    name: 'Pine & Press',
    point: [47.613, -122.3374],
    amenities: ['wifi'],
  },
  {
    id: 'harbor',
    name: 'Harbor Roasters',
    point: [47.6063, -122.3398],
    amenities: ['outdoor'],
  },
  {
    id: 'union',
    name: 'Union Espresso',
    point: [47.6091, -122.3307],
    amenities: ['wifi'],
  },
  {
    id: 'garden',
    name: 'Garden Cup',
    point: [47.615, -122.3339],
    amenities: ['outdoor', 'wifi'],
  },
  {
    id: 'corner',
    name: 'Corner Kettle',
    point: [47.604, -122.3327],
    amenities: [],
  },
];
const mapOptions: MapOptions = {
  center: [47.6095, -122.336],
  zoom: 14,
  scrollWheelZoom: false,
};
const attribution =
  '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
const selected = ref<Amenity[]>([]);
const visible = computed(() =>
  cafes.filter((cafe) =>
    selected.value.every((filter) => cafe.amenities.includes(filter))
  )
);
const totalCafes = cafes.length;

function popupContent(cafe: (typeof cafes)[number]) {
  // Use text nodes so this example is safe when names come from your own data.
  const content = document.createElement('div');
  const name = document.createElement('strong');
  name.textContent = cafe.name;
  const amenities = filters
    .filter(({ id }) => cafe.amenities.includes(id))
    .map(({ label }) => label);
  content.append(
    name,
    document.createElement('br'),
    amenities.join(' · ') || 'No listed amenities'
  );
  return content;
}
</script>

<template>
  <LMap
    id="coffee-example"
    :options="mapOptions"
    style="height: 350px"
    role="region"
    aria-label="Coffee shop map of Seattle"
  >
    <LTileLayer
      url-template="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      :options="{ attribution }"
    />
    <LLayerGroup>
      <LMarker
        v-for="cafe in visible"
        :id="cafe.id"
        :key="cafe.id"
        :position="cafe.point"
        :options="{ title: cafe.name, alt: cafe.name }"
      >
        <LPopup :options="{ content: popupContent(cafe) }" />
      </LMarker>
    </LLayerGroup>
  </LMap>
  <div class="demo-controls">
    <fieldset class="demo-filters">
      <legend>Filter by amenities</legend>
      <label v-for="filter in filters" :key="filter.id">
        <input v-model="selected" type="checkbox" :value="filter.id" />
        {{ filter.label }}
      </label>
      <button type="button" :disabled="!selected.length" @click="selected = []">
        Clear filters
      </button>
    </fieldset>
    <p aria-live="polite">
      <strong>{{ visible.length }}</strong> of {{ totalCafes }} sample cafés
      shown
    </p>
    <small
      >Click a pin to see the café’s amenities. Names and locations are
      fictional.</small
    >
  </div>
</template>
