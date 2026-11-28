import { mount } from '@vue/test-utils';
import { LatLng, type LeafletMap } from 'leaflet';
import { describe, expect, it, vi } from 'vite-plus/test';
import { defineComponent, nextTick, ref, toRaw } from 'vue';
import { mapProvide } from '../core/Map';
import LMap from './LMap.vue';

function mapFor(id: string) {
  const map = mapProvide.getMap(`map-${id}`);
  if (!map) throw new Error(`Map ${id} was not mounted`);
  return toRaw(map);
}

describe('LMap view models', () => {
  it('prefers explicit center and zoom and updates the Leaflet view without echoing the same model values', async () => {
    const center = ref(new LatLng(10, 20));
    const Host = defineComponent({
      components: { LMap },
      setup: () => ({ center }),
      template:
        '<LMap id="controlled-map" :options="{ center: [1, 2], zoom: 3 }" :center="center" :zoom="5" />',
    });
    const wrapper = mount(Host, { attachTo: document.body });
    try {
      const map = mapFor('controlled-map');
      expect(map.getCenter()).toEqual(new LatLng(10, 20));
      expect(map.getZoom()).toBe(5);
      center.value.lat = 11;
      await nextTick();
      expect(map.getCenter()).toEqual(new LatLng(11, 20));
      expect(
        wrapper.findComponent(LMap).emitted('update:center')
      ).toBeUndefined();
    } finally {
      wrapper.unmount();
    }
  });

  it('syncs both models after Leaflet changes without a feedback loop and removes its registration', async () => {
    const center = ref<[number, number]>([10, 20]);
    const zoom = ref(5);
    const onMoveend = vi.fn();
    const Host = defineComponent({
      components: { LMap },
      setup: () => ({ center, zoom, onMoveend }),
      template:
        '<LMap id="model-map" v-model:center="center" v-model:zoom="zoom" @moveend="onMoveend" />',
    });
    const wrapper = mount(Host, { attachTo: document.body });
    let underlying: LeafletMap | undefined;
    try {
      underlying = mapFor('model-map');
      underlying.setView([30, 40], 6, { animate: false });
      await nextTick();
      expect(center.value).toEqual([30, 40]);
      expect(zoom.value).toBe(6);
      const mapComponent = wrapper.findComponent(LMap);
      expect(mapComponent.emitted('update:center')).toEqual([[[30, 40]]]);
      expect(mapComponent.emitted('update:zoom')).toEqual([[6]]);
      expect(onMoveend).toHaveBeenCalledTimes(1);

      zoom.value = 8;
      await nextTick();
      expect(underlying.getZoom()).toBe(8);
      expect(mapComponent.emitted('update:zoom')).toEqual([[6]]);

      underlying.setView([31, 41], 8, { animate: false });
      await nextTick();
      expect(mapComponent.emitted('update:center')).toEqual([
        [[30, 40]],
        [[31, 41]],
      ]);
      expect(mapComponent.emitted('update:zoom')).toEqual([[6]]);
    } finally {
      wrapper.unmount();
    }
    expect(mapProvide.getMap('map-model-map')).toBeNull();
    const calls = onMoveend.mock.calls.length;
    underlying?.fire('moveend');
    expect(onMoveend).toHaveBeenCalledTimes(calls);
  });

  it('accepts one model with an initial options fallback and preserves the uncontrolled side', async () => {
    const wrapper = mount(LMap, {
      attachTo: document.body,
      props: {
        id: 'partial-map',
        zoom: 4,
        options: { center: [1, 2], zoom: 3 },
      },
    });
    try {
      const map = mapFor('partial-map');
      expect(map.getZoom()).toBe(4);
      expect(map.getCenter()).toEqual(new LatLng(1, 2));
      map.setView([3, 5], 4, { animate: false });
      await wrapper.setProps({ zoom: 6 });
      expect(map.getCenter()).toEqual(new LatLng(3, 5));
      expect(map.getZoom()).toBe(6);
    } finally {
      wrapper.unmount();
    }
  });

  it('does not reset a panned center when only the zoom prop changes', async () => {
    const wrapper = mount(LMap, {
      attachTo: document.body,
      props: { id: 'independent-map', center: [1, 2], zoom: 3 },
    });
    try {
      const map = mapFor('independent-map');
      map.setView([3, 5], 3, { animate: false });
      await wrapper.setProps({ zoom: 6 });
      expect(map.getCenter()).toEqual(new LatLng(3, 5));
      expect(map.getZoom()).toBe(6);
    } finally {
      wrapper.unmount();
    }
  });

  it('can initialize the view when both models arrive after mount', async () => {
    const wrapper = mount(LMap, {
      attachTo: document.body,
      props: { id: 'deferred-map' },
    });
    try {
      const map = mapFor('deferred-map');
      await wrapper.setProps({ center: [1, 2] });
      await wrapper.setProps({ zoom: 0 });
      expect(map.getCenter()).toEqual(new LatLng(1, 2));
      expect(map.getZoom()).toBe(0);
    } finally {
      wrapper.unmount();
    }
  });
});
