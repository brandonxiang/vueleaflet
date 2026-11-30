import { ref, watchEffect } from 'vue';

export type SiteLocale = 'en' | 'zh-CN';
type SitePage = 'home' | 'docs' | 'vapor' | 'changelog';
const storageKey = 'vueleaflet.locale';

function parseLocale(value: string | null): SiteLocale | undefined {
  if (value === 'en') return 'en';
  if (value === 'zh' || value === 'zh-CN') return 'zh-CN';
}

function getInitialLocale(): SiteLocale {
  const query = parseLocale(new URLSearchParams(location.search).get('lang'));
  if (query) return query;

  try {
    const saved = parseLocale(localStorage.getItem(storageKey));
    if (saved) return saved;
  } catch {
    // The explicit language switch also works in storage-restricted browsers.
  }

  return /^zh(?:-|$)/i.test(navigator.language) ? 'zh-CN' : 'en';
}

export const locale = ref<SiteLocale>(getInitialLocale());
export const t = (english: string, chinese: string) =>
  locale.value === 'zh-CN' ? chinese : english;

export function localizedHref(path: string) {
  const url = new URL(path, location.origin);
  url.searchParams.set('lang', locale.value);
  return `${url.pathname}${url.search}${url.hash}`;
}

export function setLocale(language: SiteLocale) {
  locale.value = language;
  try {
    localStorage.setItem(storageKey, language);
  } catch {
    // The query parameter still preserves the selection across page loads.
  }
  history.replaceState(history.state, '', localizedHref(location.href));
}

const descriptions = {
  home: [
    'Build interactive Leaflet maps with Vue 3 components. Explore the live demos and create your first map.',
    '使用 Vue 3 组件构建交互式 Leaflet 地图。体验在线示例，并创建你的第一张地图。',
  ],
  docs: [
    'Get started with vueleaflet, check version compatibility, and look up component props, events, and slots.',
    '快速上手 vueleaflet，了解版本兼容性，查阅组件属性、事件和插槽。',
  ],
  changelog: [
    'Release notes, breaking changes, and website updates for vueleaflet.',
    '查看 vueleaflet 的版本说明、破坏性变更和官网更新。',
  ],
  vapor: [
    'Try regular vueleaflet components inside a Vue Vapor app using Vue’s interoperability plugin.',
    '通过 Vue 的互操作插件，在 Vue Vapor 应用中体验常规 vueleaflet 组件。',
  ],
} as const;

const titles = {
  home: ['vueleaflet — Build maps the Vue way', 'vueleaflet — 用 Vue 构建地图'],
  docs: ['Documentation | vueleaflet', '使用文档 | vueleaflet'],
  changelog: ['Changelog | vueleaflet', '更新日志 | vueleaflet'],
  vapor: [
    'Vue Vapor compatibility demo | vueleaflet',
    'Vue Vapor 兼容性示例 | vueleaflet',
  ],
} as const;

export function initSiteLocale(page: SitePage) {
  watchEffect(() => {
    document.documentElement.lang = locale.value;
    const [titleEnglish, titleChinese] = titles[page];
    document.title = t(titleEnglish, titleChinese);
    const [english, chinese] = descriptions[page];
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', t(english, chinese));
  });
}

const leafletChinese: Record<string, string> = {
  'Zoom in': '放大',
  'Zoom out': '缩小',
  'Enter fullscreen': '进入全屏',
  'Exit fullscreen': '退出全屏',
  Layers: '图层',
  'Close popup': '关闭弹窗',
};

export const translateLeaflet = (text: string) =>
  locale.value === 'zh-CN' ? leafletChinese[text] : undefined;
