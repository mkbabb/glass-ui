<script setup lang="ts">
import {
    computed,
    nextTick,
    onBeforeUnmount,
    onMounted,
    ref,
    useAttrs,
    useId,
    useTemplateRef,
    watch,
} from "vue";
import {
    SliderRange,
    SliderRoot,
    SliderThumb,
    SliderTrack,
    useForwardPropsEmits,
} from "reka-ui";
import { useDragVelocity } from "../../composables/dom/useDragVelocity";
import { useFrameCoalesce } from "../../composables/dom/useFrameCoalesce";
import { useDockHold } from "../dock/composables/useDockHold";
import { resolveValueMarks } from "../_shared/field/valueDomain";
import { useMotionAxis } from "../_shared/useMotionAxis";
import type { SliderProps, SliderSize, SliderVariant } from "./types";

const props = withDefaults(defineProps<SliderProps>(), {
    variant: "scrubber",
    size: "md",
    invalid: false,
    loupe: false,
});
const emits = defineEmits<{
    "update:modelValue": [value: number[] | undefined];
    valueCommit: [value: number[]];
    /** A pointer took the slider: from here to `release` the hand owns the value. */
    grab: [];
    /** The pointer let go; carries the value the hand left, already emitted. */
    release: [value: number[]];
}>();

const v = computed<SliderVariant>(() => props.variant);
const s = computed<SliderSize>(() => props.size);
const marks = computed(() =>
    resolveValueMarks(props.marks, props.min ?? 0, props.max ?? 100),
);

const delegatedProps = computed(() => {
    const {
        class: _,
        variant: __,
        size: ___,
        marks: ____,
        invalid: _____,
        motion: ______,
        valueText: _______,
        modelValue: ________,
        defaultValue: _________,
        loupe: __________,
        ...delegated
    } = props;
    // The containment law: reka's `contain` alignment clamps the thumb's value-follow
    // centre to the capsule so it can never overhang the rounded ends.
    return { ...delegated, thumbAlignment: "contain" as const };
});

const forwarded = useForwardPropsEmits(delegatedProps);

/* ── THE HAND AND THE MODEL ────────────────────────────────────────────────────────
   reka's root is driven by `own`, the value the slider paints, never by the prop
   directly. Outside a grab `own` follows `modelValue`. From the press to the release
   the hand owns it: a model written meanwhile (a playback clock) does not move the
   thumb, and the pointer's value wins. On release the slider follows the model again,
   from the value the hand left, so nothing jumps. A key step writes `own` and emits;
   the next render then returns `own` to the model, so a consumer who declines the
   step (leaves the model as it was) keeps the thumb where the model is.

   A drag streams `update:modelValue` at most once per frame, the latest value winning
   (`useFrameCoalesce`); the pending value is delivered before `valueCommit`, and
   `release` comes last. A key step (arrows, Page, Home, End) is not a drag and emits
   at once. The release listeners are bubble-phase so they run after reka's own
   pointerup (its slide end and commit); the grab is capture-phase so the press's own
   value already streams. */
const grabbed = ref(false);
const own = ref<number[]>(
    props.modelValue ?? props.defaultValue ?? [props.min ?? 0],
);
watch(
    () => props.modelValue,
    (next) => {
        if (!grabbed.value && next) own.value = next;
    },
    { deep: true },
);

const stream = useFrameCoalesce<number[]>((value) =>
    emits("update:modelValue", value),
);

/** Outside a grab, return `own` to the model the consumer holds once the render that
    carries it has run (the value just delivered, a declined step, or a clock's write). */
function followModel(): void {
    void nextTick(() => {
        if (!grabbed.value && props.modelValue) own.value = props.modelValue;
    });
}

function onRekaUpdate(next: number[] | undefined): void {
    if (!next) return;
    own.value = next;
    if (grabbed.value) {
        stream.push(next);
        return;
    }
    emits("update:modelValue", next);
    followModel();
}

function onRekaCommit(value: number[]): void {
    stream.flush();
    emits("valueCommit", value);
}

