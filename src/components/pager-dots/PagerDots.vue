<script setup lang="ts">
import type { FunctionalComponent, HTMLAttributes } from "vue";
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { isRtl } from "../../composables/dom/useDirection";
import { useResizeObserver } from "../../composables/dom/useResizeObserver";
import { cn } from "../_shared/class-names";
import { deepActive } from "../_shared/focus";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../tooltip";
import { sequenceWindow, type SequenceWindowPolicy } from "../deck/window";
import { useStepAnnouncer } from "../deck/announcer";
import { usePagerWorm } from "./worm";
import { installPress, showPressOn } from "../../composables/motion/engage/engageMarks";

/* PagerDots — the ONE position-dot rail, and the survivor of the fold.
   Both registers compose it: the carousel's dots and the deck's group pager are
   this component, over the substrate's ONE window oracle.

   THE WORM IS FILTERLESS. It was an SVG blur-and-threshold graph plus a Bézier
   clip-path floor, bought at a canon-forbidden `filter: url()` for one or two
   pixels of concavity on a thirteen-pixel body, with a hardcoded girth constant
   painting on a hundred percent of frames under a comment describing a well that
   never welled — and the `@supports not (filter: url())` floor beneath it was
   unreachable, because both shipping engines answer that probe true. With the
   neck at the bodies' own diameter the {circle, rect, circle} union IS a stadium,
   exactly, and the goo-morph edict is kept where it was always kept: `translate`
   and `scale`. Elongate, travel, reunite. Nobody proposed a cross-fade.

   THREE LAYERS, and the split survives the filter's deletion because it was never
   about the filter: a crisp BED of N pips, the WORM masses above it, and the
   transparent hit-targets above both, which own every scrap of interaction.

   THE WORM IS OPAQUE NOW, and one token closed two defects with it: at 0.65 the
   indicator carried the entire active/inactive distinction at 2.223:1 against a
   sole-carrier law demanding 3:1, AND composited over the undimmed bed pips into
   a frame-dependent multi-level slug. At 1 it occludes what it sits on, so the
   bed's active-pip dimming has nothing left to dim and is gone with its token.

   THE RAIL OWNS THE ONLY PAGING KEYS IN THE LIBRARY. No `window` listener, no
   `document` listener, anywhere in this component or the carousel: the contract
   is bound to this root, over a rail of buttons, which is the one register that
   was measured correct. */

export interface PagerDotsProps {
    /** Total dot count (the member count). */
    count: number;
    /** Rail layout axis. Default horizontal. */
    orientation?: "horizontal" | "vertical";
    /** Encapsulate the rail in the glass pager pill chassis. Default true. */
    ring?: boolean;
    /**
     * The ARIA register. `"group"` (default) is the presentation rail
     * (`role="group"` / `aria-current`); `"tabs"` is the panel-nav register
     * (`role="tablist"` / `role="tab"` / `aria-selected`) and is only correct when
     * the consumer owns real panels and passes `panelIds` — four tablists over
     * zero tabpanels is harm, not a default.
     */
    pattern?: "tabs" | "group";
    /**
     * The tab↔panel linkage — index-aligned panel element ids. `"tabs"` only.
     * A sparse or absent entry emits no `aria-controls`.
     */
    panelIds?: string[];
    /**
     * Name each member by what its dot opens. With it each dot is called
     * "Materials, 3 of 8" and shows that name in a glass tooltip on hover, on keyboard
     * focus and on a long press, and the rail announces "Slide 3 of 8: Materials";
     * without it a dot is "Go to slide 3 of 8" and the rail announces "Slide 3 of 8".
     */
    slideLabel?: (index: number) => string;
    /** Announce the step in an owned polite region. Default true. Inside a Carousel or a
     *  DeckStage one part announces for all, so the rail is quiet where another speaks. */
    announce?: boolean;
    /** Accessible name for the rail group. */
    ariaLabel?: string;
    /** Additional classes for the rail root. */
    class?: HTMLAttributes["class"];
}

const props = withDefaults(defineProps<PagerDotsProps>(), {
    orientation: "horizontal",
    ring: true,
    pattern: "group",
    announce: true,
    ariaLabel: "Pager",
});

const emit = defineEmits<{ (e: "select", index: number): void }>();

