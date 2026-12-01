<!--
  HandMark — one pen making four gestures.

  The word stays real, selectable text; the mark is an aria-hidden SVG laid over (or,
  for the highlight, behind) it. Geometry is emitted per `Range.getClientRects()`
  against the SVG's OWN measured rect, in 1:1 CSS pixels — no viewBox, no
  preserveAspectRatio, so a nib is the same nib at every host width. A phrase marks
  once; a wrap yields one mark per line rect and never bridges. Pre-measure renders no
  SVG at all: a mark that cannot be measured is absent, never a placeholder.
-->
<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useId, watch } from "vue";
import { FRAME_MS } from "../../composables/motion/core/constants";
import { motionTempo } from "../../composables/motion/core/motionTempo";
import { useIntersectionPause } from "../../composables/motion/core/useIntersectionPause";
import {
    BAND_HEIGHT,
    type Frame,
    type HandShape,
    type Point,
    fillPolygon,
    handBand,
    handLine,
    handRing,
    markSeed,
    nib,
    ringReserve,
    serialize,
    strokeRibbon,
} from "./stroke";

const props = withDefaults(
    defineProps<{
        shape?: HandShape;
        color?: string;
        weight?: number;
        seed?: number;
        draw?: boolean;
        /**
         * When the mark draws in. `"mount"` draws as soon as it is measured; `"in-view"`
         * holds the mark undrawn until at least half of it is in the viewport, then
         * draws it, so a heading below the fold draws when the reader reaches it.
         */
        trigger?: "mount" | "in-view";
        /** With `trigger="in-view"`: undraw on leaving the viewport and draw again on each entry. */
        retrigger?: boolean;
    }>(),
    { shape: "underline", weight: 1, draw: true, trigger: "mount", retrigger: false },
);

const emit = defineEmits<{
    /**
     * The mark stands complete: once per draw, after its last line's last frame. Under
     * reduced motion, in print, and with `draw` off, the mark is complete from its first
     * frame, so it fires at mount.
     */
    drawn: [];
}>();

interface Mark {
    ink: string;
    guide: string;
    stroke: number;
    /** The mask's own window, in the SAME user units the geometry is emitted in. */
    window: Frame;
    /**
     * The frame's own SVG viewport, in those same units: the line rect this mark was
     * made for. See `.hm-mark` in the style block for why it cannot be a percentage.
     */
    box: { width: number; height: number };
}

/**
 * The three decimals every emitted length carries, rounded OUTWARD in each direction —
 * a box may be a hair larger than the thing it stands for, never a hair smaller.
 */
const up = (v: number) => Math.ceil(v * 1000) / 1000;
const down = (v: number) => Math.floor(v * 1000) / 1000;

const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
const root = ref<HTMLElement | null>(null);
const frames = ref<SVGSVGElement[]>([]);
const marks = ref<Mark[]>([]);
const reserve = ref(0);
const swell = ref(1);
const lag = ref(0);
const settling = ref(false);
/** The line rank's lead, in ms: see THE FRAME-RANK LAW in `measure()`. */
const lead = ref(0);

/**
 * Where the draw stands. `wait` holds the mark undrawn (an in-view mark not yet seen),
 * `draw` runs the draw on the `present` spring, `rest` shows it drawn with no motion.
 * The style block reads it; reduced motion and print show every state drawn.
 */
const ink = ref<"wait" | "draw" | "rest">(
    !props.draw ? "rest" : props.trigger === "in-view" ? "wait" : "draw",
);

/**
 * The highlight takes a HUE; every other gesture takes a colour. With no `color`, both
 * take the page's focal ink, `--primary`: the stroke paints it, and the band takes its hue.
 */
