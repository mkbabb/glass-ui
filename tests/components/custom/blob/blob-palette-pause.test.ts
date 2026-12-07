// A paused Blob comes to rest on the colour it was given, however its pause parks the
// loop. The simulation runs on the real canvas lifecycle, wired as the renderer wires it
// (its frame and shouldContinue as the lifecycle's hooks, its wake as the lifecycle's
// wake, its pause before the lifecycle's suspend), over a stubbed animation-frame queue
// and fake timers.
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
    document.body.innerHTML = "";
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
        // `n` display frames `ms` long: the timers due inside each fire, then its frame.
        const frame = (n: number, ms: number) => {
            for (let i = 0; i < n; i++) {
                clock += ms;
                vi.advanceTimersByTime(ms);
                for (const f of frames.splice(0)) f();
            }
        };
        // The renderer's pause.
        const pause = () => {
            sim.pause();
            life.suspend("manual");
        };
        return { color, life, frame, pause, painted: () => painted, paints: () => paints };
    })!;
}

const target = oklchToGammaRgb(cssToOklch(TO));
const gap = (p: number[]) => Math.hypot(...p.map((v, i) => v - target[i]!));
const chord = gap(oklchToGammaRgb(cssToOklch(FROM)));

it("lands a colour on its way when a slow loop's pause parks at once", () => {
    // Frames 83 ms apart: the pause parks the loop at once rather than easing it.
    const r = rig();
    r.frame(30, 83);
    r.color.value = TO;
    r.frame(2, 83);
    expect(gap(r.painted())).toBeGreaterThan(0.3 * chord);
    r.pause();
    r.frame(80, 83);
    expect(gap(r.painted())).toBe(0);
});

it("lands a colour on its way when the pause is made in a hidden tab, once the tab returns", () => {
    const r = rig();
    r.frame(60, 1000 / 60);
    r.color.value = TO;
    r.frame(4, 1000 / 60);
    expect(gap(r.painted())).toBeGreaterThan(0.3 * chord);
    setHidden(true);
    r.pause();
    const atHide = r.paints();
    r.frame(20, 1000 / 60);
    expect(r.paints()).toBe(atHide);
    setHidden(false);
    r.frame(180, 1000 / 60);
    expect(gap(r.painted())).toBe(0);
});

it("lands a pick on a parked Blob repainted with a resume and a pause in the next frame", () => {
    // A site that parks the Blob and, after each change, asks for a resume and a pause in
    // the next animation frame, after the frame the colour's own wake asked for.
    const r = rig();
    r.frame(60, 83);
    r.pause();
    r.frame(30, 83);
    const atPick = r.paints();
    r.color.value = TO;
    r.life.wake();
    requestAnimationFrame(() => {
        r.life.resume("manual");
        r.pause();
    });
    r.frame(80, 83);
    expect(r.paints() - atPick).toBeGreaterThan(5);
    expect(gap(r.painted())).toBe(0);
});
