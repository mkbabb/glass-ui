<script setup lang="ts">
// The critic's strip and hint page (round 1), one section per `which`:
//   paint-ltr  the lane's solid strip (ten red tabs, no tab padding), left to right
//   paint-rtl  the same strip under dir="rtl"
//   ends-first eight labelled tabs, the first selected
//   ends-last  eight labelled tabs, the last selected
//   shadow     two rows of icon buttons with hints on top, mounted in a shadow root with
//              reka's ConfigProvider sending the hints into a layer in that root
import { h, onBeforeUnmount, onMounted, ref, createApp, type App } from "vue";
import { ConfigProvider } from "reka-ui";
import { Bold, Italic, Underline, Strikethrough, Link, Image, List, Quote } from "@lucide/vue";
import { SegmentedTabs } from "@glass/components/tabs";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@glass/components/tooltip";
import { Button } from "@glass/components/button";

const props = defineProps<{ which: string }>();

const labels = ["Overview", "Figures", "Methods", "Results", "Discussion", "Sources", "Appendix", "Errata", "Notes", "Index"];
const opts = (n: number) => labels.slice(0, n).map((label, i) => ({ value: `t${i}`, label }));
const paint = ref("t4");
const first = ref("t0");
const last = ref("t7");

const host = ref<HTMLElement | null>(null);
let inner: App | null = null;

onMounted(() => {
    if (props.which !== "shadow" || !host.value) return;
    const root = host.value.attachShadow({ mode: "open" });
    root.adoptedStyleSheets = [...document.styleSheets].map((s) => {
        const c = new CSSStyleSheet();
        c.replaceSync([...s.cssRules].map((r) => r.cssText).join("\n"));
        return c;
    });
    const box = document.createElement("div");
    box.className = "glass-root";
    root.append(box);
    const layer = document.createElement("div");
    layer.className = "glass-layer";
    const upper = [
        { k: "u1", icon: Bold, label: "Bold" },
        { k: "u2", icon: Italic, label: "Italic" },
        { k: "u3", icon: Underline, label: "Underline" },
        { k: "u4", icon: Strikethrough, label: "Strike" },
    ];
    const lower = [
        { k: "l1", icon: Link, label: "Insert a link to another page" },
        { k: "l2", icon: Image, label: "Insert an image from your files" },
        { k: "l3", icon: List, label: "Start a bulleted list" },
        { k: "l4", icon: Quote, label: "Quote the selected text" },
    ];
    const row = (items: typeof upper) =>
        h(
            "div",
            { style: "display:flex;gap:4px" },
            items.map((t) =>
                h(Tooltip, { key: t.k }, () => [
                    h(TooltipTrigger, { asChild: true }, () =>
                        h(Button, { iconOnly: true, emphasis: "quiet", "aria-label": t.label, "data-k": t.k }, () => h(t.icon)),
                    ),
                    h(TooltipContent, { "data-hint": t.k }, () => t.label),
                ]),
            ),
        );
    inner = createApp({
        render: () =>
            h(ConfigProvider, { teleportTo: layer }, () =>
                h(TooltipProvider, null, () =>
                    h("div", { style: "display:grid;gap:4px;width:fit-content;margin:0 auto" }, [row(upper), row(lower)]),
                ),
            ),
    });
    const mountAt = document.createElement("div");
    box.append(mountAt, layer);
    inner.mount(mountAt);
});
onBeforeUnmount(() => inner?.unmount());
</script>

<template>
    <section class="c-section">
        <div v-if="which === 'paint-ltr'" data-testid="box" class="c-box" dir="ltr">
            <SegmentedTabs v-model="paint" :options="opts(10)" class="c-paint" aria-label="Solid">
                <template #option="{ option }">
                    <span class="c-solid">{{ option.label }}</span>
                </template>
            </SegmentedTabs>
        </div>
        <div v-else-if="which === 'paint-rtl'" data-testid="box" class="c-box" dir="rtl">
            <SegmentedTabs v-model="paint" :options="opts(10)" class="c-paint" aria-label="Solid">
                <template #option="{ option }">
                    <span class="c-solid">{{ option.label }}</span>
                </template>
            </SegmentedTabs>
        </div>
        <div v-else-if="which === 'ends-first'" data-testid="box" class="c-box">
            <SegmentedTabs v-model="first" :options="opts(8)" aria-label="First" />
        </div>
        <div v-else-if="which === 'ends-last'" data-testid="box" class="c-box">
            <SegmentedTabs v-model="last" :options="opts(8)" aria-label="Last" />
        </div>
        <div v-else-if="which === 'shadow'" ref="host" data-testid="host" class="c-host" />
    </section>
</template>

<style>
.c-section {
    margin: 220px auto 0;
    width: fit-content;
    display: grid;
    gap: 24px;
}
.c-box {
    width: 320px;
    display: flex;
}
.c-paint .segmented-tab {
    padding: 0;
}
.c-solid {
    display: block;
    padding: 0.25rem 1rem;
    background: rgb(200 30 30);
    color: white;
}
.c-host {
    width: 480px;
}
</style>
