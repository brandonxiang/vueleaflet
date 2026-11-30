<script setup lang="ts">
import type {
  ImageOverlay,
  LatLngBoundsExpression,
  LeafletEvent,
  MapOptions,
} from 'leaflet';
import { ref, shallowRef, watch } from 'vue';
import { LControl, LImageOverlay, LMap, LTileLayer } from '../../src';
import 'leaflet/dist/leaflet.css';

const props = defineProps<{
  locale?: 'en' | 'zh-CN';
  translate?: MapOptions['translate'];
}>();
const t = (english: string, chinese: string) =>
  props.locale === 'zh-CN' ? chinese : english;

const mapOptions: MapOptions = {
  translate: props.translate,
  center: [51.5085, -0.111],
  zoom: 13,
  scrollWheelZoom: false,
};
const bounds: LatLngBoundsExpression = [
  [51.497, -0.134],
  [51.52, -0.088],
];
const opacity = ref(65);
const overlayOptions = {
  opacity: opacity.value / 100,
  alt: t('Illustrative historical-style London map', '伦敦仿历史地图插图'),
};
const overlay = shallowRef<ImageOverlay>();
const attribution =
  '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

function captureOverlay(event: LeafletEvent) {
  overlay.value = event.target as ImageOverlay;
  overlay.value.setOpacity(opacity.value / 100);
}

watch(opacity, (value) => overlay.value?.setOpacity(value / 100));
</script>

<template>
  <LMap
    id="history-example"
    :options="mapOptions"
    style="height: 350px"
    role="region"
    :aria-label="
      t(
        'Illustrated historical map over modern London',
        '叠加仿历史插图的现代伦敦地图'
      )
    "
  >
    <LTileLayer
      url-template="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      :options="{ attribution }"
    />
    <LImageOverlay
      url="/london-sketch.svg"
      :bounds="bounds"
      :options="overlayOptions"
      @add="captureOverlay"
      @remove="overlay = undefined"
    />
    <LControl position="topright">
      <button type="button" class="demo-map-button" @click="opacity = 0">
        {{ t('Modern map only', '仅显示现代地图') }}
      </button>
    </LControl>
  </LMap>
  <div class="demo-controls">
    <label class="demo-range" for="history-opacity">
      <span
        >{{ t('Overlay opacity', '叠加层不透明度') }}
        <output>{{ opacity }}%</output></span
      >
      <input
        id="history-opacity"
        v-model.number="opacity"
        type="range"
        min="0"
        max="100"
        step="5"
      />
    </label>
    <small>{{
      t(
        'The overlay is a schematic drawing made for this demo, not an archival map.',
        '叠加层为本示例绘制的示意图，并非历史档案地图。'
      )
    }}</small>
  </div>
</template>
