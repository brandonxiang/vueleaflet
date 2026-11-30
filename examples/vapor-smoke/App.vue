<script setup vapor>
import { ref } from 'vue';
import { LMap, LMarker, LPopup, LPolyline } from 'vueleaflet';
import SitePreferences from '../SitePreferences.vue';
import { locale, localizedHref, t, translateLeaflet } from '../site-locale';

const website = location.pathname.startsWith('/vapor/')
  ? ''
  : 'https://vueleaflet.brandonxiang.top';
const mounted = ref(true);
const east = ref(false);
const options = {
  center: [51.508, -0.111],
  zoom: 13,
  scrollWheelZoom: false,
  translate: translateLeaflet,
};
const westPoint = [51.508, -0.129];
const eastPoint = [51.508, -0.093];
</script>

<template>
  <a class="skip-link" href="#vapor-main">{{
    t('Skip to content', '跳到主要内容')
  }}</a>
  <header class="site-header vapor-header">
    <div class="shell header-inner">
      <a class="wordmark" :href="website + localizedHref('/')"
        >vueleaflet<span>.</span></a
      >
      <a
        class="github-link back-link"
        :href="website + localizedHref('/#examples')"
        >{{ t('← Back to examples', '← 返回示例') }}</a
      >
      <div class="header-actions"><SitePreferences /></div>
    </div>
  </header>
  <main id="vapor-main" class="shell vapor-page">
    <p class="eyebrow">
      {{ t('EXPERIMENTAL / VUE 3.6 RC', '实验性功能 / VUE 3.6 RC') }}
    </p>
    <h1>{{ t('Vue Vapor compatibility', 'Vue Vapor 兼容性') }}</h1>
    <p v-if="locale === 'en'" class="hero-description">
      This page runs in Vapor mode. The map uses regular Vue components through
      <code>vaporInteropPlugin</code>; it is not a native Vapor map.
    </p>
    <p v-else class="hero-description">
      此页面以 Vapor 模式运行。地图通过 <code>vaporInteropPlugin</code> 使用常规
      Vue 组件，并非原生 Vapor 地图。
    </p>
    <section class="map-card vapor-card" aria-labelledby="vapor-demo-title">
      <h2 id="vapor-demo-title">{{ t('Try the map', '试用地图') }}</h2>
      <p>
        {{
          t(
            'Move the pin and click it to open a popup. Unmount and remount the map to try the same controls again. No map tiles are loaded.',
            '移动标记并点击它以打开弹窗。可以卸载地图，再重新挂载并试用相同的控件。此示例不加载地图瓦片。'
          )
        }}
      </p>
      <div class="demo-buttons vapor-actions">
        <button id="toggle-map" type="button" @click="mounted = !mounted">
          {{
            mounted ? t('Unmount map', '卸载地图') : t('Mount map', '挂载地图')
          }}
        </button>
        <button
          id="move-marker"
          type="button"
          :disabled="!mounted"
          @click="east = !east"
        >
          {{
            east
              ? t('Move marker west', '向西移动标记')
              : t('Move marker east', '向东移动标记')
          }}
        </button>
      </div>
      <div class="map-viewport">
        <LMap
          v-if="mounted"
          :key="locale"
          id="vapor-smoke-map"
          :options="options"
          class="live-map vapor-map"
          role="region"
          :aria-label="
            t(
              'Leaflet interop map with a line and movable pin',
              '包含线条和可移动标记的 Leaflet 互操作地图'
            )
          "
        >
          <LPolyline
            :latlngs="[westPoint, eastPoint]"
            :options="{ color: '#176447', weight: 4 }"
          />
          <LMarker
            id="vapor-smoke-pin"
            :position="east ? eastPoint : westPoint"
            :options="{ title: t('Vapor smoke test marker', 'Vapor 测试标记') }"
          >
            <LPopup>{{
              t(
                'Leaflet popup inside a Vapor app.',
                'Vapor 应用中的 Leaflet 弹窗。'
              )
            }}</LPopup>
          </LMarker>
        </LMap>
        <p v-else class="vapor-map-empty" role="status">
          {{
            t(
              'Map unmounted. Choose “Mount map” to restore it.',
              '地图已卸载，选择“挂载地图”可恢复。'
            )
          }}
        </p>
      </div>
    </section>
    <a
      class="text-link"
      href="https://github.com/brandonxiang/vueleaflet/tree/next/examples/vapor-smoke"
    >
      {{ t('View the example source on GitHub', '在 GitHub 查看示例源码') }}
      <span aria-hidden="true">↗</span>
    </a>
  </main>
</template>
