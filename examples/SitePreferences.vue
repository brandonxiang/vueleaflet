<script setup lang="ts">
import LanguageSwitcher from './LanguageSwitcher.vue';
import { t } from './site-locale';
import { setThemePreference, themePreference } from './site-theme';

function changeTheme(event: Event) {
  const value = (event.target as HTMLSelectElement).value;
  if (value === 'system' || value === 'light' || value === 'dark') {
    setThemePreference(value);
  }
}
</script>

<template>
  <div class="site-preferences">
    <LanguageSwitcher />
    <label class="theme-switch">
      <span>{{ t('Theme', '主题') }}</span>
      <select :value="themePreference" @change="changeTheme">
        <option value="system">{{ t('System', '跟随系统') }}</option>
        <option value="light">{{ t('Light', '浅色') }}</option>
        <option value="dark">{{ t('Dark', '深色') }}</option>
      </select>
    </label>
  </div>
</template>
