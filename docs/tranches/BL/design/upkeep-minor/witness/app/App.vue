<script setup lang="ts">
import Selected from "./Selected.vue";
import Ring from "./Ring.vue";
import Layer from "./Layer.vue";
import Merge from "./Merge.vue";
defineProps<{ s: string }>();
const scenes: Record<string, unknown> = { selected: Selected, ring: Ring, layer: Layer, merge: Merge };
</script>
<template><main><component :is="scenes[s]" /></main></template>