function onGrab(event: PointerEvent): void {
    if (props.disabled || event.button !== 0 || grabbed.value) return;
    grabbed.value = true;
    emits("grab");
}

function onLetGo(): void {
    if (!grabbed.value) return;
    stream.flush();
    grabbed.value = false;
    emits("release", [...own.value]);
    followModel();
}

/* The host-native drag hold — one owner, one acquire path. `useDockHold` attaches
   NATIVE `pointerdown`/`touchstart` on the RESOLVED host, and not because a template
   binding would be lost: reka's `<SliderRoot>` sets `inheritAttrs: false` and then
   re-merges `$attrs` by hand through `mergeProps` (SliderRoot.js:149), which CHAINS
   `onX` handlers, so a consumer `@pointerdown` does land. It lands LAST — after reka's
   own slide start — which is the one real limit: it cannot `preventDefault` ahead of
   the slide. The native listeners earn their place on three other counts:
   `pointerdown` AND `touchstart` fold onto ONE acquire, the release is window-scoped
   and survives reka's `setPointerCapture` retarget, and the acquire is
   capture-independent instant-on. `data-held` reflects THIS slider's own hand, never
   the dock's posture count. */
const sliderRootRef = useTemplateRef<{ $el: HTMLElement } | HTMLElement | null>(
    "sliderRootRef",
);

function getRootEl(): HTMLElement | null {
    const ref = sliderRootRef.value;
    if (!ref) return null;
    if (ref instanceof HTMLElement) return ref;
    return (ref.$el as HTMLElement | undefined) ?? null;
}

const { isHeld } = useDockHold(getRootEl);

/* A PRESS LEAVES NO RING. reka focuses a thumb from script on a press, and both engines
   match a script focus as `:focus-visible` unless a mouse focused something just before
   it, so a released mouse, pen or touch press left the keyboard ring on the track, and on
   each end of a range. A thumb a press focused is focused again with `focusVisible:
   false`: once reka's own `pointerdown` has run (`onPointerDown`, below), and whenever
   focus moves while the hand holds the slider, as when a range's two ends cross. The
   first key on that thumb asks for the ring again, since Chromium keeps a focus taken
   with `focusVisible: false` unringed through later keys. */
const KEYS_WITHOUT_RING = new Set(["Shift", "Control", "Alt", "Meta", "Tab"]);
let pressFocused: HTMLElement | null = null;
let refocusing = false;

function refocus(thumb: HTMLElement, focusVisible: boolean): void {
    refocusing = true;
    try {
        thumb.blur();
        thumb.focus({ preventScroll: true, focusVisible });
    } finally {
        refocusing = false;
    }
}

function quietPressFocus(target: EventTarget | null): void {
    if (refocusing || !(target instanceof HTMLElement)) return;
    if (!target.matches(".slider-thumb") || !getRootEl()?.contains(target)) return;
    if (!target.matches(":focus-visible")) return;
    pressFocused = target;
    refocus(target, false);
}

function onFocusIn(event: FocusEvent): void {
    if (grabbed.value) quietPressFocus(event.target);
}

function onKeyDownCapture(event: KeyboardEvent): void {
    const thumb = pressFocused;
    if (!thumb || KEYS_WITHOUT_RING.has(event.key)) return;
    pressFocused = null;
    if (document.activeElement === thumb && !thumb.matches(":focus-visible")) {
        refocus(thumb, true);
    }
}

/* THE GRAB IS TAKEN AT THE PRESS. With `contain` alignment reka 2.10 records
   the thumb's grab offset, `clientX − thumb.left`, on the FIRST `pointermove` of a
   thumb drag rather than at the press, so the offset carries that first move's travel
   and the thumb trails the pointer by it for the whole drag (4 px per 4 px step,
   measured). This handler runs after reka's own `pointerdown` (the merged `onX` chain
   lands last, above), once the thumb holds the pointer capture, and hands reka one
   `pointermove` at the press point: the offset is then the true grab, the value does
   not move, and every later move tracks the pointer 1:1 on the same frame. */
