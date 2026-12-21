<script setup lang="ts">
// Two rows of seats in one dock plate, on glass-ui 11.3.1 as published.
//
// The plate is one GlassDock. Each row is a GlassDock of its own inside it, so each row
// is its own roving set: one Tab stop, the arrow keys inside it, Home and End at its ends.
// The plate's run holds one plain child (the rows), which the plate's own run neither
// roves nor claims keys in. A row draws no plate or shadow of its own.
//
// The second row comes and goes on one dock spring: it is mounted while it shows or is
// still leaving, and its height and opacity are that spring's value times the row's
// measured height, so the plate grows and shrinks frame by frame and a reversal turns
// from where it stands. While it leaves it is inert: out of the Tab order and the
// accessibility tree.
import { computed, onBeforeUnmount, ref, useTemplateRef, watch } from "vue";
import { GlassDock } from "@mkbabb/glass-ui/dock";
import { springPreset, useSpring } from "@mkbabb/glass-ui/motion";

const props = defineProps<{
    /** Show the second row. */
    second: boolean;
    /** Each row's spoken name. */
    firstLabel: string;
    secondLabel: string;
}>();

const dock = springPreset("dock");
const spring = useSpring(() => (props.second ? 1 : 0), {
    response: dock.response,
    dampingFraction: dock.dampingFraction,
});
const t = computed(() => Math.min(Math.max(spring.value.value, 0), 1));
const mounted = computed(() => props.second || spring.value.value > 1e-3);

// The second row's own height, read from its box.
const rowHeight = ref(0);
let observer: ResizeObserver | null = null;
function observe(el: unknown): void {
    observer?.disconnect();
    observer = null;
    if (!(el instanceof HTMLElement)) return;
    observer = new ResizeObserver(([entry]) => {
        rowHeight.value = entry.borderBoxSize?.[0]?.blockSize ?? el.offsetHeight;
    });
    observer.observe(el);
}
// One observer for the row while it is mounted: a stable template ref, not a function
// ref, which Vue calls again on every render of this component (each spring frame).
const secondRow = useTemplateRef<HTMLElement>("secondRow");
watch(secondRow, (el) => observe(el), { flush: "post" });
onBeforeUnmount(() => observer?.disconnect());
</script>

<template>
    <GlassDock class="two-row-dock" shape="rounded" :collapse="false" run="plain">
        <div class="two-row-dock__rows">
            <GlassDock
                class="two-row-dock__row"
                shape="rounded"
                :collapse="false"
                run="plain"
                backdrop-mode="static"
                role="group"
                :aria-label="firstLabel"
            >
                <slot name="first" />
            </GlassDock>
            <div
                v-if="mounted"
                class="two-row-dock__second"
                :style="{ blockSize: `${t * rowHeight}px`, opacity: t }"
                :inert="!second || undefined"
            >
                <div ref="secondRow" class="two-row-dock__second-row">
                    <GlassDock
                        class="two-row-dock__row"
                        shape="rounded"
                        :collapse="false"
                        run="plain"
                        backdrop-mode="static"
                        role="group"
                        :aria-label="secondLabel"
                    >
                        <slot name="second" />
                    </GlassDock>
                </div>
            </div>
        </div>
    </GlassDock>
</template>

<style>
.two-row-dock {
    --radius-dock: 10px;
}

.two-row-dock__rows {
    display: flex;
    flex-direction: column;
    flex: 1 1 auto;
    min-inline-size: 0;
}

/* A row draws no body of its own: the outer dock is the one plate. */
.two-row-dock__row > .dock-plate {
    display: none;
}

.two-row-dock__row.glass-dock {
    box-shadow: none;
    margin-inline: 0;
    --dock-padding-block: 0px;
    --dock-padding-inline: 0px;
}

.two-row-dock__second {
    overflow: clip;
}

.two-row-dock__second-row {
    border-block-start: 1px solid var(--border);
}
</style>
