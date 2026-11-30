import { mount } from '@vue/test-utils';
import {
  Canvas,
  Circle,
  DivIcon,
  GridLayer,
  Icon,
  LeafletMap,
  SVG,
} from 'leaflet';
import { describe, expect, it, vi } from 'vite-plus/test';
import { h, isProxy, nextTick, type VNode } from 'vue';
import {
  LEAFLET_LAYER_PROVIDER,
  LCanvas,
  LDivIcon,
  LGridLayer,
  LIcon,
  LNativeLayer,
  LSVG,
  type GridTileContext,
  type GridTileRenderer,
} from '../index';

const settle = async () => {
  await nextTick();
  await Promise.resolve();
  await Promise.resolve();
};

function mountGrid(renderTile: GridTileRenderer) {
  const element = document.createElement('div');
  Object.defineProperties(element, {
    clientWidth: { value: 128 },
    clientHeight: { value: 128 },
  });
  document.body.append(element);
  const map = new LeafletMap(element, {
    center: [40, 30],
    zoom: 3,
    fadeAnimation: false,
  });
  let layer: GridLayer;
  const onTileload = vi.fn();
  const onTileerror = vi.fn();
  const wrapper = mount(LGridLayer, {
    props: { renderTile, onTileload, onTileerror },
    global: {
      provide: {
        [LEAFLET_LAYER_PROVIDER]: {
          addLayer(value: GridLayer) {
            layer = value;
            map.addLayer(value);
          },
          removeLayer(value: GridLayer) {
            map.removeLayer(value);
          },
        },
      },
    },
  });
  return {
    element,
    onTileload,
    onTileerror,
    get layer() {
      return layer;
    },
    unmount: () => wrapper.unmount(),
    dispose: () => {
      if (wrapper.exists()) wrapper.unmount();
      map.remove();
      element.remove();
    },
  };
}

describe('custom Leaflet wrappers', () => {
  it('replaces and detaches native layers and tears down event listeners', async () => {
    const first = new Circle([0, 0]);
    const second = new Circle([0, 1]);
    const provider = { addLayer: vi.fn(), removeLayer: vi.fn() };
    const onClick = vi.fn();
    const wrapper = mount(LNativeLayer, {
      props: { layer: first, onClick },
      global: { provide: { [LEAFLET_LAYER_PROVIDER]: provider } },
    });
    expect(provider.addLayer).toHaveBeenCalledWith(first);
    first.fire('click');
    expect(onClick).toHaveBeenCalledTimes(1);
    await wrapper.setProps({ layer: second });
    expect(provider.removeLayer).toHaveBeenNthCalledWith(1, first);
    expect(provider.addLayer).toHaveBeenNthCalledWith(2, second);
    first.fire('click');
    second.fire('click');
    expect(onClick).toHaveBeenCalledTimes(2);
    await wrapper.setProps({ layer: null });
    expect(provider.removeLayer).toHaveBeenNthCalledWith(2, second);
    await wrapper.setProps({ layer: first });
    wrapper.unmount();
    first.fire('click');
    expect(onClick).toHaveBeenCalledTimes(2);
    expect(provider.removeLayer).toHaveBeenNthCalledWith(3, first);
  });

  it('renders synchronous tiles and forwards tile rendering failures', async () => {
    const failure = Error('test tile failure');
    const render = vi.fn(({ tile }: GridTileContext) => {
      tile.textContent = 'local tile';
    });
    render.mockImplementationOnce(() => {
      throw failure;
    });
    const grid = mountGrid(render);
    try {
      await settle();
      expect(grid.onTileerror).toHaveBeenCalledWith(
        expect.objectContaining({ error: failure })
      );
      expect(grid.onTileload).toHaveBeenCalled();
      expect(
        grid.element.querySelector('.leaflet-tile-loaded')?.textContent
      ).toBe('local tile');
    } finally {
      grid.dispose();
    }
  });

  it('aborts removed and unmounted tiles and ignores old completions after redraw', async () => {
    const jobs: { context: GridTileContext; resolve: () => void }[] = [];
    const grid = mountGrid(
      (context) =>
        new Promise<void>((resolve) => jobs.push({ context, resolve }))
    );
    try {
      await settle();
      const oldJobs = jobs.splice(0);
      expect(oldJobs.length).toBeGreaterThan(0);
      grid.layer.redraw();
      expect(oldJobs.every(({ context }) => context.signal.aborted)).toBe(true);
      oldJobs.forEach(({ resolve }) => resolve());
      await settle();
      expect(grid.onTileload).not.toHaveBeenCalled();
      expect(jobs.map(({ context: { coords } }) => coords)).toEqual(
        oldJobs.map(({ context: { coords } }) => coords)
      );
      jobs[0].resolve();
      await settle();
      expect(grid.onTileload).toHaveBeenCalledTimes(1);
      grid.unmount();
      expect(jobs.every(({ context }) => context.signal.aborted)).toBe(true);
      jobs.forEach(({ resolve }) => resolve());
      await settle();
      expect(grid.onTileload).toHaveBeenCalledTimes(1);
    } finally {
      grid.dispose();
    }
  });

  it('does not queue a grid layer if the wrapper immediately unmounts', async () => {
    const provider = { addLayer: vi.fn(), removeLayer: vi.fn() };
    const wrapper = mount(LGridLayer, {
      props: { renderTile: vi.fn() },
      global: { provide: { [LEAFLET_LAYER_PROVIDER]: provider } },
    });
    wrapper.unmount();
    await settle();
    expect(provider.addLayer).not.toHaveBeenCalled();
  });

  it('provides raw Leaflet instances through the icon and renderer slots', () => {
    const check = (
      component: VNode,
      options: Record<string, unknown>,
      slot: 'icon' | 'renderer',
      expected: Function
    ) => {
      const receive = vi.fn((scope: Record<string, unknown>) =>
        h('span', String(isProxy(scope[slot])))
      );
      const wrapper = mount(
        h(component.type, { options }, { default: receive })
      );
      try {
        expect(receive.mock.calls[0][0][slot]).toBeInstanceOf(expected);
        expect(wrapper.text()).toBe('false');
      } finally {
        wrapper.unmount();
      }
    };
    check(
      h(LIcon, { options: { iconUrl: 'pin.svg' } }),
      { iconUrl: 'pin.svg' },
      'icon',
      Icon
    );
    check(h(LDivIcon), { html: 'pin' }, 'icon', DivIcon);
    check(h(LCanvas), { tolerance: 3 }, 'renderer', Canvas);
    check(h(LSVG), { padding: 0.5 }, 'renderer', SVG);
  });
});
