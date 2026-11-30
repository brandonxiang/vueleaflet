<script setup lang="ts">
import { Circle, type LatLngTuple, type MapOptions } from 'leaflet';
import { ref } from 'vue';
import {
  LCanvas,
  LCircleMarker,
  LDivIcon,
  LGridLayer,
  LIcon,
  LLayerGroup,
  LMap,
  LMarker,
  LNativeLayer,
  LPolyline,
  LSVG,
  type GridTileRenderer,
} from 'vueleaflet';
import 'leaflet/dist/leaflet.css';

const props = defineProps<{
  locale?: 'en' | 'zh-CN';
  translate?: MapOptions['translate'];
}>();
const t = (english: string, chinese: string) =>
  props.locale === 'zh-CN' ? chinese : english;
const center: LatLngTuple = [51.508, -0.11];
const west: LatLngTuple = [51.508, -0.134];
const east: LatLngTuple = [51.508, -0.086];
const showCircle = ref(true);
const circle = new Circle(center, {
  radius: 620,
  color: '#0f766e',
  fillOpacity: 0.13,
});
const svg =
  '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28"><circle cx="14" cy="14" r="12" fill="#047857" stroke="white" stroke-width="3"/></svg>';
const iconUrl = `data:image/svg+xml,${encodeURIComponent(svg)}`;

const renderTile: GridTileRenderer = ({ tile, coords: { x, y, z }, size }) => {
  const canvas = document.createElement('canvas');
  canvas.width = size.x;
  canvas.height = size.y;
  tile.append(canvas);
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = (x + y) % 2 ? '#e0f2fe' : '#eff6ff';
  ctx.fillRect(0, 0, size.x, size.y);
  ctx.strokeStyle = '#91b3cf';
  ctx.strokeRect(0.5, 0.5, size.x - 1, size.y - 1);
  ctx.fillStyle = '#25446b';
  ctx.font = '13px monospace';
  ctx.fillText(`z${z} / ${x} / ${y}`, 10, 22);
};
</script>

<template>
  <LCanvas v-slot="{ renderer }">
    <LMap
      id="custom-tiles-example"
      :center="center"
      :zoom="13"
      :options="{
        renderer,
        minZoom: 11,
        maxZoom: 16,
        scrollWheelZoom: false,
        attributionControl: false,
        translate: props.translate,
      }"
      style="height: 350px; background: #e0f2fe"
      role="region"
      :aria-label="t('Custom tile map', '自定义瓦片地图')"
    >
      <LGridLayer :render-tile="renderTile" :options="{ noWrap: true }" />
      <LLayerGroup>
        <LNativeLayer :layer="showCircle ? circle : null" />
      </LLayerGroup>
      <LCircleMarker
        :latlng="center"
        :options="{ radius: 5, color: '#164e63' }"
      />
      <LSVG v-slot="{ renderer: svgRenderer }">
        <LPolyline
          :latlngs="[west, east]"
          :options="{
            renderer: svgRenderer,
            color: '#7c3aed',
            dashArray: '4 8',
          }"
        />
      </LSVG>
      <LIcon v-slot="{ icon }" :options="{ iconUrl, iconSize: [28, 28] }">
        <LMarker
          id="custom-image-pin"
          :latlng="west"
          :options="{ icon, title: t('Image icon', '图片图标') }"
        />
      </LIcon>
      <LDivIcon
        v-slot="{ icon }"
        :options="{
          html: '★',
          className: 'custom-tile-star',
          iconSize: [28, 28],
        }"
      >
        <LMarker
          id="custom-html-pin"
          :latlng="east"
          :options="{ icon, title: t('HTML icon', 'HTML 图标') }"
        />
      </LDivIcon>
    </LMap>
  </LCanvas>
  <p>
    <label>
      <input v-model="showCircle" type="checkbox" />
      {{ t('Show the native Leaflet circle', '显示 Leaflet 原生圆形') }}
    </label>
  </p>
</template>

<style scoped>
:deep(.custom-tile-star) {
  display: grid;
  place-items: center;
  border: 2px solid white;
  border-radius: 50%;
  background: #7c3aed;
  color: white;
  font-size: 16px;
}
</style>
