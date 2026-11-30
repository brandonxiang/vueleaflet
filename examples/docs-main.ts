import { createApp } from 'vue';
import './site.css';
import './docs.css';
import DocsPage from './DocsPage.vue';
import { initSiteLocale } from './site-locale';

initSiteLocale('docs');
createApp(DocsPage).mount('#app');