defineSlots<{
    /**
     * The rail's own number, after the dots and inside the pill: "7/18" is
     * `{{ active + 1 }}/{{ count }}`. It changes on the step the dots take, and it is
     * hidden from assistive tech because the rail already says where it is.
     */
    count?: (props: { active: number; count: number }) => unknown;
}>();

/** v-model:active — the active 0-based index. */
const active = defineModel<number>("active", { default: 0 });

const count = computed(() =>
    Number.isFinite(props.count) ? Math.max(0, Math.trunc(props.count)) : 0,
);
const activeIndex = computed(() =>
    count.value === 0
        ? 0
        : Math.min(count.value - 1, Math.max(0, Math.round(active.value || 0))),
);
watch(
    [count, active],
    ([, index]) => {
        if (index !== activeIndex.value) active.value = activeIndex.value;
    },
    { immediate: true },
);

const rootEl = ref<HTMLElement | null>(null);
// the WORM layer — the masses' positioning context (the coordinate origin).
const wormLayerEl = ref<HTMLElement | null>(null);
const bodyAEl = ref<HTMLElement | null>(null);
const bodyBEl = ref<HTMLElement | null>(null);
const neckEl = ref<HTMLElement | null>(null);

// per-index dot element map (keyed by member index, NOT render position).
const dotEls = new Map<number, HTMLButtonElement>();
function setDot(i: number, el: Element | null): void {
    if (!el) return void dotEls.delete(i);
    dotEls.set(i, el as HTMLButtonElement);
    // The button is a clear target; the pip is what the eye presses, so it takes the mark.
    showPressOn(el, () => bedDotEls.get(i));
}
// the crisp bed pips — the worm's geometry memo measures this grid.
const bedDotEls = new Map<number, HTMLElement>();
function setBedDot(i: number, el: Element | null): void {
    if (el) bedDotEls.set(i, el as HTMLElement);
    else bedDotEls.delete(i);
}

const vertical = computed(() => props.orientation === "vertical");

// ── HOW MANY DOTS THE SEAT HOLDS ────────────────────────────────────────────
// The track asks for the room of every dot and takes what its seat has, whatever number
// it shows (`.pager-track`), so its width is the whole reading, and drawing fewer dots
// never changes it. A cell and a gap are read off the track's own style, in px. Every dot
// is drawn until there is a layout to read.
const trackEl = ref<HTMLElement | null>(null);
const fit = ref(Infinity);
function readSeat(): void {
    const track = trackEl.value;
    const room = vertical.value ? track?.clientHeight : track?.clientWidth;
    if (!track || !room) return;
    const style = getComputedStyle(track);
    const gap = parseFloat(style.rowGap) || 0;
    const cell = parseFloat(vertical.value ? style.gridTemplateColumns : style.gridTemplateRows) || 0;
    // Half a pixel of slack: the track's length is read in whole pixels.
    if (cell) fit.value = Math.max(1, Math.floor((room + gap + 0.5) / (cell + gap)));
}
onMounted(readSeat);
useResizeObserver(trackEl, readSeat, { rafBatch: false });

// ── THE WINDOW, AND ITS TWO POLICIES ────────────────────────────────────────
// A recentring window and a pointer are incompatible: recentring on a pointer
// activation slid the touched dot ninety pixels out from under the finger that
// touched it. So a POINTER activation nudges — the minimum slide keeping the
// activated index one cell inside the edge — and a keyboard or programmatic step
// recentres, which is what a keyboard user wants and what a pointer user cannot
// tolerate.
const windowStart = ref(0);
const nextPolicy = ref<SequenceWindowPolicy>("recentre");

const win = computed(() =>
    sequenceWindow(count.value, activeIndex.value, fit.value, {
        from: windowStart.value,
        policy: nextPolicy.value,
    }),
);
const shown = computed(() => win.value.shown);

/** The rank a pip's FLIP stagger reads — distance from the active member. */
function pipRank(i: number): number {
    return Math.abs(i - activeIndex.value);
}

