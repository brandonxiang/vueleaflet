import { createApp } from 'vue';
import 'leaflet/dist/leaflet.css';
import './site.css';
import App from './Layout.vue';
import { initSiteLocale } from './site-locale';

initSiteLocale('home');
createApp(App).mount('#app');
