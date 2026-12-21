<script setup lang="ts">
// A rail of cards on the public pieces a site composes (R-16): useSelectionGroup for the
// tablist and its keys, useStripOverflow for the ends and the pan, and two glass icon
// Buttons out of the tab order. window.__rail counts each end's flips.
import { computed, onMounted, reactive, ref, watch } from "vue";
import { ChevronLeft, ChevronRight } from "@lucide/vue";
import { useSelectionGroup, useStripOverflow } from "@glass/composables/motion/core";
import { Button } from "@glass/components/button";

defineProps<{ which: string }>();

const options = computed(() => Array.from({ length: 12 }, (_, i) => ({ value: `c${i}`, label: `Card ${i + 1}` })));
const model = ref<string | undefined>("c0");
const rail = ref<HTMLElement | null>(null);
const cards = ref<HTMLElement[]>([]);
const group = useSelectionGroup({ options, model, role: "tablist", containerRef: rail, buttonRefs: cards });
const { overflow, start, end, pan } = useStripOverflow(rail, cards);
const flips = reactive({ start: 0, end: 0 });
watch(start, () => flips.start++, { flush: "sync" });
watch(end, () => flips.end++, { flush: "sync" });

declare global {
    interface Window {
        __rail?: { flips: typeof flips; read: () => { start: boolean; end: boolean; model?: string } };
    }
}
onMounted(() => {
    window.__rail = { flips, read: () => ({ start: start.value, end: end.value, model: model.value }) };
});
</script>

<template>
    <section class="r-section">
        <Button v-if="start" data-testid="earlier" icon-only emphasis="quiet" tabindex="-1" aria-label="Earlier" @click="pan(-3)">
            <ChevronLeft />
        </Button>
        <span v-else class="r-gap" />
        <div
            ref="rail"
            data-testid="rail"
            class="r-rail"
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
                class="r-card"
                :tabindex="group.rovingTabindex(i)"
                v-bind="group.itemAttrs(o.value)"
                @click="group.select(o.value, i)"
            >
                {{ o.label }}
            </button>
        </div>
        <Button v-if="end" data-testid="later" icon-only emphasis="quiet" tabindex="-1" aria-label="Later" @click="pan(3)">
            <ChevronRight />
        </Button>
        <span v-else class="r-gap" />
    </section>
</template>

<style>
.r-section {
    margin: 160px auto 0;
    width: fit-content;
    display: flex;
    align-items: center;
    gap: 8px;
}
.r-gap {
    width: 2.25rem;
}
.r-rail {
    position: relative;
    width: 420px;
    display: flex;
    gap: 8px;
    padding: 4px;
    scroll-padding-inline: 4px;
    scrollbar-width: none;
}
.r-rail[data-overflow] {
    overflow-x: auto;
}
@media (prefers-reduced-motion: no-preference) {
    .r-rail {
        scroll-behavior: smooth;
    }
}
.r-card {
    flex: none;
    width: 120px;
    height: 72px;
    border-radius: 12px;
    background: color-mix(in oklab, currentColor 8%, transparent);
}
</style>
