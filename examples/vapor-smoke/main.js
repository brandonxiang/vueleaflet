import { createVaporApp, vaporInteropPlugin } from 'vue';
import 'leaflet/dist/leaflet.css';
import '../site.css';
import App from './App.vue';
import { initSiteLocale } from '../site-locale';

initSiteLocale('vapor');
createVaporApp(App).use(vaporInteropPlugin).mount('#app');
