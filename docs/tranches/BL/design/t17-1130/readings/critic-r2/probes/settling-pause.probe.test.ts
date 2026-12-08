// Critic probe (round 2): a pause that lands WHILE a change is still settling. The lane's
// settlingPaint test pauses first and changes second; this one changes first and pauses
// mid-ease (the order a consumer that sets a config and then holds the surface takes).
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { createCanvasLifecycle } from "@glass/composables/glass/webgl/createCanvasLifecycle";

let clock = 1000;
let frames: Array<() => void> = [];
let reduced = false;
beforeEach(() => {
    clock = 1000;
    frames = [];
    let id = 0;
    const pending = new Map<number, () => void>();
    vi.stubGlobal("requestAnimationFrame", (cb: () => void) => {
        const mine = ++id;
        pending.set(mine, cb);
        frames.push(() => { const f = pending.get(mine); pending.delete(mine); f?.(); });
        return mine;
    });
    vi.stubGlobal("cancelAnimationFrame", (h: number) => pending.delete(h));
    vi.stubGlobal("ResizeObserver", undefined);
    vi.stubGlobal("IntersectionObserver", undefined);
    vi.stubGlobal("performance", { now: () => clock });
    vi.stubGlobal("document", { hidden: false, addEventListener: vi.fn(), removeEventListener: vi.fn() });
    vi.stubGlobal("window", { devicePixelRatio: 1, matchMedia: (q: string) => ({ matches: reduced && q.includes("reduce"), addEventListener: vi.fn(), removeEventListener: vi.fn() }) });
});
afterEach(() => { reduced = false; vi.unstubAllGlobals(); });
function frame(n = 1) { for (let i = 0; i < n; i++) { clock += 1000 / 60; for (const f of frames.splice(0)) f(); } }
function surface(wallClock = false) {
    let draws = 0, left = 0;
    const canvas = { width: 0, height: 0, parentElement: null, getBoundingClientRect: () => ({ width: 100, height: 50, left: 0, top: 0 }), dispatchEvent: () => true } as unknown as HTMLCanvasElement;
    const life = createCanvasLifecycle({ canvas, dprPolicy: 1, resize: () => {}, buildContext: () => ({ frame: () => { draws += 1; if (left > 0) left -= 1; }, shouldContinue: () => true, settling: () => left > 0, wallClock }) });
    life.arm();
    frame(10);
    return { life, draws: () => draws, left: () => left, change: (n: number) => { left = n; life.wake(); } };
}

for (const wallClock of [false, true]) {
    it(`a change still settling when a pause lands keeps drawing until it lands (wallClock ${wallClock})`, () => {
        const s = surface(wallClock);
        s.change(12);
        frame(3);
        const mid = s.left();
        s.life.suspend("manual");
        frame(60);
        console.log("PROBE settling-then-pause", JSON.stringify({ wallClock, leftAtPause: mid, leftAfter60: s.left() }));
        expect(s.left()).toBe(0);
        s.life.dispose();
    });
}
it("full motion: a change that needs 40 frames (the config ease's half second) when a pause lands", () => {
    const s = surface();
    s.change(40);
    frame(3);
    const mid = s.left();
    s.life.suspend("manual");
    frame(90);
    console.log("PROBE settling-then-pause long", JSON.stringify({ leftAtPause: mid, leftAfter90: s.left() }));
    expect(s.left()).toBe(0);
    s.life.dispose();
});
it("reduced motion: a change settling when a pause lands", () => {
    reduced = true;
    const s = surface();
    s.change(12);
    frame(3);
    const mid = s.left();
    s.life.suspend("manual");
    frame(60);
    console.log("PROBE settling-then-pause reduced", JSON.stringify({ leftAtPause: mid, leftAfter60: s.left() }));
    expect(s.left()).toBe(0);
    s.life.dispose();
});