const bandHue = computed(() => {
    const n = Number(props.color);
    return props.color !== undefined && Number.isFinite(n) ? n : null;
});
const inkFill = computed(() =>
    props.shape === "highlight" ? "var(--hm-band)" : (props.color ?? "var(--primary)"),
);
const hostStyle = computed(() => ({
    ...(bandHue.value === null ? {} : { "--hm-h": `${bandHue.value}` }),
    "--hm-reserve": reserve.value ? `${reserve.value}px` : "0px",
    "--hm-lead": `${lead.value}ms`,
}));

/** The nearest block ancestor: the scope a mark's identity and its stagger are read in. */
function blockScope(el: HTMLElement): HTMLElement {
    let p = el.parentElement;
    while (p && getComputedStyle(p).display.startsWith("inline")) p = p.parentElement;
    return p ?? document.body;
}

/**
 * Identity from the DOM, never from mount order and never from the viewport: the index
 * among same-shape marks in the nearest block ancestor, and the line index within it.
 * Both survive a scroll, a revisit, and a hydration; both change under reorder, which
 * is correct, because the mark moved.
 */
function place(el: HTMLElement, top: number): { index: number; line: number } {
    const scope = blockScope(el);
    const kin = Array.from(scope.querySelectorAll<HTMLElement>(`.hm[data-shape="${props.shape}"]`));
    const rows = new Set<number>();
    for (const peer of Array.from(scope.querySelectorAll<HTMLElement>(".hm"))) {
        const r = peer.getBoundingClientRect();
        if (r.height > 0 && r.top < top - 1) rows.add(Math.round(r.top));
    }
    return { index: Math.max(0, kin.indexOf(el)), line: rows.size };
}

/**
 * The slot's LINE boxes — one rect per line, whatever the markup.
 *
 * `Range.getClientRects()` returns the border box of every element fully contained in
 * the range IN ADDITION to the text rects, so a range taken over the host's child
 * nodes reports a `<del>` / `<mark>` wrapper twice per line and the component chisels
 * every line twice. Ranging over TEXT NODES admits no element box at any nesting
 * depth; the per-line merge then puts back the one thing a single range gave for
 * free — and does it for nested inline markup, which the single range never handled
 * either.
 */
function slotRects(el: HTMLElement): Frame[] {
    const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    const rows: Frame[] = [];
    for (let n = walk.nextNode(); n; n = walk.nextNode()) {
        if ((n.textContent ?? "").trim().length === 0) continue;
        if (n.parentElement?.closest("svg")) continue;
        range.selectNodeContents(n);
        for (const r of Array.from(range.getClientRects())) {
            if (r.width <= 0 || r.height <= 0) continue;
            // Same line box ⇔ the two rects share more than half a line vertically.
            const row = rows.find(
                (q) =>
                    Math.min(q.y + q.height, r.bottom) - Math.max(q.y, r.top) >
                    Math.min(q.height, r.height) / 2,
            );
            if (!row) {
                rows.push({ x: r.left, y: r.top, width: r.width, height: r.height });
                continue;
            }
            const right = Math.max(row.x + row.width, r.right);
            const bottom = Math.max(row.y + row.height, r.bottom);
            row.x = Math.min(row.x, r.left);
            row.y = Math.min(row.y, r.top);
            row.width = right - row.x;
            row.height = bottom - row.y;
        }
    }
    range.detach?.();
    return rows.sort((a, b) => a.y - b.y || a.x - b.x);
}

/**
 * The mask window that gates the ink, in the geometry's OWN user units.
 *
 * A percentage window resolves against the SVG's own box — the same box `.hm-mark`
 * itself must not size in percentages, and for the same reason. A zero-area window
 * masks every pixel away, so perfect geometry paints nothing. Real units resolve
 * against nothing: the window is the mark's own bounds, opened by the guide's half-stroke
 * (which is the round cap's reach, and comfortably past the ribbon's half-nib) and one
 * pixel of antialias.
 */
