<script setup lang="ts">
import { ref } from 'vue';
import { dependencies } from '../package.json';
import { extensionApi, extensionExample } from './api-extensions';
import { sections } from './api-reference';
import CodeSnippet from './CodeSnippet.vue';
import type { CodeLanguage } from './highlight-code';
import SitePreferences from './SitePreferences.vue';
import { exampleCode, installCommand } from './quick-start';
import { localizedHref, t } from './site-locale';

const repository = 'https://github.com/brandonxiang/vueleaflet';
const snippets: {
  id: string;
  label: string;
  code: string;
  language: CodeLanguage;
}[] = [
  { id: 'install', label: 'Terminal', code: installCommand, language: 'bash' },
  { id: 'example', label: 'App.vue', code: exampleCode, language: 'vue' },
];
const copied = ref('');
const failed = ref('');

async function copy(code: string, id: string) {
  try {
    await navigator.clipboard.writeText(code);
    copied.value = id;
    failed.value = '';
  } catch {
    copied.value = '';
    failed.value = id;
  }
}
</script>

<template>
  <a class="skip-link" href="#main">{{
    t('Skip to content', '跳到主要内容')
  }}</a>
  <header class="site-header">
    <div class="shell header-inner">
      <a class="wordmark" :href="localizedHref('/')"
        ><img src="/mark.svg" alt="" width="32" height="32" />vueleaflet<span
          >.</span
        ></a
      >
      <nav :aria-label="t('Main navigation', '主导航')">
        <a :href="localizedHref('/')">{{ t('Home', '首页') }}</a>
        <a :href="localizedHref('/#examples')">{{ t('Examples', '示例') }}</a>
        <a :href="localizedHref('/docs/')" aria-current="page">{{
          t('Docs', '文档')
        }}</a>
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

  <main id="main" class="shell docs-page">
    <div class="docs-intro">
      <p class="eyebrow">{{ t('DEVELOPER GUIDE', '开发指南') }}</p>
      <h1>{{ t('Documentation', '使用文档') }}</h1>
      <p>
        {{
          t(
            'Create your first map, choose a compatible version, or look up a component.',
            '创建第一张地图、确认版本兼容性，或查阅组件 API。'
          )
        }}
      </p>
    </div>
    <div class="docs-layout">
      <nav class="docs-toc" :aria-label="t('On this page', '本页目录')">
        <a href="#quick-start">{{ t('Quick start', '快速开始') }}</a>
        <a href="#compatibility">{{
          t('Version compatibility', '版本兼容')
        }}</a>
        <a href="#api">{{ t('Component reference', '组件参考') }}</a>
        <a
          v-for="group in sections"
          :key="group.id"
          :href="`#${group.id}`"
          class="docs-toc-child"
          >{{ t(...group.title) }}</a
        >
        <a href="#extension-api">{{ t('Extension API', '扩展 API') }}</a>
      </nav>
      <div class="docs-content">
        <section id="quick-start" aria-labelledby="quick-start-title">
          <h2 id="quick-start-title">{{ t('Quick start', '快速开始') }}</h2>
          <p>
            {{
              t(
                'In an existing Vue 3 project, install the published package and its Leaflet 1.x runtime. Put the example in App.vue. Import Leaflet CSS and give the map a non-zero height.',
                '在现有 Vue 3 项目中，安装已发布的包和 Leaflet 1.x 运行时。将示例放入 App.vue，导入 Leaflet CSS，并给地图设置非零高度。'
              )
            }}
          </p>
          <div v-for="snippet in snippets" :key="snippet.id" class="code-card">
            <div class="code-header">
              <span>{{ snippet.label }}</span>
              <button
                type="button"
                :aria-label="`${t('Copy', '复制')} ${snippet.label}`"
                @click="copy(snippet.code, snippet.id)"
              >
                {{
                  copied === snippet.id
                    ? t('Copied!', '已复制')
                    : t('Copy', '复制')
                }}
              </button>
            </div>
            <CodeSnippet
              :source="snippet.code"
              :language="snippet.language"
              :label="`${snippet.label} · ${t('Source code', '源码')}`"
            />
          </div>
          <p
            role="status"
            :class="{ 'sr-only': !failed || failed === 'extension' }"
          >
            {{
              failed && failed !== 'extension'
                ? t(
                    'Clipboard unavailable. Select the text to copy it manually.',
                    '剪贴板不可用，请选中文字后手动复制。'
                  )
                : copied && copied !== 'extension'
                  ? t('Copied to clipboard.', '已复制到剪贴板。')
                  : ''
            }}
          </p>
        </section>
        <section id="compatibility" aria-labelledby="compatibility-title">
          <h2 id="compatibility-title">
            {{ t('Version compatibility', '版本兼容') }}
          </h2>
          <div class="docs-versions">
            <article>
              <h3>{{ t('Stable release (latest)', '稳定版（latest）') }}</h3>
              <p><code>vueleaflet@3.0.3</code> · <code>Leaflet 1.9.x</code></p>
              <p>
                {{
                  t(
                    'Use the quick start above for Vue 3 projects on Leaflet 1. Do not install Leaflet 2 alongside this release.',
                    '对于使用 Leaflet 1 的 Vue 3 项目，请按上方快速开始接入。不要将此版本与 Leaflet 2 一起安装。'
                  )
                }}
              </p>
            </article>
            <article>
              <h3>{{ t('Beta release (next)', '预览版（next）') }}</h3>
              <p>
                <code>Leaflet {{ dependencies.leaflet }}</code> ·
                <code>Vue {{ dependencies.vue }}</code>
              </p>
              <p>
                {{
                  t(
                    'Install vueleaflet@next to try the Leaflet 2 beta. The interactive gallery and API reference track the main branch and may include newer changes.',
                    '安装 vueleaflet@next 可试用 Leaflet 2 预览版。交互示例和 API 参考跟随 main 分支，可能包含尚未发布的改动。'
                  )
                }}
              </p>
            </article>
          </div>
          <p>
            {{
              t(
                'Migrating to Leaflet 2: switch to named imports, remove @types/leaflet, and use an ESM build. The preview package no longer provides CommonJS or UMD.',
                '迁移到 Leaflet 2：改用具名导入，移除 @types/leaflet，并使用 ESM 构建。预览版不再提供 CommonJS 或 UMD。'
              )
            }}
          </p>
          <p>
            <a :href="localizedHref('/changelog/')">{{
              t('Read the changelog', '查看更新日志')
            }}</a>
            ·
            <a :href="`${repository}/tree/main`">{{
              t('View the main branch', '查看 main 分支')
            }}</a>
            ·
            <a :href="localizedHref('/vapor/')">{{
              t('Vue Vapor interoperability demo', 'Vue Vapor 互操作示例')
            }}</a>
          </p>
        </section>
        <section id="api" aria-labelledby="api-title">
          <h2 id="api-title">{{ t('Component reference', '组件参考') }}</h2>
          <p>
            {{
              t(
                'This reference covers the vueleaflet wrappers on Leaflet 2. Props are read at initialization unless marked reactive. Optional props have no wrapper default unless noted; Leaflet applies its own defaults.',
                '此参考覆盖基于 Leaflet 2 的 vueleaflet 封装组件。除非标明可响应式更新，否则属性仅在初始化时读取。可选属性若未注明默认值，由 Leaflet 应用自身的默认配置。'
              )
            }}
            <a href="https://leafletjs.com/reference-2.0.0.html"
              >{{
                t(
                  'Leaflet 2 options and native API',
                  'Leaflet 2 选项与原生 API'
                )
              }}
              ↗</a
            >
          </p>
          <p>
            {{
              t(
                'The event lists below are what vueleaflet forwards while listeners are attached. Not every Leaflet layer emits every listed event, and events that fire during setup or teardown may not reach listeners. Leaflet events retain their original payload. Legacy mouse aliases still work: mousedown, mouseup, mouseover, mouseout, and mousemove correspond to pointerdown, pointerup, pointerover, pointerout, and pointermove.',
                '下方列出 vueleaflet 在监听器绑定期间转发的事件，并非每类图层都触发全部事件。初始化或卸载时触发的事件可能不会转发。Leaflet 事件会传递原始事件对象。旧鼠标别名仍可用：mousedown、mouseup、mouseover、mouseout、mousemove 分别对应 pointerdown、pointerup、pointerover、pointerout、pointermove。'
              )
            }}
          </p>
          <section
            v-for="group in sections"
            :id="group.id"
            :key="group.id"
            :aria-labelledby="`${group.id}-title`"
            class="docs-group"
          >
            <h3 :id="`${group.id}-title`">{{ t(...group.title) }}</h3>
            <article
              v-for="component in group.components"
              :id="component.names[0]"
              :key="component.names[0]"
              class="docs-component"
            >
              <h4><code>{{ component.names.join(' / ') }}</code></h4>
              <p>{{ t(...component.description) }}</p>
              <dl v-if="component.props" class="docs-props">
                <div
                  v-for="[name, type, required, description] in component.props"
                  :key="name"
                >
                  <dt>
                    <code>{{ name }}</code> <small v-if="required">{{
                      t('Required', '必填')
                    }}</small
                    ><code class="docs-type">{{ type }}</code>
                  </dt>
                  <dd>{{ t(...description) }}</dd>
                </div>
              </dl>
              <p v-if="component.slot">
                <strong>{{ t('Default slot:', '默认插槽：') }}</strong>
                {{ t(...component.slot) }}
              </p>
              <p v-if="component.exposed">
                {{ t(...component.exposed) }}
                <a href="#extension-api">{{
                  t('Extension API', '扩展 API')
                }}</a>
              </p>
              <p v-if="component.events" class="docs-events">
                <strong>{{ t('Supported events:', '支持的事件：') }}</strong
                ><code v-for="event in component.events" :key="event"
                  >@{{ event }}</code
                >
              </p>
              <a
                v-if="component.demo"
                :href="localizedHref(`/?demo=${component.demo}#examples`)"
                >{{
                  component.demoLabel
                    ? t(...component.demoLabel)
                    : t('Open interactive example', '打开交互示例')
                }}
                <span aria-hidden="true">↗</span></a
              >
            </article>
          </section>
        </section>
        <section id="extension-api" aria-labelledby="extension-title">
          <h2 id="extension-title">{{ t('Extension API', '扩展 API') }}</h2>
          <p>
            {{
              t(
                'Use these exports from vueleaflet when wrapping a Leaflet plugin or accessing a native map or marker. Internal composables are not exported.',
                '封装 Leaflet 插件或访问原生地图、标记时，可以从 vueleaflet 导入以下接口。内部组合式函数不对外导出。'
              )
            }}
          </p>
          <dl class="docs-props">
            <div v-for="item in extensionApi" :key="item.signature">
              <dt><code>{{ item.signature }}</code></dt>
              <dd>{{ t(item.description[0], item.description[1]) }}</dd>
            </div>
          </dl>
          <div class="code-card">
            <div class="code-header">
              <span>PluginLayer.vue</span>
              <button
                type="button"
                @click="copy(extensionExample, 'extension')"
              >
                {{
                  copied === 'extension'
                    ? t('Copied!', '已复制')
                    : t('Copy code', '复制代码')
                }}
              </button>
            </div>
            <CodeSnippet
              :source="extensionExample"
              language="vue"
              :label="
                t('Custom Leaflet layer example', '自定义 Leaflet 图层示例')
              "
            />
          </div>
          <p role="status" :class="{ 'sr-only': failed !== 'extension' }">
            {{
              failed === 'extension'
                ? t(
                    'Clipboard unavailable. Select the text to copy it manually.',
                    '剪贴板不可用，请选中文字后手动复制。'
                  )
                : copied === 'extension'
                  ? t('Copied to clipboard.', '已复制到剪贴板。')
                  : ''
            }}
          </p>
        </section>
      </div>
    </div>
  </main>
</template>
