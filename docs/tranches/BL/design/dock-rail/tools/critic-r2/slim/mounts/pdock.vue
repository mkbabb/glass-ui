<script setup lang="ts">
// The critic's dock page: a collapsing horizontal dock, centred, with a leading and a
// trailing persistent seat and a border rim placed in the dock's own box (as fourier's
// AppDock teleports its reading rim), and a run with no current seat. One seat in the run
// carries a site's own unlayered `transition: opacity 144ms`, which glass's reduced-motion
// fallback promises to leave alone (a11y-overrides.css).
import { onMounted, ref, useTemplateRef } from "vue";
import { DockControl, GlassDock } from "@glass/components/dock";
import { ScrollProgressRim } from "@glass/components/scroll-progress-rim";
import { Box, Home, Layers, Palette, Sparkles, Type, User } from "@lucide/vue";

const SEATS = [
    { id: "a", title: "Surfaces", icon: Layers },
    { id: "b", title: "Colour", icon: Palette },
    { id: "c", title: "Type", icon: Type },
    { id: "d", title: "Objects", icon: Box },
];
const d = useTemplateRef<InstanceType<typeof GlassDock>>("d");
const host = ref<HTMLElement | null>(null);
const faded = ref(false);
(window as unknown as { __pd: unknown }).__pd = {
    expand: () => d.value?.expand(),
    collapse: () => d.value?.collapse(),
    fade: (on: boolean) => {
        faded.value = on;
    },
};
onMounted(() => {
    host.value = document.querySelector<HTMLElement>("[data-testid=pd]");
});
</script>

<template>
    <div class="pd-page" data-ready>
        <GlassDock ref="d" collapse="closed" expand-on="press" collapsed-label="Tools" data-testid="pd">
            <template #persistent>
                <DockControl type="button" aria-label="Home" data-p="start"><Home class="h-4 w-4" aria-hidden="true" /></DockControl>
            </template>
            <template #collapsed>
                <span class="pd-face" aria-hidden="true"><Layers class="h-4 w-4" /></span>
            </template>
            <DockControl
                v-for="s in SEATS"
                :key="s.id"
                type="button"
                :aria-label="s.title"
                :data-seat="s.id"
            >
                <component :is="s.icon" class="h-4 w-4" aria-hidden="true" />
            </DockControl>
            <DockControl type="button" aria-label="Motion" data-site-fade :class="{ 'site-faded': faded }">
                <Sparkles class="h-4 w-4" aria-hidden="true" />
            </DockControl>
            <template #persistent-end>
                <DockControl type="button" aria-label="Account" data-p="end"><User class="h-4 w-4" aria-hidden="true" /></DockControl>
            </template>
        </GlassDock>
        <Teleport v-if="host" :to="host">
            <ScrollProgressRim edge="border" :value="0.6" data-testid="pd-rim" />
        </Teleport>
    </div>
</template>

<style>
.pd-page {
    display: flex;
    justify-content: center;
    align-items: flex-start;
    padding: 64px;
    min-block-size: 900px;
}
.pd-face {
    display: grid;
    place-items: center;
    inline-size: 100%;
    block-size: 100%;
}
/* A site's own rule, unlayered. */
[data-site-fade] {
    transition: opacity 144ms linear;
}
[data-site-fade].site-faded {
    opacity: 0.2;
}
</style>
