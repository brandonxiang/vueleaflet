<script setup vapor>
import { ref } from 'vue';
import { LMap, LMarker, LPopup, LPolyline } from 'vueleaflet';

const mounted = ref(true);
const east = ref(false);
const options = { center: [51.508, -0.111], zoom: 13, scrollWheelZoom: false };
const westPoint = [51.508, -0.129];
const eastPoint = [51.508, -0.093];
</script>

<template>
  <main class="shell vapor-page">
    <p class="eyebrow">EXPERIMENTAL / VUE 3.6 RC</p>
    <h1>Vue Vapor compatibility</h1>
    <p class="hero-description">
      This page runs in Vapor mode. The map uses regular Vue components through
      <code>vaporInteropPlugin</code>; it is not a native Vapor map.
    </p>
    <section class="map-card vapor-card" aria-labelledby="vapor-demo-title">
      <h2 id="vapor-demo-title">Try the map</h2>
      <p>
        Move the pin and click it to open a popup. Unmount and remount the map
        to try the same controls again. No map tiles are loaded.
      </p>
      <div class="demo-buttons vapor-actions">
        <button id="toggle-map" type="button" @click="mounted = !mounted">
          {{ mounted ? 'Unmount map' : 'Mount map' }}
        </button>
        <button
          id="move-marker"
          type="button"
          :disabled="!mounted"
          @click="east = !east"
        >
          Move marker {{ east ? 'west' : 'east' }}
        </button>
      </div>
      <div class="map-viewport">
        <LMap
          v-if="mounted"
          id="vapor-smoke-map"
          :options="options"
          class="live-map vapor-map"
          role="region"
          aria-label="Leaflet interop map with a line and movable pin"
        >
          <LPolyline
            :latlngs="[westPoint, eastPoint]"
            :options="{ color: '#176447', weight: 4 }"
          />
          <LMarker
            id="vapor-smoke-pin"
            :position="east ? eastPoint : westPoint"
            :options="{ title: 'Vapor smoke test marker' }"
          >
            <LPopup
              :options="{ content: 'Leaflet popup inside a Vapor app.' }"
            />
          </LMarker>
        </LMap>
        <p v-else class="vapor-map-empty" role="status">
          Map unmounted. Choose “Mount map” to restore it.
        </p>
      </div>
    </section>
    <a
      class="text-link"
      href="https://github.com/brandonxiang/vueleaflet/tree/next/examples/vapor-smoke"
      >View the example source on GitHub <span aria-hidden="true">↗</span></a
    >
  </main>
</template>
