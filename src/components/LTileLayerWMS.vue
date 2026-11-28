<script setup lang="ts">
import { WMSTileLayer, type WMSTileLayerOptions } from 'leaflet';
import { type PropType, useAttrs, watch } from 'vue';
import { useLeafletLayer } from '../composables/useLeafletLayer';
import { layerEvents } from '../utils/events';

type WMSOptionKeys = Extract<
  keyof WMSTileLayerOptions,
  keyof typeof WMSTileLayer.defaultWmsParams
>;
type WMSOptions = Omit<WMSTileLayerOptions, WMSOptionKeys> & {
  [Key in WMSOptionKeys]?: WMSTileLayerOptions[Key] | null;
} & Record<string, unknown>;

const attrs = useAttrs();

const props = defineProps({
  baseUrl: {
    type: String,
    required: true,
  },
  options: {
    type: Object as PropType<WMSOptions>,
    required: false,
  },
});

const wmsLayerRef = useLeafletLayer(
  () =>
    new WMSTileLayer(
      props.baseUrl,
      (props.options ?? {}) as WMSTileLayerOptions
    ),
  {
    attrs,
    events: layerEvents,
  }
);

watch(
  () => props.baseUrl,
  (baseUrl) => {
    wmsLayerRef.value?.setUrl(baseUrl);
  }
);

watch(
  () => props.options,
  (options) => {
    if (options) {
      const params = Object.fromEntries(
        Object.entries(options).filter(
          ([key]) => !(key in WMSTileLayer.defaultOptions)
        )
      );
      wmsLayerRef.value?.setParams(params);
    }
  },
  { deep: true }
);
</script>

<template></template>
