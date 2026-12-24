<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { useHydrating } from "../../composables/dom/useHydrating";
import { springPreset } from "../../composables/motion/spring/springPresets";
import { useLiquidFlex } from "../../composables/motion/spring/useLiquidFlex";
import { useLiquidPress } from "../../composables/motion/spring/useLiquidPress";
import { useSpring } from "../../composables/motion/spring/useSpring";
import { accentFor, aggregate, fillFor, layout } from "./geometry";
import type { TimelineProps, TimelineSegment } from "./types";
import { installPress } from "../../composables/motion/engage/engageMarks";

/**
 * <Timeline> — ONE normalized reporting axis.
 *
 * N ordered spans on the unit interval; each carries a lifecycle state, a fill
 * fraction and an ordinal jewel hue, and each span's END boundary is an
 * addressable mark. The whole is one number published three ways.
 *
 * It is `role="progressbar"` and NEVER `role="slider"` — a timeline reports, it
 * does not command. The commanding surface is `<Slider :marks>`, which already
 * serves the playhead-with-ticks case; stacking a scrubber on this axis would
 * mint a second coordinate system for one job.
 *
 * The groove COMPOSES `.track-well` (the register's third consumer) and
 * authors its own background, which is the register's own written invitation:
 * "a direct future track-well consumer authors its own `background`; the
 * register mints no shared generic paint knob" (`track-well.css:21-22`).
 *
 * ZERO `backdrop-filter` is authored in this directory — not as a value, not as
 * a reset. The rail's former veil was engine-forked paint (live in Safari via
 * the `-webkit-` alias, `none` in Chromium), and an engine-forked primary is
 * not a primary.
 */
const props = defineProps<TimelineProps>();

const emit = defineEmits<{
    select: [payload: { key: string; segment: TimelineSegment }];
    hover: [payload: { key: string; segment: TimelineSegment } | null];
}>();

const list = computed<TimelineSegment[]>(() => props.segments ?? []);
const spans = computed(() => layout(list.value));

/**
 * The span-weighted aggregate — the ONE number, and the spring's target.
 * Exposed three ways (§ `defineExpose`, the `#detail` scope, `--timeline-value`)
 * because each door serves a reader the others cannot reach: a slot prop is
 * unreachable from a consumer's script, and a CSS variable is only reachable by
 * polling `getComputedStyle`.
 */
const value = computed<number>(() => aggregate(list.value));

// ── THE ONE SPRING ────────────────────────────────────────────────────────────
//
// Everything that travels rides `springPreset("dock")` — read BY NAME, never as
// a literal pair, so a canon retune moves this surface with it.
const DOCK = springPreset("dock");

/**
 * The cap for ALL THREE motion expressions — the meniscus stretch, the mark
 * swell, and the hover scale — is the existing `--scale-hover` token, read from
 * the live cascade per frame rather than typed in.
 *
 * `NO_TOKEN_CAP` is the no-token floor, not a second authority: it is held in
 * lockstep with the token by a unit case that reads the declared value out of
 * `tokens/scale-paper.css`.
 */
const NO_TOKEN_CAP = 1.08;

const rootRef = ref<HTMLElement>();

function scaleHover(): number {
    const el = rootRef.value;
    if (!el) return NO_TOKEN_CAP;
    const raw = getComputedStyle(el).getPropertyValue("--scale-hover").trim();
    return Number(raw) || NO_TOKEN_CAP;
}

/**
 * THE MENISCUS — the cap at the fill front stretches off the travel spring's OWN
 * per-frame derivative through `useLiquidFlex`, all required params supplied.
 * `squish(0)` on settle is MANDATORY: under `prefers-reduced-motion` the spring
 * snaps, the subscriber fires exactly once, and without the release the cap
 * parks stretched forever.
 */
const flex = useLiquidFlex({
    from: 0,
    to: 1,
    axis: "width",
    squishLaw: "tanh",
    maxStretch: () => scaleHover(),
});

/** The mark the front is crossing right now — the swell's subject. */
const crossing = ref<number | null>(null);
let lastFront = 0;

const ownedWidth = computed<number>(() =>
    spans.value.reduce((acc, s) => acc + s.width, 0),
);

