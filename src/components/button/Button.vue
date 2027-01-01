<script setup lang="ts">
// BK #80 W-BUTTON — the command. KEEP + RE-SEAT (CWT-3 §LANE button §1).
//
// ONE MATERIAL OWNER. The host composes `.glass-capsule` (the ONE backdrop owner),
// whose rim is its light; no gleam follows the pointer. A pressed or expanded glass
// Button keeps the still, centred state light (glass/material.css). It never composes
// a ladder rung and a capsule at once: two plate classes on one element is two
// materials arguing, and the loser's border/shadow/backdrop die on the cascade with
// nobody able to read which one paints.
//
// THREE STATES THAT DIFFER. `loading` and `disabled` are not the same fact and no
// longer paint the same: a loading command is FOCUSABLE, reports `aria-busy`, shows
// the library's ONE work-in-flight mark, and blocks activation through the guard —
// it does not write native `disabled`, which would take it out of the tab order and
// make `cursor: progress` unreachable behind `pointer-events: none`.

import {
    computed,
    ref,
    useAttrs,
    watch,
    watchEffect,
    type ButtonHTMLAttributes,
    type CSSProperties,
    type ComponentPublicInstance,
    type HTMLAttributes,
} from "vue";
import { Primitive } from "reka-ui";
import type { Size, Tone } from "../_shared/axes";
import { cn } from "../_shared/class-names";
import type { PrimitiveProps } from "../_shared/primitive";
import { HitArea } from "../_shared/hit/HitArea";
import DotRing from "../_shared/feedback/DotRing.vue";
import { asElement } from "../../composables/motion/core/asElement";
import { useLiquidPress } from "../../composables/motion/spring/useLiquidPress";
import { useBarShape } from "../_shared/shape/useBarShape";
import { installPress } from "../../composables/motion/engage/engageMarks";

export type ButtonEmphasis = "primary" | "secondary" | "quiet" | "text";
export type ButtonSize = Extract<Size, "xs" | "sm" | "md" | "lg">;
/**
 * The command's intent axis, a RESTRICTION of the one `Tone` union (the sub-range
 * law). A command is neutral or it is destructive; `success`/`warning`/`info` are
 * message tones and live on Alert/Toast, where a surface reports rather than acts.
 */
export type ButtonTone = Extract<Tone, "neutral" | "destructive">;

export interface ButtonProps extends PrimitiveProps {
    /** Visual priority. It does not change the command's semantics. */
    emphasis?: ButtonEmphasis;
    /** Semantic intent, orthogonal to emphasis. Tone tints; it never replaces. */
    tone?: ButtonTone;
    size?: ButtonSize;
    /** Square geometry for an accessibly named icon command. */
    iconOnly?: boolean;
    /** Marks an in-flight command and suppresses activation until it settles. */
    loading?: boolean;
    type?: ButtonHTMLAttributes["type"];
    disabled?: ButtonHTMLAttributes["disabled"];
    class?: HTMLAttributes["class"];
}

const props = withDefaults(defineProps<ButtonProps>(), {
    as: "button",
    emphasis: "secondary",
    tone: "neutral",
    size: "md",
    iconOnly: false,
    loading: false,
});

const attrs = useAttrs();

/** Activation is blocked by BOTH states; only `disabled` writes the native attribute. */
const activationBlocked = computed(
    () => props.loading || props.disabled === true || props.disabled === "true",
);
const nativelyDisabled = computed(
    () => props.disabled === true || props.disabled === "true",
);
const nativeButton = computed(() => !props.asChild && props.as === "button");

// The in-flight mark's slot mounts the first time the work starts and then stays, hidden
// while no work is in flight. Hidden rather than removed, a press during the slot's
// leave turns the same slot and ring back from where they are, where a new one would
// open from nothing. A Button that mounts loading shows the mark at once.
const markMounted = ref(props.loading);
const markAppears = !props.loading;
watch(
    () => props.loading,
    (loading) => {
        if (loading) markMounted.value = true;
    },
);

/**
 * Emphasis alone decides the material. Tone tints the SAME plate (glass stays glass
 * under a destructive command), so the class gate no longer disagrees with the paint:
 * the HEAD form declared a blur on a secondary-destructive whose opaque tone slab made
 * it unseeable by construction.
 */
const glassMaterial = computed(
    () => props.emphasis === "primary" || props.emphasis === "secondary",
);
const interactiveGlass = computed(
    () => glassMaterial.value && !activationBlocked.value,
);
const hostAttrs = computed(() => ({
    type: nativeButton.value ? (props.type ?? "button") : undefined,
    disabled: nativeButton.value ? nativelyDisabled.value : undefined,
    "aria-disabled":
        !nativeButton.value && activationBlocked.value ? "true" : undefined,
}));

