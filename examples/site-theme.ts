import { ref } from 'vue';

export type ThemePreference = 'system' | 'light' | 'dark';
const storageKey = 'vueleaflet.theme';
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');

function getPreference(): ThemePreference {
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // The selected theme still works in the current page without storage.
  }
  return 'system';
}

export const themePreference = ref<ThemePreference>(getPreference());

function applyTheme() {
  const dark =
    themePreference.value === 'dark' ||
    (themePreference.value === 'system' && prefersDark.matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', dark ? '#101b16' : '#f7f7ef');
}

export function setThemePreference(preference: ThemePreference) {
  themePreference.value = preference;
  try {
    localStorage.setItem(storageKey, preference);
  } catch {
    // The preference still applies for the current page.
  }
  applyTheme();
}

applyTheme();
prefersDark.addEventListener('change', applyTheme);