const travel = useSpring(value, {
    response: DOCK.response,
    dampingFraction: DOCK.dampingFraction,
    onValue: (v) => {
        flex.drive(v);
        // Absolute axis position of the fill front, so a crossing is measured in
        // the same units the marks are placed in.
        const front = v * ownedWidth.value;
        for (let i = 0; i < spans.value.length; i += 1) {
            const at = (spans.value[i] as { at: number }).at;
            if (lastFront < at && front >= at) crossing.value = i;
        }
        lastFront = front;
    },
});

/**
 * THE RELEASE, watched on the settled STATE and never on the flag's EDGE.
 *
 * Under `prefers-reduced-motion` the engine snaps inside the target setter, so
 * the subscription fires with `settled` ALREADY true: `isSettled` goes
 * true-over-true and an edge watch never runs — while that same subscription's
 * `onValue` has just stretched the meniscus and latched the crossing. Taking the
 * travelling VALUE as a second source is what makes the release reachable on
 * that path: the value always moves, the flag does not.
 *
 * The sprung path is unchanged — every frame runs this and returns at the guard;
 * the final frame settles and releases exactly as before.
 */
watch(
    [travel.value, travel.isSettled],
    ([, settled]) => {
        if (!settled) return;
        // Without it the tanh channel keeps the last travel value.
        flex.squish(0);
        crossing.value = null;
    },
    { immediate: true },
);

const advancing = computed<boolean>(() => !travel.isSettled.value);

/**
 * Per-span fill fractions, distributed from the springing front in axis order.
 * A span absorbs at most its OWN effective progress, so the paint never claims
 * more than the data does — the travel is smooth, the rest state is exact.
 */
// Each span's progress when the front last rested on the value. Until it rests again a
// span holds the larger of that and its new progress, so a falling progress drains with
// the front rather than clamping in one frame.
let rested: number[] = [];
const hydrating = useHydrating();
const fills = computed<number[]>(() => {
    // Under reduced motion the front starts at the value; a server drew it at 0.
    let remaining = hydrating.value ? 0 : travel.value.value * ownedWidth.value;
    const effs = list.value.map((seg) => fillFor(seg as TimelineSegment) ?? 0);
    const resting = Math.abs(travel.value.value - value.value) < 1e-4;
    if (resting) rested = effs;
    return spans.value.map((span, i) => {
        const eff = resting ? (effs[i] ?? 0) : Math.max(effs[i] ?? 0, rested[i] ?? 0);
        const own = span.width * eff;
        const taken = remaining <= 0 ? 0 : Math.min(remaining, own);
        remaining -= taken;
        return span.width > 0 ? taken / span.width : 0;
    });
});

function stateOf(seg: TimelineSegment): "pending" | "active" | "completed" {
    return seg.state ?? "pending";
}

/** A span is INDETERMINATE when it is active and reports no progress. */
function isIndeterminate(seg: TimelineSegment): boolean {
    return stateOf(seg) === "active" && fillFor(seg) === null;
}

function accentOf(seg: TimelineSegment, i: number): string {
    return seg.accent ?? accentFor(i);
}

const spanStyles = computed(() =>
    spans.value.map((span, i) => {
        const seg = list.value[i] as TimelineSegment;
        return {
            "--tl-l": String(span.left),
            "--tl-w": String(span.width),
            "--tl-f": String(fills.value[i] ?? 0),
            "--tl-accent": accentOf(seg, i),
        };
    }),
);

// ── NAMES ─────────────────────────────────────────────────────────────────────
//
// The indeterminate state has no number, so it surfaces as prose in
// `aria-valuetext` — the same string the `#detail` scope reads.
const valueText = computed<string>(() => {
    const pct = `${Math.round(value.value * 100)}%`;
    const running = list.value.find((seg) => isIndeterminate(seg));
    return running ? `${pct} — ${running.label} underway` : pct;
});

// ── MARKS: roving tabindex, one stop ──────────────────────────────────────────
const roving = ref(0);
const markRefs = ref<HTMLButtonElement[]>([]);

watch(
    () => [props.current, list.value.length] as const,
    () => {
        const idx = list.value.findIndex((seg) => seg.key === props.current);
        roving.value = idx >= 0 ? idx : Math.min(roving.value, Math.max(0, list.value.length - 1));
    },
    { immediate: true },
);

