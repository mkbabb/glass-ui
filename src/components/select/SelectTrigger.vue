<script lang="ts">
import type { HTMLAttributes } from "vue";

export interface SelectTriggerProps {
    disabled?: boolean;
    class?: HTMLAttributes["class"];
}
</script>

<script setup lang="ts">
import { useEventListener } from "@vueuse/core";
import { computed, onActivated, onBeforeUnmount, onMounted, ref, useAttrs, watch } from "vue";
import {
    injectSelectRootContext,
    SelectIcon as RekaSelectIcon,
    SelectTrigger as RekaSelectTrigger,
} from "reka-ui";
import { cn } from "../_shared/class-names";
import { partElement } from "../_shared/field/participation";
import DisclosureChevron from "../_shared/disclosure/DisclosureChevron.vue";
import { HitArea } from "../_shared/hit/HitArea";
import { fixedHostAttrs } from "../_shared/primitive";
import { injectSelectOpenInput } from "./openInput";

/* ONE trigger, one register. `variant="ghost"` and `size="sm"` are gone with no
 * alias: the ghost arm undid the control surface it had just composed (a picker
 * with no edge is not a picker), and the size arm was a second height authority
 * beside the `--control-h-*` comfort cohort every other control reads. A consumer
 * who genuinely wants a different height passes a class. */
defineOptions({ name: "SelectTrigger", inheritAttrs: false });

const props = defineProps<SelectTriggerProps>();

/* One line at the shipped sizes; past the sheet's `--_select-line`, text a reader has
 * enlarged, the value takes the lines it needs. An engine without unit division keeps the one line. */
const VALUE_LINES =
    "[&>span]:line-clamp-1 [&>span]:[-webkit-line-clamp:calc(1_+_9_*_clamp(0,_(1lh_-_var(--_select-line))/1px,_1))]";

/* What the site's class says of the height. The trigger's least height is its value's, so it
 * grows with its text (control-surfaces.css), except where that would move it at rest:
 * - a height that comes from the content, or is a share of the parent's, keeps the padding
 *   that makes it, and a content height grows of itself;
 * - a layout in which the value isn't one line centred in the height keeps its padding too,
 *   since there the padding places the value;
 * - type whose line is past the sheet's `--_select-line` at the usual size keeps one line in
 *   the height it had, since the sheet can't tell it from smaller type a reader has enlarged.
 *   `enlarged-text` in the tests holds this list against every type class glass publishes.
 * `data-grows` marks the rest, and says whether the class pads the trigger too. */
const OWN_HEIGHT = /(?:^|[\s:!])(?:(?:min-)?h|size)-(?:auto|fit|min|max|full|\d+\/\d+|\[[^\]\s]*(?:%|auto|content))/;
const OWN_LAYOUT = /(?:^|[\s:!])(?:(?:(?:inline-)?(?:block|grid)|flow-root|box-content)(?![\w-])|flex-(?:col|wrap)|items-(?!center)|p[tb]-)/;
const LARGE_TYPE = /(?:^|[\s:!])(?:text-(?:(?:sub)?heading|title|display|hero|prose|math-body|mono-prose|proportional|[2-9]xl)|leading-(?:relaxed|loose|prose|[89]|\d\d))(?!\w)/;
const PADDED = /(?:^|[\s:!])py?-/;
const siteClass = computed(() => cn(props.class));
const large = computed(() => LARGE_TYPE.test(siteClass.value));
const grows = computed(() =>
    large.value || OWN_HEIGHT.test(siteClass.value) || OWN_LAYOUT.test(siteClass.value)
        ? undefined
        : PADDED.test(siteClass.value)
          ? "padded"
          : "",
);

const attrs = useAttrs();
const openInput = injectSelectOpenInput();
const selectRoot = injectSelectRootContext(null);
const forwardedAttrs = computed(() => {
    const { reference: _reference, ...forwarded } = fixedHostAttrs(attrs);
    return openInput?.invalid.value ? { ...forwarded, "aria-invalid": "true" } : forwarded;
});
const triggerRef = ref();
/* A value takes a second line only in a trigger that can hold it: one whose least height
 * follows its content, or whose height does with no `max-height`. A class or a rule of the
 * site's own can change either, and so can a media query in one, so the browser is asked again
 * when the window's size changes. An engine that can't say keeps the one line. A trigger off
 * the page (`<KeepAlive>`) has no styles to read: it keeps its last answer, and asks when it
 * comes back. */
