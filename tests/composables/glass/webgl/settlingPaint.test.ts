// A surface still easing a change in keeps drawing until it lands: under reduced motion,
// where its loop otherwise paints one frame and parks, and over a pause, where a change
// otherwise paints one held frame, whether the pause comes before the change or lands
// while it is still easing in.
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
    vi.stubGlobal("performance", { now: () => clock });
    vi.stubGlobal("document", {
        hidden: false,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
    });
    vi.stubGlobal("window", {
        devicePixelRatio: 1,
        matchMedia: (q: string) => ({
            matches: reduced && q.includes("reduce"),
            addEventListener: vi.fn(),
            removeEventListener: vi.fn(),
        }),
    });
});
afterEach(() => {
    reduced = false;
    vi.unstubAllGlobals();
});

function frame(n = 1): void {
    for (let i = 0; i < n; i++) {
        clock += 1000 / 60;
        for (const f of frames.splice(0)) f();
    }
}

/** A surface whose change takes `left` more frames to land. */
function surface(wallClock = false) {
    let draws = 0;
    let left = 0;
    const canvas = {
        width: 0,
        height: 0,
        parentElement: null,
        getBoundingClientRect: () => ({ width: 100, height: 50, left: 0, top: 0 }),
        dispatchEvent: () => true,
    } as unknown as HTMLCanvasElement;
    const life = createCanvasLifecycle({
        canvas,
        dprPolicy: 1,
        resize: () => {},
        buildContext: () => ({
            frame: () => {
                draws += 1;
                if (left > 0) left -= 1;
            },
            shouldContinue: () => true,
            settling: () => left > 0,
            wallClock,
        }),
    });
    life.arm();
    frame(10);
    return {
        life,
        draws: () => draws,
        left: () => left,
        change: (n: number) => {
            left = n;
            life.wake();
        },
    };
}

it("under reduced motion, draws a change until it lands, then parks", () => {
    reduced = true;
    const s = surface();
    const before = s.draws();
    s.change(6);
    frame(20);
    expect(s.draws() - before).toBe(6);
    expect(s.life.running).toBe(true);
    const landed = s.draws();
    frame(20);
    expect(s.draws()).toBe(landed);
    s.life.dispose();
});

it("over a pause, paints held frames until a change lands", () => {
    const s = surface();
    s.life.suspend("manual");
    frame(30);
    const before = s.draws();
    s.change(5);
    frame(20);
    expect(s.draws() - before).toBe(5);
    frame(20);
    expect(s.draws() - before).toBe(5);
    s.life.dispose();
});

// A pause that lands while a change is easing in: a field drawn at the wall clock parks
// at once, one drawn at its own clock eases its pace to a stop first, and under reduced
// motion the loop is drawing only for the change. In each the change still lands.
for (const [name, wallClock, isReduced, owed] of [
    ["a wall-clock field", true, false, 12],
    ["an eased pause", false, false, 40],
    ["reduced motion", false, true, 12],
] as const) {
    it(`a pause that lands while a change eases in draws on until it lands (${name})`, () => {
        reduced = isReduced;
        const s = surface(wallClock);
        s.change(owed);
        frame(3);
        expect(s.left()).toBeGreaterThan(0);
        s.life.suspend("manual");
        frame(owed + 40);
        expect(s.left()).toBe(0);
        // and parks once it has landed
        const landed = s.draws();
        frame(20);
        expect(s.draws()).toBe(landed);
        s.life.dispose();
    });
}

it("a paused surface back from off screen draws on a change it had not landed", () => {
    const s = surface(true);
    s.life.suspend("manual");
    frame(5);
    s.change(10);
    frame(2);
    s.life.suspend("off-screen");
    frame(20);
    const held = s.left();
    expect(held).toBeGreaterThan(0);
    s.life.resume("off-screen");
    frame(held + 5);
    expect(s.left()).toBe(0);
    s.life.dispose();
});