function focusMark(i: number): void {
    const bounded = Math.max(0, Math.min(list.value.length - 1, i));
    roving.value = bounded;
    markRefs.value[bounded]?.focus();
}

function onMarkKeydown(event: KeyboardEvent, i: number): void {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") focusMark(i + 1);
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") focusMark(i - 1);
    else if (event.key === "Home") focusMark(0);
    else if (event.key === "End") focusMark(list.value.length - 1);
    else return;
    event.preventDefault();
}

function onSelect(seg: TimelineSegment): void {
    emit("select", { key: seg.key, segment: seg });
}

// ── PRESS: the public register, ONE instance ──────────────────────────────────
//
// One pointer presses one mark, so one spring serves the whole list; the style
// binds only on the mark that owns the live press. N instances would be N
// springs idling for one gesture.
const press = useLiquidPress({ shrinkDepth: 0.04, squish: false });
const pressed = ref<number | null>(null);

function onMarkDown(event: PointerEvent, i: number): void {
    pressed.value = i;
    press.handlers.onPointerdown(event);
}

function endPress(): void {
    pressed.value = null;
    press.handlers.onPointerup();
}

// ── #detail: the effective span, direction-aware ──────────────────────────────
const hovered = ref<string | null>(null);

const effective = computed<TimelineSegment | null>(() => {
    const key = hovered.value ?? props.current ?? null;
    if (key == null) return null;
    return list.value.find((seg) => seg.key === key) ?? null;
});

const source = computed<"hovered" | "current" | "idle">(() => {
    if (hovered.value != null) return "hovered";
    if (props.current != null) return "current";
    return "idle";
});

/** +1 when the detail advances along the axis, −1 when it retreats. */
const direction = ref(1);
let lastDetail = -1;

watch(effective, (seg) => {
    const idx = seg ? list.value.findIndex((s) => s.key === seg.key) : -1;
    if (idx >= 0 && lastDetail >= 0) direction.value = idx >= lastDetail ? 1 : -1;
    lastDetail = idx;
});

function onMarkEnter(seg: TimelineSegment): void {
    hovered.value = seg.key;
    emit("hover", { key: seg.key, segment: seg });
}

function onMarkLeave(seg: TimelineSegment): void {
    // Only the mark that OWNS the hover clears it. A leave arriving from a mark
    // the pointer has already left — a `blur` racing the neighbour's
    // `pointerenter` — must not null a hover that now belongs to someone else.
    // The emit lives INSIDE the guard for the same reason the assignment does.
    if (hovered.value !== seg.key) return;
    hovered.value = null;
    emit("hover", null);
}

defineExpose({ value });

installPress();
</script>