function maskWindow(points: Point[], stroke: number): Frame {
    const pad = stroke / 2 + 1;
    const lo = (v: number[]) => down(Math.min(...v) - pad);
    const hi = (v: number[]) => up(Math.max(...v) + pad);
    const xs = points.map((p) => p.x);
    const ys = points.map((p) => p.y);
    const x = lo(xs);
    const y = lo(ys);
    return { x, y, width: up(hi(xs) - x), height: up(hi(ys) - y) };
}

// The frame's `box` is the RECT, not the geometry — `measure()` owns it, so it is not
// among the things a shape's closed form can answer for.
function geometryFor(rect: Frame, fs: number, seed: number): Omit<Mark, "box"> {
    if (props.shape === "highlight") {
        const band = handBand(rect, { fs, seed });
        const half = band.length / 2;
        const guide: Point[] = [
            { x: band[0].x, y: (band[0].y + band[band.length - 1].y) / 2 },
            { x: band[half - 1].x, y: (band[half - 1].y + band[half].y) / 2 },
        ];
        const stroke = BAND_HEIGHT * fs * 1.6;
        return {
            ink: fillPolygon(band),
            guide: serialize(guide),
            stroke,
            window: maskWindow(band.concat(guide), stroke),
        };
    }
    const w = nib(props.weight * swell.value, fs);
    const line =
        props.shape === "circle"
            ? handRing(rect, { fs, seed })
            : handLine(rect, { fs, seed, kind: props.shape === "strike" ? "strike" : "underline" });
    return {
        ink: strokeRibbon(line, w),
        guide: serialize(line),
        stroke: w * 1.6,
        window: maskWindow(line, w * 1.6),
    };
}

function measure(): void {
    const el = root.value;
    if (!el) return;
    const rects = slotRects(el);
    if (rects.length === 0) return;
    const fs = parseFloat(getComputedStyle(el).fontSize) || 16;
    const origin = (frames.value[0] ?? el).getBoundingClientRect();
    const { index, line } = place(el, rects[0].y);
    const seed = props.seed ?? markSeed((el.textContent ?? "").trim(), index);

    // THE FRAME-RANK LAW: a line's lead over the one above it is four frames of the
    // display's own beat, not a minted millisecond. `FRAME_MS` is the shared token and
    // 4 is this family's rank — the same grammar the timeline reads, so the library
    // owns one lead/lag idea rather than two coincidentally-similar numbers. Within the
    // mark, line `i` waits `i` times the `present` spring's seen settle (the style block).
    lead.value = Math.round(line * 4 * FRAME_MS * 100) / 100;
    const next: Mark[] = [];
    for (const r of rects) {
        const frame: Frame = {
            x: r.x - origin.left,
            y: r.y - origin.top,
            width: r.width,
            height: r.height,
        };
        const g = geometryFor(frame, fs, seed + next.length);
        next.push({ ...g, box: { width: up(frame.width), height: up(frame.height) } });
    }
    marks.value = next;
    reserve.value =
        props.shape === "circle"
            ? Math.max(0, ringReserve({ x: 0, y: 0, width: rects[0].width, height: rects[0].height }, fs))
            : 0;
}

/**
 * THE COMPOSITOR DRAW. Each line's frame sits in a clip window (`.hm-reveal`, the mark's
 * own window in px) that slides in from behind the stroke's start, while the frame inside
 * slides back by the same distance. Both are `transform`s on one clock and one curve, so
 * they cancel at every frame: the ink holds still and the window's edge travels along
 * the stroke. A transform animation runs on the compositor in both engines, so a long
 * task on the main thread does not stall it. The window's edge is a straight cut where
 * the old dash front was a round cap of 0.8 nib over a ribbon of at most 1 nib; the two
 * fronts differ by under 0.2 nib.
 *
 * The ring winds round on itself, and no straight edge follows it. It keeps the
 * centreline mask, dashed open and pulled shut (`pathLength="1"`, the dash offset 1 → 0).
 *
 * The style block owns the clock: the `present` spring's own duration and curve, which
 * is critically damped, so a stroke never draws past its end and back. `play()` replays it.
 */
