<script setup lang="ts">
import type { LatLngTuple, MapOptions } from 'leaflet';
import { computed, ref } from 'vue';
import { LLayerGroup, LMap, LMarker, LPopup, LTileLayer } from '../../src';
import 'leaflet/dist/leaflet.css';

const props = defineProps<{
  locale?: 'en' | 'zh-CN';
  translate?: MapOptions['translate'];
}>();
const t = (english: string, chinese: string) =>
  props.locale === 'zh-CN' ? chinese : english;

type Amenity = 'wifi' | 'outdoor';
const filters: { id: Amenity; label: string }[] = [
  { id: 'wifi', label: 'Wi-Fi' },
  { id: 'outdoor', label: t('Outdoor seating', '户外座位') },
];
const cafes: {
  id: string;
  name: string;
  point: LatLngTuple;
  amenities: Amenity[];
}[] = [
  {
    id: 'market',
    name: t('Market Street Coffee', '市场街咖啡馆'),
    point: [47.6095, -122.3415],
    amenities: ['wifi', 'outdoor'],
  },
  {
    id: 'pine',
    name: t('Pine & Press', '松林咖啡馆'),
    point: [47.613, -122.3374],
    amenities: ['wifi'],
  },
  {
    id: 'harbor',
    name: t('Harbor Roasters', '港湾烘焙咖啡馆'),
    point: [47.6063, -122.3398],
    amenities: ['outdoor'],
  },
  {
    id: 'union',
    name: t('Union Espresso', '联合意式咖啡馆'),
    point: [47.6091, -122.3307],
    amenities: ['wifi'],
  },
  {
    id: 'garden',
    name: t('Garden Cup', '花园咖啡馆'),
    point: [47.615, -122.3339],
    amenities: ['outdoor', 'wifi'],
  },
  {
    id: 'corner',
    name: t('Corner Kettle', '街角咖啡馆'),
    point: [47.604, -122.3327],
    amenities: [],
  },
];
const mapOptions: MapOptions = {
  translate: props.translate,
  center: [47.6095, -122.336],
  zoom: 14,
  scrollWheelZoom: false,
};
const attribution =
  '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
const selected = ref<Amenity[]>([]);
const visible = computed(() =>
  cafes.filter((cafe) =>
    selected.value.every((filter) => cafe.amenities.includes(filter))
  )
);
const totalCafes = cafes.length;

function popupContent(cafe: (typeof cafes)[number]) {
  // Use text nodes so this example is safe when names come from your own data.
  const content = document.createElement('div');
  const name = document.createElement('strong');
  name.textContent = cafe.name;
  const amenities = filters
    .filter(({ id }) => cafe.amenities.includes(id))
    .map(({ label }) => label);
  content.append(
    name,
    document.createElement('br'),
    amenities.join(' · ') || t('No listed amenities', '暂无设施信息')
  );
  return content;
}
</script>

<template>
  <LMap
    id="coffee-example"
    :options="mapOptions"
    style="height: 350px"
    role="region"
    :aria-label="t('Coffee shop map of Seattle', '西雅图咖啡馆地图')"
  >
    <LTileLayer
      url-template="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      :options="{ attribution }"
    />
    <LLayerGroup>
      <LMarker
        v-for="cafe in visible"
        :id="cafe.id"
        :key="cafe.id"
        :position="cafe.point"
        :options="{ title: cafe.name, alt: cafe.name }"
      >
        <LPopup :options="{ content: popupContent(cafe) }" />
      </LMarker>
    </LLayerGroup>
  </LMap>
  <div class="demo-controls">
    <fieldset class="demo-filters">
      <legend>{{ t('Filter by amenities', '按设施筛选') }}</legend>
      <label v-for="filter in filters" :key="filter.id">
        <input v-model="selected" type="checkbox" :value="filter.id" />
        {{ filter.label }}
      </label>
      <button type="button" :disabled="!selected.length" @click="selected = []">
        {{ t('Clear filters', '清除筛选') }}
      </button>
    </fieldset>
    <p aria-live="polite">
      {{
        t(
          `Showing ${visible.length} of ${totalCafes} sample cafés`,
          `显示 ${visible.length} / ${totalCafes} 家示例咖啡馆`
        )
      }}
    </p>
    <small>{{
      t(
        'Click a pin to see the café’s amenities. Names and locations are fictional.',
        '点击标记查看咖啡馆设施。名称和位置均为虚构。'
      )
    }}</small>
  </div>
</template>