<template>
    <div
        ref="rootRef"
        class="tl"
        role="group"
        :style="{ '--timeline-value': String(value), '--tl-dir': String(direction) }"
    >
        <div
            class="tl__track track-well"
            role="progressbar"
            :aria-label="props.label"
            :aria-valuemin="0"
            :aria-valuemax="1"
            :aria-valuenow="value"
            :aria-valuetext="valueText"
            :data-advancing="advancing || undefined"
        >
            <div
                v-for="(seg, i) in list"
                :key="seg.key"
                class="tl__span"
                :class="{ 'track-flow': isIndeterminate(seg) }"
                aria-hidden="true"
                :data-state="stateOf(seg)"
                :data-indeterminate="isIndeterminate(seg) || undefined"
                :style="spanStyles[i]"
            >
                <div
                    v-if="!isIndeterminate(seg)"
                    class="tl__fill"
                    :class="{ 'track-flow': stateOf(seg) === 'active' }"
                >
                    <span
                        v-if="stateOf(seg) === 'active'"
                        class="tl__cap"
                        :style="flex.stretchStyle.value"
                    />
                </div>
            </div>
        </div>

        <ul class="tl__marks" role="list">
            <li
                v-for="(seg, i) in list"
                :key="seg.key"
                class="tl__mark-seat"
                :style="{ '--tl-at': String(spans[i]?.at ?? 0), '--tl-accent': accentOf(seg, i) }"
            >
                <button
                    data-engagement="pressed"
                    :ref="(el) => { if (el) markRefs[i] = el as HTMLButtonElement; }"
                    type="button"
                    class="tl__mark"
                    data-control-target
                    :data-state="stateOf(seg)"
                    :data-crossing="crossing === i || undefined"
                    :aria-label="`${seg.label}: ${stateOf(seg)}`"
                    :aria-current="seg.key === props.current ? 'step' : undefined"
                    :tabindex="i === roving ? 0 : -1"
                    :style="pressed === i ? press.pressStyle.value : undefined"
                    @click="onSelect(seg)"
                    @keydown="onMarkKeydown($event, i)"
                    @focus="roving = i; onMarkEnter(seg)"
                    @blur="onMarkLeave(seg)"
                    @pointerenter="onMarkEnter(seg)"
                    @pointerleave="onMarkLeave(seg); endPress()"
                    @pointerdown="onMarkDown($event, i)"
                    @pointerup="endPress()"
                    @pointercancel="endPress()"
                >
                    <span
                        class="tl__disc"
                        :style="crossing === i ? flex.stretchStyle.value : undefined"
                    >
                        <svg
                            v-if="stateOf(seg) === 'completed'"
                            class="tl__check"
                            viewBox="0 0 24 24"
                            fill="none"
                            aria-hidden="true"
                        >
                            <path d="M5 13l4 4L19 7" />
                        </svg>
                    </span>
                </button>
            </li>
        </ul>

        <Transition name="tl-detail" type="transition">
            <div v-if="$slots.detail" :key="effective?.key ?? 'idle'" class="tl__detail">
                <slot
                    name="detail"
                    :segment="effective"
                    :source="source"
                    :current="props.current ?? null"
                    :hovered="hovered"
                    :value="value"
                    :progress="valueText"
                />
            </div>
        </Transition>
    </div>
</template>

<style scoped>
/* ── LAYOUT ────────────────────────────────────────────────────────────────────
   The track and the mark list are SIBLINGS sharing one grid cell, never
   parent/child: `role="progressbar"` must carry no focusable descendant (axe
   `nested-interactive`), and the marks must paint OUTSIDE the well's clip. One
   grid cell gives both without a wrapper element.

   Every length here is a rank-series member, an external floor, or a stated
   product of two series members. The series steps down one rung at ≤768px from
   the ONE width-conditional declaration in `tokens/sizing.css`, so the whole
   plate transposes for free — the track 12→8, the mark 20→12, and the clearance
   between them (their half-difference) 4→2. */