const composited = computed(() => props.shape !== "circle");
const DRAWS = ["hm-reveal", "hm-draw"];

function drawAnimations(): Animation[] {
    if (!root.value) return [];
    return Array.from(
        root.value.querySelectorAll<Element>(".hm-reveal, .hm-mark, .hm-guide, .hm-ink"),
    ).flatMap((el) => el.getAnimations?.() ?? []);
}

/**
 * Where the draw runs: the style block's own media condition. Anywhere else (reduced
 * motion, print) the mark stands final from frame 0, and nothing is left to draw.
 */
const MOTION = "screen and (prefers-reduced-motion: no-preference)";

function still(): boolean {
    return !(window.matchMedia?.(MOTION)?.matches ?? true);
}

function reduced(): boolean {
    return window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
}

/** The lines whose draw has ended in this cycle, and whether `drawn` has fired for it. */
const ended = new Set<number>();
let done = false;

function finish(): void {
    if (done) return;
    done = true;
    emit("drawn");
}

/**
 * A new draw cycle. Under reduced motion or print the mark has stood complete all along,
 * so there is no new cycle, and `drawn` has already fired.
 */
function begin(): void {
    if (still()) return finish();
    done = false;
    ended.clear();
}

const complete = () => ink.value === "draw" && ended.size >= marks.value.length;

/**
 * `animationend` runs inside the frame that renders the last line's final state, before
 * that frame reaches the screen. `drawn` waits one frame more, so it lands after the
 * last stroke frame and whatever a consumer starts on it paints after the mark is whole.
 */
function onDrawEnd(e: AnimationEvent): void {
    if (ink.value !== "draw" || !DRAWS.some((n) => e.animationName.startsWith(n))) return;
    const i = Number((e.target as Element).getAttribute("data-i"));
    if (Number.isFinite(i)) ended.add(i);
    if (complete()) requestAnimationFrame(() => complete() && finish());
}

function play(): void {
    if (ink.value !== "draw") {
        ink.value = "draw";
        return;
    }
    begin();
    for (const a of drawAnimations()) {
        a.currentTime = 0;
        a.play();
    }
}

/** The share of the stroke that re-ink pulls shut again. */
const REINK = 0.35;

/**
 * Re-ink: one replay, every modality. The nib swells 4% and the last third of the stroke
 * pulls shut again on the `press` spring, on the same channel the draw rides; the
 * centreline never moves.
 */
function reink(): void {
    if (swell.value !== 1 || ink.value === "wait" || !root.value || reduced()) return;
    const style = getComputedStyle(root.value);
    const settle = parseFloat(style.getPropertyValue("--spring-press-settle"));
    const duration = (Number.isFinite(settle) ? settle * 1000 : 0) * motionTempo(root.value);
    const easing = style.getPropertyValue("--spring-press").trim() || "linear";
    swell.value = 1.04;
    measure();
    const timing = { duration, easing };
    const at = (sel: string) => Array.from(root.value?.querySelectorAll<Element>(sel) ?? []);
    const runs = composited.value
        ? at(".hm-reveal").flatMap((win, i) => {
              const back = REINK * (marks.value[i]?.window.width ?? 0);
              const frame = win.querySelector(".hm-mark");
              return [
                  win.animate([{ transform: `translateX(${-back}px)` }, { transform: "none" }], timing),
                  ...(frame
                      ? [frame.animate([{ transform: `translateX(${back}px)` }, { transform: "none" }], timing)]
                      : []),
              ];
          })
        : at(".hm-guide").map((el) =>
              el.animate([{ strokeDashoffset: REINK }, { strokeDashoffset: 0 }], timing),
          );
    void Promise.all(runs.map((a) => a.finished)).finally(() => {
        swell.value = 1;
        measure();
    });
}

