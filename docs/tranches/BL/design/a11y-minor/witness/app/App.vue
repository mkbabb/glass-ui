<script setup lang="ts">
import { defineAsyncComponent } from "vue";
import Edges from "./Edges.vue";
const s = new URLSearchParams(location.search).get("s");
const Scene = {
    form: defineAsyncComponent(() => import("./Form.vue")),
    find: defineAsyncComponent(() => import("./Find.vue")),
    text: defineAsyncComponent(() => import("./Text.vue")),
    edges: Edges,
    loops: defineAsyncComponent(() => import("./Loops.vue")),
    marks: defineAsyncComponent(() => import("./Marks.vue")),
    rest: defineAsyncComponent(() => import("./Rest.vue")),
    parts: defineAsyncComponent(() => import("./Parts.vue")),
}[s ?? "form"];
</script>
<template><main class="p-6 grid gap-4 max-w-3xl"><h1 class="text-body">Witness</h1><component :is="Scene" /></main></template>
