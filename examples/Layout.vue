<script setup lang="ts">
import {
  type LatLngTuple,
  type LeafletEvent,
  DivIcon,
  type TileLayer,
} from 'leaflet';
import { computed, ref } from 'vue';
import { LMap, LMarker, LPolyline, LPopup, LTileLayer } from '../src';
import CodeSnippet from './CodeSnippet.vue';
import ExampleGallery from './ExampleGallery.vue';
import SitePreferences from './SitePreferences.vue';
import { exampleCode, installCommand } from './quick-start';
import { locale, localizedHref, t, translateLeaflet } from './site-locale';

const repository = 'https://github.com/brandonxiang/vueleaflet';
const mapId = 'london-demo';
const initialCenter: LatLngTuple = [51.508, -0.111];
const initialZoom = 13;
const center = ref<LatLngTuple>([...initialCenter]);
const zoom = ref(initialZoom);
const mapOptions = { scrollWheelZoom: false, translate: translateLeaflet };
const tileUrl = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
const tileOptions = {
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  maxZoom: 19,
};
const route: LatLngTuple[] = [
  [51.5007, -0.1246],
  [51.5011, -0.1225],
  [51.502, -0.1196],
  [51.5052, -0.1166],
  [51.5073, -0.1109],
  [51.508, -0.1094],
  [51.5076, -0.1055],
  [51.5083, -0.1018],
  [51.5092, -0.0986],
  [51.5109, -0.0985],
  [51.5138, -0.0984],
];
const places = computed<{ id: string; name: string; point: LatLngTuple }[]>(
  () => [
    {
      id: 'westminster',
      name: t('Westminster', '威斯敏斯特'),
      point: route[0],
    },
    {
      id: 'st-pauls',
      name: t('St Paul’s Cathedral', '圣保罗大教堂'),
      point: route[route.length - 1],
    },
  ]
);
const markerIcon = new DivIcon({
  className: 'demo-pin',
  iconSize: [20, 20],
  iconAnchor: [10, 10],
  popupAnchor: [0, -10],
});
const routeVisible = ref(true);
const tileError = ref(false);
const coordinates = computed(() => {
  const [lat, lng] = center.value;
  const latitude = lat < 0 ? t('S', '南纬') : t('N', '北纬');
  const longitude = lng < 0 ? t('W', '西经') : t('E', '东经');
  return `${Math.abs(lat).toFixed(3)}° ${latitude} / ${Math.abs(lng).toFixed(3)}° ${longitude}`;
});

function watchTiles(event: LeafletEvent) {
  (event.target as TileLayer).once('tileerror', () => {
    tileError.value = true;
  });
}

function resetMap() {
  center.value = [...initialCenter];
  zoom.value = initialZoom;
}

const features = computed(() => [
  {
    number: '01',
    icon: 'layers',
    title: t('Compose in Vue', '用 Vue 组合地图'),
    description: t(
      'Nest tile layers, markers, and popups like any other Vue components. Pass options through props and listen to Leaflet events in your template.',
      '像使用其他 Vue 组件一样嵌套瓦片图层、标记和弹窗。通过 props 传入配置，并在模板中监听 Leaflet 事件。'
    ),
    components: ['LMap', 'LTileLayer', 'LMarker'],
  },
  {
    number: '02',
    icon: 'route',
    title: t('Draw on the map', '在地图上绘制'),
    description: t(
      'Plot routes, draw boundaries, or render GeoJSON. Group related layers and update them as your application state changes.',
      '绘制路线和边界，或渲染 GeoJSON。将相关图层分组，并随应用状态更新。'
    ),
    components: ['LPolyline', 'LPolygon', 'LGeojson'],
  },
  {
    number: '03',
    icon: 'controls',
    title: t('Add your own controls', '添加自定义控件'),
    description: t(
      'Add a scale or layer switcher, or put your own Vue content inside a Leaflet control using a slot.',
      '添加比例尺或图层切换器，也可通过插槽把 Vue 内容放进 Leaflet 控件。'
    ),
    components: ['LControl', 'LControlScale', 'LControlLayers'],
  },
]);

const copiedTarget = ref('');
const failedTarget = ref('');
const copyLabel = computed(() =>
  copiedTarget.value === 'example'
    ? t('Copied!', '已复制')
    : t('Copy code', '复制代码')
);
const copyStatus = computed(() => {
  if (failedTarget.value)
    return t(
      'Clipboard unavailable. Select the text to copy it manually.',
      '剪贴板不可用，请选中文字后手动复制。'
    );
  if (copiedTarget.value === 'example')
    return t('Example code copied.', '示例代码已复制。');
  if (copiedTarget.value === 'install')
    return t('Install command copied.', '安装命令已复制。');
  return '';
});

