<script lang="ts">
/* Read by every rim on the page: a count of frames, kept for a few frames after each
   change and each move of the reader's wheel or touch (one pair of passive listeners for
   the page's life), and the frame the reader last moved in. Frames and not milliseconds:
   a page whose frames are long is still the reader's to scroll. */
let readerFrame = Number.NEGATIVE_INFINITY;
let byWheel = false;
let listening = false;
function listenForTheReader(): void {
    if (listening) return;
    listening = true;
    const mark = (event: Event) => {
        readerFrame = frameNow();
        byWheel = event.type === "wheel";
    };
    for (const type of ["wheel", "touchmove"]) {
        addEventListener(type, mark, { capture: true, passive: true });
    }
}

let frame = 0;
let counting = 0;
function countFrame(): void {
    frame++;
    if (--counting > 0) requestAnimationFrame(countFrame);
}
/** The frame this comes in; the count then runs for three more. */
function frameNow(): number {
    if (counting <= 0 && typeof requestAnimationFrame === "function") {
        requestAnimationFrame(countFrame);
    }
    counting = 3;
    return frame;
}
</script>

<script setup lang="ts">
import { computed, onMounted, ref, watch, type CSSProperties } from "vue";
import { ownAnimation } from "../../composables/motion/core/ownAnimation";
import type { ScrollProgressRimProps } from "./types";

defineOptions({ name: "ScrollProgressRim" });

/* THE SPECTRUM IS THE LIBRARY'S RAINBOW REGISTER (#74 J-9), not a local pick of
   six route-accent rungs. `--section-color-*` is the DEMO's per-route identity
   scale — a component that hard-codes six of its indices ships a spectrum that
   re-tints whenever a route palette moves and that a consumer cannot name. The
   canonical `--rainbow-*` family (tokens/scale-paper.css) is the one spectrum
   vocabulary in the library, already the source for `.btn-rainbow` (utilities/
   btn.css) and the metal sweep (utilities/metal.css); the rim is its third
   consumer, in ROYGBIV order like both of them. A consumer still overrides the
   whole band through `stops`. */
const DEFAULT_STOPS = [
    "var(--rainbow-red)",
    "var(--rainbow-orange)",
    "var(--rainbow-yellow)",
    "var(--rainbow-green)",
    "var(--rainbow-blue)",
    "var(--rainbow-indigo)",
    "var(--rainbow-violet)",
] as const;

const props = withDefaults(defineProps<ScrollProgressRimProps>(), {
    max: 1,
    orientation: "horizontal",
    edge: "inset",
});

const clamp = (value: number, min: number, max: number) =>
    Number.isNaN(value) ? min : Math.min(max, Math.max(min, value));
const max = computed(() =>
    Number.isFinite(props.max) && props.max > 0 ? props.max : 1,
);
const value = computed(() => clamp(props.value, 0, max.value));
const fraction = computed(() => value.value / max.value);
const spectrum = computed(() => (props.stops?.length ? props.stops : DEFAULT_STOPS));

// The spectrum is a LINEAR gradient along the fill axis (never an angular conic):
// as the pill grows it reveals more of the band — the liquid-volume read of law 12.
const spectrumGradient = computed(() => {
    const axis = props.orientation === "vertical" ? "to top" : "var(--_rim-axis)";
    const stops = spectrum.value;
    if (stops.length === 1) {
        return `linear-gradient(${axis}, ${stops[0]}, ${stops[0]})`;
    }
    const body = stops
        .map(
            (color, index) =>
                `${color} ${((index / (stops.length - 1)) * 100).toFixed(2)}%`,
        )
        .join(", ");
    return `linear-gradient(${axis}, ${body})`;
});

/* One checkpoint per discrete position, at its slot center. A dot the pill has
   reached is CONSUMED — the family's one passed-encoding, declared once in the
   value-marks register and set here by the same `position <= fraction` test
   every composer applies. The fractional `SWALLOW_BAND` crossfade this replaces
   was a second law living in one component's script. */
const marks = computed(() => {
    const segments = props.segments;
    if (!segments?.length || props.edge === "border") return [];
    return segments.map((_, index) => {
        const position = (index + 0.5) / segments.length;
        return { position, consumed: position <= fraction.value };
    });
});

const fill = computed(() => `${(fraction.value * 100).toFixed(3)}%`);

/* The ring draws its value in the frame it arrives: the clip has no transition, so a value
   the scroll drives never trails the page and stops when the page stops. A change is a
   scroll, drawn in its frame, when the reader's wheel or touch moved within the last
   two frames, when it is at most 2 % of the sweep, or when it comes the frame after another
   change, the same way: a stream, whatever the size of its steps. Any other change is a
   jump (a route, a re-measure, a jump the page makes at once) and glides: a Web Animation
   adds to the ring a lag (`--_scroll-progress-rim-lag`, in % of the sweep) that runs from
   where the ring stood to 0 on the clock the stylesheet names. Glides add up, so a change
   that comes while one runs moves the ring by its own size and the glide runs on: the ring
   never cuts, and no rule a host sets on the rim stops it. A notch of a wheel is a scroll
   and still one step: unless a change came within the last two frames, as a trackpad's or
   a smooth scroll's does, it glides, in about 130 ms, but not under Reduce Motion. A
   stream's first step is not known from a jump until the frame after it: when that frame
   brings the stream's next step, at least a quarter of the first, the first step's glide is
   dropped and the stream is drawn from there. */
