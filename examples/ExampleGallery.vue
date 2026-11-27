<script setup lang="ts">
import { computed, ref } from 'vue';
import GeoJsonZones from './demos/GeoJsonZones.vue';
import geoJsonSource from './demos/GeoJsonZones.vue?raw';
import DeliveryRadius from './demos/DeliveryRadius.vue';
import deliverySource from './demos/DeliveryRadius.vue?raw';
import HistoricalOverlay from './demos/HistoricalOverlay.vue';
import historySource from './demos/HistoricalOverlay.vue?raw';
import CoffeeMap from './demos/CoffeeMap.vue';
import coffeeSource from './demos/CoffeeMap.vue?raw';
import CampusGuide from './demos/CampusGuide.vue';
import campusSource from './demos/CampusGuide.vue?raw';
import TrailComparison from './demos/TrailComparison.vue';
import trailSource from './demos/TrailComparison.vue?raw';
import BusPlayback from './demos/BusPlayback.vue';
import busSource from './demos/BusPlayback.vue?raw';
import IndoorGuide from './demos/IndoorGuide.vue';
import indoorSource from './demos/IndoorGuide.vue?raw';
import BoundsExport from './demos/BoundsExport.vue';
import boundsSource from './demos/BoundsExport.vue?raw';

const examples = [
  {
    id: 'zones',
    label: 'GeoJSON zones',
    title: 'Explore three London zones',
    description:
      'Hover or select a zone to see feature styles, tooltips, and sample data from a GeoJSON collection.',
    components: ['LGeojson', 'LTileLayer'],
    view: GeoJsonZones,
    source: geoJsonSource,
    file: 'GeoJsonZones.vue',
  },
  {
    id: 'delivery',
    label: 'Delivery radius',
    title: 'Draw a shop’s delivery radius',
    description:
      'Move a shop pin and adjust the radius to see a circle react to Vue state.',
    components: ['LMarker', 'LCircle'],
    view: DeliveryRadius,
    source: deliverySource,
    file: 'DeliveryRadius.vue',
  },
  {
    id: 'history',
    label: 'Historical overlay',
    title: 'Compare two views of London',
    description:
      'Blend a historical-style illustration with today’s basemap, or hide the overlay using a custom Leaflet control.',
    components: ['LImageOverlay', 'LControl'],
    view: HistoricalOverlay,
    source: historySource,
    file: 'HistoricalOverlay.vue',
  },
  {
    id: 'coffee',
    label: 'Coffee map',
    title: 'Find a café with the right amenities',
    description:
      'Filter a group of Seattle café pins by Wi-Fi and outdoor seating, then open a pin to see its amenities.',
    components: ['LLayerGroup', 'LMarker', 'LPopup'],
    view: CoffeeMap,
    source: coffeeSource,
    file: 'CoffeeMap.vue',
  },
  {
    id: 'campus',
    label: 'Campus guide',
    title: 'Explore a campus one layer at a time',
    description:
      'Switch teaching, dining, and parking on independently with Leaflet’s layer control.',
    components: ['LControlLayers', 'LPolygon'],
    view: CampusGuide,
    source: campusSource,
    file: 'CampusGuide.vue',
  },
  {
    id: 'trails',
    label: 'Trail comparison',
    title: 'Compare a lakeside walk and a longer trail',
    description:
      'Switch routes to compare their distances and explore labeled stops along each line.',
    components: ['LPolyline', 'LTooltip', 'LControlScale'],
    view: TrailComparison,
    source: trailSource,
    file: 'TrailComparison.vue',
  },
  {
    id: 'bus',
    label: 'Bus playback',
    title: 'Follow two buses along Market Street',
    description:
      'Play, pause, or scrub a simulated timeline. An open vehicle popup updates as the next stop changes.',
    components: ['LMarker', 'LPolyline', 'LPopup'],
    view: BusPlayback,
    source: busSource,
    file: 'BusPlayback.vue',
  },
  {
    id: 'indoor',
    label: 'Indoor guide',
    title: 'Navigate a museum without map tiles',
    description:
      'Switch floors and select a room on an SVG plan using the building’s own coordinate system.',
    components: ['LSVGOverlay', 'LMarker', 'CRS.Simple'],
    view: IndoorGuide,
    source: indoorSource,
    file: 'IndoorGuide.vue',
  },
  {
    id: 'bounds',
    label: 'Bounds export',
    title: 'Draw a rectangle and export GeoJSON',
    description:
      'Choose two corners, adjust them with draggable pins, and copy the resulting polygon.',
    components: ['LRectangle', 'LMarker'],
    view: BoundsExport,
    source: boundsSource,
    file: 'BoundsExport.vue',
  },
];
const active = ref(0);
const example = computed(() => examples[active.value]);
const source = computed(() =>
  example.value.source.replace("'../../src'", "'vueleaflet'")
);
const copyStatus = ref('');
const copied = ref(false);