const canGrow = ref(true);
function readGrowth(): void {
    const style = partElement(triggerRef.value)?.computedStyleMap?.();
    const says = (name: string) => String(style?.get(name));
    canGrow.value =
        /content$/.test(says("min-height")) || (/^auto$|content$/.test(says("height")) && says("max-height") === "none");
}
function readAgain(): void {
    if (partElement(triggerRef.value)?.isConnected) readGrowth();
}
onMounted(readGrowth);
onActivated(readAgain);
useEventListener("resize", readAgain, { passive: true });
watch(siteClass, readAgain, { flush: "post" });
onMounted(() => openInput && (openInput.trigger.value = partElement(triggerRef.value)));
onBeforeUnmount(() => openInput && (openInput.trigger.value = undefined));
</script>

<template>
    <!-- The trigger composes the SHARED control register over the warm field:
       `.control-surface` (the bg/border REST register, control-surfaces.css) +
       `.glass-control-edge` (the keyed two-stop warm rim,
       glass/control-edge.css — it fixes the `box-shadow: none` cream-on-cream melt, so
       the trigger reads as a lifted glass plate with a defined warm edge over the
       field) + `.glass-capsule-hover` (names a hover-answering capsule; the hover is
       the control surface's fill step, control-surfaces.css, the "ready to open" lift
       a flat cream pill lacks).
       `cursor-pointer` because this is a `role="combobox"` BUTTON: the rows inside
       are `cursor-default`, the thing you click to open them is not. -->
    <!-- `data-control-target` and `HitArea` are the shared coarse-pointer 44px target
       (utilities/responsive.css), an area around the trigger: one a host sets lower (a
       compact `h-8`) keeps that height on a phone and still takes a finger's press. -->
    <RekaSelectTrigger
        ref="triggerRef"
        data-engagement="disclosed"
        data-slot="select-trigger"
        data-control-target
        :data-grows="grows"
        v-bind="forwardedAttrs"
        :disabled="props.disabled"
        @pointerdown="openInput?.mark('pointer')"
        @keydown="openInput?.mark('keyboard')"
        :class="
            cn(
                'control-surface glass-control-edge glass-capsule-hover',
                // The at-rest destructive border reads before focus; the RING is
                // focus-gated (`focus-visible:aria-invalid:`) so a long form is not a
                // wall of always-on red. Both read the SHARED `--invalid-ring` token —
                // no inline re-spell. The FOCUS ring itself is `.focus-ring`'s
                // outline (base.css), which coexists with the rim rather than
                // replacing it the way a box-shadow ring did.
                'tap-squish focus-ring flex cursor-pointer items-center justify-between gap-2 px-3 text-dropdown placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-disabled transition-control aria-invalid:border-(--destructive) user-invalid:border-(--destructive) focus-visible:aria-invalid:shadow-(--invalid-ring) focus-visible:user-invalid:shadow-(--invalid-ring)',
                large || !canGrow ? '[&>span]:line-clamp-1' : VALUE_LINES,
                props.class,
            )
        "
    >
        <slot />
        <RekaSelectIcon as-child>
            <!-- The chevron rides the ONE `transition-disclosure` register (btn.css):
               the `rotate` longhand on the present spring's own settle clock, so it
               never swings past its rest. One register, so the
               Accordion and Configurator carets settle on the SAME clock and curve.
               Under reduced motion it turns no more: its two faces cross-fade.
               The turn keys on the chevron's own `data-turned`, which this trigger's
               own Select root sets, never on an ancestor: an `in-data` variant also
               matched an open Sheet or Popover around a closed Select and turned its
               chevron up. -->
            <DisclosureChevron
                :open="selectRoot?.open.value ?? false"
                class="transition-disclosure data-[turned]:rotate-180 h-4 w-4 shrink-0 opacity-(--select-chevron-opacity)"
            />
        </RekaSelectIcon>
        <HitArea />
    </RekaSelectTrigger>
</template>
