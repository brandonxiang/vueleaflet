export const extensionApi = [
  {
    signature: 'MAP_PROVIDE / MARK_PROVIDE',
    description: [
      'Vue injection keys for the map and marker registries. Inject them from a descendant of LMap or LMarker.',
      '地图和标记注册表的 Vue 注入键。在 LMap 或 LMarker 的后代组件中注入。',
    ],
  },
  {
    signature: 'getMapInjectKey(id?) / getMarkerInjectKey(id?) → string',
    description: [
      'With an ID, returns the corresponding map- or marker- lookup key. Without an ID, call from setup() to find the nearest matching ancestor. Returns an empty string if there is no match.',
      '传入 ID 时返回对应地图或标记的查找键。不传 ID 时在 setup() 中调用，用于查找最近的匹配祖先；没有匹配项时返回空字符串。',
    ],
  },
  {
    signature: 'MapProvide / MarkerProvide (types)',
    description: [
      'Types of the injected registries. getMap(key) and getMarker(key) return the native Leaflet instance or null. Read them after the owning wrapper initializes; the wrappers manage registration and cleanup.',
      '注入注册表的类型。getMap(key) 和 getMarker(key) 返回 Leaflet 原生实例或 null。请在外层组件初始化后读取；注册和清理由外层组件管理。',
    ],
  },
  {
    signature: 'LEAFLET_LAYER_PROVIDER / LeafletLayerProvider (type)',
    description: [
      'Injection key and interface for the nearest layer container. Use addLayer(layer) and pair it with removeLayer(layer) on unmount. addControl(control) and removeControl(control) are optional; controls belong on the map, not a layer group.',
      '最近图层容器的注入键和接口。通过 addLayer(layer) 添加图层，卸载时配对调用 removeLayer(layer)。addControl(control) 和 removeControl(control) 为可选方法；控件应添加到地图，不应添加到图层组。',
    ],
  },
  {
    signature: 'createLeafletLayerProvider(parent?)',
    description: [
      'Creates a provider for a custom container. It queues additions until setTarget(mapOrGroup) is called. Clear pending entries and detach the target with clearTarget() when the container is removed; this method does not remove layers from the previous target.',
      '为自定义容器创建 provider。在调用 setTarget(mapOrGroup) 前，添加操作会排队。容器卸载时调用 clearTarget() 清空队列、解除绑定；此方法不会从原目标移除已经添加的图层。',
    ],
  },
] as const;

export const extensionExample = `<script setup lang="ts">
import { Circle } from 'leaflet';
import { inject, onMounted, onBeforeUnmount } from 'vue';
import {
  LEAFLET_LAYER_PROVIDER,
  type LeafletLayerProvider,
} from 'vueleaflet';

// Place this component under LMap or a layer group.
const container = inject<LeafletLayerProvider>(LEAFLET_LAYER_PROVIDER);
const layer = new Circle([51.508, -0.111], { radius: 500 });

onMounted(() => container?.addLayer(layer));
onBeforeUnmount(() => container?.removeLayer(layer));
</script>

<template></template>`;
