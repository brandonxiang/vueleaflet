<script setup lang="ts">
import {
  type LatLngTuple,
  type LeafletEvent,
  type MapOptions,
  Rectangle,
  LayerGroup,
  type LeafletMap,
} from 'leaflet';
import { LControlLayers, LMap, LPolygon, LTileLayer } from '../../src';
import 'leaflet/dist/leaflet.css';

const props = defineProps<{
  locale?: 'en' | 'zh-CN';
  translate?: MapOptions['translate'];
}>();
const t = (english: string, chinese: string) =>
  props.locale === 'zh-CN' ? chinese : english;

const mapOptions: MapOptions = {
  translate: props.translate,
  center: [51.7585, -1.2605],
  zoom: 16,
  scrollWheelZoom: false,
};
const attribution =
  '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
const boundary: LatLngTuple[] = [
  [51.75914, -1.26275],
  [51.7592, -1.25857],
  [51.75746, -1.25842],
  [51.75738, -1.26258],
];

function building(
  name: string,
  use: string,
  [lat, lng]: LatLngTuple,
  color: string
) {
  const content = document.createElement('div');
  const title = document.createElement('strong');
  title.textContent = name;
  content.append(title, document.createElement('br'), use);
  return new Rectangle(
    [
      [lat - 0.00018, lng - 0.0003],
      [lat + 0.00018, lng + 0.0003],
    ],
    { color, weight: 2, fillOpacity: 0.45 }
  ).bindPopup(content);
}

// The Vue layer control accepts ordinary Leaflet layers and layer groups.
const teaching = new LayerGroup([
  building(
    t('Alder Hall', '桤木教学楼'),
    t('Teaching · lecture rooms', '教学 · 阶梯教室'),
    [51.7587, -1.2618],
    '#175f46'
  ),
  building(
    t('Fern Studio', '蕨草工作室'),
    t('Teaching · design workshops', '教学 · 设计工坊'),
    [51.75805, -1.26065],
    '#175f46'
  ),
]);
const dining = new LayerGroup([
  building(
    t('Orchard Café', '果园咖啡馆'),
    t('Dining · coffee and snacks', '餐饮 · 咖啡与小吃'),
    [51.75853, -1.26005],
    '#98500f'
  ),
  building(
    t('Common Table', '共享餐厅'),
    t('Dining · food hall', '餐饮 · 美食广场'),
    [51.75783, -1.26156],
    '#98500f'
  ),
]);
const parking = new LayerGroup([
  building(
    t('North Lot', '北停车场'),
    t('Parking · visitor bays', '停车 · 访客车位'),
    [51.75892, -1.2593],
    '#4e4aa2'
  ),
  building(
    t('South Lot', '南停车场'),
    t('Parking · accessible bays', '停车 · 无障碍车位'),
    [51.75772, -1.25925],
    '#4e4aa2'
  ),
]);
const overlays = {
  [t('Teaching', '教学')]: teaching,
  [t('Dining', '餐饮')]: dining,
  [t('Parking', '停车')]: parking,
};
let initialized = false;

function addDefaultLayers(event: LeafletEvent) {
  if (initialized) return;
  initialized = true; // Adding each group will fire another layeradd event.
  const map = event.target as LeafletMap;
  map.addLayer(teaching).addLayer(dining);
}
</script>

<template>
  <LMap
    id="campus-example"
    :options="mapOptions"
    style="height: 350px"
    role="region"
    :aria-label="
      t(
        'Fictional campus map with a layer switcher',
        '带图层切换器的虚构校园地图'
      )
    "
    @layeradd="addDefaultLayers"
  >
    <LTileLayer
      url-template="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      :options="{ attribution }"
    />
    <LPolygon
      :latlngs="boundary"
      :options="{
        color: '#253b32',
        weight: 2,
        dashArray: '5 7',
        fill: false,
        interactive: false,
      }"
    />
    <LControlLayers :overlays="overlays" :options="{ collapsed: false }" />
  </LMap>
  <div class="demo-controls">
    <p>
      {{
        t(
          'Use the map’s checkboxes to show or hide teaching, dining, and parking. Click a footprint to see what it represents.',
          '使用地图上的复选框来显示或隐藏教学区、餐饮区和停车区。点击建筑区域查看用途。'
        )
      }}
    </p>
    <ul class="component-tags" :aria-label="t('Layer colors', '图层颜色')">
      <li>{{ t('Green · Teaching', '绿色 · 教学') }}</li>
      <li>{{ t('Amber · Dining', '琥珀色 · 餐饮') }}</li>
      <li>{{ t('Purple · Parking', '紫色 · 停车') }}</li>
    </ul>
    <small>{{
      t(
        'This sample campus and its buildings are fictional.',
        '此示例中的校园和建筑均为虚构。'
      )
    }}</small>
  </div>
</template>
