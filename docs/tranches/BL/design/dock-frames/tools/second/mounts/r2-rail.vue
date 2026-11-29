<script setup lang="ts">
// The demo's category rail (demo/shell/SidebarDock.vue), with its first category
// current, in the default pill and in the rounded shape; and a horizontal dock with its
// first seat current, for the same reading along its row.
import { DockControl, DockSeparator, GlassDock } from "@glass/components/dock";
import { DarkModeToggle } from "@glass/components/dark-mode-toggle";
import { Box, Layers, Palette, Settings2, Sparkles, Type } from "@lucide/vue";

const CATS = [
    { id: "a", title: "Surfaces", icon: Layers },
    { id: "b", title: "Colour", icon: Palette },
    { id: "c", title: "Type", icon: Type },
    { id: "d", title: "Objects", icon: Box },
    { id: "e", title: "Motion", icon: Sparkles },
];
// The third sets its own end pad, as atlas's rail does (`--dock-padding-block: 0.875rem`).
const RAILS = [
    { id: "pill", shape: "pill", style: {} },
    { id: "rounded", shape: "rounded", style: {} },
    { id: "own", shape: "pill", style: { "--dock-padding-block": "0.875rem" } },
] as const;
</script>

<template>
    <div class="r2-rails" data-r2-ready>
        <GlassDock
            v-for="r in RAILS"
            :key="r.id"
            orientation="vertical"
            collapse="open"
            expand-on="hover"
            :shape="r.shape"
            :style="r.style"
            collapsed-label="Categories"
            :data-testid="`r2-rail-${r.id}`"
        >
            <template #collapsed>
                <span class="r2-face" aria-hidden="true"><Layers class="h-4 w-4" /></span>
            </template>
            <div class="contents" role="group" aria-label="Categories">
                <DockControl
                    v-for="(c, i) in CATS"
                    :key="c.id"
                    type="button"
                    :active="i === 0 ? true : undefined"
                    :aria-current="i === 0 ? 'page' : undefined"
                    :aria-label="c.title"
                >
                    <component :is="c.icon" class="h-4 w-4" aria-hidden="true" />
                </DockControl>
            </div>
            <DockSeparator />
            <div class="contents" role="group" aria-label="Settings">
                <DarkModeToggle size="dock" />
                <DockControl type="button" aria-label="Open the configurator"><Settings2 class="h-4 w-4" aria-hidden="true" /></DockControl>
            </div>
        </GlassDock>
        <GlassDock :collapse="false" aria-label="row" data-testid="r2-row">
            <DockControl
                v-for="(c, i) in CATS"
                :key="c.id"
                type="button"
                :active="i === 0 ? true : undefined"
                :aria-current="i === 0 ? 'page' : undefined"
                :aria-label="c.title"
            >
                <component :is="c.icon" class="h-4 w-4" aria-hidden="true" />
            </DockControl>
        </GlassDock>
    </div>
</template>

<style scoped>
.r2-rails {
    display: flex;
    gap: 64px;
    align-items: flex-start;
    padding: 48px;
}
.r2-face {
    display: grid;
    place-items: center;
    inline-size: 2.75rem;
    block-size: 2.75rem;
}
</style>
