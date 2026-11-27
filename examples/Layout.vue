<script setup lang="ts">
import L, {
  type LatLngTuple,
  type LeafletEvent,
  type MapOptions,
} from 'leaflet';
import { computed, ref } from 'vue';
import {
  getMapInjectKey,
  LMap,
  LMarker,
  LPolyline,
  LPopup,
  LTileLayer,
} from '../src';
import { mapProvide } from '../src/core/Map';
import ExampleGallery from './ExampleGallery.vue';

const repository = 'https://github.com/brandonxiang/vueleaflet';
const docs = `${repository}/blob/next/docs/components.md`;
const mapId = 'london-demo';
const center: LatLngTuple = [51.508, -0.111];
const initialZoom = 13;
const mapOptions: MapOptions = {
  center,
  zoom: initialZoom,
  scrollWheelZoom: false,
};
const tileUrl = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
const tileOptions = {
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  maxZoom: 19,
};
const route: LatLngTuple[] = [
  [51.5007, -0.1246],
  [51.5011, -0.1225],
  [51.502, -0.1196],
  [51.5052, -0.1166],
  [51.5073, -0.1109],
  [51.508, -0.1094],
  [51.5076, -0.1055],
  [51.5083, -0.1018],
  [51.5092, -0.0986],
  [51.5109, -0.0985],
  [51.5138, -0.0984],
];
const places: { id: string; name: string; point: LatLngTuple }[] = [
  { id: 'westminster', name: 'Westminster', point: route[0] },
  {
    id: 'st-pauls',
    name: 'St Paul’s Cathedral',
    point: route[route.length - 1],
  },
];
const markerIcon = L.divIcon({
  className: 'demo-pin',
  iconSize: [20, 20],
  iconAnchor: [10, 10],
  popupAnchor: [0, -10],
});
const routeVisible = ref(true);
const tileError = ref(false);
const coordinates = ref('51.508° N / 0.111° W');

function updateCoordinates(event: LeafletEvent) {
  const { lat, lng } = (event.target as L.Map).getCenter();
  coordinates.value = `${Math.abs(lat).toFixed(3)}° ${lat < 0 ? 'S' : 'N'} / ${Math.abs(lng).toFixed(3)}° ${lng < 0 ? 'W' : 'E'}`;
}

function watchTiles(event: LeafletEvent) {
  (event.target as L.TileLayer).once('tileerror', () => {
    tileError.value = true;
  });
}

function resetMap() {
  mapProvide
    .getMap(getMapInjectKey(mapId))
    ?.setView(center, initialZoom, { animate: false });
}

const features = [
  {
    number: '01',
    icon: 'layers',
    title: 'Compose in Vue',
    description:
      'Nest tile layers, markers, and popups like any other Vue components. Pass options through props and listen to Leaflet events in your template.',
    components: ['LMap', 'LTileLayer', 'LMarker'],
  },
  {
    number: '02',
    icon: 'route',
    title: 'Draw on the map',
    description:
      'Plot routes, draw boundaries, or render GeoJSON. Group related layers and update them as your application state changes.',
    components: ['LPolyline', 'LPolygon', 'LGeojson'],
  },
  {
    number: '03',
    icon: 'controls',
    title: 'Add your own controls',
    description:
      'Add a scale or layer switcher, or put your own Vue content inside a Leaflet control using a slot.',
    components: ['LControl', 'LControlScale', 'LControlLayers'],
  },
];

const installCommand = 'npm install vueleaflet vue leaflet';
const exampleCode = `<script setup lang="ts">
import type { MapOptions } from 'leaflet';
import { LMap, LTileLayer, LMarker } from 'vueleaflet';
import 'leaflet/dist/leaflet.css';

const options: MapOptions = { center: [51.508, -0.111], zoom: 13 };
\x3c/script>

<template>
  <LMap id="my-map" :options="options" style="height: 360px">
    <LTileLayer
      url-template="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      :options="{ attribution: '© OpenStreetMap contributors' }"
    />
    <LMarker id="pin" :position="[51.508, -0.111]" />
  </LMap>
</template>`;
const copyStatus = ref('');
const copiedTarget = ref('');
const failedTarget = ref('');
const copyLabel = computed(() =>
  copiedTarget.value === 'example' ? 'Copied!' : 'Copy code'
);

async function copy(text: string, target: string) {
  failedTarget.value = '';
  try {
    await navigator.clipboard.writeText(text);
    copiedTarget.value = target;
    copyStatus.value =
      target === 'example' ? 'Example code copied.' : 'Install command copied.';
  } catch {
    copiedTarget.value = '';
    failedTarget.value = target;
    copyStatus.value =
      'Clipboard unavailable. Select the text to copy it manually.';
  }
}
</script>