@layer components {
    .tl {
        display: grid;
        grid-template-columns: 100%;
        row-gap: var(--space-body);
        position: relative;
        /* The end marks sit centred on the track's ends, so half a mark's target lies
           past each end. The plate reserves it on the inline axis as the marks row
           reserves it on the block axis below: a target never overhangs the plate.
           Half the fine target (`.tl__mark`, 1.5rem); the coarse arm below takes half
           of `--touch-target`. */
        padding-inline: 0.75rem;
    }

    .tl__track,
    .tl__marks {
        grid-row: 1;
        grid-column: 1;
        align-self: center;
    }

    .tl__track {
        block-size: var(--timeline-track-h);
        /* THE A10 RECESS. The register carries only a muted fallback; a direct
           consumer authors its own paint (`track-well.css:21-22`). A bare wash
           measured 4.58 ΔRGB against the card — an invisible groove whose only
           boundary would be a hairline. Host − 4% L is the field-recess law, and
           `oklch(from …)` is the house relative-colour idiom, so the one expression
           serves both modes off the mode-armed host. */
        background: oklch(from var(--card) calc(l - 0.04) c h);
        /* (the top-only inset ink edge PROMOTED to `styles/track-well.css` — the
           register this track composes. It was the third copy of one law; the
           spelling that moved up is this one, verbatim.) */
    }

    .tl__marks {
        position: relative;
        margin: 0;
        padding: 0;
        list-style: none;
        pointer-events: none;
        /* The axis reserves the tallest REAL target, not a decorative floor: WCAG
           2.5.8's 24px at fine. The 44px coarse reservation is one rule below, in
           this component's own `(pointer: coarse)` arm — an unconditional 44 would
           bank 20px of dead vertical on every desktop. */
        min-block-size: 1.5rem;
    }

    .tl__mark-seat {
        position: absolute;
        top: 50%;
        left: calc(var(--tl-at) * 100%);
        translate: -50% -50%;
        display: flex;
        line-height: 0;
        pointer-events: none;
    }

    .tl__mark-seat > * {
        pointer-events: auto;
    }

    /* ── SPANS — the second clip box ───────────────────────────────────────────────
       `.track-well` clips the TRACK's ends; it cannot clip a span. Without
       this one declaration the fill translates straight into its neighbours (both
       engines measured it: 100px into the completed side, 200px from the pending
       side), and TL-1's whole claim — "the bar reads" — is void. */
    .tl__span {
        position: absolute;
        inset-block: 0;
        left: calc(var(--tl-l) * 100%);
        width: calc(var(--tl-w) * 100%);
        overflow: hidden;
    }

    /* TRAVEL. The fill is 100% of its span box and rides `translateX` inside the
       two clip boxes — no `width` animation (off the compositor, and it was the
       `will-change: width` that never came off), no `scaleX` (which would distort
       the cap), and no division anywhere (so no `matrix(infinity)`). */
    .tl__fill {
        position: absolute;
        inset: 0;
        background: var(--tl-accent);
        transform: translateX(calc((var(--tl-f) - 1) * 100%));
    }

    .tl__track[data-advancing] .tl__fill {
        will-change: transform;
    }

    /* THE MENISCUS — a track-height pill at the fill front, stretching off the
       travel spring's own velocity through the shared tanh channel, capped at
       `--scale-hover` and paired reciprocally so the swell preserves volume. It is
       never grabbed: a timeline reports. */
    .tl__cap {
        position: absolute;
        inset-block: 0;
        right: 0;
        inline-size: var(--timeline-track-h);
        border-radius: var(--radius-pill);
        background: var(--tl-accent);
        /* The library's ONE lit leg, not a second white minted beside it. */
        box-shadow: var(--glass-rim-top);
        transform: scaleX(var(--stretch, 1)) scaleY(calc(1 / var(--stretch, 1)));
        pointer-events: none;
    }

    /* ── THE ONE IDLE LOOP ─────────────────────────────────────────────────────────
       The host is the TRACK — a non-interactive reporting substrate
       (`role="progressbar"`, `aria-hidden` spans, no pointer events) and therefore
       on the canon's own legal-host list. The marks are interactive members and
       carry ZERO loops, which is the same clause that kills a current-mark halo.

       The loop is LOAD-BEARING, not decoration: in the indeterminate state it is
       the SOLE carrier. Kill it and `{ state: "active" }` paints pixel-identical to
       `pending`. Determinate, it additionally reports liveness across a plateau.

       Honest ledger: exactly ONE live animation while a span is active, ZERO
       otherwise — and zero is lawful, because the canon's rest is a floor, not a
       loop.

       THE BAND IS NOT AUTHORED HERE. It is `.track-flow` (styles/glass/track-flow.css),
       COMPOSED by the template: the indeterminate span takes the class directly, the
       active span's fill takes it on its own box. The local copy that used to live at
       this spot — the same envelope, the same `plus-lighter`, the same 45% mask, the
       same `-50% → 150%` sweep and its own `@keyframes tl-flow` — was a second
       spelling of the register's law inside the very component the register was
       promoted OUT of. Both clip boxes qualify as hosts (`.tl__span` is
       `position: absolute; overflow: hidden`; `.tl__fill` is `position: absolute;
       inset: 0` inside it), so nothing else is owed. The register's own PRM bracket
       parks the band mid-sweep at the floor, so this file's PRM arm for it goes too. */
    .tl .track-flow {
        /* The ONE local override: the Timeline's band peaks at the family's selected-
           fill rung rather than the register's 0.12 specular ceiling — one rung under
           the "both" fill (0.05 + 0.12 = 0.17). The amplitude FLOOR is the register's
           (the canon's ≥0.30-of-peak clamp), so it is not restated. ~~Unlayered scoped
           CSS, so it wins over `@layer components` without a specificity fight.~~
           [2026-09-22 · BK register wave 10-1 — this block is in `@layer components`
           too, so it wins by specificity: `.tl .track-flow` plus the scoped attribute
           outranks the register's bare `.track-flow`.] */
        --track-flow-peak: var(--fill-selected);
    }

    /* ── MARKS ─────────────────────────────────────────────────────────────────────
       The hit box inflates and the paint never does: the `<button>` carries the
       target, an inner `<span>` carries the disc. `[data-control-target]` DECLARES
       the mark a coarse-floor member — it is the census marker every interactive
       face in the library carries — but it cannot deliver the floor here: the shared
       rule in `utilities/responsive.css` is a bare attribute selector (0,1,0) and
       Vue suffixes every scoped selector with `[data-v-*]`, so this rule ships as
       (0,2,0) and out-specifies it on the very two properties it sets. The floor is
       therefore re-declared at this component's own specificity, off the SAME
       `--touch-target` token — see the `(pointer: coarse)` arm below. */
    .tl__mark {
        display: grid;
        place-items: center;
        min-inline-size: 1.5rem;
        min-block-size: 1.5rem;
        padding: 0;
        border: 0;
        /* Round at rest, so the focus ring follows the disc and focus changes no shape. */
        border-radius: var(--radius-pill);
        background: none;
        cursor: pointer;
        /* The ring at rest (`.focus-ring`). */
        outline: var(--focus-ring-width) var(--_focus-ring-rest) transparent;
        outline-offset: 2px;
        transition: outline-color var(--duration-instant) var(--ease-standard);
    }

    /* WCAG 2.5.5's 44px, where a finger is the pointer. One value read from one
       token at two declaration sites — never a second number typed beside it. The
       row reserves the inflated box too, or a 44px mark overhangs a 24px list by
       10px on both edges. */
    @media (pointer: coarse) {
        .tl {
            padding-inline: calc(var(--touch-target) / 2);
        }

        .tl__marks {
            min-block-size: var(--touch-target);
        }

        .tl__mark {
            min-inline-size: var(--touch-target);
            min-block-size: var(--touch-target);
        }
    }

    .tl__mark:focus-visible {
        outline: var(--focus-ring-width) solid var(--focus-ring-color);
        outline-offset: 2px;
    }

    /* Under forced colours the ring is the system's `Highlight`. It is keyed here, at the
       scoped rule's own weight, which a shared arm would not outrank. */
    @media (forced-colors: active) {
        .tl__mark:focus-visible {
            outline-color: Highlight;
        }
    }

    .tl__disc {
        display: grid;
        place-items: center;
        inline-size: var(--space-family);
        block-size: var(--space-family);
        border-radius: 50%;
        background: var(--card);
        /* The control-perimeter rung — one ink, the α the register names, composed
           exactly as `color-radius.css` §1.2 writes it. The ink is `--foreground`
           and NOT `--cartoon-ink`: the cartoon ink is clamped dark in both modes,
           which is correct under a recess (a groove is shadowed at the top in either
           mode) and wrong on a mark, where a near-black perimeter on a dark card
           leaves a pending mark with no boundary at all. */
        border: 1px solid
            color-mix(in oklab, var(--foreground) calc(var(--ink-perimeter) * 100%), oklch(0 0 0 / 0));
        transform: scaleX(var(--stretch, 1)) scaleY(calc(1 / var(--stretch, 1)));
        /* The hover's swell and fill ease on the control family's clock, which never
           overshoots. */
        transition:
            scale var(--engage-control-engage-release) var(--ease-standard),
            background-color var(--engage-control-engage-release) var(--ease-standard);
    }

    /* The crossing window is the disc's ONLY animated window: the swell rides the
       inline `--stretch` the front hands it, and the compositor hint is gated to
       exactly that window rather than parked on every mark forever — the same shape
       as `[data-advancing]` on the fill. This is what `data-crossing` is FOR; the
       attribute is not a spectator. */
    .tl__mark[data-crossing] .tl__disc {
        will-change: transform;
    }

    /* Active — hollow, ringed in its own span hue. */
    .tl__mark[data-state="active"] .tl__disc {
        border-color: var(--tl-accent);
        border-width: 2px;
    }

    /* Completed — the accent disc, its check drawn in whatever ink reads on it. */
    .tl__mark[data-state="completed"] .tl__disc {
        background: var(--tl-accent);
        border-color: var(--tl-accent);
    }

    /* The current mark: 2px at half the perimeter α — the SAME ink mass spread over
       twice the height, because it must be findable along a long run. Static; the
       halo loop stays dead. */
    .tl__mark[aria-current="step"] .tl__disc {
        box-shadow: 0 0 0 2px
            color-mix(
                in oklab,
                var(--foreground) calc(var(--ink-perimeter) / 2 * 100%),
                oklch(0 0 0 / 0)
            );
    }

    .tl__check {
        inline-size: 100%;
        block-size: 100%;
        overflow: visible;
    }

    .tl__check path {
        fill: none;
        /* The pre-modern base first so an engine without `contrast-color()` still
           draws a legible check; the modern arm then picks the max-contrast ink for
           whichever ramp stop this span landed on. */
        stroke: white;
        stroke: contrast-color(var(--tl-accent));
        stroke-width: 3;
        stroke-linecap: round;
        stroke-linejoin: round;
        /* ≈28 path units; a 32-unit dash covers it, and the sweep to 0 writes it on. */
        stroke-dasharray: 32;
        stroke-dashoffset: 0;
        animation: tl-check var(--spring-dock-duration) var(--spring-dock) both;
    }
}

