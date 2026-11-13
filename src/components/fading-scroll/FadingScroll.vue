<script setup lang="ts">
// FadingScroll — the library's single scroll-state-driven edge-fade primitive
// A thin default-slotted scroll-port wrapper: the root IS
// the scroll port, the default slot IS the scrolled content. The start edge
// feathers ONLY past `scroll > 0`, the end edge ONLY while trailing overflow
// remains — so the at-rest no-overflow edge is SHARP (the "Shy" defect,
// where the static `.scroll-fade-*` mask half-erased the first card's chrome at
// rest, is structurally impossible here).
//
// DUAL-PATH, single writer (mirrors `scroll-driven.css` / `useScrollProgress`):
//   - NATIVE PRIMARY: the `.fading-scroll` CSS recipe (utilities/base.css) drives
//     the per-edge `--fade-start` / `--fade-end` mask-width customs off a
//     `scroll(self inline|block)` timeline inside an `@supports
//     (animation-timeline: scroll())` block — ZERO JS on a supporting engine.
//   - JS FALLBACK: `useFadingScroll` writes the SAME customs, feature-detect-gated
//     OFF when the native timeline is supported (no double-feather).
// The CSS axis is selected by `data-fade-axis` (the root attr); the fallback
// reads the same `axis` prop.
import { computed, ref, toRef, watch } from "vue";
import { useFadingScroll } from "./composables/useFadingScroll";

const props = withDefaults(
    defineProps<{
        /** Scroll axis. `"x"` is the horizontal strip, `"y"` the vertical column, `"both"` a
            two-axis port (a table), each edge feathering on its own axis. Default `"x"`. */
        axis?: "x" | "y" | "both";
        /** Feather the start edge once scrolled past the start. Default `true`. */
        fadeStart?: boolean;
        /** Feather the end edge while trailing overflow remains. Default `true`. */
        fadeEnd?: boolean;
        /** Name the scroll port and expose it as a region. */
        ariaLabel?: string;
        /** Reference visible naming text and expose the scroll port as a region. */
        ariaLabelledby?: string;
        /** Put the port in the tab order (`tabindex="0"`) so the keyboard can scroll it.
            Default `true`; a port that only sometimes overflows passes that fact. */
        focusable?: boolean;
    }>(),
    { axis: "x", fadeStart: true, fadeEnd: true, focusable: true },
);

const rootRef = ref<HTMLElement | null>(null);
const namedRegion = computed(() => Boolean(props.ariaLabel || props.ariaLabelledby));

// The JS fallback. On a native-`scroll(self)`-supporting engine this attaches
// nothing (the CSS recipe is the sole writer); otherwise it writes the per-edge
// customs off the live scroll state. Single writer either way.
const fadingScroll = useFadingScroll(rootRef, {
    axis: toRef(props, "axis"),
    fadeStart: toRef(props, "fadeStart"),
    fadeEnd: toRef(props, "fadeEnd"),
});

watch(
    () => [props.axis, props.fadeStart, props.fadeEnd],
    fadingScroll.measure,
);
</script>

<template>
    <div
        ref="rootRef"
        class="fading-scroll"
        :class="`fading-scroll--${axis}`"
        :data-fade-axis="axis"
        :data-fade-start="fadeStart ? '' : undefined"
        :data-fade-end="fadeEnd ? '' : undefined"
        :role="namedRegion ? 'region' : undefined"
        :aria-label="ariaLabel"
        :aria-labelledby="ariaLabelledby"
        :tabindex="focusable ? 0 : undefined"
    >
        <slot />
    </div>
</template>