function select(index: number) {
  if (index === active.value) return;
  active.value = index;
  copied.value = false;
  copyStatus.value = '';
}

async function copySource() {
  const exampleId = example.value.id;
  try {
    await navigator.clipboard.writeText(source.value);
    if (example.value.id !== exampleId) return;
    copied.value = true;
    copyStatus.value = 'Vue source copied.';
  } catch {
    if (example.value.id !== exampleId) return;
    copied.value = false;
    copyStatus.value =
      'Clipboard unavailable. Select the source below to copy it manually.';
  }
}
</script>

<template>
  <section
    id="examples"
    class="examples-section shell"
    aria-labelledby="examples-title"
  >
    <p class="eyebrow section-index">02 / EXAMPLES</p>
    <div class="section-heading">
      <h2 id="examples-title">Try it on the map.</h2>
      <p>Nine interactive maps with Vue source you can copy.</p>
    </div>
    <div class="example-picker" role="group" aria-label="Choose a map example">
      <button
        v-for="(item, index) in examples"
        :key="item.id"
        type="button"
        :aria-pressed="active === index"
        aria-controls="example-preview"
        @click="select(index)"
      >
        <span aria-hidden="true">0{{ index + 1 }}</span> {{ item.label }}
      </button>
    </div>
    <div
      id="example-preview"
      class="example-preview"
      aria-labelledby="example-name"
    >
      <div class="example-intro">
        <div>
          <h3 id="example-name">{{ example.title }}</h3>
          <p>{{ example.description }}</p>
        </div>
        <ul class="component-tags" aria-label="Example components">
          <li v-for="name in example.components" :key="name">{{ name }}</li>
        </ul>
      </div>
      <div class="example-live">
        <component :is="example.view" :key="example.id" />
      </div>
      <details :key="example.id" class="example-source">
        <summary>View Vue source <span>{{ example.file }}</span></summary>
        <div class="code-card">
          <div class="code-header">
            <span>{{ example.file }}</span>
            <button type="button" @click="copySource">
              {{ copied ? 'Copied!' : 'Copy code' }}
            </button>
          </div>
          <pre
            tabindex="0"
            :aria-label="`${example.file} source code`"
          ><code>{{ source }}</code></pre>
          <p v-if="copyStatus && !copied" class="copy-error">
            {{ copyStatus }}
          </p>
        </div>
        <p v-if="example.id === 'history'" class="example-asset">
          Also save
          <a href="/london-sketch.svg" download>london-sketch.svg</a> in your
          app’s <code>public/</code> directory.
        </p>
      </details>
      <p class="sr-only" role="status">{{ copyStatus }}</p>
    </div>
    <aside class="vapor-callout" aria-labelledby="vapor-callout-title">
      <div>
        <p class="eyebrow">EXPERIMENTAL / VUE 3.6 RC</p>
        <h3 id="vapor-callout-title">Vue Vapor compatibility</h3>
        <p>Try regular vueleaflet components inside a Vapor app.</p>
      </div>
      <a class="button secondary" href="/vapor/"
        >Open Vapor demo <span aria-hidden="true">→</span></a
      >
    </aside>
  </section>
</template>
