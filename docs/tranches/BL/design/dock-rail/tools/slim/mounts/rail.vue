<script setup lang="ts">
// A collapsing category rail (vertical) and a collapsing row (horizontal), each with a
// run whose current seat the page sets. The probe opens and closes each dock and moves
// its current seat through window.__rail.
import { ref, useTemplateRef } from "vue";
import { DockControl, DockSeparator, GlassDock } from "@glass/components/dock";
import { Box, Layers, Palette, Settings2, Sparkles, Type } from "@lucide/vue";

const CATS = [
    { id: "a", title: "Surfaces", icon: Layers },
    { id: "b", title: "Colour", icon: Palette },
    { id: "c", title: "Type", icon: Type },
    { id: "d", title: "Objects", icon: Box },
    { id: "e", title: "Motion", icon: Sparkles },
];
const current = ref(0);
const v = useTemplateRef<InstanceType<typeof GlassDock>>("v");
const h = useTemplateRef<InstanceType<typeof GlassDock>>("h");
const docks = { v, h } as const;
// A ref named in a v-for holds an array of the instances.
const dock = (k: "v" | "h") => {
    const d = docks[k].value as unknown;
    return (Array.isArray(d) ? d[0] : d) as InstanceType<typeof GlassDock> | undefined;
};
(window as unknown as { __rail: unknown }).__rail = {
    expand: (k: "v" | "h") => dock(k)?.expand(),
    collapse: (k: "v" | "h") => dock(k)?.collapse(),
    seat: (i: number) => {
        current.value = i;
    },
};
</script>

<template>
    <div class="rail-page" data-ready>
        <GlassDock
            v-for="o in (['v', 'h'] as const)"
            :ref="o"
            :key="o"
            :orientation="o === 'v' ? 'vertical' : 'horizontal'"
            collapse="closed"
            expand-on="press"
            collapsed-label="Categories"
            :data-testid="`rail-${o}`"
        >
            <template #collapsed>
                <span class="rail-face" aria-hidden="true"><Layers class="h-4 w-4" /></span>
            </template>
            <div class="contents" role="group" aria-label="Categories">
                <DockControl
                    v-for="(c, i) in CATS"
                    :key="c.id"
                    type="button"
                    :active="i === current ? true : undefined"
                    :aria-current="i === current ? 'page' : undefined"
                    :aria-label="c.title"
                    :data-seat="i"
                >
                    <component :is="c.icon" class="h-4 w-4" aria-hidden="true" />
                </DockControl>
            </div>
            <DockSeparator />
            <DockControl type="button" aria-label="Settings"><Settings2 class="h-4 w-4" aria-hidden="true" /></DockControl>
        </GlassDock>
    </div>
</template>

<style scoped>
.rail-page {
    display: flex;
    gap: 96px;
    align-items: flex-start;
    padding: 64px;
}
.rail-face {
    display: grid;
    place-items: center;
    inline-size: 100%;
    block-size: 100%;
}
</style>
