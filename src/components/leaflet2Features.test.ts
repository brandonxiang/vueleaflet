import { mount } from '@vue/test-utils';
import {
  DefaultIcon,
  LatLng,
  LonLatProjection,
  Point,
  ProjectedCRS,
  WMSTileLayer,
} from 'leaflet';
import { describe, expect, it, vi } from 'vite-plus/test';
import { defineComponent, nextTick, ref, shallowRef, toRaw } from 'vue';
import { mapProvide } from '../core/Map';
import { markerProvide } from '../core/Marker';
import { LControlFullscreen, LMap, LMarker, LTileLayerWMS } from '../index';

const view = { center: [15, 30] as [number, number], zoom: 3 };
const getMap = (id: string) => toRaw(mapProvide.getMap(`map-${id}`)!);

async function settle() {
  await nextTick();
  await nextTick();
}

describe('Leaflet 2 features', () => {
  it('reactively rotates a marker and replaces its colored built-in SVG icon', async () => {
    const rotation = ref<number | null>(0);
    const icon = shallowRef(new DefaultIcon({ color: 'crimson' }));
    const Host = defineComponent({
      components: { LMap, LMarker },
      setup: () => ({ view, icon, rotation }),
      template: `<LMap id="rotation-map" :options="view">
        <LMarker id="rotation-pin" :position="view.center" :options="{ rotation, icon }" />
      </LMap>`,
    });
    const wrapper = mount(Host, { attachTo: document.body });
    try {
      await settle();
      const marker = toRaw(markerProvide.getMarker('marker-rotation-pin')!);
      expect(marker.getRotation()).toBe(0);
      expect(marker.getElement()?.getAttribute('src')).toMatch(
        /^data:image\/svg\+xml/
      );
      expect(marker.getElement()?.getAttribute('src')).toContain('crimson');
      icon.value = new DefaultIcon({ color: 'teal' });
      await nextTick();
      expect(marker.getElement()?.getAttribute('src')).toContain('teal');
      expect(marker.getElement()?.getAttribute('src')).not.toContain('crimson');
      rotation.value = 90;
      await nextTick();
      expect(marker.getRotation()).toBe(90);
      rotation.value = null;
      await nextTick();
      expect(marker.getRotation()).toBeNull();
    } finally {
      wrapper.unmount();
    }
  });

  it('mounts a localized fullscreen control and forwards its map events', async () => {
    const onEnter = vi.fn();
    const onExit = vi.fn();
    const labels: Record<string, string> = {
      'Enter fullscreen': 'Plein écran',
      'Exit fullscreen': 'Quitter',
    };
    const options = { ...view, translate: (text: string) => labels[text] };
    const Host = defineComponent({
      components: { LMap, LControlFullscreen },
      setup: () => ({ options, onEnter, onExit }),
      template: `<LMap id="fullscreen-map" :options="options" @enterfullscreen="onEnter" @exitfullscreen="onExit">
        <LControlFullscreen :options="{ pseudo: true }" />
      </LMap>`,
    });
    const wrapper = mount(Host, { attachTo: document.body });
    try {
      await settle();
      const button = wrapper.get('.leaflet-control-fullscreen a');
      expect(button.attributes('title')).toBe('Plein écran');
      await button.trigger('click');
      expect(onEnter).toHaveBeenCalledOnce();
      expect(button.attributes('title')).toBe('Quitter');
      await button.trigger('click');
      expect(onExit).toHaveBeenCalledOnce();
    } finally {
      wrapper.unmount();
    }
  });

  it('passes a ProjectedCRS class through LMap options', () => {
    class TestCRS extends ProjectedCRS {
      static projection = LonLatProjection;
      static resolutions = [2, 1, 0.5];
    }
    const wrapper = mount(LMap, {
      attachTo: document.body,
      props: {
        id: 'projected-map',
        options: { ...view, zoom: 1, crs: TestCRS },
      },
    });
    try {
      const map = getMap('projected-map');
      expect(map.options.crs).toBe(TestCRS);
      expect(map.unproject(map.project(view.center))).toEqual(
        new LatLng(view.center)
      );
    } finally {
      wrapper.unmount();
    }
  });

  it('omits WMS parameters cleared with null or undefined', async () => {
    const styles = ref<string | null | undefined>('warm');
    const Host = defineComponent({
      components: { LMap, LTileLayerWMS },
      setup: () => ({ view, styles }),
      template: `<LMap id="wms-beta-map" :options="view">
        <LTileLayerWMS base-url="https://example.test/wms" :options="{ layers: 'demo', styles, opacity: 0.7 }" />
      </LMap>`,
    });
    const wrapper = mount(Host, { attachTo: document.body });
    try {
      await settle();
      let layer: WMSTileLayer | undefined;
      getMap('wms-beta-map').eachLayer((candidate) => {
        if (candidate instanceof WMSTileLayer) layer = candidate;
      });
      const coord = Object.assign(new Point(4, 4), { z: view.zoom });
      const query = () => new URL(layer!.getTileUrl(coord)).searchParams;
      expect(query().get('styles')).toBe('warm');
      styles.value = null;
      await nextTick();
      expect(query().has('styles')).toBe(false);
      expect(query().has('opacity')).toBe(false);
      styles.value = 'cool';
      await nextTick();
      expect(query().get('styles')).toBe('cool');
      styles.value = undefined;
      await nextTick();
      expect(query().has('styles')).toBe(false);
    } finally {
      wrapper.unmount();
    }
  });
});
