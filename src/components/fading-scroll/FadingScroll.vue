<script setup lang="ts">
// FadingScroll: a scroll port with a fixed feather at each end. The root is the port and
// the default slot its content. The feathers never change: each covers padding of the
// port's own, so content at rest at an end stands clear of it and content that scrolls
// passes under it. The stylesheet draws it all (`.fading-scroll`, utilities/base-misc.css);
// no script reads the scroll and nothing is written while it moves.
import { computed } from "vue";

const props = withDefaults(
    defineProps<{
        /** Scroll axis. `"x"` is the horizontal strip, `"y"` the vertical column. Default `"x"`. */
        axis?: "x" | "y";
        /**
         * Feather the start edge: content that has scrolled past the start fades under it,
         * and at the start it stands clear. `false` draws a hard edge there and leaves the
         * port no room of its own on that side. Default `true`.
         */
        fadeStart?: boolean;
        /**
         * Feather the end edge: content still to come fades under it, and at the end the
         * last of it stands clear. `false` draws a hard edge there and leaves the port no
         * room of its own on that side. Default `true`.
         */
        fadeEnd?: boolean;
        /** Name the scroll port and expose it as a region. */
        ariaLabel?: string;
        /** Reference visible naming text and expose the scroll port as a region. */
        ariaLabelledby?: string;
    }>(),
    { axis: "x", fadeStart: true, fadeEnd: true },
);

const namedRegion = computed(() => Boolean(props.ariaLabel || props.ariaLabelledby));
</script>

<template>
    <div
        class="fading-scroll"
        :class="axis === 'y' ? 'fading-scroll--y' : 'fading-scroll--x'"
        :data-fade-axis="axis"
        :data-fade-start="fadeStart ? '' : undefined"
        :data-fade-end="fadeEnd ? '' : undefined"
        :role="namedRegion ? 'region' : undefined"
        :aria-label="ariaLabel"
        :aria-labelledby="ariaLabelledby"
        tabindex="0"
    >
        <slot />
    </div>
</template>
