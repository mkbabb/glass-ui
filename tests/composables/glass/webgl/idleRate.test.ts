// A field nobody is touching draws at its `idleHz`; an input, a wake, a pause, a play or a
// settling change brings the display's rate back in the next frame, and the field's time
// stays on the wall clock at either rate.
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { createCanvasLifecycle } from "@glass/composables/glass/webgl/createCanvasLifecycle";

const HZ = 120;
let clock = 1000;
let id = 0;
const frames = new Map<number, () => void>();
const timers = new Map<number, { at: number; run: () => void }>();
const listeners = new Map<string, Set<() => void>>();
let hidden = false;
let reduced = false;

beforeEach(() => {
    clock = 1000;
    hidden = reduced = false;
    for (const m of [frames, timers, listeners]) m.clear();
    vi.stubGlobal("requestAnimationFrame", (run: () => void) => (frames.set(++id, run), id));
    vi.stubGlobal("cancelAnimationFrame", (h: number) => frames.delete(h));
    vi.stubGlobal("setTimeout", (run: () => void, ms = 0) => (timers.set(++id, { at: clock + ms, run }), id));
    vi.stubGlobal("clearTimeout", (h: number) => timers.delete(h));
    vi.stubGlobal("ResizeObserver", undefined);
    vi.stubGlobal("IntersectionObserver", undefined);
    vi.stubGlobal("performance", { now: () => clock });
    vi.stubGlobal("document", {
        get hidden() {
            return hidden;
        },
        addEventListener: (type: string, fn: () => void) => {
            if (!listeners.has(type)) listeners.set(type, new Set());
            listeners.get(type)!.add(fn);
        },
        removeEventListener: (type: string, fn: () => void) => listeners.get(type)?.delete(fn),
    });
    vi.stubGlobal("window", {
        devicePixelRatio: 1,
        matchMedia: () => ({
            matches: reduced,
            addEventListener: vi.fn(),
            removeEventListener: vi.fn(),
        }),
    });
});
afterEach(() => vi.unstubAllGlobals());

const fire = (type: string): void => listeners.get(type)?.forEach((fn) => fn());

/** `sec` seconds of a display at `hz`: the timers due before each refresh, then its frames. */
function run(sec: number, hz = HZ): void {
    for (let i = Math.round(sec * hz); i > 0; i--) {
        const next = clock + 1000 / hz;
        for (const [h, t] of [...timers])
            if (t.at <= next) {
                clock = Math.max(clock, t.at);
                timers.delete(h);
                t.run();
            }
        clock = next;
        const due = [...frames.values()];
        frames.clear();
        for (const f of due) f();
    }
}

function field(idleHz?: number | (() => number)) {
    const times: number[] = [];
    let changing = false;
    const life = createCanvasLifecycle({
        canvas: {
            width: 0,
            height: 0,
            parentElement: null,
            getBoundingClientRect: () => ({ width: 100, height: 50, left: 0, top: 0 }),
            dispatchEvent: () => true,
        } as unknown as HTMLCanvasElement,
        dprPolicy: 1,
        idleHz,
        resize: () => {},
        buildContext: () => ({
            frame: (t) => void times.push(t),
            shouldContinue: () => true,
            settling: () => changing,
        }),
    });
    life.arm();
    /** Draws over `sec` seconds. */
    const draws = (sec: number, hz = HZ): number => {
        const from = times.length;
        run(sec, hz);
        return times.length - from;
    };
    return { life, times, draws, settle: (on: boolean) => void (changing = on) };
}
// Just past the two untouched seconds after which a field rests.
const REST = 2.1;

it("draws four seconds at rest at its idle rate, after two at the display's", () => {
    const f = field(30);
    expect(f.draws(1.9)).toBeGreaterThan(225);
    run(0.2);
    const n = f.draws(4);
    expect(n).toBeGreaterThan(110);
    expect(n).toBeLessThanOrEqual(121);
    f.life.dispose();
});

it.each([60, 144, 240])("rests at 30 a second on a %d Hz display", (hz) => {
    const f = field(30);
    run(REST, hz);
    expect(Math.abs(f.draws(10, hz) - 300)).toBeLessThanOrEqual(2);
    f.life.dispose();
});

