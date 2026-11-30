<script setup lang="ts">
import { DivIcon, type DivIconOptions } from 'leaflet';
import { markRaw, type PropType } from 'vue';

const props = defineProps({ options: Object as PropType<DivIconOptions> });
const icon = markRaw(new DivIcon(props.options));

defineSlots<{ default(props: { icon: DivIcon }): unknown }>();
</script>

<template>
  <slot :icon="icon"></slot>
</template>
