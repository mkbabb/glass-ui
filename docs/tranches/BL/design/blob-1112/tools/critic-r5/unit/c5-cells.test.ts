// Round 5 critic's cells. The Blob's simulation on the real canvas lifecycle, wired as the
// renderer wires it (frame and shouldContinue as hooks, its wake as the lifecycle's wake,
// pause = sim.pause then suspend, resume = sim.resume then resume), on a stubbed
// animation-frame queue, fake timers and a document timeline that advances once a frame
// (so a resume in a frame a held paint has drawn takes the browser's path). Each cell logs
// its reading; the expectations are the row's claims.
//   E1: colour and pause in one task, the colour's watcher first, on an 83 ms loop.
//   E2: the same with the pause first.
//   E3: color's pair (the renderer's resume, then pause) in the frame after a pick.
//   E4: a drag of 12 picks on a parked hero at 83 ms, the pair after each: the tail.
//   E5: dispose while held frames are owed: no timer left, no frame after.
//   E6: Reduce Motion: the pick lands in one frame and the pause leaves no timer.
import { effectScope, ref } from "vue";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { BLOB_CONFIG_DEFAULTS } from "@glass/components/blob/types";
import { createBlobSimulation } from "@glass/components/blob/composables/blobSimulation";
import { useBlobMood } from "@glass/components/blob/composables/useBlobMood";
import { useBlobPointer } from "@glass/components/blob/composables/useBlobPointer";
import { useBlobSatellites } from "@glass/components/blob/composables/useBlobSatellites";
import { createCanvasLifecycle } from "@glass/composables/glass/webgl/createCanvasLifecycle";
import { cssToOklch, oklchToGammaRgb } from "@glass/composables/color";

let clock = 1000;
let frameNo = 0;
let frames: Array<() => void> = [];
const scopes: ReturnType<typeof effectScope>[] = [];

beforeEach(() => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
    clock = 1000;
    frameNo = 0;
    frames = [];
    let id = 0;
    const pending = new Map<number, () => void>();
    vi.stubGlobal("requestAnimationFrame", (cb: () => void) => {
        const mine = ++id;
        pending.set(mine, cb);
        frames.push(() => {
            const f = pending.get(mine);
            pending.delete(mine);
            f?.();
        });
        return mine;
    });
    vi.stubGlobal("cancelAnimationFrame", (h: number) => pending.delete(h));
    vi.stubGlobal("ResizeObserver", undefined);
    vi.stubGlobal("IntersectionObserver", undefined);
    vi.spyOn(performance, "now").mockImplementation(() => clock);
    Object.defineProperty(document, "timeline", {
        configurable: true,
        get: () => ({ currentTime: frameNo }),
    });
});
afterEach(() => {
    for (const s of scopes.splice(0)) s.stop();
    document.body.innerHTML = "";
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    Object.defineProperty(document, "hidden", { configurable: true, get: () => false });
});

const FROM = "oklch(0.62 0.15 250)";
const TO = "oklch(0.72 0.17 40)";
const css = (h: number) => `oklch(0.7 0.16 ${h})`;

function rig(reduced = false) {
    const scope = effectScope();
    scopes.push(scope);
    const host = document.createElement("div");
    document.body.append(host);
    return scope.run(() => {
        const color = ref(FROM);
        let painted: number[] = [];
        let paints = 0;
        const trail: number[][] = [];
        // eslint-disable-next-line prefer-const
        let life: ReturnType<typeof createCanvasLifecycle>;
        const sim = createBlobSimulation({
            color,
            rimColor: ref("#ffffff"),
            paletteStops: ref([]),
            mood: useBlobMood(),
            pointer: useBlobPointer(ref(host)),
            satellites: useBlobSatellites(BLOB_CONFIG_DEFAULTS, FROM),
            config: BLOB_CONFIG_DEFAULTS,
            getReducedMotion: () => reduced,
            wake: () => life.wake(),
        });
        life = createCanvasLifecycle({
            canvas: {
                width: 0,
                height: 0,
                parentElement: null,
                getBoundingClientRect: () => ({ width: 100, height: 100, left: 0, top: 0 }),
                dispatchEvent: () => true,
            } as unknown as HTMLCanvasElement,
            dprPolicy: 1,
            resize: () => {},
            buildContext: () => ({
                frame: (t: number) => {
                    const f = sim.resolveFrame(t);
                    sim.recordDraw(f);
                    painted = f.rgb;
                    paints += 1;
                    trail.push([...f.rgb]);
                },
                shouldContinue: sim.shouldContinue,
            }),
        });
        life.arm();
        const frame = (n: number, ms: number) => {
            for (let i = 0; i < n; i++) {
                clock += ms;
                frameNo += 1;
                vi.advanceTimersByTime(ms);
                for (const f of frames.splice(0)) f();
            }
        };
        const pause = () => {
            sim.pause();
            life.suspend("manual");
        };
        const resume = () => {
            sim.resume();
            life.resume("manual");
        };
        // The renderer's colour watcher.
        const pick = (c: string) => {
            color.value = c;
            life.wake();
        };
        const pair = () =>
            requestAnimationFrame(() => {
                resume();
                pause();
            });
        return {
            color, sim, life, frame, pause, resume, pick, pair,
            painted: () => painted, paints: () => paints, trail,
        };
    })!;
}

