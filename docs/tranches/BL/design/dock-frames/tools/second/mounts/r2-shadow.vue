<script setup lang="ts">
// A dock mounted in an open shadow root, with the page's stylesheets copied in.
import { createApp, onBeforeUnmount, onMounted, useTemplateRef, type App } from "vue";
import Inner from "./r2-shadow-inner.vue";

const host = useTemplateRef<HTMLElement>("host");
let app: App | null = null;
onMounted(() => {
    const root = host.value!.attachShadow({ mode: "open" });
    for (const n of document.head.querySelectorAll('link[rel="stylesheet"], style')) root.append(n.cloneNode(true));
    const mount = document.createElement("div");
    root.append(mount);
    app = createApp(Inner);
    app.mount(mount);
    requestAnimationFrame(() => host.value?.setAttribute("data-r2-ready", ""));
});
onBeforeUnmount(() => app?.unmount());
</script>

<template>
    <div class="r2-shadow-page">
        <div ref="host" data-testid="r2-host"></div>
    </div>
</template>

<style scoped>
.r2-shadow-page {
    display: flex;
    justify-content: center;
    padding-top: 96px;
    min-block-size: 700px;
}
</style>