// THE BED FLIP. When the window slides, the members that survive it are drawn one
// or more cells from where they were, and an instant redraw is the defect that
// made five of eight interior hops paint zero indicator travel: the active pip
// stayed dead centre and the rail teleported around it. So the surviving pips are
// placed back where the eye last saw them and released to their new cells on the
// coordinated-travel spring, staggered outward from the active one. One hop reads
// as one hop, because one pitch of relative travel is painted either way.
function flipBed(delta: number): void {
    if (!delta) return;
    const first = bedDotEls.get(shown.value[0]!);
    const second = bedDotEls.get(shown.value[1]!);
    if (!first || !second) return;
    const pitch = vertical.value
        ? second.offsetTop - first.offsetTop
        : second.offsetLeft - first.offsetLeft;
    const offset = delta * pitch;
    for (const el of bedDotEls.values()) {
        // From where the pip is painted, so a hop while the last one still travels starts
        // there; such a pip sets off at once, as a delay restarted under it held it still.
        const [x = "0", y = "0"] = (getComputedStyle(el).translate || "0").split(" ");
        const from = parseFloat(vertical.value ? y : x) || 0;
        el.toggleAttribute("data-retarget", from !== 0);
        el.dataset.flip = "";
        el.style.setProperty("--pip-flip", `${(offset + from).toFixed(2)}px`);
    }
    requestAnimationFrame(() => {
        for (const el of bedDotEls.values()) {
            delete el.dataset.flip;
            el.style.setProperty("--pip-flip", "0px");
        }
    });
}

watch(
    () => [win.value.start, fit.value] as const,
    ([next, room], [prev, roomBefore]) => {
        windowStart.value = next;
        nextPolicy.value = "recentre";
        // A pip's new cell is `next − prev` cells back from where it was drawn. A seat that
        // changed size moved the rail itself, so there the pips are drawn where they stand.
        if (room === roomBefore) void nextTick(() => flipBed(next - prev));
    },
);

// The worm's geometry memo, elongation band, projection and driver.
usePagerWorm({
    rootEl,
    wormLayerEl,
    bodyAEl,
    bodyBEl,
    neckEl,
    bedDotEls,
    shown,
    vertical,
    active: activeIndex,
});

// keyboard focus survives a window recompute: if the focused dot scrolled out of
// the window (so its button unmounts), move focus to the active dot, never <body>.
watch(shown, (next) => {
    const el = rootEl.value;
    const focused = deepActive() as HTMLElement | null;
    if (!el || !focused || !el.contains(focused)) return;
    const stillShown = next.some((i) => dotEls.get(i) === focused);
    if (!stillShown) {
        void nextTick(() => dotEls.get(activeIndex.value)?.focus());
    }
});

function select(i: number, policy: SequenceWindowPolicy = "recentre"): void {
    nextPolicy.value = policy;
    active.value = i;
    emit("select", i);
}

/** A pointer activation. The touched dot must not move under the pointer. */
function press(i: number, event: MouseEvent): void {
    // A long press showed the dot's name; the click its lift sends goes nowhere. Only a
    // click a pointer made (`detail` above 0) is that lift: a key's click (`detail` 0)
    // always selects. The mark goes with every click, since a lift may send none.
    const lift = pressNamed && event.detail > 0;
    pressNamed = false;
    if (lift) return;
    select(i, "nudge");
}

// A NAMED DOT SAYS WHERE IT GOES. With `slideLabel` each dot sits in a glass Tooltip and
// carries its member's name; without it the rail renders what it always did, with no
// tooltip nodes, and `Bare` stands in for the three wrappers. The name opens on a mouse
// hover and on keyboard focus; the focus a tap leaves opens nothing
// (`ignore-non-keyboard-focus`), and a touch or a pen opens no hover. On a touch screen a
// long press shows the name while the finger stays down. The name sits off the rail's
// line, above a row and to the left of a column (the other side when that one has no
// room), so it never covers the next dot or takes its press. The plate keeps a 16 px
// gutter from the screen's edge and wraps at the tooltip's inline cap.
const Bare: FunctionalComponent = (_props, { slots }) => slots.default?.();
Bare.inheritAttrs = false;
const named = computed(() => typeof props.slideLabel === "function");
function dotLabel(i: number): string {
    return named.value
        ? `${props.slideLabel!(i)}, ${i + 1} of ${count.value}`
        : `Go to slide ${i + 1} of ${count.value}`;
}

