<script setup lang="ts">
import { DefaultIcon, type LatLngTuple, type MapOptions } from 'leaflet';
import { computed, onBeforeUnmount, ref } from 'vue';
import { LMap, LMarker, LPolyline, LPopup, LTileLayer } from '../../src';
import 'leaflet/dist/leaflet.css';

const props = defineProps<{
  locale?: 'en' | 'zh-CN';
  translate?: MapOptions['translate'];
}>();
const t = (english: string, chinese: string) =>
  props.locale === 'zh-CN' ? chinese : english;

const stops: { name: string; point: LatLngTuple }[] = [
  { name: t('Van Ness', '范内斯站'), point: [37.7751, -122.4193] },
  { name: t('Civic Center', '市政中心站'), point: [37.7792, -122.4137] },
  { name: t('Powell Street', '鲍威尔街站'), point: [37.7841, -122.4077] },
  { name: t('Montgomery Street', '蒙哥马利街站'), point: [37.7891, -122.4011] },
  { name: t('Embarcadero', '内河码头站'), point: [37.7929, -122.3968] },
];
const line = stops.map((stop) => stop.point);
const vehicles = [
  {
    id: 'bus-12',
    name: t('Bus 12', '12 路公交'),
    offset: 0,
    icon: new DefaultIcon({ color: '#176447' }),
  },
  {
    id: 'bus-27',
    name: t('Bus 27', '27 路公交'),
    offset: 18,
    icon: new DefaultIcon({ color: '#92400e' }),
  },
];
const travelTime = 60;
const secondsPerLeg = travelTime / (stops.length - 1);
const mapOptions: MapOptions = {
  translate: props.translate,
  center: [37.784, -122.408],
  zoom: 13,
  scrollWheelZoom: false,
};
const attribution =
  '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
const time = ref(0);
const playing = ref(false);
let frame = 0;
let previousFrame: number | undefined;

const buses = computed(() =>
  vehicles.map((vehicle) => {
    const progress = Math.min(
      (time.value + vehicle.offset) / secondsPerLeg,
      stops.length - 1
    );
    const leg = Math.min(Math.floor(progress), stops.length - 2);
    const fraction = progress - leg;
    const [a, b] = [stops[leg].point, stops[leg + 1].point];
    const position: LatLngTuple = [
      a[0] + (b[0] - a[0]) * fraction,
      a[1] + (b[1] - a[1]) * fraction,
    ];
    const status =
      progress < stops.length - 1
        ? t(
            `Next stop: ${stops[leg + 1].name}`,
            `下一站：${stops[leg + 1].name}`
          )
        : t('At the terminus', '已到终点站');
    const east = (b[1] - a[1]) * Math.cos((a[0] * Math.PI) / 180);
    const rotation = (Math.atan2(east, b[0] - a[0]) * 180) / Math.PI;
    return { ...vehicle, position, status, rotation };
  })
);

function tick(now: number) {
  time.value = Math.min(
    travelTime,
    time.value + (now - (previousFrame ?? now)) * 0.004
  );
  previousFrame = now;
  if (time.value < travelTime) frame = requestAnimationFrame(tick);
  else pause();
}

function pause() {
  cancelAnimationFrame(frame);
  previousFrame = undefined;
  playing.value = false;
}

function togglePlayback() {
  if (playing.value) return pause();
  if (time.value === travelTime) time.value = 0;
  playing.value = true;
  frame = requestAnimationFrame(tick);
}

function seek(event: Event) {
  pause();
  time.value = (event.target as HTMLInputElement).valueAsNumber;
}

onBeforeUnmount(pause);
</script>

<template>
  <LMap
    id="bus-example"
    :options="mapOptions"
    style="height: 350px"
    role="region"
    :aria-label="
      t(
        'Simulated bus movement along Market Street',
        '市场街公交车模拟运行地图'
      )
    "
  >
    <LTileLayer
      url-template="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      :options="{ attribution }"
    />
    <LPolyline
      :latlngs="line"
      :options="{ color: '#176447', weight: 5, opacity: 0.8 }"
    />
    <LMarker
      v-for="bus in buses"
      :key="bus.id"
      :id="bus.id"
      :position="bus.position"
      :options="{
        title: bus.name,
        alt: bus.name,
        icon: bus.icon,
        rotation: bus.rotation,
      }"
    >
      <LPopup>{{ bus.name }} · {{ bus.status }}</LPopup>
    </LMarker>
  </LMap>
  <div class="demo-controls">
    <div class="demo-buttons">
      <button type="button" @click="togglePlayback">
        {{ playing ? t('Pause', '暂停') : t('Play', '播放') }}
      </button>
    </div>
    <label class="demo-range" for="bus-time">
      <span
        >{{ t('Simulation time', '模拟时间') }}
        <span aria-hidden="true"
          >{{ Math.floor(time) }} / {{ travelTime }} {{ t('s', '秒') }}</span
        ></span
      >
      <input
        id="bus-time"
        type="range"
        min="0"
        :max="travelTime"
        :value="Math.floor(time)"
        @input="seek"
      />
    </label>
    <small>{{
      t(
        'Two buses follow a sample corridor at 4× speed. Click a bus for its next stop. No live transit data is used.',
        '两辆公交车以 4 倍速度沿示例路线运行。点击车辆查看下一站。本示例不使用实时公交数据。'
      )
    }}</small>
  </div>
</template>