const STEP = 0.02;
/** Under this much of the sweep, a pixel or two, a wheel's step is drawn in its frame. */
const NOTCH = 0.002;
const READER_FRAMES = 2;
const rim = ref<HTMLElement | null>(null);
let last: { frame: number; step: number; glide: Animation | null } = {
    frame: Number.NEGATIVE_INFINITY,
    step: 0,
    glide: null,
};
onMounted(listenForTheReader);

/** Glide the ring from `by` (a fraction of the sweep) behind its value to its value. An
 *  engine that cannot read the stylesheet's curve glides on `ease-out`; one that refuses
 *  the glide draws the change in its frame. The glide
 *  fills backwards: an engine can draw the change's first frame at a time before the
 *  glide's start (WebKit does), and that frame then draws where the ring stood. The glide
 *  is marked as glass's own, so a dock's reduced-motion fade may take it up. */
function glide(by: number, notch: boolean): Animation | null {
    const el = rim.value;
    if (!el || typeof el.animate !== "function") return null;
    const style = getComputedStyle(el);
    const clock = style.getPropertyValue("--_scroll-progress-rim-glide").trim();
    const duration =
        Number.parseFloat(clock) * (clock.endsWith("ms") ? 1 : 1000) * (notch ? 0.6 : 1);
    // Asked here and not through `useReducedMotion`, which would add its module to this entry.
    const still = notch && matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!(duration > 0) || still) return null;
    const curve = notch ? "" : style.getPropertyValue("--_scroll-progress-rim-ease").trim();
    for (const easing of [curve || "ease-out", "ease-out"]) {
        try {
            return ownAnimation(
                el.animate(
                    { "--_scroll-progress-rim-lag": [`${by * 100}`, "0"] },
                    { duration, easing, composite: "add", fill: "backwards" },
                ),
            );
        } catch {
            // The next curve, else none.
        }
    }
    return null;
}

watch(
    fraction,
    (next, prev) => {
        const step = next - prev;
        const at = frameNow();
        const reader = at - readerFrame <= READER_FRAMES;
        const notch = reader && byWheel;
        const since = at - last.frame;
        const stream =
            since > 0 && since <= (notch ? READER_FRAMES : 1) && step * last.step > 0;
        if (stream && last.glide && 4 * Math.abs(step) >= Math.abs(last.step)) {
            last.glide.cancel();
        }
        const drawn =
            stream ||
            (reader && !byWheel) ||
            Math.abs(step) <= (notch ? NOTCH : STEP);
        last = { frame: at, step, glide: drawn ? null : glide(prev - next, notch) };
    },
    { flush: "sync" },
);

const style = computed<CSSProperties>(() =>
    props.edge === "border"
        ? {}
        : ({
              "--scroll-progress-rim-fill": fill.value,
              "--scroll-progress-rim-spectrum": spectrumGradient.value,
          } as CSSProperties),
);

/* THE BORDER EDGE writes its one changing value on the stroke itself, so a scroll tick
   restyles that one element and nothing around it. The ink is one colour: the first
   of the consumer's `stops`, else the stylesheet's focal ink. */
const strokeStyle = computed<CSSProperties>(
    () =>
        ({
            "--scroll-progress-rim-fill": fill.value,
            ...(props.stops?.length
                ? { "--scroll-progress-rim-ink": props.stops[0] }
                : {}),
        }) as CSSProperties,
);
</script>

<template>
    <div
        ref="rim"
        class="scroll-progress-rim"
        :data-orientation="orientation"
        :data-edge="edge"
        :style="style"
        role="progressbar"
        aria-label="Scroll progress"
        aria-valuemin="0"
        :aria-valuenow="value"
        :aria-valuemax="max"
    >
        <span
            v-if="edge === 'border'"
            class="scroll-progress-rim__stroke"
            aria-hidden="true"
            :style="strokeStyle"
        />
        <span v-else class="scroll-progress-rim__track track-ground" aria-hidden="true">
            <span class="scroll-progress-rim__fill" />
            <span
                v-if="marks.length"
                class="glass-value-marks"
                :data-orientation="orientation === 'vertical' ? 'vertical' : undefined"
            >
                <span
                    v-for="(mark, index) in marks"
                    :key="index"
                    class="glass-value-mark"
                    :data-consumed="mark.consumed || undefined"
                    :style="{
                        '--value-mark-position': `${(mark.position * 100).toFixed(3)}%`,
                    }"
                />
            </span>
        </span>
    </div>
</template>
