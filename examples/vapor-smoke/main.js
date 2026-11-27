import { createVaporApp, vaporInteropPlugin } from 'vue';
import 'leaflet/dist/leaflet.css';
import '../site.css';
import App from './App.vue';

createVaporApp(App).use(vaporInteropPlugin).mount('#app');