it("draws at 60 a second where the field asks for it, and at every refresh where it asks for none", () => {
    const at60 = field(60);
    run(REST);
    expect(Math.abs(at60.draws(4) - 240)).toBeLessThanOrEqual(2);
    at60.life.dispose();
    const full = field();
    run(REST);
    expect(full.draws(4)).toBe(480);
    expect(listeners.get("pointermove")?.size ?? 0).toBe(0);
    full.life.dispose();
});

it("rests once the display is fast again, where the frames before the rest were slow", () => {
    const f = field(60);
    run(REST, 50);
    run(0.1);
    expect(Math.abs(f.draws(4) - 240)).toBeLessThanOrEqual(2);
    f.life.dispose();
});

it("draws at every refresh of a 60 Hz display where it rests at 60, however late the timers", () => {
    vi.stubGlobal("setTimeout", (run: () => void, ms = 0) => (timers.set(++id, { at: clock + ms + 8, run }), id));
    const f = field(60);
    run(REST, 60);
    expect(f.draws(4, 60)).toBe(240);
    expect(timers.size).toBe(0);
    f.life.dispose();
});

it("reads the rate before each draw where the field's config decides its rate", () => {
    let hz = 30;
    const f = field(() => hz);
    run(REST);
    expect(Math.abs(f.draws(2) - 60)).toBeLessThanOrEqual(1);
    hz = 60;
    expect(Math.abs(f.draws(2) - 120)).toBeLessThanOrEqual(2);
    f.life.dispose();
});

it.each(["pointermove", "pointerdown", "pointerup", "wheel", "scroll", "keydown", "input"])(
    "a %s draws the very next frame, and every frame for two seconds",
    (type) => {
        const f = field(30);
        run(REST);
        run(1 / HZ);
        fire(type);
        expect(f.draws(1 / HZ)).toBe(1);
        expect(f.draws(1)).toBe(HZ);
        run(REST);
        expect(f.draws(1)).toBeLessThanOrEqual(31);
        f.life.dispose();
    },
);

it("a config change draws the next frame, and full rate lasts until it has settled", () => {
    const f = field(30);
    run(REST);
    f.settle(true);
    f.life.wake();
    expect(f.draws(3)).toBe(3 * HZ);
    f.settle(false);
    run(0.1);
    expect(f.draws(1)).toBeLessThanOrEqual(31);
    f.life.dispose();
});

it("a pause at rest eases to a stop on every refresh, and draws nothing after it", () => {
    const f = field(30);
    run(REST);
    f.life.suspend("manual");
    expect(f.draws(0.3)).toBe(36);
    run(0.3);
    expect(f.draws(4)).toBe(0);
    expect(timers.size).toBe(0);
    f.life.resume("manual");
    expect(f.draws(1)).toBeGreaterThanOrEqual(HZ);
    f.life.dispose();
});

it("a hidden tab draws nothing and holds no timer, and its return draws at once", () => {
    const f = field(30);
    run(REST);
    run(1 / HZ);
    hidden = true;
    fire("visibilitychange");
    expect(f.draws(4)).toBe(0);
    expect(timers.size + frames.size).toBe(0);
    const held = f.times.at(-1)!;
    hidden = false;
    fire("visibilitychange");
    expect(f.draws(1)).toBeGreaterThanOrEqual(HZ);
    expect(f.times.find((t) => t > held)! - held).toBeLessThan(0.02);
    f.life.dispose();
});

it("reads the same field time at a wall time, whatever the rate", () => {
    const idle = field(30);
    const full = field();
    run(REST + 5);
    // Both have drawn within one idle frame of now.
    expect(Math.abs(idle.times.at(-1)! - full.times.at(-1)!)).toBeLessThan(0.034);
    fire("pointermove");
    run(1 / HZ);
    expect(idle.times.at(-1)!).toBeCloseTo(full.times.at(-1)!, 6);
    idle.life.dispose();
    full.life.dispose();
});

it("under reduced motion paints one still and holds no timer", () => {
    reduced = true;
    const f = field(30);
    run(REST);
    expect(f.times.length).toBeLessThanOrEqual(1);
    expect(timers.size).toBe(0);
    f.life.dispose();
});

it("a dispose at rest leaves no timer, frame or listener", () => {
    const f = field(30);
    run(REST);
    run(1 / HZ);
    f.life.dispose();
    expect(timers.size + frames.size).toBe(0);
    for (const set of listeners.values()) expect(set.size).toBe(0);
});