const NAME_PRESS_MS = 500;
const NAME_PRESS_SLOP_PX = 10;
const nameIndex = ref<number | null>(null);
let namePressTimer: ReturnType<typeof setTimeout> | null = null;
let namePressFrom: { x: number; y: number } | null = null;
let pressNamed = false;

function setNameOpen(i: number, open: boolean): void {
    if (open) nameIndex.value = i;
    else if (nameIndex.value === i) nameIndex.value = null;
}
function cancelNamePress(): void {
    if (namePressTimer) clearTimeout(namePressTimer);
    namePressTimer = null;
    namePressFrom = null;
}
function onDotDown(i: number, event: PointerEvent): void {
    pressNamed = false;
    cancelNamePress();
    if (!named.value || event.pointerType === "mouse") return;
    namePressFrom = { x: event.clientX, y: event.clientY };
    namePressTimer = setTimeout(() => {
        namePressTimer = null;
        pressNamed = true;
        nameIndex.value = i;
    }, NAME_PRESS_MS);
}
function onDotMove(event: PointerEvent): void {
    if (!namePressFrom) return;
    const moved = Math.hypot(event.clientX - namePressFrom.x, event.clientY - namePressFrom.y);
    if (moved > NAME_PRESS_SLOP_PX) cancelNamePress();
}
function onDotEnd(event: PointerEvent): void {
    cancelNamePress();
    if (pressNamed) nameIndex.value = null;
    if (event.type === "pointercancel") pressNamed = false;
}
function onDotContextMenu(event: Event): void {
    if (pressNamed) event.preventDefault();
}
onBeforeUnmount(cancelNamePress);

// The hand's state, held where the paint is. The pips live in the bed layer and
// the pointer is over a button in a different layer, so no CSS selector relates
// them: an integer does for the hover, and the press mark is shown on the pip. Before this, rest, hover and press computed
// byte-identical on a rail whose own README promised a hover.
const hoverIndex = ref<number | null>(null);

// ── THE ROVING-TABINDEX CONTRACT — the library's ONE paging key table ────────
// Exactly one tab stop; axis-derived arrows; Home/End; PageUp/PageDown; digit
// jumps 1–9; wrapping; disabled dots skipped. Focus follows activation, because a
// keyboard step IS a selection.
const tabStopIndex = computed(() => {
    const s = shown.value;
    if (s.length === 0) return -1;
    return s.includes(activeIndex.value) ? activeIndex.value : s[0]!;
});
function rovingTabindex(i: number): number {
    return i === tabStopIndex.value ? 0 : -1;
}

function focusSlide(i: number): void {
    select(i);
    void nextTick(() => dotEls.get(i)?.focus());
}
function stepTo(from: number, dir: 1 | -1): void {
    const n = count.value;
    if (n === 0) return;
    for (let step = 1; step <= n; step++) {
        const i = (from + dir * step + n * step) % n; // wrap
        if (!dotEls.get(i)?.disabled) {
            focusSlide(i);
            return;
        }
    }
}
function edgeTo(edge: "first" | "last"): void {
    const n = count.value;
    if (n === 0) return;
    const order =
        edge === "first"
            ? Array.from({ length: n }, (_, i) => i)
            : Array.from({ length: n }, (_, i) => n - 1 - i);
    for (const i of order) {
        if (!dotEls.get(i)?.disabled) {
            focusSlide(i);
            return;
        }
    }
}
// The listener is bound to THIS ROOT, over a rail of buttons — so the guard is
// narrow by construction and only has to catch a consumer slotting an editable
// control into the rail. The library authors no `window`/`document` key listener.
function isEditable(target: EventTarget | null): boolean {
    const el = target as (Element & { closest?: Element["closest"] }) | null;
    return !!el?.closest?.("input, textarea, select, [contenteditable]");
}
function onKeydown(e: KeyboardEvent): void {
    if (isEditable(e.target)) return;
    const from = activeIndex.value;
    const rtl = isRtl(rootEl.value);
    const nextKey = vertical.value ? "ArrowDown" : rtl ? "ArrowLeft" : "ArrowRight";
    const prevKey = vertical.value ? "ArrowUp" : rtl ? "ArrowRight" : "ArrowLeft";
    let handled = true;
    switch (e.key) {
        case nextKey:
        case "PageDown":
            stepTo(from, 1);
            break;
        case prevKey:
        case "PageUp":
            stepTo(from, -1);
            break;
        case "Home":
            edgeTo("first");
            break;
        case "End":
            edgeTo("last");
            break;
        default:
            if (e.key >= "1" && e.key <= "9") {
                const i = parseInt(e.key, 10) - 1;
                if (i < count.value) focusSlide(i);
                else handled = false;
            } else {
                handled = false;
            }
            break;
    }
    if (handled) e.preventDefault(); // no page scroll on the navigation keys
}

