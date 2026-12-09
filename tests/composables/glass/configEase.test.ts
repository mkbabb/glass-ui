// A config read through the ease: its numbers arrive over frames on the wall clock, a hue
// takes the shorter arc, a mode or a whole count takes the new value at once, an array
// grows from its last entry, and the ease lands on its target exactly.
import { expect, it } from "vitest";
import { createConfigEase } from "@glass/composables/glass/configEase";

interface Cfg {
    radius: number;
    count: number;
    mode: string;
    stops: { L: number; C: number; h: number }[];
    dir: number[];
}

const A: Cfg = { radius: 0.2, count: 3, mode: "smooth", stops: [{ L: 0.6, C: 0.1, h: 350 }], dir: [0, 1] };

function frames(ease: ReturnType<typeof createConfigEase<Cfg>>, to: Cfg, n: number, at = { t: 0 }) {
    const out: Cfg[] = [];
    for (let i = 0; i < n; i++) out.push(structuredClone(ease.step(to, (at.t += 1000 / 60), 160)));
    return out;
}

it("eases a number over frames and lands on it exactly", () => {
    const ease = createConfigEase<Cfg>();
    ease.snap(A);
    const to = { ...A, radius: 0.4 };
    const path = frames(ease, to, 120).map((c) => c.radius);
    expect(path[0]).toBeGreaterThan(0.2);
    expect(path[0]).toBeLessThan(0.25);
    for (let i = 1; i < path.length; i++) expect(path[i]).toBeGreaterThanOrEqual(path[i - 1]!);
    expect(path.at(-1)).toBe(0.4);
    expect(ease.settled).toBe(true);
});

it("turns a hue along the shorter arc", () => {
    const ease = createConfigEase<Cfg>();
    ease.snap(A);
    const hues = frames(ease, { ...A, stops: [{ L: 0.6, C: 0.1, h: 20 }] }, 120).map((c) => c.stops[0]!.h);
    // 350 to 20 crosses 0, never the long way through 180
    expect(hues.every((h) => h >= 350 || h <= 20)).toBe(true);
    expect(hues.at(-1)).toBe(20);
});

it("takes a mode and a whole count at once, and grows an array from its last entry", () => {
    const ease = createConfigEase<Cfg>(new Set(["count"]));
    ease.snap(A);
    const [first] = frames(ease, { ...A, count: 5, mode: "oil", dir: [0, 1, 1] }, 1);
    expect(first!.count).toBe(5);
    expect(first!.mode).toBe("oil");
    expect(first!.dir).toEqual([0, 1, 1]);
});

it("reads unsettled until the step that lands, and never aliases its target", () => {
    const ease = createConfigEase<Cfg>();
    const to = structuredClone(A);
    const drawn = ease.snap(to);
    expect(drawn).not.toBe(to);
    expect(drawn.stops).not.toBe(to.stops);
    to.radius = 0.3;
    ease.step(to, 16, 160);
    expect(ease.settled).toBe(false);
    expect(drawn.radius).toBeLessThan(0.3);
});
