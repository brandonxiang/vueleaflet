<script setup lang="ts">
import type { LatLngTuple, MapOptions } from 'leaflet';
import { computed, onBeforeUnmount, ref, watchEffect } from 'vue';
import { LMap, LMarker, LPolyline, LPopup, LTileLayer } from '../../src';
import 'leaflet/dist/leaflet.css';

const stops: { name: string; point: LatLngTuple }[] = [
  { name: 'Van Ness', point: [37.7751, -122.4193] },
  { name: 'Civic Center', point: [37.7792, -122.4137] },
  { name: 'Powell Street', point: [37.7841, -122.4077] },
  { name: 'Montgomery Street', point: [37.7891, -122.4011] },
  { name: 'Embarcadero', point: [37.7929, -122.3968] },
];
const line = stops.map((stop) => stop.point);
const vehicles = [
  { id: 'bus-12', name: 'Bus 12', offset: 0 },
  { id: 'bus-27', name: 'Bus 27', offset: 18 },
];
const travelTime = 60;
const secondsPerLeg = travelTime / (stops.length - 1);
const mapOptions: MapOptions = {
  center: [37.784, -122.408],
  zoom: 13,
  scrollWheelZoom: false,
};
const attribution =
  '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
const time = ref(0);
const playing = ref(false);
let frame = 0;
let previousFrame: number | undefined;

const buses = computed(() =>
  vehicles.map((vehicle) => {
    const progress = Math.min(
      (time.value + vehicle.offset) / secondsPerLeg,
      stops.length - 1
    );
    const leg = Math.min(Math.floor(progress), stops.length - 2);
    const fraction = progress - leg;
    const [a, b] = [stops[leg].point, stops[leg + 1].point];
    const position: LatLngTuple = [
      a[0] + (b[0] - a[0]) * fraction,
      a[1] + (b[1] - a[1]) * fraction,
    ];
    const status =
      progress < stops.length - 1
        ? `Next stop: ${stops[leg + 1].name}`
        : 'At the terminus';
    return { ...vehicle, position, status };
  })
);

// Keep the same DOM node so a popup can update while it is already open.
const popupNodes = new Map(
  vehicles.map((vehicle) => [vehicle.id, document.createElement('div')])
);
watchEffect(() => {
  for (const bus of buses.value) {
    const node = popupNodes.get(bus.id)!;
    const caption = `${bus.name} · ${bus.status}`;
    if (node.textContent !== caption) node.textContent = caption;
  }
});

function popupContent(id: string) {
  return popupNodes.get(id);
}

function tick(now: number) {
  time.value = Math.min(
    travelTime,
    time.value + (now - (previousFrame ?? now)) * 0.004
  );
  previousFrame = now;
  if (time.value < travelTime) frame = requestAnimationFrame(tick);
  else pause();
}

function pause() {
  cancelAnimationFrame(frame);
  previousFrame = undefined;
  playing.value = false;
}

function togglePlayback() {
  if (playing.value) return pause();
  if (time.value === travelTime) time.value = 0;
  playing.value = true;
  frame = requestAnimationFrame(tick);
}

function seek(event: Event) {
  pause();
  time.value = (event.target as HTMLInputElement).valueAsNumber;
}

onBeforeUnmount(pause);
</script>

<template>
  <LMap
    id="bus-example"
    :options="mapOptions"
    style="height: 350px"
    role="region"
    aria-label="Simulated bus movement along Market Street"
  >
    <LTileLayer
      url-template="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      :options="{ attribution }"
    />
    <LPolyline
      :latlngs="line"
      :options="{ color: '#176447', weight: 5, opacity: 0.8 }"
    />
    <LMarker
      v-for="bus in buses"
      :key="bus.id"
      :id="bus.id"
      :position="bus.position"
      :options="{ title: bus.name, alt: bus.name }"
    >
      <LPopup :options="{ content: popupContent(bus.id) }" />
    </LMarker>
  </LMap>
  <div class="demo-controls">
    <div class="demo-buttons">
      <button type="button" @click="togglePlayback">
        {{ playing ? 'Pause' : 'Play' }}
      </button>
    </div>
    <label class="demo-range" for="bus-time">
      <span
        >Simulation time
        <span aria-hidden="true"
          >{{ Math.floor(time) }} / {{ travelTime }} s</span
        ></span
      >
      <input
        id="bus-time"
        type="range"
        min="0"
        :max="travelTime"
        :value="Math.floor(time)"
        @input="seek"
      />
    </label>
    <small
      >Two buses follow a sample corridor at 4× speed. Click a bus for its next
      stop. No live transit data is used.</small
    >
  </div>
</template>
