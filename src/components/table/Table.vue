<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, useAttrs, type HTMLAttributes } from "vue";
import { cn } from '../_shared/class-names';
import { FadingScroll } from "../fading-scroll";
import "./styles.css";

defineOptions({ inheritAttrs: false });

const props = defineProps<{
    class?: HTMLAttributes["class"];
    role?: HTMLAttributes["role"];
    ariaLabel?: string;
    ariaColCount?: number;
    ariaRowCount?: number;
}>();

const attrs = useAttrs();

/* THE SCROLL WRAPPER (U/ST G-05, folds DM-21). The wrapper is a two-axis FadingScroll
   with the native bars hidden: an edge feathers only while its own axis has rows or
   columns past it, so the overflow is shown by the content itself and never by a bar
   the engine may flash. A horizontal overflow under 4 px (a border, a rounding of a
   fixed layout) is CLIPPED rather than scrollable: a 1 to 3 px sideways scroller is a
   box that wobbles under a vertical swipe and holds nothing to see. The port enters
   the tab order only while it actually scrolls, so the keyboard can still reach it. */
const CLIP_X_BELOW_PX = 4;
const port = ref<{ $el: HTMLElement } | null>(null);
const table = ref<HTMLTableElement | null>(null);
const clipX = ref(false);
const scrolls = ref(false);
let observer: ResizeObserver | null = null;

function measure(): void {
    const el = port.value?.$el;
    if (!(el instanceof HTMLElement)) return;
    const x = el.scrollWidth - el.clientWidth;
    const y = el.scrollHeight - el.clientHeight;
    clipX.value = x > 0 && x < CLIP_X_BELOW_PX;
    scrolls.value = x >= CLIP_X_BELOW_PX || y > 0;
}

onMounted(() => {
    measure();
    if (typeof ResizeObserver === "undefined") return;
    observer = new ResizeObserver(measure);
    const el = port.value?.$el;
    if (el instanceof HTMLElement) observer.observe(el);
    if (table.value) observer.observe(table.value);
});
onBeforeUnmount(() => observer?.disconnect());
</script>

<template>
    <FadingScroll
        ref="port"
        data-slot="table-container"
        class="table-scroll relative w-full"
        :axis="clipX ? 'y' : 'both'"
        :focusable="scrolls"
        :data-clip-x="clipX || undefined"
    >
        <table
            ref="table"
            v-bind="attrs"
            data-slot="table"
            :class="cn('w-full caption-bottom text-small', props.class)"
            :role="props.role"
            :aria-label="props.ariaLabel"
            :aria-colcount="props.ariaColCount"
            :aria-rowcount="props.ariaRowCount"
        >
            <slot />
        </table>
    </FadingScroll>
</template>