@keyframes tl-check {
    from {
        stroke-dashoffset: 32;
    }
    to {
        stroke-dashoffset: 0;
    }
}

/* Hover exists only where a pointer does. */
@layer components {
    @media (hover: hover) {
        .tl__mark:hover .tl__disc {
            scale: var(--scale-hover);
            background: color-mix(
                in oklab,
                var(--tl-accent) calc(var(--fill-hover) * 100%),
                var(--card)
            );
        }

        .tl__mark[data-state="completed"]:hover .tl__disc {
            background: var(--tl-accent);
        }
    }

    /* ── #detail ───────────────────────────────────────────────────────────────────
       Carried ALONG the axis rather than cross-faded — the entry nudge takes the
       sign of the travel, so the detail arrives from the side the front came from.
       The nudge is one space rung; the clock is the same spring the axis rides. */
    .tl__detail {
        grid-row: 2;
        grid-column: 1;
        animation: tl-detail var(--spring-dock-duration) var(--spring-dock) both;
    }

    /* The pane it replaces fades out under it, in the same cell. The fade is a filter, so
       it starts from whatever the pane shows, its own arrival included. */
    .tl__detail.tl-detail-leave-active {
        transition: filter var(--duration-fast) var(--ease-standard);
    }

    .tl__detail.tl-detail-leave-to {
        filter: opacity(0);
    }
}