function onPointerDown(event: PointerEvent): void {
    quietPressFocus(document.activeElement);
    const thumb = (event.target as Element | null)?.closest?.<HTMLElement>(".slider-thumb");
    if (!thumb || !thumb.hasPointerCapture(event.pointerId)) return;
    thumb.dispatchEvent(
        new PointerEvent("pointermove", {
            bubbles: true,
            clientX: event.clientX,
            clientY: event.clientY,
            pointerId: event.pointerId,
            pointerType: event.pointerType,
            isPrimary: event.isPrimary,
        }),
    );
}

const loupeRef = useTemplateRef<HTMLElement>("loupeRef");

/* The velocity bridge. The loupe reads its registered velocity term `--flex-vel` to
   back off during a fast throw. It writes on the resolved host during the drag window
   only, and its rAF tears down on release. The loupe is mirrored because it is
   teleported out of the host's inheritance. */
const motionAxis = useMotionAxis(() => props.motion);
useDragVelocity({
    host: () => (motionAxis.armed.value ? getRootEl() : null),
    mirror: () => loupeRef.value,
    axis: () => (props.orientation === "vertical" ? "y" : "x"),
});

// ── The GRASP mount (glass/grasp.css) ────────────────────────────────────────────
// The carriers exist exactly as long as the gesture's optic does: mounted the frame
// the hold begins, unmounted on the release fade's OWN `transitionend` — never a
// timer, which drifts against the paint. The register reads their presence, so
// "releasing" needs no flag.
//
// NOT ON THE SPECTRUM VARIANT. That recipe de-glasses its range on purpose, so
// mounting the carriers there would frost a surface deliberately made not-glass. The
// spectrum's held read is its thumb halo, which it already carries.
const graspable = computed(() => v.value !== "spectrum");
const grasping = ref(false);
watch(isHeld, (held) => {
    if (held && graspable.value) grasping.value = true;
});
function onGraspReleaseEnd(event: TransitionEvent): void {
    if (event.propertyName === "opacity" && !isHeld.value) grasping.value = false;
}

// ── The FOCUS VEIL mount (glass/focus-veil.css) ──────────────────────────────────
// With `loupe` set, while this slider is held the world behind it frosts and the
// slider stays crisp. Without it nothing outside the control changes on a grasp. The
// centre is VIEWPORT-space, so it is written whenever the control moves against the
// viewport — never per frame. A slider does not move under its OWN drag, so the drag
// loop stays layout-read-free; a PAGE SCROLL during a live hold does move it, and a
// centre taken once would leave the pool burning a hole where the control no longer
// is. The re-take rides a capture-phase `scroll` listener on `window` — `scroll` does
// not bubble from a scroller, capture still reaches it, so one listener covers every
// scroller.
const focusVeilRef = useTemplateRef<HTMLElement>("focusVeilRef");
const veiled = computed(() => grasping.value && graspable.value && props.loupe);

function writeVeilCentre(): void {
    const host = getRootEl();
    const veil = focusVeilRef.value;
    if (!host || !veil) return;
    const rect = host.getBoundingClientRect();
    veil.style.setProperty(
        "--veil-x",
        `${((rect.left + rect.width / 2) / window.innerWidth) * 100}%`,
    );
    veil.style.setProperty(
        "--veil-y",
        `${((rect.top + rect.height / 2) / window.innerHeight) * 100}%`,
    );
    veil.style.setProperty("--glass-focus-veil-core-x", `${rect.width / 2}px`);
    veil.style.setProperty("--glass-focus-veil-core-y", `${rect.height / 2}px`);
}

