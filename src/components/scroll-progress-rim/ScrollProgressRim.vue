<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, useTemplateRef, type CSSProperties } from "vue";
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
    perimeter: false,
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
    const axis = props.orientation === "vertical" ? "to top" : "to right";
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
    if (!segments?.length) return [];
    return segments.map((_, index) => {
        const position = (index + 0.5) / segments.length;
        return { position, consumed: position <= fraction.value };
    });
});

/* ── THE PERIMETER FORM (design pass 3, P3-dock-3) ─────────────────────────────────
   The owner's dock order of 2026-11-05: progress is "more of the actual border and not
   IN the dock. Edge to edge." So the rim strokes the host's own border box: a rect inset
   by half the hairline, so the stroke lies ON the border, with the host's own computed
   corner radius, dashed to the progress fraction of its perimeter. The box is read in
   LAYOUT pixels (`offsetWidth`/`offsetHeight`, untouched by a morph's `scale`), on a
   ResizeObserver, so the stroke follows the host through every size it takes. The
   perimeter length is computed, not left to `pathLength`, so the dash is exact on every
   engine.

   The stroke starts at the CREST — the top edge's centre — running clockwise, so a
   part-read page grows the report symmetric about the dock's axis of reading (design
   pass 5, P5-dock-5). It is 1.5px with round caps (U/FOLD G1/2): at the rim's own 1px
   and one ink step above it, travelled and untravelled edge could not be told apart.
   At zero progress no path is drawn, so a round cap never leaves a dot on the crest. */
const HAIRLINE = 1.5;
const root = useTemplateRef<HTMLElement>("root");
const box = ref({ w: 0, h: 0, r: 0 });
let observer: ResizeObserver | null = null;

function measure(): void {
    const el = root.value;
    const host = el?.parentElement;
    if (!el || !host) return;
    const w = el.offsetWidth;
    const h = el.offsetHeight;
    const raw = getComputedStyle(host).borderTopLeftRadius;
    const r = raw.endsWith("%")
        ? (Number.parseFloat(raw) / 100) * Math.min(w, h)
        : Number.parseFloat(raw) || 0;
    box.value = { w, h, r };
}

onMounted(() => {
    if (!props.perimeter || typeof ResizeObserver !== "function" || !root.value) return;
    observer = new ResizeObserver(measure);
    observer.observe(root.value);
    measure();
});
onBeforeUnmount(() => observer?.disconnect());

const perimeterRect = computed(() => {
    const { w, h, r } = box.value;
    const iw = Math.max(0, w - HAIRLINE);
    const ih = Math.max(0, h - HAIRLINE);
    const ir = Math.max(0, Math.min(r - HAIRLINE / 2, iw / 2, ih / 2));
    const length = 2 * (iw + ih) - 8 * ir + 2 * Math.PI * ir;
    const n = (v: number) => Number(v.toFixed(3));
    const left = HAIRLINE / 2;
    const top = HAIRLINE / 2;
    const right = left + iw;
    const bottom = top + ih;
    const arc = `A ${n(ir)} ${n(ir)} 0 0 1`;
    const d = [
        `M ${n(w / 2)} ${n(top)}`,
        `H ${n(right - ir)} ${arc} ${n(right)} ${n(top + ir)}`,
        `V ${n(bottom - ir)} ${arc} ${n(right - ir)} ${n(bottom)}`,
        `H ${n(left + ir)} ${arc} ${n(left)} ${n(bottom - ir)}`,
        `V ${n(top + ir)} ${arc} ${n(left + ir)} ${n(top)}`,
        "Z",
    ].join(" ");
    return { d, length, offset: length * (1 - fraction.value) };
});

const style = computed<CSSProperties>(
    () =>
        ({
            "--scroll-progress-rim-fill": `${(fraction.value * 100).toFixed(3)}%`,
            "--scroll-progress-rim-spectrum": spectrumGradient.value,
        }) as CSSProperties,
);
</script>

<template>
    <div
        ref="root"
        class="scroll-progress-rim"
        :data-orientation="perimeter ? undefined : orientation"
        :data-perimeter="perimeter || undefined"
        :style="perimeter ? undefined : style"
        role="progressbar"
        aria-label="Scroll progress"
        aria-valuemin="0"
        :aria-valuenow="value"
        :aria-valuemax="max"
    >
        <svg
            v-if="perimeter"
            class="scroll-progress-rim__perimeter"
            :viewBox="`0 0 ${box.w} ${box.h}`"
            aria-hidden="true"
        >
            <path
                v-if="fraction > 0"
                class="scroll-progress-rim__stroke"
                :d="perimeterRect.d"
                :stroke-width="HAIRLINE"
                :stroke-dasharray="`${perimeterRect.length} ${perimeterRect.length}`"
                :stroke-dashoffset="perimeterRect.offset"
            />
        </svg>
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