let quiet: number | null = null;
let lastY = 0;

/**
 * Ink-lag: the mark trails its word by a fraction of a nib, then dries into place.
 *
 * The signal is the WORD'S OWN viewport motion, not any one scroller's offset. A mark
 * lives wherever it is put — the document, an app shell's pane, a dialog, a nested
 * pane inside that — and only its own rect knows which of those moved. Reading
 * `window.scrollY` answers for the document alone, so anywhere else the mark trails by
 * a measured, meaningless zero.
 */
function onScroll(): void {
    const el = root.value;
    if (!el) return;
    const y = el.getBoundingClientRect().top;
    const delta = y - lastY;
    lastY = y;
    settling.value = false;
    lag.value = Math.sign(delta) * Math.min(1.5, Math.abs(0.06 * delta));
    if (quiet !== null) window.clearTimeout(quiet);
    quiet = window.setTimeout(() => {
        settling.value = true;
        lag.value = 0;
    }, 90);
}

const SCROLL_LISTEN = { capture: true, passive: true } as const;

/**
 * The ink-lag listens only while the mark is in the viewport (U/B7d M1). Every mark read
 * its own rect on every scroll event, so a page of marks laid itself out once per mark
 * per event, and a write between two listeners made each read a forced layout. A mark off
 * screen has no lag to show. Coming back into view, it takes its position afresh, so the
 * first event measures the scroll since it entered, not since it left.
 */
useIntersectionPause(root, {
    resume: () => {
        if (root.value) lastY = root.value.getBoundingClientRect().top;
        // A scroll event DOES NOT BUBBLE — it is dispatched at the scroller and stops
        // there — but every scroller in the document lies on the capture path from the
        // document down. One capture listener therefore hears every pane on the page,
        // including the document's own, with no ancestor to guess at.
        document.addEventListener("scroll", onScroll, SCROLL_LISTEN);
    },
    pause: () => {
        document.removeEventListener("scroll", onScroll, { capture: true });
        if (quiet !== null) window.clearTimeout(quiet);
        quiet = null;
        settling.value = true;
        lag.value = 0;
    },
});

/**
 * `trigger="in-view"`: the mark waits undrawn until half of it is in the viewport, then
 * draws once; with `retrigger` it undraws when wholly out and draws on each entry. An
 * observer's first report is the truth about a mark mounted off-screen, so the state
 * starts at `wait` and only an entry moves it.
 */
let seen: IntersectionObserver | null = null;

function watchEntry(el: HTMLElement): void {
    if (typeof IntersectionObserver === "undefined") {
        ink.value = "draw";
        return;
    }
    seen = new IntersectionObserver(
        ([entry]) => {
            if (entry.intersectionRatio >= 0.5) {
                ink.value = "draw";
                if (!props.retrigger) {
                    seen?.disconnect();
                    seen = null;
                }
            } else if (props.retrigger && !entry.isIntersecting && !still()) {
                ink.value = "wait";
            }
        },
        { threshold: [0, 0.5] },
    );
    seen.observe(el);
}

let ro: ResizeObserver | null = null;
let motionQuery: MediaQueryList | null = null;

/** Turning reduced motion on (or printing) shows every mark complete, so it is drawn. */
function onMotion(e: MediaQueryListEvent): void {
    if (!e.matches) finish();
}

watch(ink, (v) => {
    if (v === "draw") begin();
});

onMounted(() => {
    measure();
    // A mark that will not move is complete now: `draw` off, reduced motion, print.
    if (ink.value === "rest" || still()) finish();
    motionQuery = window.matchMedia?.(MOTION) ?? null;
    motionQuery?.addEventListener?.("change", onMotion);
    void nextTick(measure);
    void document.fonts?.ready?.then(measure);
    if (ink.value === "wait" && root.value) watchEntry(root.value);
    if (typeof ResizeObserver !== "undefined" && root.value) {
        ro = new ResizeObserver(() => measure());
        ro.observe(root.value);
    }
    lastY = root.value?.getBoundingClientRect().top ?? 0;
});

