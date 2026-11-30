<script setup lang="ts">
import {
  type LatLngBoundsExpression,
  type LatLngTuple,
  type LeafletEvent,
  type MapOptions,
  DivIcon,
  SimpleCRS,
  type LeafletMap,
} from 'leaflet';
import { computed, ref } from 'vue';
import { LMap, LMarker, LPopup, LSVGOverlay } from '../../src';
import 'leaflet/dist/leaflet.css';

const props = defineProps<{
  locale?: 'en' | 'zh-CN';
  translate?: MapOptions['translate'];
}>();
const t = (english: string, chinese: string) =>
  props.locale === 'zh-CN' ? chinese : english;

type Room = {
  name: string;
  description: string;
  x: number;
  y: number;
  width: number;
};
const floors: { name: string; rooms: Room[] }[] = [
  {
    name: t('Ground floor', '一层'),
    rooms: [
      {
        name: t('Welcome desk', '服务台'),
        description: t(
          'Tickets, information and accessible entry.',
          '提供售票、咨询和无障碍入口。'
        ),
        x: 18,
        y: 22,
        width: 130,
      },
      {
        name: t('Main gallery', '主展厅'),
        description: t(
          'Start here for the museum highlights.',
          '从这里开始参观博物馆的重点展品。'
        ),
        x: 164,
        y: 22,
        width: 258,
      },
      {
        name: t('Museum shop', '博物馆商店'),
        description: t('Books, prints and gifts.', '出售书籍、版画和礼品。'),
        x: 18,
        y: 142,
        width: 168,
      },
      {
        name: t('Courtyard café', '庭院咖啡馆'),
        description: t(
          'Seating and refreshments beside the courtyard.',
          '庭院旁设有座位，提供饮品和小食。'
        ),
        x: 202,
        y: 142,
        width: 220,
      },
    ],
  },
  {
    name: t('First floor', '二层'),
    rooms: [
      {
        name: t('Design gallery', '设计展厅'),
        description: t(
          'Furniture, posters and industrial design.',
          '展出家具、海报与工业设计作品。'
        ),
        x: 18,
        y: 22,
        width: 235,
      },
      {
        name: t('Reading room', '阅览室'),
        description: t(
          'A quiet room for the museum’s reference collection.',
          '安静阅读博物馆参考资料的空间。'
        ),
        x: 269,
        y: 22,
        width: 153,
      },
      {
        name: t('Workshop', '工作坊'),
        description: t(
          'Hands-on sessions and school visits.',
          '提供动手体验和学校团体参观。'
        ),
        x: 18,
        y: 142,
        width: 210,
      },
      {
        name: t('Print archive', '版画档案室'),
        description: t(
          'Rotating selections from the print collection.',
          '定期轮换展出版画藏品。'
        ),
        x: 244,
        y: 142,
        width: 178,
      },
    ],
  },
];
const width = 440;
const height = 240;
const roomHeight = 76;
const bounds: LatLngBoundsExpression = [
  [0, 0],
  [height, width],
];
const mapOptions: MapOptions = {
  translate: props.translate,
  crs: SimpleCRS,
  center: [height / 2, width / 2],
  zoom: -1,
  minZoom: -3,
  maxZoom: 2,
  zoomSnap: 0.25,
  zoomDelta: 0.5,
  scrollWheelZoom: false,
  attributionControl: false,
};
const icon = new DivIcon({
  className: '',
  iconSize: [16, 16],
  iconAnchor: [8, 8],
  popupAnchor: [0, -8],
  html: '<span aria-hidden="true" style="display:block;width:16px;height:16px;background:#176447;border:2px solid white;border-radius:50%;box-shadow:0 0 0 1px #176447"></span>',
});
const floorIndex = ref(0);
const floor = computed(() => floors[floorIndex.value]);
const roomIndex = ref(0);
const selectedRoom = computed(() => floor.value.rooms[roomIndex.value]);
const plan = computed(() => {
  const namespace = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(namespace, 'svg');
  svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
  svg.setAttribute('role', 'img');
  svg.setAttribute(
    'aria-label',
    t(
      `${floor.value.name} museum floor plan`,
      `博物馆${floor.value.name}平面图`
    )
  );
  function rect(
    x: number,
    y: number,
    w: number,
    h: number,
    fill: string,
    stroke: string
  ) {
    const shape = document.createElementNS(namespace, 'rect');
    for (const [key, value] of Object.entries({
      x,
      y,
      width: w,
      height: h,
      fill,
      stroke,
      'stroke-width': 2,
      rx: 3,
    })) {
      shape.setAttribute(key, String(value));
    }
    svg.append(shape);
  }
  rect(
    1,
    1,
    width - 2,
    height - 2,
    floorIndex.value === 0 ? '#fbf4e0' : '#e8edf9',
    '#425a50'
  );
  for (const room of floor.value.rooms) {
    rect(room.x, room.y, room.width, roomHeight, '#f8fcf6', '#8b9f93');
    const text = document.createElementNS(namespace, 'text');
    text.setAttribute('x', String(room.x + room.width / 2));
    text.setAttribute('y', String(room.y + 27));
    text.setAttribute('text-anchor', 'middle');
    text.setAttribute('font-family', 'system-ui, sans-serif');
    text.setAttribute('font-size', '14');
    text.setAttribute('fill', '#20352e');
    text.textContent = room.name;
    svg.append(text);
  }
  return svg;
});

