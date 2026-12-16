// The real-time probe page: the real clock and the browser's own frames, no seeking. One
// slider per fixture (`?fx=`), 320 px wide, 0 to 100 at step 0.01 unless the fixture says
// otherwise. Adapted from the critic's round-1 page (critic-r1/witness/probe.ts).
//   plain        the slider alone
//   valuejs      value.js's channel slider rule as at its origin/master (ComponentSliders.vue:380-399)
//   valuejsRide  the same rule with glass's travel added to its list
//   edd          eddiediff's level slider rules (LevelSlider.vue:185-200 at u/o95-c-sci, :deep
//                compiled), with a model a key step does not take up until a commit 600 ms on
//   eddBare      the same model with the rules' block gone
import "./harness.css";
import { computed, createApp, h, nextTick, ref } from "vue";
import Slider from "../../trees/c2/src/components/slider/Slider.vue";

const q = new URLSearchParams(location.search);
if (q.has("dark")) document.documentElement.classList.add("dark");
const fx = q.get("fx") ?? "plain";

const VALUEJS = (ride: string) => `.channel-slider .slider-thumb { position: relative; cursor: grab;
    transition: ${ride}transform var(--spring-press-duration) var(--spring-press),
        box-shadow var(--duration-fast) var(--ease-standard),
        background-color var(--duration-fast) var(--ease-standard),
        border-color var(--duration-fast) var(--ease-standard); }`;
const RULES: Record<string, string> = {
    valuejs: VALUEJS(""),
    valuejsRide: VALUEJS("translate var(--slider-step-duration) var(--slider-step-curve), "),
    edd: `@media (prefers-reduced-motion: no-preference) {
        .edd-levels__track .glass-slider:not([data-held]):not(:active) .slider-thumb {
            transition: left var(--spring-dock-duration) var(--spring-dock),
                transform var(--spring-press-duration) var(--spring-press),
                box-shadow var(--duration-fast) var(--ease-standard); }
        .edd-levels__track .glass-slider:not([data-held]):not(:active) .slider-range {
            transition: left var(--spring-dock-duration) var(--spring-dock),
                right var(--spring-dock-duration) var(--spring-dock),
                --liquid-fill-strength var(--duration-fast) var(--ease-standard),
                --liquid-fill-paint var(--duration-fast) var(--ease-standard); } }`,
};
if (RULES[fx]) {
    const s = document.createElement("style");
    s.textContent = RULES[fx];
    document.head.append(s);
}
const isEdd = fx === "edd" || fx === "eddBare";
const isValuejs = fx.startsWith("valuejs");

const model = ref<number[]>([Number(q.get("v") ?? 20)]);
const width = ref(320);
const hidden = ref(false);
// eddiediff: the slider shows the committed level; a key step only sets a preview.
const level = ref(1);
const preview = ref<number | null>(null);
const eddModel = computed(() => [level.value]);

createApp({
    setup: () => () => {
        if (isEdd) {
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
                class: isValuejs ? "channel-slider" : undefined,
                variant: isValuejs ? "spectrum" : undefined,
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
    /** The renderer the page draws with. */
    renderer() {
        const gl = document.createElement("canvas").getContext("webgl");
        const ext = gl?.getExtension("WEBGL_debug_renderer_info");
        return ext ? String(gl!.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : gl ? String(gl.getParameter(gl.RENDERER)) : "no webgl";
    },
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
     *  value]) are written on timers, and `onFrames` writes on frames: `from + speed * t`
     *  on every frame, or on the frames `gaps` (cycled) apart. */
    async run(
        ms: number,
        writes: [number, number][] = [],
        onFrames: { from: number; speed: number; gaps?: number[] } | null = null,
    ) {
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
        let n = 0;
        let due = 0;
        let gi = 0;
        for (;;) {
            const ts = await frame();
            const t = ts - t0;
            if (onFrames && n === due) {
                const v = onFrames.from + onFrames.speed * t;
                done.push([t, v]);
                model.value = [v];
                due += onFrames.gaps ? onFrames.gaps[gi++ % onFrames.gaps.length] : 1;
            }
            n += 1;
            frames.push([t, centre()]);
            if (t >= ms) break;
        }
        return { frames, writes: done };
    },
};
// THE CRITIC'S (round 2). Writes on frames by plan: [[fromMs, toMs, everyNFrames]], the
// value `from + speed * t`, and the thumb's centre read on every frame.
window.P.runPlan = async (ms: number, from: number, speed: number, plan: [number, number, number][]) => {
    const frames: [number, number][] = [];
    const done: [number, number][] = [];
    const t0 = performance.now();
    frames.push([0, centre()]);
    let span = -1;
    let n = 0;
    let active = 0;
    let lastT: number | null = null;
    for (;;) {
        const ts = await frame();
        const t = ts - t0;
        const i = plan.findIndex(([a, b]) => t >= a && t <= b);
        if (i !== span) {
            span = i;
            n = 0;
        }
        // The value moves only while a span writes, so a pause holds it where it stopped.
        if (i >= 0) active += t - (lastT ?? t);
        lastT = i >= 0 ? t : null;
        if (i >= 0 && n % plan[i][2] === 0) {
            const v = from + speed * active;
            done.push([t, v]);
            model.value = [v];
        }
        n += 1;
        frames.push([t, centre()]);
        if (t >= ms) break;
    }
    return { frames, writes: done };
};
// The document timeline's time against the clock, read in timer tasks between frames.
window.P.timeline = async (n: number) => {
    let last = 0;
    const loop = (ts: number) => {
        last = ts;
        if (going) requestAnimationFrame(loop);
    };
    let going = true;
    requestAnimationFrame(loop);
    await frame();
    await frame();
    const rows: [number, number, number][] = [];
    for (let i = 0; i < n; i++) {
        await new Promise((ok) => setTimeout(ok, 3 + (i % 7)));
        const now = performance.now();
        const tl = document.timeline.currentTime as number;
        rows.push([Math.round((tl - last) * 100) / 100, Math.round((now - last) * 100) / 100, Math.round((tl - now) * 100) / 100]);
    }
    going = false;
    return rows;
};
// The thumb where it is drawn at the press itself, before any handler of the slider's runs.
let down: { x: number; centre: number } | null = null;
window.addEventListener("pointerdown", (e) => void (down = { x: e.clientX, centre: centre() }), true);
window.P.down = () => down;
document.body.dataset.ready = "1";
