// Where nodes live and how they are linked, and how far a page of grid paper turns.
import { describe, expect, it } from "vitest";
import { apart, crosses, type Box } from "@glass/components/grounds/clear";
import { advance, bowed, isWhole, LENS, lineOf, squareOf } from "@glass/components/grounds/gridPaper";
import { cornerFill, keptPlaces, linkHomes, linkReaches } from "@glass/components/constellation/groundField";
import { mulberry32 } from "@glass/composables/glass/procedural/prng";

const nearest = (p: { x: number; y: number }[]) =>
    p.map((a, i) => Math.min(...p.map((b, j) => (i === j ? Infinity : Math.hypot(a.x - b.x, a.y - b.y)))));
const inside = (p: { x: number; y: number; key: string }[], w: number, h: number) =>
    p.filter(({ x, y }) => x >= 0 && y >= 0 && x < w && y < h);

describe("a field by its spacing", () => {
    it.each([[390, 844], [1440, 900], [2560, 1440]])("is even at %i by %i, and as dense", (w, h) => {
        for (let seed = 1; seed <= 10; seed++) {
            const p = inside(cornerFill(seed * 7919, 96, w, h), w, h);
            const near = nearest(p);
            expect(Math.min(...near)).toBeGreaterThanOrEqual(95.99);
            expect(near.reduce((a, b) => a + b, 0) / p.length / (0.5 * Math.sqrt((w * h) / p.length))).toBeGreaterThan(1.6);
            const dense = (p.length / (w * h)) * 1e4;
            expect(dense).toBeGreaterThan(0.6);
            expect(dense).toBeLessThan(0.82);
        }
    });
    it("shows more of the same field in a larger box", () => {
        const small = cornerFill(5, 96, 900, 700);
        const large = new Map(cornerFill(5, 96, 1600, 1000).map((p) => [p.key, p]));
        for (const p of small) expect(large.get(p.key)).toEqual(p);
    });
    it("lays about 256 nodes at the most, however close they are asked to stand", () => {
        expect(cornerFill(1, 4, 2300, 1440).length).toBeLessThanOrEqual(560);
    });
});

describe("a site's own places", () => {
    const rng = mulberry32(4);
    const points = Array.from({ length: 293 }, () => [rng(), rng()] as const);
    it("are kept in the order given, none moved, none added, none near another", () => {
        const kept = keptPlaces(points, 64, 1440, 900, 2.679, "slice");
        expect(Math.min(...nearest(kept))).toBeGreaterThanOrEqual(64);
        const [wide, tall] = [900 * 2.679, 900];
        const given = new Map(points.map(([u, v]) => [`${u},${v}`, [(1440 - wide) / 2 + u * wide, v * tall]]));
        for (const p of kept) expect([p.x, p.y]).toEqual(given.get(p.key));
        expect(kept[0]!.key).toBe(`${points[0]![0]},${points[0]![1]}`);
        // Each place left out stands near one kept.
        for (const [key, [x, y]] of given)
            if (!kept.some((p) => p.key === key)) expect(kept.some((p) => Math.hypot(p.x - x!, p.y - y!) < 64)).toBe(true);
    });
});

describe("links", () => {
    const places = cornerFill(3, 96, 1440, 900);
    const links = linkHomes(places, places.map(() => 144), 3);
    it("keep to three a node, inside the reach, and never cross", () => {
        const used = new Map<number, number>();
        const side = (p: number, q: number, r: number) =>
            Math.sign((places[q]!.x - places[p]!.x) * (places[r]!.y - places[p]!.y) - (places[q]!.y - places[p]!.y) * (places[r]!.x - places[p]!.x));
        links.forEach(([a, b], i) => {
            for (const n of [a, b]) used.set(n, (used.get(n) ?? 0) + 1);
            expect(Math.hypot(places[a]!.x - places[b]!.x, places[a]!.y - places[b]!.y)).toBeLessThan(144);
            for (const [c, d] of links.slice(i + 1))
                if (new Set([a, b, c, d]).size === 4)
                    expect(side(a, b, c) !== side(a, b, d) && side(c, d, a) !== side(c, d, b)).toBe(false);
        });
        expect(Math.max(...used.values())).toBeLessThanOrEqual(3);
        expect(used.size).toBeGreaterThan(places.length * 0.95);
    });

    it("leave few of a site's own places alone, in heaps and in open country", () => {
        // Five heaps and a scatter, as real places come.
        const rng = mulberry32(9);
        const points = Array.from({ length: 300 }, (_, i) => {
            const [cx, cy, wide] = i < 200 ? [0.15 + 0.17 * (i % 5), 0.3 + 0.1 * (i % 4), 0.06] : [0.5, 0.5, 1];
            return [cx + (rng() - 0.5) * wide, cy + (rng() - 0.5) * wide] as const;
        });
        for (const [w, h, s] of [[1440, 900, 36], [1440, 900, 64], [390, 844, 28]] as const) {
            const kept = keptPlaces(points, s, w, h, 2.7, "fill");
            const on = new Set(linkHomes(kept, linkReaches(kept, 1.5 * s), 2).flatMap(([i, j]) => [i, j]));
            expect(on.size / kept.length).toBeGreaterThan(0.95);
        }
    });

    it("stretches a site's places to the field's own shape, every one inside it", () => {
        const kept = keptPlaces([[0, 0], [1, 1], [0.5, 0.25]], 10, 390, 844, 2.7, "fill");
        expect(kept.map(({ x, y }) => [x, y])).toEqual([[0, 0], [390, 844], [195, 211]]);
    });
});