// THE ANNOUNCER, rehomed. The deck's headless core computed this string and
// nothing rendered it, while the carousel route's one live region sat empty. The
// rail owns the count, the active index and the accessible name; it owns this.
const announces = useStepAnnouncer(
    () => ({ count: count.value, index: activeIndex.value }),
    () => props.announce,
);
const liveMessage = computed(() => {
    const base = `Slide ${activeIndex.value + 1} of ${count.value}`;
    const name = props.slideLabel?.(activeIndex.value);
    return name ? `${base}: ${name}` : base;
});

installPress();
</script>

<template>
    <div
        ref="rootEl"
        data-slot="pager-dots"
        :role="pattern === 'group' ? 'group' : 'tablist'"
        :aria-label="ariaLabel"
        :aria-orientation="pattern === 'group' ? undefined : orientation"
        :data-orientation="orientation"
        @keydown="onKeydown"
        :class="
            cn(
                'pager-dots inline-flex items-center justify-center',
                ring && 'glass-pager-ring',
                orientation === 'vertical' && 'flex-col',
                props.class,
            )
        "
    >
        <!-- THE TRACK — the dots' own box. The three layers below measure inside it, so
             the number after it takes room in the pill without moving a pip. -->
        <div ref="trackEl" class="pager-track" :style="{ '--_pager-count': count }">
            <!-- THE BED LAYER — N crisp pips, never filtered. It mirrors the button
                 grid off the SAME gap token, so a bed pip centre IS a dot centre. -->
            <div class="pager-bed-layer" aria-hidden="true">
                <span
                    v-for="i in shown"
                    :key="i"
                    :ref="(el) => setBedDot(i, el as Element | null)"
                    class="goo-dot"
                    :style="{ '--pip-rank': pipRank(i) }"
                    :data-active="i === activeIndex ? '' : undefined"
                    :data-hover="i === hoverIndex ? '' : undefined"
                    :data-edge="
                        (i === shown[0] && win.clippedStart) ||
                        (i === shown[shown.length - 1] && win.clippedEnd)
                            ? ''
                            : undefined
                    "
                />
            </div>

            <!-- THE WORM LAYER — the three masses, the ink once, no filter. -->
            <div ref="wormLayerEl" class="pager-worm-layer" aria-hidden="true">
                <span ref="bodyAEl" class="goo-body" />
                <span ref="neckEl" class="goo-neck" />
                <span ref="bodyBEl" class="goo-body" />
            </div>

            <!-- THE INTERACTION LAYER — the transparent hit-targets. -->
            <!-- With `slideLabel` each dot names its slide in a Tooltip: on hover, on a focus the
                 keyboard gave it, and on a touch or pen press held half a second. Without it the
                 wrappers render nothing of their own. -->
            <div class="pager-hits">
                <component :is="named ? TooltipProvider : Bare">
                    <component
                        :is="named ? Tooltip : Bare"
                        v-for="(i, k) in shown"
                        :key="i"
                        :open="nameIndex === i"
                        @update:open="setNameOpen(i, $event)"
                    >
                        <component :is="named ? TooltipTrigger : Bare" as-child>
                            <button
                                data-engagement="chosen"
                                :ref="(el) => setDot(i, el as Element | null)"
                                type="button"
                                :role="pattern === 'group' ? undefined : 'tab'"
                                :aria-selected="pattern === 'group' ? undefined : i === activeIndex"
                                :aria-controls="
                                    pattern === 'group' ? undefined : panelIds?.[i] || undefined
                                "
                                :aria-current="
                                    pattern === 'group' && i === activeIndex ? 'true' : undefined
                                "
                                :aria-label="dotLabel(i)"
                                :tabindex="rovingTabindex(i)"
                                :data-active="i === activeIndex ? '' : undefined"
                                :data-edge="
                                    (k === 0 && win.clippedStart) ||
                                    (k === shown.length - 1 && win.clippedEnd)
                                        ? ''
                                        : undefined
                                "
                                data-slot="pager-dot"
                                class="pager-dot focus-ring"
                                @click="press(i, $event)"
                                @pointerenter="hoverIndex = i"
                                @pointerleave="hoverIndex === i && (hoverIndex = null)"
                                @pointerdown="onDotDown(i, $event)"
                                @pointermove="onDotMove"
                                @pointerup="onDotEnd"
                                @pointercancel="onDotEnd"
                                @contextmenu="onDotContextMenu"
                            />
                        </component>
                        <TooltipContent v-if="named" :side="vertical ? 'left' : 'top'">{{
                            slideLabel!(i)
                        }}</TooltipContent>
                    </component>
                </component>
            </div>
        </div>

        <!-- The number, and under it the same slot at its last step, unseen: the two share
             one cell, so the number's box is its widest from the start and a step that
             adds a digit moves nothing. -->
        <span v-if="$slots.count" class="pager-count" data-slot="pager-count" aria-hidden="true">
            <span class="pager-count-now"
                ><slot name="count" :active="activeIndex" :count="count"
            /></span>
            <span class="pager-count-room"
                ><slot name="count" :active="Math.max(0, count - 1)" :count="count"
            /></span>
        </span>

        <!-- The step announcement's owned region. It stays, empty, while another part
             speaks, since a region that arrives with its words is not read. -->
        <span
            v-if="announce"
            class="sr-only"
            role="status"
            aria-live="polite"
            aria-atomic="true"
            ><template v-if="announces">{{ liveMessage }}</template></span
        >
    </div>