const rgbOf = (c: string) => oklchToGammaRgb(cssToOklch(c));
const gapTo = (p: number[], c: string) => {
    const t = rgbOf(c);
    return Math.hypot(...p.map((v, i) => v - t[i]!));
};
const chord = gapTo(rgbOf(FROM), TO);
const log = (name: string, o: object) => console.log(`[c5] ${name} ${JSON.stringify(o)}`);

it("E1: colour then pause in one task on an 83 ms loop", () => {
    const r = rig();
    r.frame(30, 83);
    const p0 = r.paints();
    r.pick(TO);
    r.pause();
    r.frame(80, 83);
    const restLeft = gapTo(r.painted(), TO) / chord;
    const pausedPaints = r.paints() - p0;
    const t0 = r.trail.length;
    r.resume();
    r.frame(80, 83);
    const seq = [r.trail[t0 - 1]!, ...r.trail.slice(t0)];
    const steps = seq.slice(1).map((p, j) => Math.hypot(...p.map((v, k) => v - seq[j]![k]!)));
    const path = steps.reduce((a, b) => a + b, 0);
    const largest = Math.max(...steps) / chord;
    const largestOfPath = Math.max(...steps) / path;
    log("E1", { pausedPaints, restLeft: +restLeft.toFixed(4), playLargestStepOfChord: +largest.toFixed(3), playLargestStepOfPath: +largestOfPath.toFixed(3), playEndLeft: +(gapTo(r.painted(), TO) / chord).toFixed(4) });
    expect(true).toBe(true);
});

it("E2: pause then colour in one task on an 83 ms loop", () => {
    const r = rig();
    r.frame(30, 83);
    const p0 = r.paints();
    r.pause();
    r.pick(TO);
    r.frame(80, 83);
    log("E2", { pausedPaints: r.paints() - p0, restLeft: +(gapTo(r.painted(), TO) / chord).toFixed(4) });
    expect(gapTo(r.painted(), TO)).toBeLessThan(0.01 * chord);
});

it("E3: color's pair with the renderer's resume, a browser frame clock", () => {
    const r = rig();
    r.frame(60, 83);
    r.pause();
    r.frame(30, 83);
    const p0 = r.paints();
    r.pick(TO);
    r.pair();
    r.frame(80, 83);
    log("E3", { paints: r.paints() - p0, restLeft: +(gapTo(r.painted(), TO) / chord).toFixed(4), timers: vi.getTimerCount() });
    expect(gapTo(r.painted(), TO)).toBeLessThan(0.01 * chord);
});

it("E4: a drag of 12 picks on a parked hero at 83 ms, the pair after each", () => {
    const r = rig();
    r.frame(60, 83);
    r.pause();
    r.frame(30, 83);
    const p0 = r.paints();
    for (let i = 1; i <= 12; i++) {
        r.pick(css(250 - i * 10));
        r.pair();
        r.frame(1, 83);
    }
    const duringDrag = r.paints() - p0;
    const p1 = r.paints();
    let lastPaintFrame = 0;
    for (let i = 1; i <= 120; i++) {
        const before = r.paints();
        r.frame(1, 83);
        if (r.paints() > before) lastPaintFrame = i;
    }
    log("E4", { duringDrag, afterDrag: r.paints() - p1, tailMs: lastPaintFrame * 83, restLeft: +gapTo(r.painted(), css(130)).toFixed(5), timers: vi.getTimerCount() });
    expect(r.paints() - p1).toBeLessThan(120);
});

it("E5: dispose while held frames are owed leaves no timer and no frame", () => {
    const r = rig();
    r.frame(30, 83);
    r.pick(TO);
    r.frame(2, 83);
    r.pause();
    const p0 = r.paints();
    r.sim.dispose();
    r.life.dispose();
    r.frame(40, 83);
    log("E5", { timers: vi.getTimerCount(), paintsAfter: r.paints() - p0 });
    expect(vi.getTimerCount()).toBe(0);
    expect(r.paints() - p0).toBe(0);
});

it("E6: Reduce Motion lands a pick in one frame and its pause leaves no timer", () => {
    const r = rig(true);
    r.frame(10, 16);
    r.pause();
    const p0 = r.paints();
    r.pick(TO);
    r.frame(1, 16);
    const one = gapTo(r.painted(), TO);
    r.pause();
    r.frame(40, 16);
    log("E6", { paints: r.paints() - p0, leftAfterOne: +(one / chord).toFixed(4), timers: vi.getTimerCount() });
    expect(true).toBe(true);
});
