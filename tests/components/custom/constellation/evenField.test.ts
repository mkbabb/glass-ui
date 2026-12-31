// The live field is even, stays even, and gives to a hand by a few px and no more.
import { describe, expect, it } from "vitest";
import { mulberry32 } from "@glass/composables/glass/procedural/prng";
import { handLines, layField, refitField, seedField, stepField } from "@glass/components/constellation/constellationField";
import type { ConstellationField } from "@glass/components/constellation";
import { reachOf, spacingOf } from "@glass/components/constellation/evenField";
import { createHandWatch } from "@glass/components/grounds/hand";

const lay = (seed: number, count = 64, w = 1440, h = 900): ConstellationField => ({
    nodes: layField(mulberry32(seed), count, w, h, 0.16),
    canvas: null, w, h, k: w / 1280, dpr: 1, focalIndex: -1, pinnedIndex: -1,
    warp: { x: 0, y: 0, vx: 0, vy: 0, targetIdx: -1 },
});
const nearest = (f: ConstellationField) =>
    f.nodes.map((p, i) => Math.min(...f.nodes.map((q, j) => (i === j ? Infinity : Math.hypot(p.x - q.x, p.y - q.y)))));
/** Clark and Evans: 1 is chance, 2.15 a hexagon mesh. */
const evenness = (f: ConstellationField) =>
    nearest(f).reduce((a, b) => a + b, 0) / f.nodes.length / (0.5 * Math.sqrt((f.w * f.h) / f.nodes.length));
const run = (f: ConstellationField, seconds: number, hand: { x: number; y: number } | null, hz = 60) => {
    for (let i = 0; i < seconds * hz; i++) stepField(f, f.k, 0.16, hand, 1 / hz);
};