// ── The LOUPE (slider/styles.css) ────────────────────────────────────────────────
// The lens organ over the scrub site. Its geometry is measured ONCE per grasp — the
// track's own box and the viewport point it hangs from — and the per-value write is
// two custom properties, no layout read. `--loupe-x` is the value point in TRACK
// coordinates, the thumb's centre on the lane (`d/2 + p·(track − d)`, styles.css THE
// LANE), and the lens fill ends at the thumb's trailing edge, as the real fill does
// (at `p·track` both would sit off the thumb): the clone is laid out at 3× and
// transformed down by k/3, so
// `LENS/2 − k·x` puts that point dead centre at every k (the two scales cancel).
// Horizontal only: a vertical scrubber's finger does not occlude its own value point.
// THE ONE PREDICATE. It opens only when the host sets `loupe`. Scrubber-only comes
// free, because `veiled` reads `grasping`, which opens only for a graspable variant, so
// the spectrum is excluded here and nowhere else; horizontal-only is the stated
// occlusion rule. Nothing downstream re-tests either.
const loupeTrackW = ref(0);
let loupeThumbD = 0;
const loupeShown = computed(
    () => veiled.value && props.orientation !== "vertical",
);

/** A value's place between min and max, from 0 to 1. */
function fractionOf(value: number): number {
    const min = props.min ?? 0;
    const max = props.max ?? 100;
    if (max === min) return 0;
    return Math.min(1, Math.max(0, (value - min) / (max - min)));
}

function valueFraction(): number {
    const values = own.value;
    return fractionOf(values[values.length - 1] ?? props.min ?? 0);
}

function writeLoupeGeometry(): void {
    const host = getRootEl();
    const lens = loupeRef.value;
    if (!host || !lens) return;
    const track = host.querySelector<HTMLElement>(".slider-track");
    if (!track) return;
    const rect = track.getBoundingClientRect();
    // The thumb's layout diameter: `offsetWidth`, so the held press scale never reaches it.
    loupeThumbD = host.querySelector<HTMLElement>(".slider-thumb")?.offsetWidth ?? 0;
    loupeTrackW.value = rect.width;
    lens.style.setProperty("--loupe-track-w", `${rect.width}px`);
    lens.style.setProperty("--loupe-left", `${rect.left + rect.width / 2}px`);
    lens.style.setProperty("--loupe-top", `${rect.top}px`);
}

function writeLoupeValue(): void {
    const lens = loupeRef.value;
    if (!lens || !loupeTrackW.value) return;
    const d = loupeThumbD;
    const x = d / 2 + valueFraction() * (loupeTrackW.value - d);
    lens.style.setProperty("--loupe-x", `${x}px`);
    lens.style.setProperty("--loupe-fill-w", `${(x + d / 2) * 3}px`);
}

function trackViewport(on: boolean): void {
    if (typeof window === "undefined") return;
    // Remove-then-add is idempotent: a re-grab mid-release must not leave two.
    window.removeEventListener("scroll", onViewportMove, true);
    if (on)
        window.addEventListener("scroll", onViewportMove, {
            passive: true,
            capture: true,
        });
}

function onViewportMove(): void {
    writeVeilCentre();
    writeLoupeGeometry();
}

watch(grasping, async (open) => {
    if (!open) {
        trackViewport(false);
        return;
    }
    await nextTick();
    writeVeilCentre();
    writeLoupeGeometry();
    writeLoupeValue();
    trackViewport(true);
});
watch(
    own,
    () => {
        if (grasping.value) writeLoupeValue();
    },
    { deep: true },
);
onBeforeUnmount(() => trackViewport(false));

// The ENGAGED RAISE, inline. The veil is a `<body>` child, so the crisp control has to
// clear it in the ROOT stacking context: the root takes `--z-overlay` for exactly as
// long as the plate is mounted, one rung over the plate's own
// `calc(var(--z-overlay) - 1)`. It is INLINE and not a `[data-focus-veil]` rule
// because a scoped attribute selector ties on specificity with any single-class
// descendant rule a host writes over its own children, and source order then decides
// the raise away silently. Inline has no tie to lose.
const hostStyle = computed<Record<string, string> | undefined>(() => {
    if (!veiled.value) return motionAxis.hostStyle.value;
    return { ...(motionAxis.hostStyle.value ?? {}), zIndex: "var(--z-overlay)" };
});