const hostEl = ref<HTMLElement | null>(null);
function captureHost(value: Element | ComponentPublicInstance | null): void {
    hostEl.value = asElement(value as HTMLElement | ComponentPublicInstance | null);
}

const barShape = useBarShape(hostEl);

// A press is a uniform shrink, the same on both axes, from the scale the Button is drawn at.
const press = useLiquidPress({
    el: hostEl,
    disabled: () => activationBlocked.value,
    pressVar: "--glass-btn-press-t",
    squish: false,
});
const hostStyle = computed<CSSProperties>(() => press.pressStyle.value);
const hostClass = computed(() =>
    cn(
        "button tap-squish focus-ring",
        glassMaterial.value && "glass-capsule",
        props.emphasis === "primary" && "glass-deep",
        interactiveGlass.value && "glass-capsule-hover",
        props.class,
    ),
);

// THE SILENT BREAK GETS A VOICE. Vue hands an unknown prop to the DOM: no error, no
// warning, no paint — so a consumer pinned two majors back reads `variant="glass"` as
// working until the day it adopts. This is a cosmetic failure, so it is LOUD and
// non-fatal (a throw would crash every consumer dev page on adopt) and it is stripped
// from a site's production build with the branch: the site's bundler replaces
// `process.env.NODE_ENV`, as it does for Vue's own warnings, and glass's library build
// leaves it in place. The try keeps a page built with no replacement from throwing.
try {
    if (process.env.NODE_ENV !== "production")
        watchEffect(() => {
            const retired: string[] = [];
            if ("variant" in attrs) retired.push(`variant="${String(attrs.variant)}"`);
            const size: string = props.size;
            if (size === "icon" || size === "default") retired.push(`size="${size}"`);
            if (retired.length === 0) return;
            console.error(
                `[glass-ui] <Button> was given ${retired.join(" and ")}, which no longer ` +
                    `exists and paints nothing. \`variant\` split into \`emphasis\` ` +
                    `("primary" | "secondary" | "quiet" | "text") and \`tone\` ` +
                    `("neutral" | "destructive"); \`size="icon"\` is \`icon-only\`; ` +
                    `\`size="default"\` is \`size="md"\`.`,
            );
        });
} catch {
    // No replacement: no warning.
}

/**
 * The guard covers EVERY host, not only the non-native ones. A loading native button
 * carries no `disabled` attribute now, so the browser will happily submit its form;
 * this is what stops it.
 */
function guardDisabledActivation(event: MouseEvent): void {
    if (!activationBlocked.value) return;
    event.preventDefault();
    event.stopImmediatePropagation();
}

installPress();
</script>

<template>
    <Primitive
        data-engagement="pressed"
        :ref="captureHost"
        :as="as"
        :as-child="asChild"
        data-slot="button"
        :data-emphasis="emphasis"
        :data-tone="tone"
        :data-size="size"
        :data-icon-only="iconOnly || undefined"
        :data-shape="barShape"
        data-control-target=""
        :data-loading="loading || undefined"
        :data-press-armed="press.armed ? '' : undefined"
        :data-pressing="hostStyle.scale ? '' : undefined"
        :aria-busy="loading || undefined"
        v-bind="hostAttrs"
        :class="hostClass"
        :style="hostStyle"
        @click="guardDisabledActivation"
        @pointerdown="press.handlers.onPointerdown"
        @pointerup="press.handlers.onPointerup"
        @pointercancel="press.handlers.onPointercancel"
        @pointerleave="press.handlers.onPointerleave"
        @pointerenter="press.handlers.onPointerenter"
        @keydown="press.handlers.onKeydown"
        @keyup="press.handlers.onKeyup"
        @blur="press.handlers.onBlur"
    >
        <!-- The library's one work-in-flight mark (`DotRing`), in a slot that opens
             and closes with it under the register's <Transition> (`styles.css`): the
             label beside it stays, so nothing lands in the mark's place, and without
             the leave the Button lost the mark's width in one frame. With `asChild`
             the child is the whole Button and takes no mark: the <Transition> would be
             the first child and take the child's props. -->
        <Transition v-if="!asChild && markMounted" name="glass-dot-ring" :appear="markAppears">
            <span v-show="loading" class="button-mark"><DotRing /></span>
        </Transition>
        <slot />
        <HitArea v-if="!asChild" />
    </Primitive>
</template>
