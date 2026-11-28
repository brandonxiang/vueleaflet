import { mount } from '@vue/test-utils';
import { type LatLngTuple, LatLng, Popup } from 'leaflet';
import { describe, expect, it } from 'vite-plus/test';
import { defineComponent, nextTick, ref, toRaw } from 'vue';
import { mapProvide } from '../core/Map';
import { markerProvide } from '../core/Marker';
import LMap from './LMap.vue';
import LMarker from './LMarker.vue';
import LPopup from './LPopup.vue';
import LTooltip from './LTooltip.vue';

const maps = (id: string) => toRaw(mapProvide.getMap(`map-${id}`)!);
const markers = (id: string) => toRaw(markerProvide.getMarker(`marker-${id}`)!);

async function settle() {
  // Marker creation and the post-flush binding watcher can span two ticks.
  await nextTick();
  await nextTick();
}

describe('Leaflet div overlays', () => {
  it('renders a reactive Vue slot in an open popup and removes it when the overlay unmounts', async () => {
    const show = ref(true);
    const count = ref(0);
    const Host = defineComponent({
      components: { LMap, LMarker, LPopup },
      setup: () => ({ show, count }),
      template: `
        <LMap id="popup-map" :options="{ center: [10, 20], zoom: 5, fadeAnimation: false }">
          <LMarker id="popup-pin" :position="[10, 20]">
            <LPopup v-if="show" :options="{ content: 'Fallback content', autoPan: false }">
              <button class="increment" @click="count++">Count: {{ count }}</button>
            </LPopup>
          </LMarker>
        </LMap>`,
    });
    const wrapper = mount(Host, { attachTo: document.body });
    try {
      await settle();
      const marker = markers('popup-pin');
      marker.openPopup();
      const popup = marker.getPopup()!;
      const button = popup
        .getElement()!
        .querySelector<HTMLButtonElement>('.increment')!;
      expect(button.textContent).toBe('Count: 0');
      button.click();
      await nextTick();
      expect(button.textContent).toBe('Count: 1');
      expect(marker.getPopup()).toBe(popup);
      expect(popup.isOpen()).toBe(true);

      show.value = false;
      await settle();
      expect(marker.getPopup()).toBeFalsy();
      expect(popup.isOpen()).toBe(false);
      expect(wrapper.find('.leaflet-popup').exists()).toBe(false);
    } finally {
      wrapper.unmount();
    }
  });

  it('binds a tooltip through a nested Vue wrapper when its marker is created later', async () => {
    const position = ref<LatLngTuple>();
    const text = ref('Station A');
    const PassThrough = defineComponent({ template: '<slot />' });
    const Host = defineComponent({
      components: { LMap, LMarker, LTooltip, PassThrough },
      setup: () => ({ position, text }),
      template: `
        <LMap id="tooltip-map" :options="{ center: [10, 20], zoom: 5 }">
          <LMarker id="tooltip-pin" :position="position">
            <PassThrough><LTooltip><span>{{ text }}</span></LTooltip></PassThrough>
          </LMarker>
        </LMap>`,
    });
    const wrapper = mount(Host, { attachTo: document.body });
    try {
      await settle();
      expect(markerProvide.getMarker('marker-tooltip-pin')).toBeNull();
      position.value = [10, 20];
      await settle();
      const marker = markers('tooltip-pin');
      marker.openTooltip();
      const tooltip = marker.getTooltip()!;
      expect(tooltip.getElement()?.textContent).toBe('Station A');
      text.value = 'Station B';
      await nextTick();
      expect(tooltip.getElement()?.textContent).toBe('Station B');
      expect(tooltip.isOpen()).toBe(true);
    } finally {
      wrapper.unmount();
    }
  });

  it('updates options.content and the position of a standalone popup without recreating it', async () => {
    const text = ref('First');
    const latlng = ref<LatLngTuple>([10, 20]);
    const show = ref(true);
    const Host = defineComponent({
      components: { LMap, LPopup },
      setup: () => ({ text, latlng, show }),
      template: `
        <LMap id="standalone-popup-map" :options="{ center: [10, 20], zoom: 5 }">
          <LPopup v-if="show" :latlng="latlng" :options="{ content: text, autoPan: false }" />
        </LMap>`,
    });
    const wrapper = mount(Host, { attachTo: document.body });
    try {
      await settle();
      const map = maps('standalone-popup-map');
      let layer: Popup | undefined;
      map.eachLayer((item) => {
        if (item instanceof Popup) layer = item;
      });
      const popup = layer!;
      expect(popup.getLatLng()).toEqual(new LatLng(10, 20));
      expect(wrapper.find('.leaflet-popup-content').text()).toBe('First');

      latlng.value[1] = 24;
      text.value = 'Second';
      await settle();
      expect(map.hasLayer(popup)).toBe(true);
      expect(popup.getLatLng()).toEqual(new LatLng(10, 24));
      expect(wrapper.find('.leaflet-popup-content').text()).toBe('Second');

      text.value = '';
      await settle();
      expect(wrapper.find('.leaflet-popup-content').text()).toBe('');
      show.value = false;
      await settle();
      expect(map.hasLayer(popup)).toBe(false);
    } finally {
      wrapper.unmount();
    }
  });
});
