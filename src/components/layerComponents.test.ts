import { mount } from '@vue/test-utils';
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vite-plus/test';
import { nextTick } from 'vue';
import {
  LEAFLET_LAYER_PROVIDER,
  type LeafletLayerProvider,
} from '../core/Layer';
import { MAP_PROVIDE } from '../utils/injectKey';
import LLayerGroup from './LLayerGroup.vue';
import LFeatureGroup from './LFeatureGroup.vue';
import LImageOverlay from './LImageOverlay.vue';
import LSVGOverlay from './LSVGOverlay.vue';
import LTileLayerWMS from './LTileLayerWMS.vue';
import LVideoOverlay from './LVideoOverlay.vue';
import LControl from './LControl.vue';
import LPane from './LPane.vue';

const leafletMocks = vi.hoisted(() => ({
  layerGroup: vi.fn(),
  featureGroup: vi.fn(),
  imageOverlay: vi.fn(),
  svgOverlay: vi.fn(),
  videoOverlay: vi.fn(),
  wms: vi.fn(),
  latLngBounds: vi.fn(),
  domCreate: vi.fn(),
  disableClickPropagation: vi.fn(),
  disableScrollPropagation: vi.fn(),
}));

vi.mock('leaflet', () => ({
  LayerGroup: leafletMocks.layerGroup,
  FeatureGroup: leafletMocks.featureGroup,
  ImageOverlay: leafletMocks.imageOverlay,
  SVGOverlay: leafletMocks.svgOverlay,
  VideoOverlay: leafletMocks.videoOverlay,
  WMSTileLayer: Object.assign(leafletMocks.wms, {
    defaultOptions: { opacity: 1 },
  }),
  LatLngBounds: leafletMocks.latLngBounds,
  Control: class {},
  DomUtil: { create: leafletMocks.domCreate },
  DomEvent: {
    disableClickPropagation: leafletMocks.disableClickPropagation,
    disableScrollPropagation: leafletMocks.disableScrollPropagation,
  },
}));

const createProvider = (): LeafletLayerProvider => ({
  addLayer: vi.fn(),
  removeLayer: vi.fn(),
  addControl: vi.fn(),
  removeControl: vi.fn(),
});