@keyframes tl-detail {
    from {
        opacity: 0;
        translate: calc(var(--tl-dir) * var(--space-atom)) 0;
    }
    to {
        opacity: 1;
        translate: 0 0;
    }
}

/* ── PRM ───────────────────────────────────────────────────────────────────────
   The springs already snap (`respectReducedMotion`), and the release returns the
   cap to 1. What is left here is the CSS half: the check keeps its drawn
   end-state, and the detail keeps its opacity arrival without the lateral carry.
   The flow band's PRM arm is the REGISTER's (`track-flow.css`) — it parks the band
   mid-sweep at the amplitude floor, which is the same behaviour this file used to
   restate. */
@layer components {
    @media (prefers-reduced-motion: reduce) {
        .tl__check path {
            animation: none;
        }

        /* The pane arrives, and the one it replaces leaves, in place on 150 ms: the pane
           swap's own reduced fade (transitions.css). */
        .tl__detail {
            --tl-dir: 0;
            animation-duration: 0.15s !important;
        }

        .tl__detail.tl-detail-leave-active {
            transition-duration: 0.15s !important;
        }

        .tl__mark:hover .tl__disc {
            scale: 1;
        }

        /* The disc holds its size, and its fill still fades, on the control clock. */
        .tl__disc {
            transition: background-color var(--duration-control) var(--ease-standard) !important;
        }
    }
}
</style>
