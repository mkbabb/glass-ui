<script setup lang="ts" generic="T extends string = string">
// SegmentedTabs has two materials, one orientation axis, one indicator engine, and
// ONE indicator NODE. `pill` fills the measured box with glass; `underline` draws its
// edge as a paper hairline. Both measure through the same JS writer. A selection
// moves one object, the indicator, by translate/width/height on `--spring-dock`; it
// never deforms, and the tabs themselves never scale. CSS owns paint; this SFC owns
// markup and the measured position.
import { ref, computed, onBeforeUpdate } from "vue";
import { cn } from "../_shared/class-names";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "../select";
// THE ONE SELECTION ENGINE. `useSelectionGroup` assembles the selection model, the
// roving machine, and the ONE traveling-indicator writer; the dock control run and
// SegmentedTabs are the same strip wearing different chrome. This SFC used to compose
// `useSelectionIndicator` + `useTabRovingFocus` DIRECTLY — the engine's own doc claimed
// it as a consumer while the import graph said otherwise, so the claim governed nothing
// (BK #19 W-SELECTION-ONE). `<ToggleGroup>` is the THIRD, adopted at BK #84
// W-TOGGLE-ROW: reka retired from it, an item registry feeds the same engine, and the
// C-1 `SelectionOption["value"]` widening landed there. It is a ROW, not a strip — it
// declines the indicator, and the glide mark stays this component's. The pill
// indicator always measures via JS, so Chrome and Safari paint the same pixels by
// construction.
import { useSelectionGroup } from "../../composables/motion/morph/useSelectionGroup";
import { useTabLens } from "./composables/useTabLens";
import { useTabResponsive } from "./composables/useTabResponsive";
import { useStripReading } from "./composables/useStripOverflow";
import type { SegmentedTabOption, SegmentedTabsProps } from "./types";
import { installPress } from "../../composables/motion/engage/engageMarks";

const props = withDefaults(defineProps<SegmentedTabsProps<T>>(), {
    variant: "pill",
    orientation: "horizontal",
    activation: "automatic",
    responsive: false,
    lens: true,
});

// Vue 3.5 defineModel — single-select, typed by the options' value union `T`
// (`string` by default). (The multi-select array model retired with the
// `:multi-select` prop; a multi-pressed strip is a ToggleGroup.)
const model = defineModel<T>({ required: true });

const containerRef = ref<HTMLElement | null>(null);
const indicatorRef = ref<HTMLElement | null>(null);
const buttonRefs = ref<HTMLElement[]>([]);

// ── Computed state ──

const isUnderline = computed(() => props.variant === "underline");
const isVertical = computed(() => props.orientation === "vertical");
// ONE indicator node, both materials. It used to exist only on the pill, with the
// underline drawn as a `::before` pseudo position-anchored to `[aria-selected]` —
// two engines, and the second one had no indicator at all on a strip that is no tablist
// (no `anchor-name` is minted, `anchor()` is invalid at computed-value time, and the
// rule collapsed to a zero-width box). Now the measured node IS the mark: the pill
// fills it, the underline draws its edge. Safari-identical by construction, because
// there is nothing left for an engine to differ about.

// ── Responsive collapse ────────────────────────────────────────────────
//
// The `<Select>`-below-the-breakpoint fold and its `matchMedia` lifecycle live in
// `useTabResponsive`. The SFC binds
// `stripValue`/`stripOptions`/`showMobileSelect` + feeds `stripValue`/`stripOptions`
// to the indicator + roving-focus concerns below.
const { responsiveCfg, stripValue, stripOptions, mobileAriaLabel, showMobileSelect } =
    useTabResponsive({
        responsive: () => props.responsive,
        options: computed(() => props.options),
        model,
    });

// A tab reveals a panel, so the strip is a tablist only when it asks to be one and every
// option it renders names its panel. Any other strip chooses one of its options: a radio group.
const role = computed<"tablist" | "radiogroup">(() =>
    (props.semantics ?? (isUnderline.value ? "tabs" : "toggle")) === "tabs" &&
    stripOptions.value.length > 0 &&
    stripOptions.value.every((option) => option.controls)
        ? "tablist"
        : "radiogroup",
);

