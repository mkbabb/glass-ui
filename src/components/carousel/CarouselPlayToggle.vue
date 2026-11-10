<script setup lang="ts">
import { computed } from "vue";
import { Pause, Play } from "@lucide/vue";
import { cn } from "../_shared/class-names";
import { Button } from "../button";
import { useCarousel } from "./useCarousel";
import { AUTOPLAY_TOGGLE_ATTR } from "./useCarouselAutoplay";
import type { WithClassAsProps } from "./types";

/* CarouselPlayToggle — the pause control an autoplaying carousel owes its reader
   (WCAG 2.2.2: anything that moves on its own for longer than five seconds can be
   paused). A quiet icon button whose NAME says what pressing it does: "Pause the
   slides" while the pass runs, "Play the slides" while it rests. The name carries the
   state, so there is no `aria-pressed` beside it — a toggle that changes its label AND
   reports pressed reads twice. At the end of the one pass there is nothing to play,
   and the control is disabled rather than hidden, so the dock does not reflow. */

const props = withDefaults(
    defineProps<
        {
            /** The name while the pass runs. */
            pauseLabel?: string;
            /** The name while it rests. */
            playLabel?: string;
        } & WithClassAsProps
    >(),
    { pauseLabel: "Pause the slides", playLabel: "Play the slides" },
);

const { autoplay } = useCarousel();
const label = computed(() =>
    autoplay.playing.value ? props.pauseLabel : props.playLabel,
);
const toggleAttr = { [AUTOPLAY_TOGGLE_ATTR]: "" };
</script>

<template>
    <Button
        v-bind="toggleAttr"
        emphasis="quiet"
        iconOnly
        data-slot="carousel-play-toggle"
        :data-state="autoplay.playing.value ? 'playing' : 'paused'"
        :disabled="!autoplay.playing.value && !autoplay.available.value"
        :aria-label="label"
        :class="cn(props.class)"
        @click="autoplay.toggle()"
    >
        <component
            :is="autoplay.playing.value ? Pause : Play"
            class="size-4"
            aria-hidden="true"
        />
    </Button>
</template>