/* EACH END OF A RANGE IS NAMED. reka names an unlabelled range's thumbs "Minimum" and
   "Maximum", and a labelled one's both after the group, so a drawer with two range
   sliders read "Minimum" twice and a screen reader could not say which control, or
   which end, it was on. A range's thumbs take the group's own name plus the end:
   "Funding years, from" and "Funding years, to". A group named by `aria-labelledby` is
   composed by reference, so the visible label stays the one source; one named by
   `aria-label` is composed as a string. A single thumb takes the group's name as given. */
const isRange = computed(() => own.value.length > 1);
const endId = useId();
function thumbLabel(index: number): string | undefined {
    const label = attrs["aria-label"] as string | undefined;
    if (label == null) return undefined;
    if (!isRange.value) return label;
    return `${label}, ${index === 0 ? "from" : "to"}`;
}
function thumbLabelledBy(index: number): string | undefined {
    const by = attrs["aria-labelledby"] as string | undefined;
    if (by == null) return undefined;
    return isRange.value ? `${by} ${endId}-${index}` : by;
}

/* The never-nameless floor's DX signal. reka's SliderThumbImpl names the thumb
   `$attrs['aria-label'] || getLabel(index, count)`, and getLabel returns UNDEFINED for
   a single-thumb slider. So a bare single-thumb <Slider> with no `aria-label` yields a
   role="slider" thumb that is nameless to a screen reader. Warn in DEV only — no
   runtime name is invented, because that would be a lie. */
const attrs = useAttrs();
onMounted(() => {
    if (!import.meta.env.DEV) return;
    const named = attrs["aria-label"] != null || attrs["aria-labelledby"] != null;
    const values = props.modelValue ?? props.defaultValue ?? [0];
    const singleThumb = values.length <= 1;
    if (!named && singleThumb) {
        console.warn(
            "[Slider] no accessible name: a single-thumb <Slider> has no `aria-label` " +
                'or `aria-labelledby`, so its role="slider" thumb is nameless to a screen ' +
                "reader (reka mints no fallback name for one thumb). Wrap it in " +
                "<LabeledField>, or pass an explicit `aria-label`.",
        );
    }
});
</script>