</template>

<style scoped>
/* ── PagerDots — the position rail + the liquid dot-MORPH worm ────────────────
   Three layers: a crisp bed, the worm masses, the transparent hit-targets. Every
   paint reads a `--pager-*` token (the consumer retint seam). */

@layer components.glass {
    .pager-dots {
        /* THE ONE RAIL GAP — the bed, the buttons and the ring chassis all read it.
           A second gap literal cannot exist, so the eight-pixel bed/button drift is
           structurally unreachable rather than fixed. */
        --pager-rail-gap: var(--space-residue);
        /* the hit cell: 24px, WCAG 2.5.8 AA, a NAMED law rather than a series rung.
           The transparent target IS the cell — a target larger than its cell needed a
           negative margin to pull it back, and two knobs to tune the pair. Zero knobs
           beat two. */
        --pager-hit-cell: 1.5rem;
        --pager-dot-size: var(--space-body); /* 12px — the worm body's D */
        --pager-dot-active: var(--foreground);
        --pager-dot-inactive: color-mix(in srgb, var(--foreground) 52%, transparent);
        --pager-dot-hover: color-mix(in srgb, var(--foreground) 72%, transparent);
        /* Text in the rail (the `#count` slot). The resting pip ink is a shape's 3:1 and
           reads 3.4:1 as text on the light page; this holds 4.5:1 on the pill in both
           themes. Its own token, so a host that retints the pips keeps a legible number. */
        --pager-text-ink: color-mix(in srgb, var(--foreground) 72%, transparent);

        /* the worm layer's ink, ONCE at the layer. OPAQUE: it is the sole carrier of
           the active/inactive distinction, and it occludes the bed it sits on. */
        --pager-worm-layer-opacity: 1;
        /* the travel-squish scalar (1 at rest), written per frame by the driver. */
        --stretch: 1;
        /* the FLIP stagger step, off the motion canon's own stagger rung. */
        --pager-flip-stagger: calc(var(--motion-stagger-default) * 0.15);

        gap: var(--pager-rail-gap);
        position: relative;
    }

    /* THE RAIL IS NEVER LARGER THAN ITS SEAT. In a row that gives its members less than
       they ask for, the rail gives way and its neighbours keep their sizes: it can draw
       fewer dots, and they can't. It keeps the room of one: in a row with none left, the row
       is what overflows, or scrolls. */
    .pager-dots {
        max-inline-size: 100%;
        /* A row's own least size is the same one dot. Written as `min-content`, WebKit sets a cap a
           page writes aside when it sizes what holds the rail, and that box takes the room of every dot. */
        min-inline-size: auto;
        flex-shrink: 9999;
    }
    .pager-dots[data-orientation="vertical"] {
        max-block-size: 100%;
        min-block-size: var(--pager-hit-cell);
    }

    /* THE TRACK — the dots' box: the bed, the worm and the buttons are inset to it. Its one
       column is the room of every dot and no less than one, so it asks for them all, takes
       what its seat has, and its size says how many fit (`readSeat`). The dots it draws
       are not in its flow and never change it. */
    .pager-track {
        position: relative;
        display: grid;
        --_pager-room: calc(
            var(--_pager-count) * (var(--pager-hit-cell) + var(--pager-rail-gap)) - var(--pager-rail-gap)
        );
        grid-template-columns: minmax(min(var(--pager-hit-cell), var(--_pager-room)), var(--_pager-room));
        grid-template-rows: var(--pager-hit-cell);
        row-gap: var(--pager-rail-gap);
        min-inline-size: min-content;
        min-block-size: min(var(--pager-hit-cell), var(--_pager-room));
    }
    .pager-dots[data-orientation="vertical"] .pager-track {
        grid-template-columns: var(--pager-hit-cell);
        grid-template-rows: minmax(min(var(--pager-hit-cell), var(--_pager-room)), var(--_pager-room));
    }

    .pager-hits {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: var(--pager-rail-gap);
    }
    .pager-dots[data-orientation="vertical"] .pager-hits {
        flex-direction: column;
    }

    /* THE NUMBER — caption size on the dots' centre line, tabular so a turn moves
       only the digit. It keeps its room when the rail is cramped: the dots give way. */
    .pager-count {
        display: inline-grid;
        justify-items: end;
        align-items: baseline;
        flex: none;
        padding: var(--space-residue);
        font-size: var(--type-caption);
        font-variant-numeric: tabular-nums;
        line-height: 1;
        white-space: nowrap;
        color: var(--pager-text-ink);
    }
    .pager-dots[data-orientation="vertical"] .pager-count {
        justify-items: center;
    }
    .pager-count-now,
    .pager-count-room {
        grid-area: 1 / 1;
    }
    .pager-count-room {
        visibility: hidden;
    }

    /* THE BED LAYER — N crisp pips, NEVER filtered. */
    .pager-bed-layer {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: var(--pager-rail-gap);
        pointer-events: none;
        color: var(--pager-dot-active);
    }
    .pager-dots[data-orientation="vertical"] .pager-bed-layer {
        flex-direction: column;
    }

    /* THE BED AND THE TARGETS SIZE BY ONE RULE. Both rows are the track's length on the
       one gap, and their cells share it out: `--pager-hit-cell` where every dot fits, and
       a little more where the seat's length falls between two counts. So a pip's centre
       is its target's centre, and the end dots stand at the ends of the pill. */
    .goo-dot {
        flex: 1 1 0;
        min-inline-size: 0;
        min-block-size: 0;
        width: var(--pager-hit-cell);
        height: var(--pager-hit-cell);
        display: grid;
        place-items: center;
        /* the window-slide FLIP: placed back where the eye last saw it, released on
           the coordinated-travel spring, staggered outward from the active pip. */
        translate: var(--pip-flip, 0px) 0;
        transition: translate var(--spring-dock-duration) var(--spring-dock);
        transition-delay: calc(var(--pip-rank, 0) * var(--pager-flip-stagger));
    }
    .pager-dots[data-orientation="vertical"] .goo-dot {
        translate: 0 var(--pip-flip, 0px);
    }
    .goo-dot[data-retarget] {
        transition-delay: 0s;
    }
    .goo-dot[data-flip] {
        transition: none;
    }
    .goo-dot::before {
        content: "";
        width: var(--pager-dot-size);
        height: var(--pager-dot-size);
        border-radius: var(--radius-circle);
        background: var(--pager-dot-inactive);
        transition:
            background-color var(--duration-fast) var(--ease-standard),
            scale var(--spring-press-duration) var(--spring-press);
    }
    /* a clipped window edge cue — a smaller pip. */
    .goo-dot[data-edge]::before {
        width: calc(var(--pager-dot-size) * 0.5);
        height: calc(var(--pager-dot-size) * 0.5);
        opacity: 0.6;
    }

    /* THE WORM LAYER — the three masses and the ink, once. No filter, ever: the
       {circle, rect, circle} union at full girth IS a stadium. Layout containment
       only: the worm seats on the bed's pip centres, and a bare rail (`ring=false`)
       has no pad past its end pips, so paint containment cut the active pip at index
       0 and N-1 to a half-moon at the rail's box. */
    .pager-worm-layer {
        position: absolute;
        inset: 0;
        pointer-events: none;
        opacity: var(--pager-worm-layer-opacity, 1);
        color: var(--pager-dot-active);
        contain: layout;
        isolation: isolate;
    }

    /* THE WORM MASSES. They reserve their resting footprint ONCE; the travel is all
       `translate`, the squash is the CSS `scale` reciprocal, the neck's span is
       `scale`. Never an animated width (motion-canon P5). */
    .goo-body,
    .goo-neck {
        position: absolute;
        top: 50%;
        left: 0;
        width: var(--pager-dot-size);
        height: var(--pager-dot-size);
        margin-top: calc(var(--pager-dot-size) / -2);
        margin-left: calc(var(--pager-dot-size) / -2);
        background: currentColor;
        transform-origin: center;
        /* ENGAGE-ONLY: the compositor hint is armed while the worm is in flight and
           released when it parks — a permanent `will-change` is a permanent layer. */
        will-change: auto;
    }
    .pager-dots[data-orientation="vertical"] .goo-body,
    .pager-dots[data-orientation="vertical"] .goo-neck {
        top: 0;
        left: 50%;
    }

    .goo-body {
        border-radius: var(--radius-pill);
        scale: var(--stretch, 1) calc(1 / var(--stretch, 1));
    }
    .pager-dots[data-orientation="vertical"] .goo-body {
        scale: calc(1 / var(--stretch, 1)) var(--stretch, 1);
    }

    /* THE NECK — the stadium's body. A rect of the bodies' own diameter bridging two
       circles of that diameter IS a stadium; there is nothing left for a filter to
       merge, and the driver only spans it. */
    .goo-neck {
        border-radius: 0;
        opacity: 0;
    }

    /* ── THE INTERACTION LAYER — the hit-targets ─────────────────────────────── */
    .pager-dot {
        position: relative;
        z-index: 1;
        flex: 1 1 0;
        min-inline-size: 0;
        min-block-size: 0;
        /* target ≡ cell, so the inset is identically zero and does not exist */
        width: var(--pager-hit-cell);
        height: var(--pager-hit-cell);
        padding: 0;
        border: 0;
        /* Round, so the keyboard ring is a circle round the dot's cell (24 px, 44 px on a
           coarse pointer) where it was a square. */
        border-radius: var(--radius-pill);
        cursor: pointer;
        background: transparent;
        -webkit-touch-callout: none;
    }

    /* THE RAIL IS ALIVE IN THE HAND. Rest, hover and press computed byte-identical
       before this: the hover token was declared and README-promised with zero rules
       to read it, and the press squish scaled a childless transparent box. The pip is
       what a reader sees, so the pip is what responds — one step brighter and one
       step larger under the pointer, and nearly the full ink under a press. */
    @media (hover: hover) {
        .goo-dot[data-hover]::before {
            background: var(--pager-dot-hover);
            scale: 1.14;
        }
    }
    .goo-dot[data-glass-press]::before {
        background: color-mix(in srgb, var(--foreground) 88%, transparent);
    }

    /* COARSE POINTERS get the 44px floor (A6). The painted pip does not grow — the
       TARGET does, which is the whole distinction the rung exists to make. */
    @media (pointer: coarse) {
        .pager-dots {
            --pager-hit-cell: var(--touch-target);
        }
    }

    @media (prefers-reduced-motion: reduce) {
        /* P6 — the worm seats on the target with zero in-between frames, the bed does
           not FLIP, and only the fade survives. */
        .goo-body,
        .goo-neck {
            scale: 1 1;
        }
        .goo-dot {
            transition: none;
        }
    }
}
</style>