onBeforeUnmount(() => {
    ro?.disconnect();
    motionQuery?.removeEventListener?.("change", onMotion);
    seen?.disconnect();
    if (quiet !== null) window.clearTimeout(quiet);
    document.removeEventListener("scroll", onScroll, { capture: true });
});

watch(() => [props.shape, props.weight, props.seed], () => measure());

defineExpose({ play });
</script>

<template>
    <span
        class="hm"
        ref="root"
        :data-shape="shape"
        :data-ink="ink"
        :style="hostStyle"
        @pointerenter="reink"
        @pointerdown="reink"
        @focusin="reink"
        @animationend="onDrawEnd"
    >
        <del v-if="shape === 'strike'"><slot /></del>
        <mark v-else-if="shape === 'highlight'"><slot /></mark>
        <slot v-else />
        <span
            v-for="(m, i) in marks"
            :key="i"
            class="hm-reveal"
            :data-i="i"
            :style="{
                left: `${m.window.x}px`,
                top: `${m.window.y}px`,
                width: `${m.window.width}px`,
                height: `${m.window.height}px`,
                '--hm-i': i,
                // The frame's counter-slide is the window's own slide.
                '--hm-wipe': `${m.window.width}px`,
            }"
        >
            <svg
                ref="frames"
                class="hm-mark"
                :class="{ 'hm-mark--settling': settling }"
                :width="m.box.width"
                :height="m.box.height"
                :style="{
                    left: `${-m.window.x}px`,
                    top: `${-m.window.y}px`,
                    translate: `0 ${-lag}px`,
                }"
                aria-hidden="true"
                focusable="false"
            >
                <defs v-if="!composited">
                    <mask
                        :id="`${uid}-${i}`"
                        maskUnits="userSpaceOnUse"
                        :x="m.window.x"
                        :y="m.window.y"
                        :width="m.window.width"
                        :height="m.window.height"
                    >
                        <path
                            class="hm-guide"
                            :data-i="i"
                            :d="m.guide"
                            pathLength="1"
                            fill="none"
                            stroke="#fff"
                            :stroke-width="m.stroke"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                        />
                    </mask>
                </defs>
                <path
                    class="hm-ink"
                    :d="m.ink"
                    :fill="inkFill"
                    :mask="composited ? undefined : `url(#${uid}-${i})`"
                />
            </svg>
        </span>
    </span>
</template>

