import {
  LatLng,
  type DivOverlay,
  type DivOverlayOptions,
  type LatLngExpression,
  type Marker,
} from 'leaflet';
import {
  computed,
  inject,
  onBeforeUnmount,
  onMounted,
  onUpdated,
  shallowRef,
  toRaw,
  useSlots,
  watch,
} from 'vue';
import type { MapProvide } from '../core/Map';
import type { MarkerProvide } from '../core/Marker';
import {
  getMapInjectKey,
  getMarkerInjectKey,
  MAP_PROVIDE,
  MARK_PROVIDE,
} from '../utils/injectKey';

interface OverlayProps {
  latlng?: LatLngExpression;
  options?: DivOverlayOptions;
}

export function useLeafletDivOverlay<T extends DivOverlay>(
  props: OverlayProps,
  create: () => T,
  bindToMarker: (marker: Marker, overlay: T) => () => void
) {
  const maps = inject<MapProvide | null>(MAP_PROVIDE, null);
  const markers = inject<MarkerProvide | null>(MARK_PROVIDE, null);
  const mapKey = getMapInjectKey();
  const markerKey = getMarkerInjectKey();
  const slots = useSlots();
  const overlayRef = shallowRef<T>();
  const slotTarget = shallowRef<HTMLElement>();
  let observer: ResizeObserver | undefined;
  let detach: (() => void) | undefined;

  const standalone = computed(() => props.latlng != null);
  const target = computed(() => {
    if (standalone.value) {
      const map = maps?.getMap(mapKey);
      return map ? { map: toRaw(map) } : null;
    }
    const marker = markers?.getMarker(markerKey);
    return marker ? { marker: toRaw(marker) } : null;
  });

  function syncContent() {
    const overlay = overlayRef.value;
    if (!overlay) return;

    if (slots.default && !slotTarget.value) {
      const element = document.createElement('div');
      slotTarget.value = element;
      if (typeof ResizeObserver !== 'undefined') {
        observer = new ResizeObserver(() => {
          if (overlay.isOpen() && overlay.getContent() === element) {
            overlay.update();
          }
        });
        observer.observe(element);
      }
    }

    // Leaflet ignores empty strings in its content update; a space clears old content.
    const content =
      (slots.default ? slotTarget.value : props.options?.content) || ' ';
    if (overlay.getContent() !== content) overlay.setContent(content);
  }

  onMounted(() => {
    overlayRef.value = create();
    syncContent();
  });

  watch(
    [overlayRef, target],
    ([overlay, owner]) => {
      detach?.();
      detach = undefined;
      if (!overlay || !owner) return;

      if (owner.map && props.latlng) {
        const map = owner.map;
        overlay.setLatLng(new LatLng(props.latlng).clone());
        map.addLayer(overlay);
        detach = () => map.removeLayer(overlay);
      } else if (owner.marker) {
        detach = bindToMarker(owner.marker, overlay);
      }
    },
    { flush: 'post' }
  );

  watch(
    () => props.latlng,
    (position) => {
      const overlay = overlayRef.value;
      const previous = overlay?.getLatLng();
      if (
        position &&
        overlay &&
        previous &&
        !previous.equals(position) &&
        target.value?.map
      ) {
        overlay.setLatLng(new LatLng(position).clone());
      }
    },
    { deep: true, flush: 'post' }
  );
  watch(() => props.options?.content, syncContent, { flush: 'post' });
  onUpdated(() => {
    syncContent();
    if (!observer && slots.default && overlayRef.value?.isOpen())
      overlayRef.value.update();
  });

  onBeforeUnmount(() => {
    observer?.disconnect();
    detach?.();
  });

  return slotTarget;
}
