import { createApp } from 'vue';
import ChangelogPage from './ChangelogPage.vue';
import './site.css';
import './changelog.css';
import { initSiteLocale } from './site-locale';

initSiteLocale('changelog');
createApp(ChangelogPage).mount('#app');
