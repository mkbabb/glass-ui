<script setup lang="ts">
// A collapsing rail (vertical) and a collapsing row (horizontal), each with a run whose
// current seat the page sets. The probe opens and closes each dock and moves its current
// seat through window.__rail.
//   run=group   the five seats inside a `display: contents` group (round 1's page)
//   run=direct  the five seats as the run's own children, the library's default run, where
//               the current seat takes the open seat's extent (run.css)
//   bg=1        a striped page behind the docks, so a pixel reading can see the backdrop
//               through the plate
import { ref, useTemplateRef } from "vue";
import { DockControl, DockSeparator, GlassDock } from "@glass/components/dock";
import { Box, Layers, Palette, Settings2, Sparkles, Type } from "@lucide/vue";

const q = new URLSearchParams(location.search);
const direct = q.get("run") === "direct";
const striped = q.get("bg") === "1";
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
    <div class="rail-page" :class="{ striped }" data-ready>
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
            <template v-if="direct">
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
            </template>
            <div v-else class="contents" role="group" aria-label="Categories">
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
    min-block-size: 900px;
}
.rail-page.striped {
    background:
        repeating-linear-gradient(90deg, rgb(220 40 40) 0 3px, rgb(250 250 250) 3px 7px),
        repeating-linear-gradient(0deg, rgb(30 80 230 / 0.5) 0 3px, transparent 3px 9px);
    background-blend-mode: multiply;
}
.rail-face {
    display: grid;
    place-items: center;
    inline-size: 100%;
    block-size: 100%;
}
</style>
