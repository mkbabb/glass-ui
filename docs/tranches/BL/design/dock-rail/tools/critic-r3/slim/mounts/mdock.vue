<script setup lang="ts">
// The critic's run page: an open horizontal dock (collapse=false) whose nav run of five
// direct-child seats gains, moves or loses its current seat at runtime through
// window.__md.mark(i | null). A run gains `data-marked` when a seat carries aria-current, and
// its current seat takes `--dock-open-pitches` pitches, so a mark that appears or leaves
// changes the run's own width, and with it the dock's box.
import { ref } from "vue";
import { DockControl, GlassDock } from "@glass/components/dock";
import { Box, Layers, Palette, Sparkles, Type } from "@lucide/vue";

const SEATS = [
    { id: "a", title: "Surfaces", icon: Layers },
    { id: "b", title: "Colour", icon: Palette },
    { id: "c", title: "Type", icon: Type },
    { id: "d", title: "Objects", icon: Box },
    { id: "e", title: "Motion", icon: Sparkles },
];
const current = ref<number | null>(null);
(window as unknown as { __md: unknown }).__md = {
    mark: (i: number | null) => {
        current.value = i;
    },
};
</script>

<template>
    <div class="md-page" data-ready>
        <GlassDock :collapse="false" aria-label="Sections" data-testid="md">
            <DockControl
                v-for="(s, i) in SEATS"
                :key="s.id"
                type="button"
                :aria-label="s.title"
                :aria-current="current === i ? 'page' : undefined"
                :data-seat="s.id"
            >
                <component :is="s.icon" class="h-4 w-4" aria-hidden="true" />
            </DockControl>
        </GlassDock>
    </div>
</template>

<style scoped>
.md-page {
    display: flex;
    justify-content: center;
    padding: 64px;
    min-block-size: 900px;
}
</style>
