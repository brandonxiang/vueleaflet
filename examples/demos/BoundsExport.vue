<script setup lang="ts">
import type {
  LatLngTuple,
  LeafletPointerEvent,
  MapOptions,
  Marker,
} from 'leaflet';
import type { Feature, Polygon } from 'geojson';
import { computed, ref, watch } from 'vue';
import { LMap, LMarker, LRectangle, LTileLayer } from '../../src';
import 'leaflet/dist/leaflet.css';

const props = defineProps<{
  locale?: 'en' | 'zh-CN';
  translate?: MapOptions['translate'];
}>();
const t = (english: string, chinese: string) =>
  props.locale === 'zh-CN' ? chinese : english;

const mapOptions: MapOptions = {
  translate: props.translate,
  center: [51.508, -0.11],
  zoom: 13,
  minZoom: 11,
  maxBounds: [
    [51.43, -0.28],
    [51.62, 0.04],
  ],
  maxBoundsViscosity: 1,
  scrollWheelZoom: false,
  doubleClickZoom: false,
};
const attribution =
  '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
const first = ref<LatLngTuple>();
const second = ref<LatLngTuple>();
const exportField = ref<HTMLTextAreaElement>();
const copyStatus = ref('');

const bounds = computed<[LatLngTuple, LatLngTuple] | undefined>(() => {
  if (!first.value || !second.value) return;
  const [a, b] = [first.value, second.value];
  const south = Math.min(a[0], b[0]);
  const north = Math.max(a[0], b[0]);
  const west = Math.min(a[1], b[1]);
  const east = Math.max(a[1], b[1]);
  if (south === north || west === east) return;
  return [
    [south, west],
    [north, east],
  ];
});
const geojson = computed(() => {
  if (!bounds.value) return '';
  const [[south, west], [north, east]] = bounds.value;
  // GeoJSON uses [longitude, latitude] and the exterior ring is counter-clockwise.
  const feature: Feature<Polygon> = {
    type: 'Feature',
    properties: {},
    geometry: {
      type: 'Polygon',
      coordinates: [
        [
          [west, south],
          [east, south],
          [east, north],
          [west, north],
          [west, south],
        ],
      ],
    },
  };
  return JSON.stringify(feature, null, 2);
});
watch(geojson, () => {
  copyStatus.value = '';
});

function point(lat: number, lng: number): LatLngTuple {
  return [Number(lat.toFixed(6)), Number(lng.toFixed(6))];
}

function chooseCorner(event: LeafletPointerEvent | MouseEvent) {
  // Ignore the native click: only Leaflet's event includes coordinates.
  if (!('latlng' in event)) return;
  const corner = point(event.latlng.lat, event.latlng.lng);
  if (!first.value || second.value) {
    first.value = corner;
    second.value = undefined;
  } else {
    second.value = corner;
  }
}

function moveCorner(which: 'first' | 'second', event: { target: Marker }) {
  const { lat, lng } = event.target.getLatLng();
  (which === 'first' ? first : second).value = point(lat, lng);
}

function clear() {
  first.value = second.value = undefined;
}

function useSample() {
  first.value = [51.502, -0.121];
  second.value = [51.514, -0.099];
}

async function copyGeoJson() {
  const snapshot = geojson.value;
  if (!snapshot) return;
  try {
    await navigator.clipboard.writeText(snapshot);
    if (geojson.value === snapshot)
      copyStatus.value = t('GeoJSON copied.', 'GeoJSON 已复制。');
  } catch {
    if (geojson.value !== snapshot) return;
    exportField.value?.focus();
    exportField.value?.select();
    copyStatus.value = t(
      'Clipboard unavailable. The GeoJSON is selected for manual copying.',
      '剪贴板不可用，已选中 GeoJSON 以便手动复制。'
    );
  }
}
</script>

<template>
  <LMap
    id="selection-example"
    :options="mapOptions"
    style="height: 350px"
    role="region"
    :aria-label="t('Draw a rectangle on a London map', '在伦敦地图上绘制矩形')"
    @click="chooseCorner"
  >
    <LTileLayer
      url-template="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      :options="{ attribution }"
    />
    <LRectangle
      v-if="bounds"
      :lat-lng-bounds="bounds"
      :options="{
        color: '#176447',
        weight: 3,
        fillOpacity: 0.2,
        interactive: false,
      }"
    />
    <LMarker
      v-if="first"
      id="selection-first"
      :position="first"
      :options="{ draggable: true, title: t('Drag corner A', '拖动角点 A') }"
      @dragend="moveCorner('first', $event)"
    />
    <LMarker
      v-if="second"
      id="selection-second"
      :position="second"
      :options="{ draggable: true, title: t('Drag corner B', '拖动角点 B') }"
      @dragend="moveCorner('second', $event)"
    />
  </LMap>
  <div class="demo-controls">
    <div class="demo-buttons">
      <button type="button" @click="useSample">
        {{ t('Use sample bounds', '使用示例范围') }}
      </button>
      <button v-if="first" type="button" @click="clear">
        {{ t('Clear selection', '清除选区') }}
      </button>
      <button v-if="geojson" type="button" @click="copyGeoJson">
        {{ t('Copy GeoJSON', '复制 GeoJSON') }}
      </button>
    </div>
    <p aria-live="polite">
      {{
        bounds
          ? t(
              'Drag either pin to adjust the rectangle, or click the map to start over.',
              '拖动任一标记调整矩形，或重新点击地图以开始新选区。'
            )
          : second
            ? t(
                'Drag a pin so the rectangle has both width and height.',
                '拖动标记，使矩形同时具有宽度和高度。'
              )
            : first
              ? t('Click a second corner.', '点击第二个角点。')
              : t(
                  'Click two corners on the map, or use the sample bounds.',
                  '在地图上选取两个角点，或使用示例范围。'
                )
      }}
    </p>
    <label v-if="geojson" class="demo-export">
      <span>{{ t('GeoJSON preview', 'GeoJSON 预览') }}</span>
      <textarea
        ref="exportField"
        :value="geojson"
        rows="5"
        readonly
        spellcheck="false"
      />
    </label>
    <p role="status">{{ copyStatus }}</p>
  </div>
</template>
