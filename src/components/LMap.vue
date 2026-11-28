<script setup lang="ts">
import {
  type PropType,
  computed,
  onBeforeUnmount,
  onMounted,
  provide,
  shallowRef,
  useAttrs,
  watch,
} from 'vue';
import {
  type LatLngExpression,
  type LatLngTuple,
  type MapOptions,
  LatLng,
  LeafletMap,
} from 'leaflet';
import { mapProvide } from '../core/Map';
import { MAP_PROVIDE, getMapInjectKey } from '../utils/injectKey';
import {
  createLeafletLayerProvider,
  LEAFLET_LAYER_PROVIDER,
} from '../core/Layer';
import {
  bindLeafletEventsFromAttrs,
  excludeLeafletListeners,
} from '../composables/useLeafletEvents';
import { mapEvents } from '../utils/events';

defineOptions({ inheritAttrs: false });

const props = defineProps({
  id: {
    type: String,
    required: true,
  },
  options: {
    type: Object as PropType<MapOptions>,
    required: false,
  },
  center: [Array, Object] as PropType<LatLngExpression>,
  zoom: Number,
});

const emit = defineEmits<{
  'update:center': [center: LatLngTuple];
  'update:zoom': [zoom: number];
}>();

const key = getMapInjectKey(props.id);
const mapRef = shallowRef<LeafletMap | null>(null);
const layerProvider = createLeafletLayerProvider();
const attrs = useAttrs();
let unbindEvents: (() => void) | undefined;
let ready = false;
let lastCenter: LatLng | undefined;
let lastZoom: number | undefined;

provide(MAP_PROVIDE, mapProvide);
provide(LEAFLET_LAYER_PROVIDER, layerProvider);

function rememberInitialView() {
  const map = mapRef.value;
  if (!map) return;
  ready = true;
  lastCenter = map.getCenter().clone();
  lastZoom = map.getZoom();
}

function publishView() {
  const map = mapRef.value;
  if (!map || !ready) return;
  const center = map.getCenter();
  const zoom = map.getZoom();
  const centerChanged = !lastCenter?.equals(center);
  const zoomChanged = lastZoom !== zoom;
  lastCenter = center.clone();
  lastZoom = zoom;

  if (
    centerChanged &&
    (props.center === undefined || !center.equals(props.center))
  ) {
    emit('update:center', [center.lat, center.lng]);
  }
  if (zoomChanged && zoom !== props.zoom) emit('update:zoom', zoom);
}

// Snapshot coordinates so in-place mutations are detected without holding the
// same LatLng object that Leaflet uses internally.
const modelCenter = computed(
  () => props.center && new LatLng(props.center).clone()
);

watch(
  [modelCenter, () => props.zoom],
  ([center, zoom], [oldCenter, oldZoom]) => {
    const map = mapRef.value;
    if (!map) return;
    const nextCenter = ready
      ? ((center !== oldCenter ? center : undefined) ?? map.getCenter())
      : (center ?? props.options?.center);
    const nextZoom = ready
      ? ((zoom !== oldZoom ? zoom : undefined) ?? map.getZoom())
      : (zoom ?? props.options?.zoom);
    if (nextCenter === undefined || nextZoom === undefined) return;
    if (
      ready &&
      map.getCenter().equals(nextCenter) &&
      map.getZoom() === nextZoom
    )
      return;
    map.setView(new LatLng(nextCenter).clone(), nextZoom, { animate: false });
  }
);

onMounted(() => {
  const center = props.center ?? props.options?.center;
  const content = new LeafletMap(props.id, {
    ...props.options,
    center: center && new LatLng(center).clone(),
    zoom: props.zoom ?? props.options?.zoom,
  });
  mapRef.value = content;
  content.whenReady(rememberInitialView);
  content.on('moveend', publishView);
  mapProvide.setMap(key, content);
  unbindEvents = bindLeafletEventsFromAttrs(content, attrs, mapEvents);
  layerProvider.setTarget(content);
});

onBeforeUnmount(() => {
  unbindEvents?.();
  const map = mapRef.value;
  if (map) {
    map.off('load', rememberInitialView);
    map.off('moveend', publishView);
    map.remove();
    mapProvide.removeMap(key);
  }
  mapRef.value = null;
  layerProvider.clearTarget();
});

defineExpose({
  id: props.id,
  category: 'map',
});
</script>

<template>
  <div :id="props.id" v-bind="excludeLeafletListeners(attrs, mapEvents)">
    <slot></slot>
  </div>
</template>
