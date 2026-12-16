// The critic's real-time page: the real clock and real frames, no seeking. One slider per
// fixture (`?fx=`), 320 px wide, 0 to 100 at step 0.01 unless the fixture says otherwise.
//   plain    the slider alone
//   valuejs  value.js's channel slider rule (ComponentSliders.vue, unscoped, at origin/master)
//   edd      eddiediff's level slider rules (LevelSlider.vue at u/o95-c-sci, :deep compiled), with
//            a model that a key step does not take up until a commit 600 ms on
import "./harness.css";
import { computed, createApp, h, nextTick, ref } from "vue";
import Slider from "../../trees/c1/src/components/slider/Slider.vue";

const q = new URLSearchParams(location.search);
if (q.has("dark")) document.documentElement.classList.add("dark");
const fx = q.get("fx") ?? "plain";

const RULES: Record<string, string> = {
    valuejs: `.channel-slider .slider-thumb { position: relative; cursor: grab;
        transition: transform var(--spring-press-duration) var(--spring-press),
            box-shadow var(--duration-fast) var(--ease-standard),
            background-color var(--duration-fast) var(--ease-standard),
            border-color var(--duration-fast) var(--ease-standard); }`,
    edd: `@media (prefers-reduced-motion: no-preference) {
        .edd-levels__track .glass-slider:not([data-held]):not(:active) .slider-thumb {
            transition: left var(--spring-dock-duration) var(--spring-dock),
                transform var(--spring-press-duration) var(--spring-press),
                box-shadow var(--duration-fast) var(--ease-standard); }
        .edd-levels__track .glass-slider:not([data-held]):not(:active) .slider-range {
            transition: left var(--spring-dock-duration) var(--spring-dock),
                right var(--spring-dock-duration) var(--spring-dock); } }`,
};
if (RULES[fx]) {
    const s = document.createElement("style");
    s.textContent = RULES[fx];
    document.head.append(s);
}

const model = ref<number[]>([Number(q.get("v") ?? 20)]);
const width = ref(320);
const hidden = ref(false);
// eddiediff: the slider shows the committed level; a key step only sets a preview.
const level = ref(1);
const preview = ref<number | null>(null);
const eddModel = computed(() => [level.value]);

createApp({
    setup: () => () => {
        if (fx === "edd") {
            return h("div", { class: "fx edd-levels__track", style: { width: `${width.value}px` } }, [
                h(Slider, {
                    modelValue: eddModel.value,
                    "onUpdate:modelValue": (v: number[] | undefined) => void (preview.value = v?.[0] ?? null),
                    min: 1,
                    max: 4,
                    step: 1,
                    marks: [1, 2, 3, 4],
                    size: "sm",
                    "aria-label": "levels",
                }),
            ]);
        }
        return h("div", { class: "fx", style: { width: `${width.value}px`, display: hidden.value ? "none" : undefined } }, [
            h(Slider, {
                class: fx === "valuejs" ? "channel-slider" : undefined,
                variant: fx === "valuejs" ? "spectrum" : undefined,
                modelValue: model.value,
                "onUpdate:modelValue": (next: number[] | undefined) => void (next && (model.value = next)),
                "aria-label": "probe",
                min: 0,
                max: 100,
                step: 0.01,
            }),
        ]);
    },
}).mount("#app");

const root = () => document.querySelector<HTMLElement>(".glass-slider")!;
const thumb = () => root().querySelector<HTMLElement>(".slider-thumb")!;
const centre = () => {
    const r = thumb().getBoundingClientRect();
    return Math.round((r.x + r.width / 2) * 100) / 100;
};
const frame = () => new Promise<number>((ok) => requestAnimationFrame(ok));

declare global {
    interface Window {
        P: Record<string, (...a: any[]) => any>;
    }
}

window.P = {
    centre,
    /** The thumb's centre at value v, from the track's geometry. */
    x(v: number, min = 0, max = 100) {
        const track = root().querySelector<HTMLElement>(".slider-track")!.getBoundingClientRect();
        const r = thumb().getBoundingClientRect();
        return Math.round((track.x + r.width / 2 + ((v - min) / (max - min)) * (track.width - r.width)) * 100) / 100;
    },
    state() {
        const t = thumb();
        return {
            travel: root().hasAttribute("data-travel"),
            paceMs: root().style.getPropertyValue("--slider-step-duration") || null,
            paceCurve: root().style.getPropertyValue("--slider-step-curve") || null,
            thumbTransition: getComputedStyle(t).transitionProperty + " / " + getComputedStyle(t).transitionDuration,
            running: t.getAnimations().map((a) => ({
                p: (a as CSSTransition).transitionProperty,
                ms: a.effect?.getTiming().duration,
                easing: a.effect?.getTiming().easing,
            })),
        };
    },
    async set(v: number) {
        model.value = [v];
        await nextTick();
    },
    /** A write that changes the array the page passed, in place. */
    async setInPlace(v: number) {
        model.value[0] = v;
        await nextTick();
    },
    async width(px: number) {
        width.value = px;
        await nextTick();
    },
    async commit(l: number) {
        level.value = l;
        preview.value = null;
        await nextTick();
    },
    preview: () => preview.value,
    async hide(on: boolean) {
        hidden.value = on;
        await nextTick();
    },
    /** Records the thumb's centre on every frame for `ms`, while `writes` ([ms after start,
     *  value]) are written on timers, and `atFrame` (frame index, value) writes on frames. */
    async run(ms: number, writes: [number, number][] = [], everyFrame: { from: number; speed: number } | null = null) {
        const frames: [number, number][] = [];
        const t0 = performance.now();
        const done: [number, number][] = [];
        for (const [at, v] of writes) {
            setTimeout(() => {
                done.push([performance.now() - t0, v]);
                model.value = [v];
            }, at);
        }
        frames.push([0, centre()]);
        for (;;) {
            const ts = await frame();
            const t = ts - t0;
            if (everyFrame) {
                const v = everyFrame.from + everyFrame.speed * t;
                done.push([t, v]);
                model.value = [v];
            }
            frames.push([t, centre()]);
            if (t >= ms) break;
        }
        return { frames, writes: done };
    },
};
// The thumb where it is drawn at the press itself, before any handler of the slider's runs.
let down: { x: number; centre: number } | null = null;
window.addEventListener("pointerdown", (e) => void (down = { x: e.clientX, centre: centre() }), true);
window.P.down = () => down;
document.body.dataset.ready = "1";