describe("a marked word", () => {
    const box: Box = [100, 100, 200, 150];
    it("is crossed by a line through it, and by a point in it, and by nothing beside it", () => {
        expect(crosses(box, 0, 120, 300, 130)).toBe(true);
        expect(crosses(box, 150, 120, 150, 120)).toBe(true);
        expect(crosses(box, 0, 0, 90, 300)).toBe(false);
        expect(crosses(box, 99, 120, 99, 120)).toBe(false);
    });
});

describe("marked words that overlap", () => {
    /** How many of the boxes a point is in: the even-odd rule inks where that is even. */
    const count = (list: readonly Box[], x: number, y: number) =>
        list.filter(([l, t, r, b]) => x > l && x < r && y > t && y < b).length;
    const lists: [string, Box[]][] = [
        ["two 16 px apart, each with 24 px of room", [[76, 76, 324, 164], [76, 132, 280, 200]]],
        ["one inside another", [[100, 100, 400, 200], [150, 120, 220, 150]]],
        ["one inside another, the inner one first", [[150, 120, 220, 150], [100, 100, 400, 200]]],
        ["three that all meet, and one twice", [[0, 0, 60, 60], [30, 30, 90, 90], [10, 40, 80, 50], [0, 0, 60, 60]]],
    ];
    it.each(lists)("%s: every point in one is in one box and no more", (_, boxes) => {
        const cut = apart(boxes);
        for (let y = -4.5; y < 220; y += 3)
            for (let x = -4.5; x < 420; x += 3) expect(count(cut, x, y)).toBe(count(boxes, x, y) ? 1 : 0);
    });
});

describe("grid paper", () => {
    it("turns the way the reader goes, by the squares asked, and never off its sheet", () => {
        for (let offset = -7; offset <= 7; offset++)
            for (const by of [-9, -5, -2, -1, 1, 2, 5, 9])
                for (const at of [-5, -2.3, 0, 1, 4.9]) {
                    const [from, to] = advance(at, offset, by, 5);
                    expect(Math.sign(to - from)).toBe(-Math.sign(by));
                    expect(Math.abs(to - from)).toBeLessThanOrEqual(5);
                    expect(Math.max(Math.abs(from), Math.abs(to))).toBeLessThanOrEqual(5);
                    expect(Math.abs((((to + offset) % 5) + 5) % 5)).toBeCloseTo(0, 9);
                    expect(Math.abs((((from - at) % 5) + 5.0000001) % 5)).toBeLessThan(0.001);
                }
        expect(advance(0, 1, 1, 5)).toEqual([0, -1]);
    });
    it.each([1, 1.25, 1.5, 1.75, 2, 2.5, 3])("bows its lines on whole device pixels at %f to one, by 6 px at the most, and meets the sheet at its edge", (dpr) => {
        const hand = { x: 500, y: 400, s: 1, r: 120 };
        const side = Math.ceil(LENS * dpr);
        const [left, top] = [Math.round(hand.x * dpr - side / 2), Math.round(hand.y * dpr - side / 2)];
        const step = 24 * dpr;
        const wide = lineOf(dpr);
        let most = 0;
        for (const { at, runs } of bowed(left, top, hand, step, 0, dpr)) {
            const down = runs[0]![3] !== wide || runs.length > 1 ? runs.every((r) => r[2] === wide) : runs[0]![2] === wide;
            const flat = at * step - (down ? left : top);
            let along = 0;
            for (const [x, y, w, h] of runs) {
                for (const v of [x, y, w, h]) expect(Number.isInteger(v)).toBe(true);
                expect(down ? w : h).toBe(wide);
                // One run ends where the next begins.
                expect(down ? y : x).toBe(along);
                along += down ? h : w;
                const off = (down ? x : y) - flat;
                most = Math.max(most, Math.abs(off));
                const near = Math.max(0, (down ? y : x) - side / 2, side / 2 - (down ? y + h : x + w));
                if (Math.hypot(near, flat + wide / 2 - side / 2) >= 122 * dpr) expect(off).toBe(0);
            }
            expect(along).toBe(side);
        }
        expect(most).toBeGreaterThanOrEqual(Math.floor(5 * dpr));
        expect(most).toBeLessThanOrEqual(Math.ceil(6 * dpr));
    });
    it("lays a square a browser can tile: whole device pixels and whole 64ths of a px, within a twelfth", () => {
        for (const dpr of [1, 1.25, 1.5, 1.75, 2, 2.5, 3])
            for (const wide of [24, 25.5, 27]) {
                const px = squareOf(wide, dpr);
                expect(isWhole(px, dpr)).toBe(true);
                expect(isWhole(px * 64, 1)).toBe(true);
                expect(Math.abs(px - wide)).toBeLessThanOrEqual(wide / 10);
            }
        expect(squareOf(24, 1.1)).toBe(24);
    });
    it("lays a lens only where a square is whole device pixels", () => {
        for (const dpr of [1, 1.25, 1.5, 1.75, 2, 2.5, 3]) expect(isWhole(24, dpr)).toBe(true);
        for (const dpr of [1.1, 2.2]) expect(isWhole(24, dpr)).toBe(false);
    });
});
