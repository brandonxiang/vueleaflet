import { mount } from '@vue/test-utils';
import { LayerGroup, ZoomControl, ScaleControl } from 'leaflet';
import { describe, expect, it, vi } from 'vite-plus/test';
import { defineComponent, nextTick, useAttrs } from 'vue';
import { LEAFLET_LAYER_PROVIDER } from '../core/Layer';
import { useLeafletControl } from './useLeafletControl';
import { useLeafletLayer } from './useLeafletLayer';

const createProvider = () => ({
  addLayer: vi.fn(),
  removeLayer: vi.fn(),
  addControl: vi.fn(),
  removeControl: vi.fn(),
});

describe('useLeafletLayer', () => {
  it('creates and registers the layer on the next tick, then removes it on unmount', async () => {
    const provider = createProvider();
    const leafletLayer = new LayerGroup();
    const createLayer = vi.fn(() => leafletLayer);
    const Host = defineComponent({
      setup: () => ({ layer: useLeafletLayer(createLayer) }),
      render: () => null,
    });
    const wrapper = mount(Host, {
      global: { provide: { [LEAFLET_LAYER_PROVIDER]: provider } },
    });

    try {
      expect(wrapper.vm.layer).toBeNull();
      expect(createLayer).not.toHaveBeenCalled();
      expect(provider.addLayer).not.toHaveBeenCalled();

      await nextTick();
      expect(createLayer).toHaveBeenCalledTimes(1);
      expect(wrapper.vm.layer).toBe(leafletLayer);
      expect(provider.addLayer).toHaveBeenCalledExactlyOnceWith(leafletLayer);
      expect(provider.removeLayer).not.toHaveBeenCalled();
    } finally {
      wrapper.unmount();
    }
    expect(provider.removeLayer).toHaveBeenCalledExactlyOnceWith(leafletLayer);
  });

  it('forwards only configured events and stops forwarding after unmount without a provider', async () => {
    const leafletLayer = new LayerGroup();
    const onClick = vi.fn();
    const onRemove = vi.fn();
    const Host = defineComponent({
      setup() {
        useLeafletLayer(() => leafletLayer, {
          attrs: useAttrs(),
          events: ['click'],
        });
        return () => null;
      },
    });
    const wrapper = mount(Host, { attrs: { onClick, onRemove } });

    try {
      await nextTick();
      leafletLayer.fire('click');
      leafletLayer.fire('remove');
      expect(onClick).toHaveBeenCalledExactlyOnceWith(
        expect.objectContaining({ type: 'click', target: leafletLayer })
      );
      expect(onRemove).not.toHaveBeenCalled();
    } finally {
      wrapper.unmount();
    }

    leafletLayer.fire('click');
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});

describe('useLeafletControl', () => {
  it('registers a control on the next tick and removes that same control on unmount', async () => {
    const provider = createProvider();
    const leafletControl = new ZoomControl();
    const Host = defineComponent({
      setup: () => ({ control: useLeafletControl(() => leafletControl) }),
      render: () => null,
    });
    const wrapper = mount(Host, {
      global: { provide: { [LEAFLET_LAYER_PROVIDER]: provider } },
    });

    try {
      expect(wrapper.vm.control).toBeNull();
      expect(provider.addControl).not.toHaveBeenCalled();

      await nextTick();
      expect(wrapper.vm.control).toBe(leafletControl);
      expect(provider.addControl).toHaveBeenCalledExactlyOnceWith(
        leafletControl
      );
      expect(provider.removeControl).not.toHaveBeenCalled();
    } finally {
      wrapper.unmount();
    }
    expect(provider.removeControl).toHaveBeenCalledExactlyOnceWith(
      leafletControl
    );
  });

  it('creates the control even when the provider only handles layers', async () => {
    const provider = { addLayer: vi.fn(), removeLayer: vi.fn() };
    const leafletControl = new ScaleControl();
    const Host = defineComponent({
      setup: () => ({ control: useLeafletControl(() => leafletControl) }),
      render: () => null,
    });
    const wrapper = mount(Host, {
      global: { provide: { [LEAFLET_LAYER_PROVIDER]: provider } },
    });

    try {
      await nextTick();
      expect(wrapper.vm.control).toBe(leafletControl);
    } finally {
      wrapper.unmount();
    }
    expect(provider.addLayer).not.toHaveBeenCalled();
    expect(provider.removeLayer).not.toHaveBeenCalled();
  });
});
