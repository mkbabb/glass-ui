<script setup lang="ts">
import { cn } from "../_shared/class-names";
import Surface, { type SurfaceProps } from "../surface/Surface.vue";

defineOptions({ inheritAttrs: false });

export type CardSize = "sm" | "md";
/** A Card's padding: the page card's, or the room's wider one that a Dialog and a Sheet have. */
export type CardPad = "card" | "room";

/**
 * A semantic content group. Material concerns are forwarded to Surface; the card
 * owns proportion and anatomy. It is never an option: a set where one is chosen is a
 * ToggleGroup of tiles, and a list of its own writes each card's `role`, `tabindex` and
 * `aria-selected`, which land as written.
 *
 * `material` is SEVERED (DAG, via `_shared/surface`): the card is the elevated
 * role by construction, which is Surface's own default, so the axis added a knob
 * and no capacity. `shadow` is CARD's own — Surface went three-prop and the
 * card is the one component with a real elevation grammar, so it stamps its own
 * `data-shadow` for the edge keying instead of routing the flag through a
 * primitive that no longer reads it. Grain is `@utility paper-grain-overlay`
 * (`styles/paper.css`), which a card that wants it takes on the element.
 * `cartoon` / `grid` / `metal` / `variant` / `dataHue` /
 * `dataHueStrength` are struck: three of them wrote a class a consumer can write
 * (`cartoon-surface`, `paper-grid`), and `variant`+`dataHue` were one state wearing
 * two. A per-instance rim hue is `--glass-accent`, written
 * by the consumer on the element.
 */
export interface CardProps extends SurfaceProps {
    size?: CardSize;
    /** The opt-in elevation. Card owns this axis; Surface no longer has one. */
    shadow?: boolean;
    /**
     * `"room"` gives a card that floats over the page (a tray, a panel over a canvas) the
     * room's padding, 20 px (12 px on a narrow screen), as a Dialog and a Sheet have. Default
     * `"card"`, 12 px (8 px). The padding only: the corner is the surface's for both, and the
     * material stays `tier`'s.
     */
    pad?: CardPad;
}

const props = withDefaults(defineProps<CardProps>(), {
    size: "md",
    shadow: true,
});
</script>

<template>
    <Surface
        v-bind="$attrs"
        data-slot="card"
        :tier="tier"
        :surface="surface"
        :deep="deep"
        :backdrop-mode="backdropMode"
        :as="as"
        :data-shadow="shadow || undefined"
        :data-size="size"
        :data-pad="pad === 'room' ? 'room' : undefined"
        :class="cn('card', props.class)"
    >
        <slot />
    </Surface>
</template>
