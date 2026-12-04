// The critic's walk (round 9, second round): random runs of opens, closes, holds and releases on
// `useSpringMount`, on 30 Hz frames run by hand, with the row's exit clock 250 ms on a linear
// curve, with and without reduced motion. What every run must keep:
//   - no event alone moves the lead (the scrim) as shown, clamped to [0, 1]: only a frame does;
//   - while open, the lead never goes back toward the dismissed end (by more than the panel
//     spring's second ring, 0.005);
//   - while closed, the lead never comes in;
//   - while open, the lead never stands still for two frames while it is between 0.03 and 0.97.
import { defineComponent, h, nextTick, ref } from "vue";
import { mount as vueMount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useSpringMount, type SpringMountRef } from "@glass/composables/motion";
import * as exitClockModule from "@glass/composables/motion/spring/exitClock";

let now = 1000;
let queue = new Map<number, FrameRequestCallback>();
let id = 0;
const frame = async () => {
    now += 1000 / 30;
    const run = [...queue.values()];
    queue = new Map();
    for (const cb of run) cb(now);
    await nextTick();
};

function reduce(on: boolean) {
    if (!on) return;
    const mql = {
        matches: true,
        media: "(prefers-reduced-motion: reduce)",
        onchange: null,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        addListener: vi.fn(),
        removeListener: vi.fn(),
        dispatchEvent: vi.fn(() => true),
    } as unknown as MediaQueryList;
    vi.stubGlobal("matchMedia", vi.fn(() => mql));
}

beforeEach(() => {
    now = 1000;
    queue = new Map();
    vi.spyOn(performance, "now").mockImplementation(() => now);
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
        queue.set(++id, cb);
        return id;
    });
    vi.stubGlobal("cancelAnimationFrame", (n: number) => queue.delete(n));
    vi.spyOn(exitClockModule, "readExitClock").mockReturnValue({ ms: 250, ease: (k) => k });
});
afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
});

// A seeded generator, so a failing run can be read again.
function rng(seed: number) {
    let s = seed >>> 0;
    return () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 2 ** 32;
    };
}

type Ev = "open" | "close" | "hold" | "release";
const shown = (x: number) => Math.min(1, Math.max(0, x));

async function walk(seed: number, reduced: boolean) {
    reduce(reduced);
    const r = rng(seed);
    const open = ref(false);
    const hold = ref(true);
    let sm!: SpringMountRef;
    const wrapper = vueMount(
        defineComponent({
            setup() {
                sm = useSpringMount({ open, preset: "panel", hold: () => hold.value });
                return () => h("div");
            },
        }),
        { attachTo: document.body },
    );
    const faults: string[] = [];
    const log: string[] = [];
    let still = 0;
    let last = sm.lead.value;
    for (let f = 0; f < 70; f++) {
        // An event on about one frame in four.
        if (r() < 0.25) {
            const choices: Ev[] = open.value ? ["close", "hold", "release"] : ["open", "hold", "release"];
            const ev = choices[Math.floor(r() * choices.length)];
            const before = sm.lead.value;
            if (ev === "open") open.value = true;
            else if (ev === "close") open.value = false;
            else if (ev === "hold") hold.value = true;
            else hold.value = false;
            await nextTick();
            log.push(`${f}:${ev}`);
            if (Math.abs(shown(sm.lead.value) - shown(before)) > 1e-9)
                faults.push(`frame ${f}: ${ev} moved the lead ${before.toFixed(4)} -> ${sm.lead.value.toFixed(4)}`);
            last = sm.lead.value;
            still = 0;
        }
        await frame();
        const at = sm.lead.value;
        if (open.value && shown(at) > shown(last) + 0.005)
            faults.push(`frame ${f}: open, the lead fell back ${last.toFixed(4)} -> ${at.toFixed(4)}`);
        if (!open.value && at < last - 1e-9)
            faults.push(`frame ${f}: closed, the lead came in ${last.toFixed(4)} -> ${at.toFixed(4)}`);
        if (open.value && Math.abs(at - last) <= 0.002 && last > 0.03 && last < 0.97) {
            still += 1;
            if (still === 2) faults.push(`frame ${f}: open, the lead stands at ${at.toFixed(4)} (held=${hold.value})`);
        } else still = 0;
        last = at;
    }
    wrapper.unmount();
    return { faults, log };
}

describe("the lead on a random walk of opens, closes and holds", () => {
    for (const reduced of [false, true]) {
        it(`keeps its laws on 300 runs${reduced ? " under reduced motion" : ""}`, async () => {
            const bad: string[] = [];
            for (let seed = 1; seed <= 300; seed++) {
                const { faults, log } = await walk(seed, reduced);
                if (faults.length) bad.push(`seed ${seed} [${log.join(" ")}]: ${faults.slice(0, 3).join("; ")}`);
                vi.unstubAllGlobals();
                vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
                    queue.set(++id, cb);
                    return id;
                });
                vi.stubGlobal("cancelAnimationFrame", (n: number) => queue.delete(n));
                queue = new Map();
            }
            expect(bad.slice(0, 8)).toEqual([]);
        }, 60000);
    }
});
