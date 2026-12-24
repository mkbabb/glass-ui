<script setup lang="ts">
// atlas's EssayTitle and DashboardHero lines as its letter leaves them, mounted on demand the way
// its browser tests mount them. `window.__mount(name)` answers with the host.
import { createApp, h, type App } from "vue";
import { TextMark } from "@glass/components/text-mark";
const held = (word: string) => h("span", { class: "essay-title__held" }, h(TextMark, null, () => word));
const LINES: Record<string, () => unknown> = {
    interior: () => h("span", { class: "essay-title" }, h("span", { class: "essay-title__live" }, ["The ", held("cliff"), " arrives"])),
    first: () => h("span", { class: "essay-title" }, h("span", { class: "essay-title__live" }, ["The ", held("cliff"), " and the crossing"])),
    hero: () => h("span", { class: "dashboard-hero__label" }, h("span", { class: "dashboard-hero__unit" }, ["Total ", h(TextMark, { class: "dashboard-hero__mark" }, () => h("span", { class: "dashboard-hero__pick" }, "contracted bandwidth"))])),
};
let app: App | null = null, host: HTMLElement | null = null;
Object.assign(window, {
    __mount(name: string) {
        app?.unmount(); host?.remove();
        host = document.createElement("div"); document.body.prepend(host);
        app = createApp({ render: LINES[name] as never }); app.mount(host); return host;
    },
});
</script>
<template><div /></template>
