// The glide witness page. One slider, 320 px wide, fed by a model the probe writes on a
// virtual clock: the page's `performance.now()` is the run's time, its frame callbacks run
// on the run's frames, every transition the
// slider starts is paused as it starts and seeked to the run's time before each write and
// each frame read, so the thumb's drawn place is read at exact frame times whatever the
// machine's display does. Imports reach the lane's tree, so the same file builds on the
// stack and on the cure.
import "./harness.css";
import { createApp, h, nextTick, ref } from "vue";
import Slider from "../../../trees/t/src/components/slider/Slider.vue";

const q = new URLSearchParams(location.search);
if (q.has("dark")) document.documentElement.classList.add("dark");

let vt = 0;
performance.now = () => vt;

// Once a run starts, the page's frame callbacks run on the run's frames, at each frame's
// time, after that frame's writes and before its read, as a browser runs them before it
// draws. Before that they run on the browser's own frames.
const realFrame = window.requestAnimationFrame.bind(window);
const realCancel = window.cancelAnimationFrame.bind(window);
let virtual = false;
let nextId = 1;
const queued = new Map<number, FrameRequestCallback>();
window.requestAnimationFrame = (cb) => {
    if (!virtual) return realFrame(cb);
    const id = nextId++;
    queued.set(id, cb);
    return -id;
};
window.cancelAnimationFrame = (id) => {
    if (id < 0) queued.delete(-id);
    else realCancel(id);
};
const runFrame = (t: number) => {
    const due = [...queued.values()];
    queued.clear();
    for (const cb of due) cb(t);
};

const model = ref<number[]>([Number(q.get("v") ?? 20)]);
createApp({
    setup: () => () =>
        h("div", { class: "fx" }, [
            h(Slider, {
                modelValue: model.value,
                "onUpdate:modelValue": (next: number[] | undefined) => void (next && (model.value = next)),
                "aria-label": "witness",
                min: 0,
                max: 100,
                step: 0.01,
            }),
        ]),
}).mount("#app");

interface Spec {
    /** Writes, each [time in ms, value]. */
    writes: [number, number][];
    /** The display's frame rate the run is read at. */
    hz: number;
    /** The last frame time read. */
    until: number;
}

interface Glide {
    t: number;
    v: number;
    ms: number | null;
    easing: string | null;
    /** The curve the component wrote on the root, if it wrote one. */
    curve: string | null;
    travel: boolean;
}

declare global {
    interface Window {
        __run: (spec: Spec) => Promise<{ frames: [number, number][]; glides: Glide[] }>;
        __x: (v: number) => number;
    }
}

const root = () => document.querySelector<HTMLElement>(".glass-slider")!;
const thumb = () => root().querySelector<HTMLElement>(".slider-thumb")!;
const centre = () => {
    const r = thumb().getBoundingClientRect();
    return Math.round((r.x + r.width / 2) * 100) / 100;
};

/** The thumb's centre at value v once settled, from the track's geometry. */
window.__x = (v: number) => {
    const track = root().querySelector<HTMLElement>(".slider-track")!.getBoundingClientRect();
    const r = thumb().getBoundingClientRect();
    const travel = track.width - r.width;
    return Math.round((track.x + r.width / 2 + (v / 100) * travel) * 100) / 100;
};

window.__run = async ({ writes, hz, until }: Spec) => {
    virtual = true;
    const born = new Map<Animation, number>();
    const adopt = (t: number) => {
        for (const a of root().getAnimations({ subtree: true })) {
            if (born.has(a)) continue;
            a.pause();
            a.currentTime = 0;
            born.set(a, t);
        }
    };
    const seek = (t: number) => {
        for (const [a, start] of born) {
            if (a.playState === "finished" || a.playState === "idle" || !a.effect) {
                born.delete(a);
                continue;
            }
            const end = a.effect.getComputedTiming().endTime as number;
            if (t - start >= end) {
                a.finish();
                born.delete(a);
            } else {
                a.currentTime = Math.max(0, t - start);
            }
        }
    };
    const frames: [number, number][] = [];
    const glides: Glide[] = [];
    const step = 1000 / hz;
    // The drawn place at rest, before the first write, so a first value that lands is a step.
    frames.push([-1, centre()]);
    let wi = 0;
    for (let k = 0; k * step <= until + 1e-6; k++) {
        const ft = k * step;
        while (wi < writes.length && writes[wi][0] <= ft + 1e-3) {
            const [t, v] = writes[wi++];
            seek(t);
            vt = t;
            model.value = [v];
            await nextTick();
            await nextTick();
            void getComputedStyle(thumb()).translate;
            adopt(t);
            const own = [...born.entries()].find(
                ([a, s]) => s === t && (a as CSSTransition).transitionProperty === "translate" && (a.effect as KeyframeEffect).target === thumb(),
            )?.[0];
            const timing = own?.effect?.getTiming();
            glides.push({
                t,
                v,
                ms: typeof timing?.duration === "number" ? Math.round(timing.duration * 10) / 10 : null,
                easing: timing?.easing ?? null,
                curve: root().style.getPropertyValue("--slider-step-curve") || null,
                travel: root().hasAttribute("data-travel"),
            });
        }
        seek(ft);
        vt = ft;
        runFrame(ft);
        await nextTick();
        adopt(ft);
        frames.push([ft, centre()]);
    }
    return { frames, glides };
};

document.body.dataset.ready = "1";
