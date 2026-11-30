<script setup lang="ts">
import english from '../CHANGELOG.md?raw';
import chinese from '../docs/changelog.zh-CN.md?raw';
import { renderChangelog } from './render-changelog';
import SitePreferences from './SitePreferences.vue';
import { localizedHref, t } from './site-locale';

const repository = 'https://github.com/brandonxiang/vueleaflet';
const englishHtml = renderChangelog(english);
const chineseHtml = renderChangelog(chinese);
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
        <a :href="localizedHref('/docs/')">{{ t('Docs', '文档') }}</a>
        <a :href="localizedHref('/changelog/')" aria-current="page">{{
          t('Changelog', '更新日志')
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
  <main id="main" class="shell changelog-page">
    <!-- Render the selected repository Markdown directly; no duplicate website release notes. -->
    <article
      class="release-notes"
      v-html="t(englishHtml, chineseHtml)"
    ></article>
  </main>
</template>
