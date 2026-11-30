<script setup lang="ts">
import type {
  LeafletPointerEvent,
  MapOptions,
  Marker,
  LatLngTuple,
} from 'leaflet';
import { computed, ref } from 'vue';
import { LCircle, LMap, LMarker, LTileLayer } from '../../src';
import 'leaflet/dist/leaflet.css';

const props = defineProps<{
  locale?: 'en' | 'zh-CN';
  translate?: MapOptions['translate'];
}>();
const t = (english: string, chinese: string) =>
  props.locale === 'zh-CN' ? chinese : english;

const initial: LatLngTuple = [51.506, -0.111];
const mapOptions: MapOptions = {
  translate: props.translate,
  center: initial,
  zoom: 13,
  scrollWheelZoom: false,
};
const position = ref<LatLngTuple>(initial);
const radius = ref(850);
const circleOptions = computed(() => ({
  radius: radius.value,
  color: '#19644b',
  weight: 3,
  fillOpacity: 0.23,
  interactive: false,
}));
const markerOptions = {
  draggable: true,
  title: t('Drag the shop pin', '拖动店铺标记'),
  alt: t('Shop location', '店铺位置'),
};
const attribution =
  '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

function moveFromMarker(event: { target: Marker }) {
  const { lat, lng } = event.target.getLatLng();
  position.value = [lat, lng];
}

function moveFromMap(event: LeafletPointerEvent | MouseEvent) {
  // LMap can forward the native DOM click as well as Leaflet's map event.
  if (!('latlng' in event)) return;
  position.value = [event.latlng.lat, event.latlng.lng];
}

function reset() {
  position.value = initial;
  radius.value = 850;
}
</script>

<template>
  <LMap
    id="delivery-example"
    :options="mapOptions"
    style="height: 350px"
    role="region"
    :aria-label="t('Shop delivery radius map', '店铺配送范围地图')"
    @click="moveFromMap"
  >
    <LTileLayer
      url-template="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      :options="{ attribution }"
    />
    <LCircle :latlng="position" :options="circleOptions" />
    <LMarker
      id="delivery-shop"
      :position="position"
      :options="markerOptions"
      @dragend="moveFromMarker"
    />
  </LMap>
  <div class="demo-controls">
    <label class="demo-range" for="delivery-radius">
      <span
        >{{ t('Delivery radius', '配送半径') }}
        <output>{{ radius }} {{ t('m', '米') }}</output></span
      >
      <input
        id="delivery-radius"
        v-model.number="radius"
        type="range"
        min="200"
        max="1800"
        step="50"
      />
    </label>
    <div class="demo-buttons">
      <button type="button" @click="reset">
        {{ t('Reset shop and radius', '重置店铺位置和半径') }}
      </button>
    </div>
    <small>{{
      t(
        'Drag the pin or click the map to move the shop. The circle shows straight-line distance, not driving distance.',
        '拖动标记或点击地图可移动店铺。圆形表示直线距离，而非驾车距离。'
      )
    }}</small>
  </div>
</template>