<style scoped>
@layer components {
    .hm {
        position: relative;
        display: inline;
        isolation: isolate;
        padding-inline: var(--hm-reserve, 0px);
        /* The band takes the `color` hue when one is given (`--hm-h`), else the hue of
           the page's focal ink. */
        --hm-band: light-dark(
            oklch(from var(--primary) 0.86 0.16 var(--hm-h, h)),
            oklch(from var(--primary) 0.44 0.16 var(--hm-h, h))
        );
    }
    .hm del {
        text-decoration: none;
    }
    .hm mark {
        background: none;
        color: inherit;
    }
    /*
       The window is the mark's own extent in px (`maskWindow`): it clips the ink, and the
       draw slides it open. The frame inside sits back at the containing block's origin, so
       the geometry stays in the frame's own units.

       The frame is an ORIGIN, not a layer over the word — the geometry inside it is
       absolute, in 1:1 CSS px, and `overflow: visible` lets it out. So the frame's size is
       authored per mark, in those same units, as the LINE RECT the mark was made for.

       It cannot be `100%`. This element is absolutely positioned inside an INLINE host, and
       a percentage there resolves against the box CSS 2.1 §10.1.4 builds between that
       inline's first and last fragments — not the word's box. Chromium resolves that box to
       `width: 0` for the `<del>` mount, for a ring-reserved slot and for BOTH line rects of
       a wrapped `<mark>`, at 1440 and at 390×844×3, in both themes; the mounts that happen
       to paint are the single-fragment ones, where it coincides with the word. An SVG
       viewport of zero width renders nothing at all, so perfect geometry behind a perfect
       mask window painted nothing on four of the ten story mounts.

       The frame's POSITION is what `measure()` reads its origin from. The window and the
       frame move by equal and opposite amounts during the draw, so that reading holds
       at every frame.
    */
    .hm-reveal {
        position: absolute;
        overflow: hidden;
        pointer-events: none;
    }
    .hm-mark {
        position: absolute;
        overflow: visible;
        pointer-events: none;
    }
    .hm[data-shape="highlight"] .hm-reveal {
        z-index: -1;
    }
    .hm-mark--settling {
        transition: translate var(--spring-world-duration) var(--spring-world);
    }
    .hm-ink {
        /* A spring owns its own clock — the settle rides `--spring-present` and the
           duration that curve was solved for, never a literal that drifts away from it
           the first time the preset is retuned. */
        animation: hm-settle var(--spring-present-duration) var(--spring-present) both;
    }
    .hm-guide {
        stroke-dasharray: 1;
        stroke-dashoffset: 0;
    }
    .hm[data-ink="wait"] .hm-ink {
        animation: none;
    }
    /* The draw and the undrawn wait exist only on a screen with motion allowed. Under
       reduced motion and in print, every mark stands at its final state from frame 0,
       with nothing to undo. */
    @media screen and (prefers-reduced-motion: no-preference) {
        /* Each line opens on the same `present` spring, line `i` `--duration-fast` (the
           spring's seen settle, scaled by `--motion-tempo`) after the `i` before it, the
           whole mark after its line rank's lead. The window and the frame share the
           clock, so their two transforms cancel at every frame. */
        .hm[data-ink="draw"] :is(.hm-reveal, .hm-mark, .hm-guide) {
            animation-duration: var(--spring-present-duration);
            animation-timing-function: var(--spring-present);
            animation-delay: calc(var(--hm-lead, 0ms) + var(--hm-i, 0) * var(--duration-fast) * var(--motion-tempo));
            animation-fill-mode: both;
        }
        .hm[data-ink="draw"]:not([data-shape="circle"]) .hm-reveal {
            animation-name: hm-reveal;
        }
        .hm[data-ink="draw"]:not([data-shape="circle"]) .hm-mark {
            animation-name: hm-frame;
        }
        .hm[data-ink="draw"][data-shape="circle"] .hm-guide {
            animation-name: hm-draw;
        }
        .hm[data-ink="wait"]:not([data-shape="circle"]) .hm-reveal {
            transform: translateX(-100%);
        }
        .hm[data-ink="wait"]:not([data-shape="circle"]) .hm-mark {
            transform: translateX(var(--hm-wipe));
        }
        .hm[data-ink="wait"] .hm-guide {
            stroke-dashoffset: 1;
        }
    }
}
@keyframes hm-reveal {
    from {
        transform: translateX(-100%);
    }
    to {
        transform: translateX(0);
    }
}
@keyframes hm-frame {
    from {
        transform: translateX(var(--hm-wipe));
    }
    to {
        transform: translateX(0);
    }
}
@keyframes hm-draw {
    from {
        stroke-dashoffset: 1;
    }
    to {
        stroke-dashoffset: 0;
    }
}
@keyframes hm-settle {
    from {
        opacity: 0.85;
    }
    to {
        opacity: 1;
    }
}
@layer components {
    @media (prefers-reduced-motion: reduce) {
        .hm-mark {
            translate: none !important;
        }
        .hm-mark--settling {
            transition: none;
        }
        .hm-ink {
            animation: none;
        }
    }
    @media print {
        .hm-mark {
            translate: none;
        }
        .hm-ink {
            animation: none;
        }
    }
}
</style>
