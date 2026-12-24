<script setup lang="ts">
import { computed } from "vue";
import { cn } from "../_shared/class-names";
import Surface, { type SurfaceProps } from "../surface/Surface.vue";

defineOptions({ inheritAttrs: false });

export type CardSize = "sm" | "md";
/** A Card's room: the page card's padding, or the room's wider padding that a Dialog and a Sheet have. Both draw the surface corner. */
export type CardCorner = "card" | "room";

/**
 * A semantic content group. Material concerns are forwarded to Surface; the card
 * owns proportion, anatomy, and — when `selected` is present — engagement.
 *
 * `material` is SEVERED (DAG, via `_shared/surface`): the card is the elevated
 * role by construction, which is Surface's own default, so the axis added a knob
 * and no capacity. `shadow` is CARD's own — Surface went three-prop and the
 * card is the one component with a real elevation grammar, so it stamps its own
 * `data-shadow` for the edge keying instead of routing the flag through a
 * primitive that no longer reads it. `grain` and `specular` are gone as PROPS,
 * not as capacities: `v-specular` ships with `createSpecularWriter` and
 * `useSpecularTracking` (`src/index.ts:475-479`) over the
 * `.glass-specular-track` opt-in (`styles/index.css:205`), and grain lives on
 * as `--glass-grain-opacity` (`styles/tokens/glass-fx.css:10`) and
 * `@utility paper-grain-overlay` (`styles/paper.css:125`). A card that wants
 * either arms it on the element.
 * `cartoon` / `grid` / `metal` / `variant` / `dataHue` /
 * `dataHueStrength` are struck: three of them wrote a class a consumer can write
 * (`cartoon-surface`, `paper-grid`), and `variant`+`dataHue`+`selected` were one
 * state wearing three props. A per-instance rim hue is `--glass-accent`, written
 * by the consumer on the element.
 */
export interface CardProps extends SurfaceProps {
    size?: CardSize;
    /** The opt-in elevation. Card owns this axis; Surface no longer has one. */
    shadow?: boolean;
    /** Presence makes the card an option: role, tabindex, aria-selected, states. */
    selected?: boolean;
    /**
     * `"room"` gives a card that floats over the page (a tray, a panel over a canvas) the
     * room's padding, 20 px (12 px on a narrow screen), as a Dialog and a Sheet have. Default
     * `"card"`, 12 px (8 px). Both draw the surface corner, `--radius-surface`. The padding
     * only: the material stays `tier`'s.
     */
    corner?: CardCorner;
}

const props = withDefaults(defineProps<CardProps>(), {
    size: "md",
    shadow: true,
    /* Declared so Vue's BOOLEAN CASTING does not fire. An absent `Boolean` prop
       resolves to `false`, not `undefined` — which would make every card in the
       library an option with a tab stop. A declared `undefined` default wins over
       the cast, and absence stays absence. */
    selected: undefined,
});

/* PRESENCE, not truth, is the signal: `selected` unset leaves a card inert prose;
   `selected="false"` is an unselected OPTION, which owes a role and a tab stop. */
const selectable = computed(() => props.selected !== undefined);
</script>

<template>
    <Surface
        :data-engagement="selectable ? 'chosen' : undefined"
        v-bind="$attrs"
        data-slot="card"
        :tier="tier"
        :surface="surface"
        :deep="deep"
        :backdrop-mode="backdropMode"
        :as="as"
        :data-shadow="shadow || undefined"
        :data-size="size"
        :data-corner="corner === 'room' ? 'room' : undefined"
        :data-selected="selected ? 'true' : undefined"
        :role="selectable ? 'option' : undefined"
        :tabindex="selectable ? 0 : undefined"
        :aria-selected="selectable ? (selected ? 'true' : 'false') : undefined"
        :class="cn('card', props.class)"
    >
        <slot />
    </Surface>
</template>
