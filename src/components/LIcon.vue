<script setup lang="ts">
import { Icon, type IconOptions } from 'leaflet';
import { markRaw, type PropType } from 'vue';

const props = defineProps({
  options: {
    type: Object as PropType<IconOptions & { iconUrl: string }>,
    required: true,
  },
});
const icon = markRaw(new Icon(props.options));

defineSlots<{ default(props: { icon: Icon }): unknown }>();
</script>

<template>
  <slot :icon="icon"></slot>
</template>
