<script setup lang="ts">
// The critic's rail (round 1): the README's end-button recipe on useStripOverflow, under
// the direction `which` names ("ltr" or "rtl"). window.__crail reads the ends and pans.
import { computed, onMounted, ref } from "vue";
import { useSelectionGroup, useStripOverflow } from "@glass/composables/motion/core";

const props = defineProps<{ which: string }>();

const options = computed(() => Array.from({ length: 12 }, (_, i) => ({ value: `c${i}`, label: `Card ${i + 1}` })));
const model = ref<string | undefined>("c0");
const rail = ref<HTMLElement | null>(null);
const cards = ref<HTMLElement[]>([]);
const group = useSelectionGroup({ options, model, role: "tablist", containerRef: rail, buttonRefs: cards });
const { overflow, start, end, pan } = useStripOverflow(rail, cards);

declare global {
    interface Window {
        __crail?: { read: () => { start: boolean; end: boolean; left: number; max: number }; pan: (n: number) => void };
    }
}
onMounted(() => {
    window.__crail = {
        read: () => ({
            start: start.value,
            end: end.value,
            left: rail.value!.scrollLeft,
            max: rail.value!.scrollWidth - rail.value!.clientWidth,
        }),
        pan,
    };
});
</script>

<template>
    <section class="cr-section" :dir="props.which === 'rtl' ? 'rtl' : 'ltr'">
        <div
            ref="rail"
            data-testid="rail"
            class="cr-rail"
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
                class="cr-card"
                :tabindex="group.rovingTabindex(i)"
                v-bind="group.itemAttrs(o.value)"
                @click="group.select(o.value, i)"
            >
                {{ o.label }}
            </button>
        </div>
    </section>
</template>

<style>
.cr-section {
    margin: 160px auto 0;
    width: fit-content;
}
.cr-rail {
    position: relative;
    width: 420px;
    display: flex;
    gap: 8px;
    padding: 4px;
    scroll-padding-inline: 4px;
    scrollbar-width: none;
}
.cr-rail[data-overflow] {
    overflow-x: auto;
}
.cr-card {
    flex: none;
    width: 120px;
    height: 72px;
}
</style>
