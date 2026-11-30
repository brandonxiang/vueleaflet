<script setup lang="ts">
import type { LatLngTuple, MapOptions, TooltipOptions } from 'leaflet';
import { computed, ref } from 'vue';
import {
  LControlFullscreen,
  LMap,
  LMarker,
  LPopup,
  LTileLayer,
  LTooltip,
} from '../../src';
import 'leaflet/dist/leaflet.css';

const props = defineProps<{
  locale?: 'en' | 'zh-CN';
  translate?: MapOptions['translate'];
}>();
const t = (english: string, chinese: string) =>
  props.locale === 'zh-CN' ? chinese : english;

const stops: {
  id: string;
  name: string;
  point: LatLngTuple;
  walk: number;
  bike: number;
}[] = [
  {
    id: 'park',
    name: t('Jardin du Luxembourg', '卢森堡公园'),
    point: [48.8469, 2.3372],
    walk: 15,
    bike: 6,
  },
  {
    id: 'museum',
    name: t('Musée d’Orsay', '奥赛博物馆'),
    point: [48.86, 2.3266],
    walk: 22,
    bike: 9,
  },
  {
    id: 'square',
    name: t('Place des Vosges', '孚日广场'),
    point: [48.8556, 2.3655],
    walk: 28,
    bike: 11,
  },
];
const overview: LatLngTuple = [48.855, 2.346];
const center = ref<LatLngTuple>([...overview]);
const zoom = ref(13);
const mode = ref<'walk' | 'bike'>('walk');
const modeLabel = computed(() =>
  mode.value === 'walk' ? t('Walking', '步行') : t('Cycling', '骑行')
);
const translations: Record<string, string> = {
  'Enter fullscreen': 'Passer en plein écran',
  'Exit fullscreen': 'Quitter le plein écran',
};
const minZoom = 11;
const maxZoom = 17;
const mapOptions: MapOptions = {
  minZoom,
  maxZoom,
  scrollWheelZoom: false,
  translate: (text) => props.translate?.(text) ?? translations[text],
};
const popupOptions = { autoPan: false };
const tooltipOptions: TooltipOptions = { direction: 'top', offset: [0, -10] };
const tileOptions = {
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
};

function focus(point: LatLngTuple = overview, level = 13) {
  center.value = [...point];
  zoom.value = level;
}
</script>

<template>
  <div
    class="demo-buttons"
    role="group"
    :aria-label="t('Choose a Paris landmark', '选择巴黎地标')"
  >
    <button type="button" @click="focus()">
      {{ t('City overview', '城市概览') }}
    </button>
    <button
      v-for="stop in stops"
      :key="stop.id"
      type="button"
      @click="focus(stop.point, 15)"
    >
      {{ stop.name }}
    </button>
  </div>
  <LMap
    id="view-sync-example"
    v-model:center="center"
    v-model:zoom="zoom"
    :options="mapOptions"
    style="height: 350px"
    role="region"
    :aria-label="t('Interactive map of Paris landmarks', '巴黎地标交互地图')"
  >
    <LControlFullscreen />
    <LTileLayer
      url-template="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      :options="tileOptions"
    />
    <LMarker
      v-for="stop in stops"
      :id="`view-sync-${stop.id}`"
      :key="stop.id"
      :position="stop.point"
      :options="{ alt: stop.name }"
    >
      <LTooltip :options="tooltipOptions">
        {{ stop.name }} · {{ stop[mode] }} {{ t('min', '分钟') }}
      </LTooltip>
      <LPopup :options="popupOptions">
        <strong>{{ stop.name }}</strong>
        <div>
          {{ modeLabel }} · {{ stop[mode] }}
          {{ t('min (simulated)', '分钟（模拟）') }}
        </div>
        <button
          class="demo-map-button"
          type="button"
          @click="mode = mode === 'walk' ? 'bike' : 'walk'"
        >
          {{
            mode === 'walk'
              ? t('Switch to cycling', '切换到骑行')
              : t('Switch to walking', '切换到步行')
          }}
        </button>
      </LPopup>
    </LMarker>
  </LMap>
  <div class="demo-controls">
    <label class="demo-range">
      <span>{{ t('Zoom', '缩放级别') }} <output>{{ zoom }}</output></span>
      <input v-model.number="zoom" type="range" :min="minZoom" :max="maxZoom" />
    </label>
    <p>
      {{ t('Center:', '中心：') }} {{ center[0].toFixed(4) }},
      {{ center[1].toFixed(4) }}
    </p>
  </div>
</template>