// The rendered strip owns one coherent selection projection. When a responsive
// desktop subset excludes the mobile-selected value, its enabled fallback drives
// ARIA, indicator paint, and roving focus together. The projection is expressed as a
// WRITABLE ref so the ONE engine consumes it as its model unchanged: reads resolve
// the strip's fallback, writes land on the real `v-model`.
const stripModel = computed<T | undefined>({
    get: () => stripValue.value ?? undefined,
    set: (v) => {
        if (v != null) model.value = v;
    },
});

// ── THE ONE SELECTION ENGINE ───────────────────────────────────────────
//
// Model + roving machine (exactly-one-tabstop, axis-derived arrows, Home/End, wrap,
// disabled-skip, manual/automatic activation) + the ONE traveling-indicator writer +
// the recenter call, assembled once. A press acknowledges nothing by itself: the
// indicator starting to move is the answer.
const selection = useSelectionGroup<SegmentedTabOption<T>>({
    options: stripOptions,
    model: stripModel,
    role,
    // Every arrow moves in a radio group; a tablist moves on its own axis.
    arrows: computed(() => (role.value === "radiogroup" ? "grid" : "axis")),
    vertical: isVertical,
    activation: computed(() => props.activation),
    containerRef,
    scroller: () => scroller(),
    indicatorRef,
    buttonRefs,
});

const { select, rovingTabindex, singleSliderStyle, itemAttrs } = selection;
const onStripKeydown = selection.onKeydown;
const isActive = (value: T) => selection.isSelected(value);

/* The strip scrolls only while its tabs run past it (segmented.css), and keeps the
 * selected tab in view while it does. */
const portRef = ref<HTMLElement | null>(null);
const strip = useStripReading(
    containerRef,
    buttonRefs,
    () => stripOptions.value.findIndex((option) => option.value === stripModel.value),
    portRef,
);

// Function refs are index-aligned to the rendered options. Clear stale entries
// before a responsive subset or option list changes shape.
onBeforeUpdate(() => {
    buttonRefs.value = [];
});

// THE LENS. A hand on the strip lifts the pill's mark, which magnifies what it covers and follows;
// `:lens="false"` leaves a strip that is pressed and takes no drag.
const lensOn = computed(() => props.lens && !isUnderline.value);
const { scroller } = useTabLens({
    strip: containerRef,
    port: portRef,
    indicator: indicatorRef,
    tabs: buttonRefs,
    selected: () => stripOptions.value.findIndex((option) => option.value === stripModel.value),
    vertical: () => isVertical.value,
    on: () => lensOn.value,
    select: (idx) => select(stripOptions.value[idx]!.value, idx),
});

// The mobile Select emits an untyped value; it resolves through the options, so
// the model only ever receives one of them.
function onMobileUpdate(value: unknown) {
    const hit = props.options.find((option) => option.value === value);
    if (hit) model.value = hit.value;
}

installPress();
</script>

