<script setup lang="ts">
// The critic's capsule cells (round 1). The builder's `site` cell, with query switches:
// mount=open mounts the dock open (the invitation's `collapse="open"`), face=none drops
// the `#collapsed` face (a dock whose only extra is its capsule), shape=card|rounded the
// dock's shape, hold=0 drops the page's own keepOpen on the popover (a default Popover). A twin with no capsule follows, for each frame's control. The dock is
// exposed as `window.__dock`, the twin as `window.__twin`.
import { computed, onMounted, ref, useTemplateRef } from "vue";
import { DockControl, GlassDock } from "@glass/components/dock";
import DockTrigger from "@glass/components/dock/DockTrigger.vue";
import { Popover, PopoverContent } from "@glass/components/popover";

const props = defineProps<{ cell: string }>();
const q = new URLSearchParams(window.location.search);
const mount = (q.get("mount") ?? "closed") as "open" | "closed";
const face = q.get("face") !== "none";
const shape = (q.get("shape") ?? "pill") as "pill";
const manualHold = q.get("hold") !== "0";
const orientation = computed(() => (props.cell === "vert" ? "vertical" : "horizontal"));
const dir = computed(() => (props.cell === "rtl" ? "rtl" : "ltr"));
const coarse = window.matchMedia("(pointer: coarse)").matches;
const dock = useTemplateRef<InstanceType<typeof GlassDock>>("dock");
const twin = useTemplateRef<InstanceType<typeof GlassDock>>("twin");
const card = ref(1);
function hold(open: boolean): void {
    if (!manualHold) return;
    if (open) dock.value?.keepOpen();
    else dock.value?.release();
}
onMounted(() => {
    (window as unknown as { __dock: unknown }).__dock = dock.value;
    (window as unknown as { __twin: unknown }).__twin = twin.value;
});
</script>

<template>
    <main class="w-page" :dir="dir" :data-cell="cell">
        <button type="button" data-testid="before" class="w-before">before</button>
        <div class="w-row w-foot">
            <GlassDock
                ref="dock"
                :collapse="mount"
                fit-content
                :orientation="orientation"
                :expand-on="coarse ? 'press' : 'hover'"
                backdrop-mode="static"
                :shape="shape"
                aria-label="Cards, theme and music"
                collapsed-label="Open the dock"
                data-testid="dock"
            >
                <DockControl v-for="n in 5" :key="n" type="button" :aria-label="`Card ${n}`" :data-testid="`card${n}`" @click="card = n">{{ n }}</DockControl>
                <template v-if="face" #collapsed><span class="w-face" data-testid="face">Card {{ card }}</span></template>
                <template #capsule>
                    <DockControl type="button" aria-label="Theme" data-testid="theme">◐</DockControl>
                    <Popover @update:open="hold">
                        <DockTrigger for="popover" aria-label="Music" data-testid="music">♪</DockTrigger>
                        <PopoverContent side="top" class="w-pop" data-testid="pop">Now playing</PopoverContent>
                    </Popover>
                </template>
            </GlassDock>
        </div>
        <div class="w-row w-twin">
            <GlassDock
                ref="twin"
                :collapse="mount"
                fit-content
                :orientation="orientation"
                :expand-on="coarse ? 'press' : 'hover'"
                backdrop-mode="static"
                :shape="shape"
                aria-label="Twin"
                collapsed-label="Open the twin"
                data-testid="twin"
            >
                <DockControl v-for="n in 5" :key="n" type="button" :aria-label="`Twin card ${n}`" :data-testid="`tcard${n}`">{{ n }}</DockControl>
                <template v-if="face" #collapsed><span class="w-face" data-testid="tface">Card {{ card }}</span></template>
            </GlassDock>
        </div>
        <button type="button" data-testid="away" class="w-away">away</button>
    </main>
</template>

<style>
.w-page {
    min-block-size: 100vh;
}
.w-row {
    position: fixed;
    inset-inline: 0;
    display: flex;
    justify-content: center;
}
.w-twin {
    top: 120px;
}
.w-foot {
    bottom: 32px;
}
[data-cell="vert"] .w-row {
    inset-inline: auto;
    inset-block: 0;
    flex-direction: column;
}
[data-cell="vert"] .w-foot {
    bottom: 0;
    right: 32px;
}
[data-cell="vert"] .w-twin {
    top: 0;
    left: 160px;
}
.w-before {
    position: fixed;
    top: 8px;
    left: 8px;
}
.w-away {
    position: fixed;
    top: 50%;
    left: 8px;
}
.w-face {
    padding-inline: 0.5rem;
}
.w-pop {
    inline-size: 9rem;
}
</style>
