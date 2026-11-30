<script setup lang="ts">
import {
  Bounds,
  LatLng,
  Point,
  ProjectedCRS,
  Transformation,
  type LatLngTuple,
  type LeafletPointerEvent,
  type MapOptions,
} from 'leaflet';
import { computed, ref } from 'vue';
import { LControlScale, LMap, LMarker, LPolyline, LRectangle } from '../../src';
import 'leaflet/dist/leaflet.css';

const props = defineProps<{
  locale?: 'en' | 'zh-CN';
  translate?: MapOptions['translate'];
}>();
const t = (english: string, chinese: string) =>
  props.locale === 'zh-CN' ? chinese : english;

// A small, illustrative local projection. Use your provider's real projection
// and tile matrix definitions when working with a national grid or WMTS.
const origin: LatLngTuple = [50.89, -1.4];
const metersPerLatitude = 111_320;
const metersPerLongitude =
  metersPerLatitude * Math.cos((origin[0] * Math.PI) / 180);

class HarborCRS extends ProjectedCRS {
  static code = 'LOCAL:HARBOR';
  static resolutions = [8, 4, 2, 1, 0.5];
  static transformation = new Transformation(1, 900, -1, 550);
  static projection = {
    bounds: new Bounds([-900, -550], [900, 550]),
    project({ lat, lng }: LatLng) {
      return new Point(
        (lng - origin[1]) * metersPerLongitude,
        (lat - origin[0]) * metersPerLatitude
      );
    },
    unproject({ x, y }: Point) {
      return new LatLng(
        origin[0] + y / metersPerLatitude,
        origin[1] + x / metersPerLongitude
      );
    },
  };
}

function at(east: number, north: number): LatLngTuple {
  const { lat, lng } = HarborCRS.unproject(new Point(east, north));
  return [lat, lng];
}

function box(west: number, south: number, east: number, north: number) {
  return [at(west, south), at(east, north)];
}

const frame = box(-900, -550, 900, 550);
const grid = [
  ...[-800, -600, -400, -200, 0, 200, 400, 600, 800].map((east) => [
    at(east, -550),
    at(east, 550),
  ]),
  ...[-400, -200, 0, 200, 400].map((north) => [
    at(-900, north),
    at(900, north),
  ]),
];
const docks = [
  box(-570, -90, -340, 400),
  box(-115, -310, 115, 400),
  box(340, -90, 570, 400),
];
const points = [
  { name: t('West pier', '西码头'), position: at(-450, 0) },
  { name: t('Survey origin', '测量原点'), position: at(0, 0) },
  { name: t('East pier', '东码头'), position: at(450, 0) },
];
const mapOptions: MapOptions = {
  translate: props.translate,
  crs: HarborCRS,
  minZoom: 1,
  maxZoom: 4,
  zoomSnap: 0.5,
  zoomDelta: 0.5,
  scrollWheelZoom: false,
  maxBounds: frame,
};
const center = ref<LatLngTuple>([...origin]);
const zoom = ref(1);
const selected = ref<LatLngTuple>([...origin]);
const meters = computed(() => HarborCRS.project(new LatLng(selected.value)));
const resolution = computed(() => 1 / HarborCRS.scale(zoom.value));

function select(position: LatLngTuple, pan = false) {
  selected.value = position;
  if (pan) center.value = [...position];
}

function selectOnMap({ latlng }: LeafletPointerEvent) {
  select([latlng.lat, latlng.lng]);
}
</script>

<template>
  <LMap
    id="projected-harbor-example"
    v-model:center="center"
    v-model:zoom="zoom"
    :options="mapOptions"
    style="height: 350px; background: #dcecf2"
    role="region"
    :aria-label="
      t(
        'Fictional harbor on a local coordinate grid',
        '使用本地坐标网格的虚构港口'
      )
    "
    @click="selectOnMap"
  >
    <LRectangle
      :lat-lng-bounds="frame"
      :options="{
        color: '#245269',
        weight: 2,
        fill: false,
        interactive: false,
      }"
    />
    <LRectangle
      v-for="(dock, index) in docks"
      :key="index"
      :lat-lng-bounds="dock"
      :options="{
        color: '#455447',
        fillColor: '#f2dfb2',
        fillOpacity: 0.85,
        weight: 2,
        interactive: false,
      }"
    />
    <LPolyline
      :latlngs="grid"
      :options="{
        color: '#245269',
        weight: 1,
        opacity: 0.45,
        dashArray: '4 4',
        interactive: false,
      }"
    />
    <LMarker
      id="harbor-survey-pin"
      :position="selected"
      :options="{
        title: t('Survey point', '测量点'),
        alt: t('Survey point', '测量点'),
      }"
    />
    <LControlScale :options="{ imperial: false }" />
  </LMap>
  <div class="demo-controls">
    <div
      class="demo-buttons"
      role="group"
      :aria-label="t('Choose a harbor survey point', '选择港口测量点')"
    >
      <button
        v-for="point in points"
        :key="point.name"
        type="button"
        @click="select(point.position, true)"
      >
        {{ point.name }}
      </button>
    </div>
    <output aria-live="polite">
      {{
        t(
          `East ${Math.round(meters.x)} m · North ${Math.round(meters.y)} m · ${resolution.toFixed(2)} m/px`,
          `东向 ${Math.round(meters.x)} 米 · 北向 ${Math.round(meters.y)} 米 · ${resolution.toFixed(2)} 米/像素`
        )
      }}
    </output>
    <small>{{
      t(
        'Click the map to measure from the survey origin, or zoom to change the resolution. Grid lines are 200 m apart; the harbor is fictional.',
        '点击地图以测量相对于原点的坐标，或缩放以改变分辨率。网格线间距为 200 米；此港口为虚构。'
      )
    }}</small>
  </div>
</template>