<template>
    <!-- Responsive collapse — the mobile Select below the breakpoint. -->
    <div
        v-if="showMobileSelect"
        :class="cn('segmented-tabs__mobile w-fit', props.class)"
    >
        <Select :model-value="model" @update:model-value="onMobileUpdate">
            <SelectTrigger
                :aria-label="props.ariaLabel ?? mobileAriaLabel"
                data-control-target
                :class="
                    cn(
                        'segmented-tabs__trigger text-small min-w-input-sm',
                        responsiveCfg?.triggerClass,
                    )
                "
            >
                <SelectValue />
            </SelectTrigger>
            <SelectContent>
                <SelectItem
                    v-for="opt in options"
                    :key="opt.value"
                    :value="opt.value"
                    :disabled="opt.disabled"
                >
                    {{ opt.label }}
                </SelectItem>
            </SelectContent>
        </Select>
    </div>

    <!-- The look and the role are independent: `variant` owns the look, and `semantics`
         with the options' panels owns the role. -->
    <div
        v-else
        ref="containerRef"
        :role="role"
        :aria-label="props.ariaLabel"
        :aria-orientation="
            role === 'tablist' ? (isVertical ? 'vertical' : 'horizontal') : undefined
        "
        :data-overflow="strip.overflow.value"
        :data-draggable="lensOn || undefined"
        :class="
            cn(
                'segmented-tabs',
                `segmented-tabs--${variant}`,
                isVertical && 'segmented-tabs--vertical',
                // The pill track composes the shared recessed
                // warm channel `.glass-capsule-track` (the recess + rim live there, ONE
                // recipe). The underline material is paper (no track), so it does NOT.
                !isUnderline && 'glass-capsule-track',
                props.class,
            )
        "
        @keydown="onStripKeydown"
    >
        <!-- The port holds the indicator and the tabs, and takes their layout. The strip
             around it keeps its role, its class and a site's attributes, paints the
             track and scrolls; the port is not positioned, so the tabs and the
             indicator are still placed and measured against the strip. While the strip
             pans, the port carries the edge's feather (segmented.css), which fades its
             own content only, so the track stays whole at both ends. The reading gives
             the feather its sides (the direction the strip scrolls) and its lifetime
             (until its ramps close after the strip stops overflowing); the port's
             `left` runs a transition when the strip's direction turns (segmented.css),
             and the reading reads it again. -->
        <div
            ref="portRef"
            class="segmented-tabs__port"
            :data-feather="strip.feather.value ? '' : undefined"
            :data-rtl="strip.rtl.value ? '' : undefined"
            :data-fade-start="strip.start.value ? '' : undefined"
            :data-fade-end="strip.end.value ? '' : undefined"
            :style="
                strip.feather.value ? { '--_strip-window': `${strip.width.value}px` } : undefined
            "
            @transitionrun.self="
                (event: TransitionEvent) => {
                    if (event.propertyName === 'left') strip.readDirection();
                }
            "
        >
            <!-- THE ONE indicator node — both materials, every engine, always present.
                 `aria-hidden` because it is pure decoration and would otherwise be a
                 child that the strip's role doesn't allow. -->
            <div
                ref="indicatorRef"
                aria-hidden="true"
                :class="[
                    'segmented-indicator',
                    // The measured writer paints on every engine.
                    'segmented-indicator--js',
                    // The material composes onto the measured box, so geometry,
                    // clipping, and motion share one owner and one settled scale. The
                    // pill is glass; the underline composes the shared paper ink-mark
                    // register, which this makes its FIRST real class consumer.
                    isUnderline ? 'paper-ink-mark' : 'glass-capsule',
                ]"
                :style="singleSliderStyle"
            />

            <!-- Buttons. ONE branch — the tooltip fork is gone (a tab whose label needs
                 an explanatory tooltip has the wrong label), so nine duplicated
                 attributes and a three-prop slot cannot diverge. `data-active` is
                 PRESENCE-gated (`|| undefined`), the house emit form; it is the styling
                 hook for both roles, because `[aria-checked]` and `[aria-selected]`
                 are two spellings of one state and paint may not know which. The ARIA
                 itself is the engine's, by role. -->
            <template v-for="(option, idx) in stripOptions" :key="option.value">
                <button
                    data-engagement="chosen"
                    type="button"
                    :ref="
                        (el) => {
                            if (el) buttonRefs[idx] = el as HTMLElement;
                        }
                    "
                    class="segmented-tab"
                    :tabindex="rovingTabindex(idx)"
                    v-bind="{
                        // Presence-gated, in the house form the landed emit sites use
                        // (`DockControl.vue:113`, `PagerDots.vue`): the empty string when
                        // on, the key absent when off. `data-active=&quot;false&quot;` would make
                        // `[data-active]` match every tab in the strip.
                        ...(isActive(option.value) ? { 'data-active': '' } : {}),
                        ...itemAttrs(option.value),
                        ...(role === 'tablist' ? { 'aria-controls': option.controls } : {}),
                    }"
                    :disabled="option.disabled"
                    :class="[option.disabled && 'is-disabled']"
                    @click="select(option.value, idx)"
                >
                    <slot name="option" :option="option" :active="isActive(option.value)">
                        {{ option.label }}
                    </slot>
                </button>
            </template>
        </div>
    </div>
</template>