function roomPosition(room: Room): LatLngTuple {
  // Leaflet uses [y, x] here; the SVG's y-axis points in the opposite direction.
  return [height - (room.y + 50), room.x + room.width / 2];
}

function changeFloor(index: number) {
  floorIndex.value = index;
  roomIndex.value = 0;
}

let fitted = false;
function fitOnFirstLayer(event: LeafletEvent) {
  if (fitted) return;
  fitted = true;
  const map = event.target as LeafletMap;
  const fit = () =>
    map.fitBounds(bounds, { padding: [20, 20], maxZoom: 0, animate: false });
  fit();
  map.on('resize', fit);
  map.once('unload', () => map.off('resize', fit));
}
</script>

<template>
  <LMap
    id="indoor-example"
    :options="mapOptions"
    style="height: 350px"
    role="region"
    :aria-label="t('Indoor map of a fictional museum', '虚构博物馆的室内地图')"
    @layeradd="fitOnFirstLayer"
  >
    <LSVGOverlay :key="floorIndex" :svg="plan" :bounds="bounds" />
    <LMarker
      v-for="(room, index) in floor.rooms"
      :key="`${floorIndex}-${index}`"
      :id="`museum-room-${floorIndex}-${index}`"
      :position="roomPosition(room)"
      :options="{ icon, title: room.name }"
      @click="roomIndex = index"
    >
      <LPopup :options="{ content: room.description }" />
    </LMarker>
  </LMap>
  <div class="demo-controls">
    <div
      class="demo-buttons"
      role="group"
      :aria-label="t('Museum floors', '博物馆楼层')"
    >
      <button
        v-for="(item, index) in floors"
        :key="item.name"
        type="button"
        :aria-pressed="floorIndex === index"
        @click="changeFloor(index)"
      >
        {{ item.name }}
      </button>
    </div>
    <div
      class="demo-buttons"
      role="group"
      :aria-label="t('Rooms on this floor', '本层房间')"
    >
      <button
        v-for="(room, index) in floor.rooms"
        :key="room.name"
        type="button"
        :aria-pressed="roomIndex === index"
        @click="roomIndex = index"
      >
        {{ room.name }}
      </button>
    </div>
    <p aria-live="polite">
      <strong>{{ selectedRoom.name }}</strong> · {{ selectedRoom.description }}
    </p>
    <small>{{
      t(
        'The floor plans are drawn as SVG. This demo uses local building coordinates, not map tiles.',
        '楼层平面图用 SVG 绘制。本示例使用建筑本地坐标，不加载地图瓦片。'
      )
    }}</small>
  </div>
</template>
