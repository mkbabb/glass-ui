<script setup lang="ts">
// The README's rail on useStripOverflow, in its section's direction (dir.vue's rail-*).
// window.__dir reads the ends and the scroll position and pans the rail.
import { computed, onMounted, ref } from "vue";
import { useSelectionGroup, useStripOverflow } from "@glass/composables/motion/core";

const options = computed(() => Array.from({ length: 12 }, (_, i) => ({ value: `c${i}`, label: `Card ${i + 1}` })));
const model = ref<string | undefined>("c0");
const rail = ref<HTMLElement | null>(null);
const cards = ref<HTMLElement[]>([]);
const group = useSelectionGroup({ options, model, role: "tablist", containerRef: rail, buttonRefs: cards });
const strip = useStripOverflow(rail, cards);
const { overflow, start, end, pan } = strip;

declare global {
    interface Window {
        __dir?: {
            read: () => { start: boolean; end: boolean; left: number; max: number; keys: string[] };
            pan: (n: number) => void;
        };
    }
}
onMounted(() => {
    window.__dir = {
        read: () => ({
            start: start.value,
            end: end.value,
            left: rail.value!.scrollLeft,
            max: rail.value!.scrollWidth - rail.value!.clientWidth,
            keys: Object.keys(strip).sort(),
        }),
        pan,
    };
});
</script>

<template>
    <div
        ref="rail"
        data-testid="rail"
        class="dr-rail"
        :role="group.groupRole.value"
        aria-label="Cards"
        :data-overflow="overflow"
        @keydown="group.onKeydown"
    >
        <button
            v-for="(o, i) in options"
            :key="o.value"
            :ref="(el) => { if (el) cards[i] = el as HTMLElement; }"
            type="button"
            class="dr-card"
            :tabindex="group.rovingTabindex(i)"
            v-bind="group.itemAttrs(o.value)"
            @click="group.select(o.value, i)"
        >
            {{ o.label }}
        </button>
    </div>
</template>

<style>
.dr-rail {
    position: relative;
    width: 420px;
    display: flex;
    gap: 8px;
    padding: 4px;
    scroll-padding-inline: 4px;
    scrollbar-width: none;
}
.dr-rail[data-overflow] {
    overflow-x: auto;
}
.dr-card {
    flex: none;
    width: 120px;
    height: 72px;
}
</style>