describe('new layer components', () => {
  beforeEach(() => {
    class Group {
      addLayer = vi.fn();
      removeLayer = vi.fn();
    }
    class BoundsOverlay {
      setBounds = vi.fn();
    }
    leafletMocks.layerGroup.mockImplementation(Group);
    leafletMocks.featureGroup.mockImplementation(Group);
    leafletMocks.imageOverlay.mockImplementation(
      class extends BoundsOverlay {
        setUrl = vi.fn();
      }
    );
    leafletMocks.svgOverlay.mockImplementation(BoundsOverlay);
    leafletMocks.videoOverlay.mockImplementation(BoundsOverlay);
    leafletMocks.wms.mockImplementation(
      class {
        setUrl = vi.fn();
        setParams = vi.fn();
      }
    );
    leafletMocks.latLngBounds.mockImplementation(function (bounds) {
      return bounds;
    });
    leafletMocks.domCreate.mockReturnValue(document.createElement('div'));
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('adds LLayerGroup to the parent provider and removes it on unmount', async () => {
    const provider = createProvider();
    const wrapper = mount(LLayerGroup, {
      global: {
        provide: {
          [LEAFLET_LAYER_PROVIDER]: provider,
        },
      },
    });

    await nextTick();

    const group = leafletMocks.layerGroup.mock.results[0].value;
    expect(provider.addLayer).toHaveBeenCalledWith(group);

    wrapper.unmount();

    expect(provider.removeLayer).toHaveBeenCalledWith(group);
  });

  it('adds LFeatureGroup to the parent provider and removes it on unmount', async () => {
    const provider = createProvider();
    const wrapper = mount(LFeatureGroup, {
      global: {
        provide: {
          [LEAFLET_LAYER_PROVIDER]: provider,
        },
      },
    });

    await nextTick();

    const group = leafletMocks.featureGroup.mock.results[0].value;
    expect(provider.addLayer).toHaveBeenCalledWith(group);

    wrapper.unmount();

    expect(provider.removeLayer).toHaveBeenCalledWith(group);
  });

  it('updates and removes LImageOverlay', async () => {
    const provider = createProvider();
    const wrapper = mount(LImageOverlay, {
      props: {
        url: 'https://example.com/old.png',
        bounds: [
          [0, 0],
          [1, 1],
        ],
      },
      global: {
        provide: {
          [LEAFLET_LAYER_PROVIDER]: provider,
        },
      },
    });

    await nextTick();

    const overlay = leafletMocks.imageOverlay.mock.results[0].value;
    expect(provider.addLayer).toHaveBeenCalledWith(overlay);

    await wrapper.setProps({ url: 'https://example.com/new.png' });

    expect(overlay.setUrl).toHaveBeenCalledWith('https://example.com/new.png');

    wrapper.unmount();

    expect(provider.removeLayer).toHaveBeenCalledWith(overlay);
  });

  it('updates and removes LVideoOverlay', async () => {
    const provider = createProvider();
    const wrapper = mount(LVideoOverlay, {
      props: {
        url: 'https://example.com/video.mp4',
        bounds: [
          [0, 0],
          [1, 1],
        ],
      },
      global: {
        provide: {
          [LEAFLET_LAYER_PROVIDER]: provider,
        },
      },
    });

    await nextTick();

    const overlay = leafletMocks.videoOverlay.mock.results[0].value;
    expect(provider.addLayer).toHaveBeenCalledWith(overlay);

    const nextBounds = [
      [2, 2],
      [3, 3],
    ];
    await wrapper.setProps({ bounds: nextBounds });

    expect(overlay.setBounds).toHaveBeenCalledWith(nextBounds);

    wrapper.unmount();

    expect(provider.removeLayer).toHaveBeenCalledWith(overlay);
  });

  it('updates and removes LSVGOverlay', async () => {
    const provider = createProvider();
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const wrapper = mount(LSVGOverlay, {
      props: {
        svg,
        bounds: [
          [0, 0],
          [1, 1],
        ],
      },
      global: {
        provide: {
          [LEAFLET_LAYER_PROVIDER]: provider,
        },
      },
    });

    await nextTick();

    const overlay = leafletMocks.svgOverlay.mock.results[0].value;
    expect(provider.addLayer).toHaveBeenCalledWith(overlay);

    const nextBounds = [
      [2, 2],
      [3, 3],
    ];
    await wrapper.setProps({ bounds: nextBounds });

    expect(overlay.setBounds).toHaveBeenCalledWith(nextBounds);

    wrapper.unmount();

    expect(provider.removeLayer).toHaveBeenCalledWith(overlay);
  });

  it('parses trusted SVG markup for the native Leaflet SVG overlay', async () => {
    const provider = createProvider();
    const wrapper = mount(LSVGOverlay, {
      props: {
        svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10" />',
        bounds: [
          [0, 0],
          [1, 1],
        ],
      },
      global: { provide: { [LEAFLET_LAYER_PROVIDER]: provider } },
    });
    try {
      await nextTick();
      const [svg] = leafletMocks.svgOverlay.mock.calls[0];
      expect(svg).toBeInstanceOf(SVGSVGElement);
      expect(svg.getAttribute('viewBox')).toBe('0 0 10 10');
    } finally {
      wrapper.unmount();
    }
  });

  it('updates and removes LTileLayerWMS', async () => {
    const provider = createProvider();
    const wrapper = mount(LTileLayerWMS, {
      props: {
        baseUrl: 'https://example.com/wms',
        options: {
          layers: 'old',
        },
      },
      global: {
        provide: {
          [LEAFLET_LAYER_PROVIDER]: provider,
        },
      },
    });

    await nextTick();

    const layer = leafletMocks.wms.mock.results[0].value;
    expect(provider.addLayer).toHaveBeenCalledWith(layer);

    await wrapper.setProps({
      baseUrl: 'https://example.com/wms-next',
      options: {
        layers: 'next',
        styles: null,
        opacity: 0.5,
      },
    });

    expect(layer.setUrl).toHaveBeenCalledWith('https://example.com/wms-next');
    expect(layer.setParams).toHaveBeenCalledWith({
      layers: 'next',
      styles: null,
    });

    wrapper.unmount();

    expect(provider.removeLayer).toHaveBeenCalledWith(layer);
  });

  it('renders LControl slot content and removes the control on unmount', async () => {
    const provider = createProvider();

    const wrapper = mount(LControl, {
      props: {
        position: 'bottomleft',
      },
      slots: {
        default: '<button>Reset</button>',
      },
      global: {
        provide: {
          [LEAFLET_LAYER_PROVIDER]: provider,
        },
      },
    });

    await nextTick();

    expect(provider.addControl).toHaveBeenCalledTimes(1);

    const control = vi.mocked(provider.addControl).mock.calls[0][0] as {
      onAdd: () => HTMLElement;
    };
    const container = control.onAdd();
    await nextTick();

    expect(container.textContent).toContain('Reset');

    wrapper.unmount();

    expect(provider.removeControl).toHaveBeenCalledWith(control);
  });

  it('creates and removes LPane', async () => {
    const pane = document.createElement('div');
    const map = {
      createPane: vi.fn(() => pane),
    };

    const wrapper = mount(LPane, {
      props: {
        name: 'labels',
        zIndex: 650,
        className: 'labels-pane',
      },
      global: {
        provide: {
          [MAP_PROVIDE]: {
            getMap: () => map,
          },
        },
      },
    });

    await nextTick();

    expect(map.createPane).toHaveBeenCalledWith('labels');
    expect(pane.style.zIndex).toBe('650');
    expect(pane.className).toBe('labels-pane');

    const remove = vi.spyOn(pane, 'remove');
    wrapper.unmount();

    expect(remove).toHaveBeenCalled();
  });
});