<template>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="shell header-inner">
      <a class="wordmark" href="#top"
        ><img src="/mark.svg" alt="" width="32" height="32" />vueleaflet<span
          >.</span
        ></a
      >
      <nav aria-label="Main navigation">
        <a href="#components">Components</a>
        <a href="#examples">Examples</a>
        <a href="#quickstart">Quick start</a>
      </nav>
      <a class="github-link" :href="repository"
        >GitHub <span aria-hidden="true">↗</span></a
      >
    </div>
  </header>

  <main id="main">
    <section id="top" class="hero shell" aria-labelledby="hero-title">
      <div class="hero-copy">
        <p class="eyebrow">
          <span class="status-dot"></span> VUE 3 COMPONENTS FOR LEAFLET
        </p>
        <h1 id="hero-title">Build maps<br />the <em>Vue</em> way.</h1>
        <p class="hero-description">
          Make interactive maps with Vue components. Compose layers, markers,
          and controls in your template, with Leaflet doing the work underneath.
        </p>
        <div class="actions">
          <a class="button primary" href="#quickstart"
            >Get started <span aria-hidden="true">↘</span></a
          >
          <a class="button secondary" :href="docs"
            >Component docs <span aria-hidden="true">↗</span></a
          >
        </div>
        <div class="install-line">
          <span aria-hidden="true">$</span><code>{{ installCommand }}</code>
          <button type="button" @click="copy(installCommand, 'install')">
            {{ copiedTarget === 'install' ? 'Copied!' : 'Copy' }}
          </button>
        </div>
        <p v-if="failedTarget === 'install'" class="copy-error">
          {{ copyStatus }}
        </p>
        <p class="sr-only" role="status">{{ copyStatus }}</p>
      </div>

      <figure class="map-card" aria-labelledby="demo-caption">
        <figcaption id="demo-caption" class="map-header">
          <span><span class="status-dot"></span> LIVE DEMO</span>
          <span>LONDON, UK</span>
        </figcaption>
        <div class="map-viewport">
          <LMap
            :id="mapId"
            :options="mapOptions"
            class="live-map"
            role="region"
            aria-label="Interactive London map"
            @moveend="updateCoordinates"
          >
            <LTileLayer
              :url-template="tileUrl"
              :options="tileOptions"
              @add="watchTiles"
            />
            <LPolyline
              v-if="routeVisible"
              :latlngs="route"
              :options="{ color: '#176447', weight: 5, dashArray: '8 9' }"
            />
            <LMarker
              v-for="place in places"
              :id="place.id"
              :key="place.id"
              :position="place.point"
              :options="{ icon: markerIcon, title: place.name }"
            >
              <LPopup :options="{ content: place.name }" />
            </LMarker>
          </LMap>
          <p v-if="tileError" class="tile-note">
            Some map tiles are unavailable. The route and markers still work.
          </p>
        </div>
        <div class="map-toolbar">
          <button
            type="button"
            class="route-toggle"
            :aria-pressed="routeVisible"
            @click="routeVisible = !routeVisible"
          >
            <span aria-hidden="true"></span> Walking route
          </button>
          <button type="button" class="reset-map" @click="resetMap">
            Reset view <span aria-hidden="true">↺</span>
          </button>
        </div>
        <p class="map-coordinates">
          <span aria-hidden="true">⌖</span> {{ coordinates }}
        </p>
      </figure>
    </section>

    <section
      id="components"
      class="components-section"
      aria-labelledby="components-title"
    >
      <div class="shell">
        <p class="eyebrow section-index">01 / COMPONENTS</p>
        <div class="section-heading">
          <h2 id="components-title">The pieces of your map.</h2>
          <a class="text-link" :href="docs"
            >Full component reference <span aria-hidden="true">↗</span></a
          >
        </div>
        <div class="feature-grid">
          <article
            v-for="feature in features"
            :key="feature.number"
            class="feature-card"
          >
            <div class="feature-top">
              <svg
                viewBox="0 0 24 24"
                width="24"
                height="24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path
                  v-if="feature.icon === 'layers'"
                  d="m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5"
                />
                <path
                  v-else-if="feature.icon === 'route'"
                  d="M7 6a2 2 0 1 0-4 0 2 2 0 0 0 4 0Zm0 0h9a3 3 0 1 1 0 6H8a3 3 0 0 0 0 6h9m0 0a2 2 0 1 1 4 0 2 2 0 0 1-4 0Z"
                />
                <path
                  v-else
                  d="M4 7h5m4 0h7M4 12h10m4 0h2M4 17h2m4 0h10M9 5v4m5 1v4m-8 1v4"
                />
              </svg>
              <span>{{ feature.number }}</span>
            </div>
            <h3>{{ feature.title }}</h3>
            <p>{{ feature.description }}</p>
            <ul class="component-tags" aria-label="Example components">
              <li v-for="component in feature.components" :key="component">
                {{ component }}
              </li>
            </ul>
          </article>
        </div>
      </div>
    </section>

    <ExampleGallery />

    <section
      id="quickstart"
      class="quickstart shell"
      aria-labelledby="quickstart-title"
    >
      <div>
        <p class="eyebrow section-index">03 / QUICK START</p>
        <h2 id="quickstart-title">Put your first<br />pin on the map.</h2>
        <ol class="steps">
          <li>
            Install <code>vueleaflet</code>, <code>vue</code>, and
            <code>leaflet</code>.
          </li>
          <li>
            Import Leaflet’s stylesheet and give <code>LMap</code> a height.
          </li>
          <li>Add a tile layer and a marker inside the map.</li>
        </ol>
        <a class="text-link" :href="`${repository}/blob/next/README.md`"
          >Read the full guide <span aria-hidden="true">↗</span></a
        >
      </div>
      <div class="code-card">
        <div class="code-header">
          <span>MapExample.vue</span
          ><button type="button" @click="copy(exampleCode, 'example')">
            {{ copyLabel }}
          </button>
        </div>
        <pre
          tabindex="0"
          aria-label="Vue map example"
        ><code>{{ exampleCode }}</code></pre>
        <p v-if="failedTarget === 'example'" class="copy-error">
          {{ copyStatus }}
        </p>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="shell footer-inner">
      <a class="wordmark" href="#top"
        ><img src="/mark.svg" alt="" width="26" height="26" />vueleaflet<span
          >.</span
        ></a
      >
      <p>Open source under the MIT license.</p>
      <nav aria-label="Project links">
        <a :href="repository">GitHub ↗</a
        ><a href="https://www.npmjs.com/package/vueleaflet">npm ↗</a
        ><a href="https://leafletjs.com/">Leaflet ↗</a>
      </nav>
    </div>
  </footer>
</template>
