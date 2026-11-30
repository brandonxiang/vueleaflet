<script setup lang="ts">
import { locale, setLocale, t } from './site-locale';
</script>

<template>
  <div class="language-picker">
    <span aria-hidden="true">{{ t('Language', '语言') }}</span>
    <div
      class="locale-switch"
      role="group"
      :aria-label="t('Site language', '网站语言')"
    >
      <button
        type="button"
        lang="en"
        :aria-pressed="locale === 'en'"
        @click="setLocale('en')"
      >
        English
      </button>
      <button
        type="button"
        lang="zh-CN"
        :aria-pressed="locale === 'zh-CN'"
        @click="setLocale('zh-CN')"
      >
        中文
      </button>
    </div>
  </div>
</template>
