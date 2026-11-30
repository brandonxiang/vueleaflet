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

const props = defineProps<{
  locale?: 'en' | 'zh-CN';
  translate?: MapOptions['translate'];
}>();
const t = (english: string, chinese: string) =>
  props.locale === 'zh-CN' ? chinese : english;

const modes = [
  {
    label: t('Send a style', '发送样式参数'),
    value: 'named',
    param: 'contours',
  },
  { label: t('Clear with null', '用 null 清除'), value: 'null', param: null },
  {
    label: t('Clear with undefined', '用 undefined 清除'),
    value: 'undefined',
    param: undefined,
  },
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
  translate: props.translate,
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
    :aria-label="
      t(
        'Map preview of one Web Mercator tile footprint',
        'Web 墨卡托瓦片范围预览'
      )
    "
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
      :aria-label="
        t('Choose the WMS styles parameter', '选择 WMS 的 styles 参数')
      "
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
      stylesSent
        ? `styles=${stylesSent}`
        : t('styles omitted', '已省略 styles 参数')
    }}</output>
    <label class="demo-export">
      {{ t('Generated GetMap URL', '生成的 GetMap URL') }}
      <textarea rows="3" readonly :value="url" spellcheck="false"></textarea>
    </label>
    <small>{{
      t(
        `The square marks tile ${tileZoom}/${tileX}/${tileY}. Leaflet generates the URL and bounding box locally; no WMS server is contacted.`,
        `方框标记瓦片 ${tileZoom}/${tileX}/${tileY}。Leaflet 在本地生成 URL 和边界框，不会访问 WMS 服务器。`
      )
    }}</small>
  </div>
</template>