describe("the even field", () => {
    it.each([[390, 844], [1440, 900], [2560, 1440]])("lays the count it is given, evenly, at %i by %i", (w, h) => {
        for (let seed = 1; seed <= 10; seed++) {
            const f = lay(seed, 64, w, h);
            expect(f.nodes).toHaveLength(64);
            expect(evenness(f)).toBeGreaterThan(1.6);
            expect(Math.min(...nearest(f))).toBeGreaterThan(0.8 * spacingOf(64, w, h));
        }
    });

    it("lays one node, and none in a box with no area", () => {
        expect(layField(mulberry32(1), 1, 300, 200, 0.16)).toHaveLength(1);
        expect(layField(mulberry32(1), 5, 0, 200, 0.16)).toHaveLength(0);
    });

    it("draws one path at any frame rate, each node within an eighth of a spacing of its home", () => {
        const [a, b] = [lay(3), lay(3)];
        const home = a.nodes.map(({ x, y }) => ({ x, y }));
        run(a, 40, null, 120);
        run(b, 40, null, 30);
        a.nodes.forEach((p, i) => {
            expect(Math.hypot(p.x - b.nodes[i]!.x, p.y - b.nodes[i]!.y)).toBeLessThan(0.01);
            expect(Math.hypot(p.x - home[i]!.x, p.y - home[i]!.y)).toBeLessThan(spacingOf(64, 1440, 900) / 8 + 0.01);
        });
    });

    it("makes no heap under a pointer held still for two minutes", () => {
        const hand = { x: 720, y: 450 };
        const near = (f: ConstellationField) => f.nodes.filter((p) => Math.hypot(p.x - 720, p.y - 450) < 60).length;
        for (let seed = 1; seed <= 6; seed++) {
            const f = lay(seed);
            const before = near(f);
            run(f, 120, hand, 30);
            expect(near(f)).toBeLessThanOrEqual(before + 2);
        }
    });

    it("leans toward the hand by 6 px at the most, soon, and goes home", () => {
        const [still, held] = [lay(5), lay(5)];
        run(still, 5, null);
        run(held, 5, null);
        const p = held.nodes[20]!;
        // At 0.45 of the least reach, two and a half spacings here.
        const hand = { x: p.x + 0.45 * 2.5 * spacingOf(64, 1440, 900), y: p.y };
        const off = (i: number) => Math.hypot(held.nodes[i]!.x - still.nodes[i]!.x, held.nodes[i]!.y - still.nodes[i]!.y);
        run(still, 0.1, hand && null);
        run(held, 0.1, hand);
        expect(held.nodes[20]!.x - still.nodes[20]!.x).toBeGreaterThan(0.6 * (4 + 2 * p.z!));
        run(still, 1, null);
        run(held, 1, hand);
        held.nodes.forEach((_, i) => expect(off(i)).toBeLessThanOrEqual(6));
        run(still, 1, null);
        run(held, 1, null);
        held.nodes.forEach((_, i) => expect(off(i)).toBeLessThan(0.05));
    });

    it("stays even when the box is resized", () => {
        const f = lay(7, 64, 1000, 800);
        run(f, 3, null);
        [f.w, f.h] = [1300, 1000];
        refitField(f, 1000, 800);
        run(f, 10, null);
        expect(evenness(f)).toBeGreaterThan(1.55);
    });

    it("answers a hand at nine places in ten, with 3 px or more, and moves no crowd", () => {
        for (const [w, h] of [[1440, 900], [390, 844]]) {
            let [places, answered] = [0, 0];
            for (let y = 10; y < h!; y += 110)
                for (let x = 10; x < w!; x += 110) {
                    // The lean alone: a second in one place, less the turn, which is under a pixel.
                    const g = lay(11, 64, w, h);
                    const still = lay(11, 64, w, h);
                    run(g, 0.5, { x, y }, 30);
                    run(still, 0.5, null, 30);
                    const off = g.nodes.map((p, i) => Math.hypot(p.x - still.nodes[i]!.x, p.y - still.nodes[i]!.y));
                    places++;
                    if (Math.max(...off) >= 3) answered++;
                    expect(off.filter((d) => d > 2).length).toBeLessThanOrEqual(24);
                }
            expect(answered / places).toBeGreaterThan(0.9);
        }
    });

    it("reaches farther where homes are few, and never takes in a thirteenth", () => {
        expect(reachOf(36, [10, 20])).toBe(120);
        expect(reachOf(36, [90, 100])).toBeCloseTo(100 / 0.447);
        expect(reachOf(36, [])).toBe(420);
        expect(reachOf(36, [...Array(12).fill(100), 120])).toBeCloseTo(160);
        expect(reachOf(96, [10, 20])).toBe(240);
    });

    it("joins the hand to its three nearest nodes and no more, each line in and out over five frames", () => {
        const f = lay(5);
        const hand = { x: 300, y: 450 };
        const was = new Map<unknown, number>();
        for (let i = 0; i < 240; i++) {
            hand.x += 3;
            stepField(f, f.k, 0.16, hand, 1 / 60);
            const { to } = handLines(f);
            expect(to.length).toBeLessThanOrEqual(3);
            const now = new Map(to.map((l) => [l.node as unknown, l.share]));
            for (const k of new Set([...was.keys(), ...now.keys()]))
                expect(Math.abs((now.get(k) ?? 0) - (was.get(k) ?? 0))).toBeLessThan(0.2);
            was.clear();
            now.forEach((v, k) => was.set(k, v));
        }
        expect(handLines(f).to.length).toBe(3);
        run(f, 1, null);
        expect(handLines(f).to).toHaveLength(0);
    });

    it("lets a mouse at rest go, and is brought back by 3 px or a press, not by a tremor", () => {
        const watch = createHandWatch();
        let now = 0;
        const at = (x: number, ms: number, presses = 0) => {
            let on = false;
            for (const end = now + ms; now < end; now += 16) on = watch({ x, y: 100 }, now, presses).on;
            return on;
        };
        expect(at(100, 300)).toBe(true);
        expect(at(100, 700)).toBe(false);
        for (let i = 1; i <= 2; i++) expect(at(100 + i, 200)).toBe(false);
        expect(at(99, 200)).toBe(false);
        expect(at(103, 200)).toBe(true);
        expect(at(103, 900)).toBe(false);
        expect(at(103, 100, 1)).toBe(true);
    });

    it("leaves `seedField` as it was: the head's nodes, place for place", () => {
        const rng = mulberry32(1);
        const head = Array.from({ length: 64 }, () => {
            const a = rng() * Math.PI * 2;
            return { x: rng() * 1440, y: rng() * 900, vx: Math.cos(a) * 0.16, vy: Math.sin(a) * 0.16, r: 1.6 + rng() * 1.6, dim: rng() < 0.45, z: rng() };
        });
        expect(seedField(mulberry32(1), 64, 1440, 900, 0.16)).toEqual(head);
    });
});
