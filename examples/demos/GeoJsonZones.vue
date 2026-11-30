<script setup lang="ts">
import type { GeoJSONOptions, MapOptions, Path } from 'leaflet';
import type { FeatureCollection, Polygon } from 'geojson';
import { ref } from 'vue';
import { LGeojson, LMap, LTileLayer } from '../../src';
import 'leaflet/dist/leaflet.css';

const props = defineProps<{
  locale?: 'en' | 'zh-CN';
  translate?: MapOptions['translate'];
}>();
const t = (english: string, chinese: string) =>
  props.locale === 'zh-CN' ? chinese : english;

const areas = [
  {
    id: 'west-end',
    name: t('West End', '伦敦西区'),
    sites: 12,
    color: '#126a57',
  },
  {
    id: 'south-bank',
    name: t('South Bank', '南岸'),
    sites: 8,
    color: '#a54418',
  },
  {
    id: 'city',
    name: t('City of London', '伦敦城'),
    sites: 16,
    color: '#5144a0',
  },
];
const rings: number[][][] = [
  [
    [-0.155, 51.505],
    [-0.126, 51.508],
    [-0.123, 51.52],
    [-0.149, 51.523],
    [-0.155, 51.505],
  ],
  [
    [-0.127, 51.497],
    [-0.097, 51.499],
    [-0.099, 51.507],
    [-0.109, 51.507],
    [-0.126, 51.502],
    [-0.127, 51.497],
  ],
  [
    [-0.111, 51.511],
    [-0.083, 51.507],
    [-0.074, 51.518],
    [-0.1, 51.524],
    [-0.111, 51.511],
  ],
];
const geojson: FeatureCollection<Polygon, (typeof areas)[number]> = {
  type: 'FeatureCollection',
  features: areas.map((properties, index) => ({
    type: 'Feature',
    id: properties.id,
    properties,
    geometry: { type: 'Polygon', coordinates: [rings[index]] },
  })),
};
const mapOptions: MapOptions = {
  translate: props.translate,
  center: [51.5105, -0.116],
  zoom: 12,
  scrollWheelZoom: false,
};
const attribution =
  '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
const selected = ref(areas[0]);
const paths = new Map<string, Path>();

function selectArea(area: (typeof areas)[number]) {
  paths.get(selected.value.id)?.setStyle({ fillOpacity: 0.22, weight: 2 });
  selected.value = area;
  paths.get(area.id)?.setStyle({ fillOpacity: 0.49, weight: 3 });
}

const options: GeoJSONOptions = {
  style: (feature) => ({
    color: feature?.properties.color,
    fillOpacity: feature?.id === selected.value.id ? 0.49 : 0.22,
    weight: feature?.id === selected.value.id ? 3 : 2,
  }),
  onEachFeature(feature, layer) {
    const area = feature.properties;
    const path = layer as Path;
    paths.set(area.id, path);
    path.bindTooltip(area.name, { sticky: true });
    path.on('pointerover', () => path.setStyle({ fillOpacity: 0.6 }));
    path.on('pointerout', () =>
      path.setStyle({
        fillOpacity: selected.value.id === area.id ? 0.49 : 0.22,
      })
    );
    path.on('click', () => selectArea(area));
  },
};
</script>

<template>
  <LMap
    id="geojson-example"
    :options="mapOptions"
    style="height: 350px"
    role="region"
    :aria-label="
      t('London GeoJSON planning zones', '伦敦 GeoJSON 规划区域地图')
    "
  >
    <LTileLayer
      url-template="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      :options="{ attribution }"
    />
    <LGeojson :geojson="geojson" :options="options" />
  </LMap>
  <div class="demo-controls">
    <div
      class="demo-buttons"
      role="group"
      :aria-label="t('Select a zone', '选择区域')"
    >
      <button
        v-for="area in areas"
        :key="area.id"
        type="button"
        :aria-pressed="selected.id === area.id"
        @click="selectArea(area)"
      >
        {{ area.name }}
      </button>
    </div>
    <p aria-live="polite">
      <strong>{{ selected.name }}</strong> ·
      {{ t(`${selected.sites} sample sites`, `${selected.sites} 个示例地点`) }}
    </p>
    <small>{{
      t(
        'Illustrative planning zones, not official boundaries.',
        '这些规划区域仅供演示，不代表官方边界。'
      )
    }}</small>
  </div>
</template>