<template>
    <SliderRoot
        v-slot="{ modelValue: values }"
        data-slot="slider"
        ref="sliderRootRef"
        class="glass-slider"
        :class="props.class"
        :data-variant="v"
        :data-range="isRange || undefined"
        :data-size="s"
        :data-invalid="props.invalid || undefined"
        :data-held="isHeld || undefined"
        :data-inverted="props.inverted || undefined"
        :data-focus-veil="veiled || undefined"
        :data-motion="motionAxis.dataMotion.value"
        :style="hostStyle"
        v-bind="forwarded"
        :model-value="own"
        @update:model-value="onRekaUpdate"
        @value-commit="onRekaCommit"
        @pointerdown.capture="onGrab"
        @pointerup="onLetGo"
        @pointercancel="onLetGo"
        @lostpointercapture="onLetGo"
        @pointerdown="onPointerDown"
        @focusin="onFocusIn"
        @keydown.capture="onKeyDownCapture"
    >
        <!--
            The focus veil — the world's half of the grasp, TELEPORTED to `<body>`.
            `position: fixed` resolves against the viewport only while no ancestor
            carries `backdrop-filter`/`transform`/`filter`/`contain: paint`, and a
            slider's ordinary home is a glass plate that carries exactly those — left
            nested, the plate collapses to that ancestor's box and frosts the slider's
            own siblings instead of the world.
        -->
        <Teleport to="body">
            <span
                v-if="veiled"
                ref="focusVeilRef"
                class="glass-focus-veil"
                :data-engaged="isHeld || undefined"
                aria-hidden="true"
            />
        </Teleport>
        <!--
            The loupe, teleported for the same reason and clipped by its own housing so
            the lens sits outside every glass stack. The clone is a SECOND RENDER of the
            track at `--s: 3`, laid out once; only its transform moves per value.
            Mounted only with `loupe` set, and SCRUBBER-ONLY: `loupeShown` reads `veiled`,
            which opens only for a graspable variant, so neither a variant hook nor a
            `graspable` guard on the fill can discriminate anything here — both would be
            branches that never take. The one place that decides is `loupeShown`.
        -->
        <Teleport to="body">
            <span
                v-if="loupeShown"
                ref="loupeRef"
                class="glass-loupe glass-plate"
                :data-engaged="isHeld || undefined"
                aria-hidden="true"
            >
                <span class="glass-loupe-clone">
                    <span class="glass-loupe-fill"></span>
                </span>
                <span class="glass-loupe-mark"></span>
            </span>
        </Teleport>
        <!-- The two ends' names, referenced by each thumb's `aria-labelledby` after the
             group's own label (hidden nodes still name: accname computes from the text of
             a referenced node whether or not it renders). -->
        <template v-if="isRange && $attrs['aria-labelledby']">
            <span :id="`${endId}-0`" hidden>from</span>
            <span :id="`${endId}-1`" hidden>to</span>
        </template>
        <SliderTrack class="slider-track track-well">
            <span
                v-if="marks.length"
                class="glass-value-marks"
                aria-hidden="true"
                :data-orientation="props.orientation === 'vertical' ? 'vertical' : undefined"
                :data-inverted="props.inverted || undefined"
            >
                <span
                    v-for="mark in marks"
                    :key="mark.value"
                    class="glass-value-mark"
                    :style="{ '--value-mark-position': `${mark.position * 100}%` }"
                />
            </span>
            <!--
                The range is the GRASP register's host (glass/grasp.css): `data-held`
                and the two filter-only carriers ride the FILL — the surface that
                actually carries the glass — not the root.
                THE FILL CLASS IS CONDITIONAL. The spectrum range carries no glass at
                all rather than carrying it and cancelling it: the cancel was a
                `backdrop-filter: none` pair whose unprefixed half the build dropped,
                leaving the prefixed alias no target engine implements — so the ramp
                shipped `saturate(1.4)` over half its own colour and a hard seam at the
                handle. A class that is never applied cannot be un-applied wrongly.
            -->
            <!--
                THE LANE. reka places the range by percentages of its
                containing block and the thumb by `contain` alignment, whose leading edge
                travels `p·(track − thumb)`. The lane is the track less one thumb
                diameter, so the range's percentages land on the thumb's travel, and the
                range reaches one diameter past it (styles.css): the fill is exactly
                `thumb + p·(track − thumb)` wide, never narrower than the thumb at min,
                and the thumb sits inside its leading end at every value.
            -->
            <span class="slider-lane">
                <SliderRange
                    class="slider-range"
                    :class="v !== 'spectrum' && 'glass-liquid-fill'"
                    :data-held="isHeld || undefined"
                >
                    <template v-if="grasping && graspable">
                        <span class="glass-grasp-carrier" data-grasp="rest"></span>
                        <span
                            class="glass-grasp-carrier"
                            data-grasp="grasp"
                            @transitionend="onGraspReleaseEnd"
                        ></span>
                    </template>
                </SliderRange>
            </span>
        </SliderTrack>
        <!--
            `aria-valuetext` is the ONE humane readout — reka mints none, so a screen
            reader otherwise hears the raw number for a slider whose scale is a curve, a
            colour, or a duration. It is authored per thumb because each thumb carries
            its own value.
        -->
        <SliderThumb
            v-for="(value, key) in values"
            :key="key"
            :aria-label="thumbLabel(key)"
            :aria-labelledby="thumbLabelledBy(key)"
            :aria-describedby="($attrs['aria-describedby'] as string) ?? undefined"
            :aria-errormessage="($attrs['aria-errormessage'] as string) ?? undefined"
            :aria-invalid="props.invalid || undefined"
            :aria-valuetext="props.valueText?.(value as number, key) ?? undefined"
            :style="{ '--slider-p': fractionOf(value as number) }"
            class="slider-thumb"
        />
    </SliderRoot>
</template>
