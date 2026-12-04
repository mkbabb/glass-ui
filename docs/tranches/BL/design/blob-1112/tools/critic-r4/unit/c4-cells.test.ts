// Round 4 critic's cells. The Blob's simulation driven by the real canvas lifecycle (the
// renderer's own wiring: the simulation's frame and shouldContinue as the lifecycle's
// hooks, its wake as the lifecycle's wake, its pause before the lifecycle's suspend), on a
// stubbed animation-frame queue and fake timers. Each cell changes the colour on a
// running Blob, pauses it while the colour is on its way, and reads whether the paused
// Blob comes to rest on the colour it was given.
//   A: a loop slower than 20 Hz, where the lifecycle parks a pause at once.
//   B: a hidden tab: the pause made while the loop is parked, then the tab returns.
//   C: a 60 Hz loop, where the pause eases (the row's own case, a control).
//   D: a parked Blob given a colour with color's resume-and-pause pair in the next frame.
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
let frames: Array<() => void> = [];
const scopes: ReturnType<typeof effectScope>[] = [];

beforeEach(() => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
    clock = 1000;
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
});
afterEach(() => {
    for (const s of scopes.splice(0)) s.stop();
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    Object.defineProperty(document, "hidden", { configurable: true, get: () => false });
});

function setHidden(hidden: boolean): void {
    Object.defineProperty(document, "hidden", { configurable: true, get: () => hidden });
    document.dispatchEvent(new Event("visibilitychange"));
}

const FROM = "oklch(0.62 0.15 250)";
const TO = "oklch(0.72 0.17 40)";

function rig() {
    const scope = effectScope();
    scopes.push(scope);
    const host = document.createElement("div");
    document.body.append(host);
    return scope.run(() => {
        const color = ref(FROM);
        let painted: number[] = [];
        let paints = 0;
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
            getReducedMotion: () => false,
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
                },
                shouldContinue: sim.shouldContinue,
            }),
        });
        life.arm();
        // One display frame `ms` long: the timers due inside it fire, then its frame.
        const frame = (n: number, ms: number) => {
            for (let i = 0; i < n; i++) {
                clock += ms;
                vi.advanceTimersByTime(ms);
                for (const f of frames.splice(0)) f();
            }
        };
        // useMetaballRenderer's pause and play.
        const pause = () => {
            sim.pause();
            life.suspend("manual");
        };
        return { color, life, frame, pause, painted: () => painted, paints: () => paints };
    })!;
}

const target = oklchToGammaRgb(cssToOklch(TO));
const start = oklchToGammaRgb(cssToOklch(FROM));
const gap = (p: number[]) => Math.hypot(...p.map((v, i) => v - target[i]!));
const chord = gap(start);

it("A: a pause on a slow loop, made while the colour is on its way, rests on the colour", () => {
    const r = rig();
    r.frame(30, 83);
    r.color.value = TO;
    r.frame(2, 83);
    const mid = gap(r.painted()) / chord;
    r.pause();
    const atPause = r.paints();
    r.frame(80, 83);
    console.log(
        `A: ${(1 - mid).toFixed(3)} of the way at the pause; paints after it ${r.paints() - atPause}; rests ${(gap(r.painted()) / chord).toFixed(3)} of the chord from the colour`,
    );
    expect(gap(r.painted())).toBeLessThan(1e-3);
    r.life.dispose();
});

it("B: a pause made in a hidden tab, while the colour is on its way, rests on the colour once the tab returns", () => {
    const r = rig();
    r.frame(60, 1000 / 60);
    r.color.value = TO;
    r.frame(4, 1000 / 60);
    const mid = gap(r.painted()) / chord;
    setHidden(true);
    r.pause();
    r.frame(20, 1000 / 60);
    setHidden(false);
    const atReturn = r.paints();
    r.frame(180, 1000 / 60);
    console.log(
        `B: ${(1 - mid).toFixed(3)} of the way at the hide; paints after the return ${r.paints() - atReturn}; rests ${(gap(r.painted()) / chord).toFixed(3)} of the chord from the colour`,
    );
    expect(gap(r.painted())).toBeLessThan(1e-3);
    r.life.dispose();
});

it("D: color's parked repaint (a resume and a pause in the frame after a pick) rests on the pick", () => {
    // value.js's HeroBlob on its software tier: parked; each register change wakes the Blob
    // (its colour watch, a pre-flush watcher, so its frame is asked first) and asks one
    // frame later in the same flush for a resume and a pause (`repaintParked`, flush post).
    const r = rig();
    r.frame(60, 83);
    r.pause();
    r.frame(30, 83);
    r.color.value = TO;
    r.life.wake();
    requestAnimationFrame(() => {
        r.life.resume("manual");
        r.pause();
    });
    const atPick = r.paints();
    r.frame(80, 83);
    console.log(
        `D: paints after the pick ${r.paints() - atPick}; rests ${(gap(r.painted()) / chord).toFixed(3)} of the chord from the colour`,
    );
    expect(gap(r.painted())).toBeLessThan(1e-3);
    r.life.dispose();
});

it("C (control): a pause on a 60 Hz loop, made while the colour is on its way, rests on the colour", () => {
    const r = rig();
    r.frame(60, 1000 / 60);
    r.color.value = TO;
    r.frame(4, 1000 / 60);
    r.pause();
    const atPause = r.paints();
    r.frame(180, 1000 / 60);
    console.log(
        `C: paints after the pause ${r.paints() - atPause}; rests ${(gap(r.painted()) / chord).toFixed(3)} of the chord from the colour`,
    );
    expect(gap(r.painted())).toBeLessThan(1e-3);
    r.life.dispose();
});