async function copy(text: string, target: string) {
  failedTarget.value = '';
  try {
    await navigator.clipboard.writeText(text);
    copiedTarget.value = target;
  } catch {
    copiedTarget.value = '';
    failedTarget.value = target;
  }
}
</script>

<template>
  <a class="skip-link" href="#main">{{
    t('Skip to content', '跳到主要内容')
  }}</a>
  <header class="site-header">
    <div class="shell header-inner">
      <a class="wordmark" href="#top"
        ><img src="/mark.svg" alt="" width="32" height="32" />vueleaflet<span
          >.</span
        ></a
      >
      <nav :aria-label="t('Main navigation', '主导航')">
        <a href="#components">{{ t('Components', '组件') }}</a>
        <a href="#examples">{{ t('Examples', '示例') }}</a>
        <a href="#quickstart">{{ t('Quick start', '快速开始') }}</a>
        <a :href="localizedHref('/docs/')">{{ t('Docs', '文档') }}</a>
        <a class="github-nav-link" :href="repository"
          >GitHub <span aria-hidden="true">↗</span></a
        >
      </nav>
      <div class="header-actions">
        <SitePreferences />
        <a class="github-link header-github" :href="repository"
          >GitHub <span aria-hidden="true">↗</span></a
        >
      </div>
    </div>
  </header>

  <main id="main">
    <section id="top" class="hero shell" aria-labelledby="hero-title">
      <div class="hero-copy">
        <p class="eyebrow">
          <span class="status-dot"></span>
          {{ t('VUE 3 COMPONENTS FOR LEAFLET', '面向 Leaflet 的 Vue 3 组件') }}
        </p>
        <h1 id="hero-title" v-if="locale === 'en'">
          Build maps<br />the <em>Vue</em> way.
        </h1>
        <h1 id="hero-title" v-else>用 <em>Vue</em><br />构建地图。</h1>
        <p class="hero-description">
          {{
            t(
              'Make interactive maps with Vue components. Compose layers, markers, and controls in your template, with Leaflet doing the work underneath.',
              '用 Vue 组件构建交互式地图。在模板中组合图层、标记和控件，底层地图交互由 Leaflet 处理。'
            )
          }}
        </p>
        <div class="actions">
          <a class="button primary" href="#quickstart"
            >{{ t('Get started', '开始使用') }}
            <span aria-hidden="true">↘</span></a
          >
          <a class="button secondary" :href="localizedHref('/docs/#api')"
            >{{ t('Component docs', '组件文档') }}
            <span aria-hidden="true">↗</span></a
          >
        </div>
        <div class="install-line">
          <span aria-hidden="true">$</span><code>{{ installCommand }}</code>
          <button type="button" @click="copy(installCommand, 'install')">
            {{
              copiedTarget === 'install'
                ? t('Copied!', '已复制')
                : t('Copy', '复制')
            }}
          </button>
        </div>
        <p v-if="failedTarget === 'install'" class="copy-error">
          {{ copyStatus }}
        </p>
        <p class="sr-only" role="status">{{ copyStatus }}</p>
      </div>

      <figure class="map-card" aria-labelledby="demo-caption">
        <figcaption id="demo-caption" class="map-header">
          <span
            ><span class="status-dot"></span>
            {{ t('LIVE DEMO', '在线演示') }}</span
          >
          <span>{{ t('LONDON, UK', '英国伦敦') }}</span>
        </figcaption>
        <div class="map-viewport">
          <LMap
            :id="mapId"
            :key="locale"
            v-model:center="center"
            v-model:zoom="zoom"
            :options="mapOptions"
            class="live-map"
            role="region"
            :aria-label="t('Interactive London map', '伦敦交互式地图')"
          >
            <LTileLayer
              :url-template="tileUrl"
              :options="tileOptions"
              @add="watchTiles"
            />
            <LPolyline
              v-if="routeVisible"
              :latlngs="route"
              :options="{ color: '#176447', weight: 5, dashArray: '8 9' }"
            />
            <LMarker
              v-for="place in places"
              :id="place.id"
              :key="place.id"
              :position="place.point"
              :options="{ icon: markerIcon, title: place.name }"
            >
              <LPopup :options="{ content: place.name }" />
            </LMarker>
          </LMap>
          <p v-if="tileError" class="tile-note">
            {{
              t(
                'Some map tiles are unavailable. The route and markers still work.',
                '部分地图瓦片不可用，路线和标记仍可使用。'
              )
            }}
          </p>
        </div>
        <div class="map-toolbar">
          <button
            type="button"
            class="route-toggle"
            :aria-pressed="routeVisible"
            @click="routeVisible = !routeVisible"
          >
            <span aria-hidden="true"></span>
            {{ t('Walking route', '步行路线') }}
          </button>
          <button type="button" class="reset-map" @click="resetMap">
            {{ t('Reset view', '重置视图') }} <span aria-hidden="true">↺</span>
          </button>
        </div>
        <p class="map-coordinates">
          <span aria-hidden="true">⌖</span> {{ coordinates }}
        </p>
      </figure>
    </section>

    <section
      id="components"
      class="components-section"
      aria-labelledby="components-title"
    >
      <div class="shell">
        <p class="eyebrow section-index">01 / {{ t('COMPONENTS', '组件') }}</p>
        <div class="section-heading">
          <h2 id="components-title">
            {{ t('The pieces of your map.', '组成地图的组件') }}
          </h2>
          <a class="text-link" :href="localizedHref('/docs/#api')"
            >{{ t('Full component reference', '完整组件参考') }}
            <span aria-hidden="true">↗</span></a
          >
        </div>
        <div class="feature-grid">
          <article
            v-for="feature in features"
            :key="feature.number"
            class="feature-card"
          >
            <div class="feature-top">
              <svg
                viewBox="0 0 24 24"
                width="24"
                height="24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path
                  v-if="feature.icon === 'layers'"
                  d="m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5"
                />
                <path
                  v-else-if="feature.icon === 'route'"
                  d="M7 6a2 2 0 1 0-4 0 2 2 0 0 0 4 0Zm0 0h9a3 3 0 1 1 0 6H8a3 3 0 0 0 0 6h9m0 0a2 2 0 1 1 4 0 2 2 0 0 1-4 0Z"
                />
                <path
                  v-else
                  d="M4 7h5m4 0h7M4 12h10m4 0h2M4 17h2m4 0h10M9 5v4m5 1v4m-8 1v4"
                />
              </svg>
              <span>{{ feature.number }}</span>
            </div>
            <h3>{{ feature.title }}</h3>
            <p>{{ feature.description }}</p>
            <ul
              class="component-tags"
              :aria-label="t('Example components', '示例使用的组件')"
            >
              <li v-for="component in feature.components" :key="component">
                {{ component }}
              </li>
            </ul>
          </article>
        </div>
      </div>
    </section>

    <ExampleGallery />

    <section
      id="quickstart"
      class="quickstart shell"
      aria-labelledby="quickstart-title"
    >
      <div>
        <p class="eyebrow section-index">
          03 / {{ t('QUICK START', '快速开始') }}
        </p>
        <h2 id="quickstart-title" v-if="locale === 'en'">
          Put your first<br />pin on the map.
        </h2>
        <h2 id="quickstart-title" v-else>添加第一个地图标记</h2>
        <ol v-if="locale === 'en'" class="steps">
          <li>
            Install <code>vueleaflet</code>, <code>vue</code>, and
            <code>leaflet</code>.
          </li>
          <li>
            Import Leaflet’s stylesheet and give <code>LMap</code> a height.
          </li>
          <li>Add a tile layer and a marker inside the map.</li>
        </ol>
        <ol v-else class="steps">
          <li>
            安装 <code>vueleaflet</code>、<code>vue</code> 和
            <code>leaflet</code>。
          </li>
          <li>导入 Leaflet 样式表，并为 <code>LMap</code> 设置高度。</li>
          <li>在地图中添加瓦片图层和标记。</li>
        </ol>
        <a class="text-link" :href="localizedHref('/docs/#quick-start')"
          >{{ t('Read the full guide', '阅读完整指南') }}
          <span aria-hidden="true">↗</span></a
        >
      </div>
      <div class="code-card">
        <div class="code-header">
          <span>App.vue</span
          ><button type="button" @click="copy(exampleCode, 'example')">
            {{ copyLabel }}
          </button>
        </div>
        <CodeSnippet
          :source="exampleCode"
          language="vue"
          :label="t('Vue map example', 'Vue 地图示例代码')"
        />
        <p v-if="failedTarget === 'example'" class="copy-error">
          {{ copyStatus }}
        </p>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="shell footer-inner">
      <a class="wordmark" href="#top"
        ><img src="/mark.svg" alt="" width="26" height="26" />vueleaflet<span
          >.</span
        ></a
      >
      <p>
        {{ t('Open source under the MIT license.', '基于 MIT 许可证开源。') }}
      </p>
      <nav :aria-label="t('Project links', '项目链接')">
        <a :href="localizedHref('/changelog/')">{{
          t('Changelog', '更新日志')
        }}</a>
        <a :href="repository">GitHub ↗</a
        ><a href="https://www.npmjs.com/package/vueleaflet">npm ↗</a
        ><a href="https://leafletjs.com/">Leaflet ↗</a>
      </nav>
    </div>
  </footer>
</template>
