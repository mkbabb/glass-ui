import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import {
    StillConstellation,
    buildEdges,
    edgeAlpha,
    stillEdges,
} from "@glass/components/constellation";

describe("edgeAlpha — the one falloff law", () => {
    it("is 1 at zero distance, 1 − d²/link² inside, 0 at and past the reach", () => {
        expect(edgeAlpha(0, 10)).toBe(1);
        expect(edgeAlpha(5, 10)).toBeCloseTo(0.75, 10);
        expect(edgeAlpha(10, 10)).toBe(0);
        expect(edgeAlpha(12, 10)).toBe(0);
        expect(edgeAlpha(1, 0)).toBe(0);
    });

    it("is the law the live lattice's edge scan uses", () => {
        const field = {
            nodes: [
                { x: 0, y: 0 },
                { x: 3, y: 4 },
            ],
            k: 1,
        } as unknown as Parameters<typeof buildEdges>[0];
        const [edge] = buildEdges(field, 10);
        expect(edge.alpha).toBeCloseTo(edgeAlpha(5, 10), 10);
    });
});

describe("stillEdges", () => {
    it("joins only pairs inside the reach, measured in the field's own aspect", () => {
        // aspect 2: the viewBox is 1000 × 500. Points 0.04 apart across = 40 units,
        // 0.08 apart down = 40 units: both inside a 0.045 link (45 units).
        const f = stillEdges(
            [
                [0.5, 0.5],
                [0.54, 0.5],
                [0.5, 0.58],
                [0.9, 0.1],
            ],
            2,
            0.045,
        );
        expect(f.width).toBe(1000);
        expect(f.height).toBe(500);
        const segments = f.edges.join("").match(/M/g) ?? [];
        // (0,1) and (0,2) join; (1,2) is ~56.6 apart; the far point joins nothing.
        expect(segments.length).toBe(2);
        expect((f.nodes.match(/h0/g) ?? []).length).toBe(4);
    });

    it("buckets a near pair into the strongest path", () => {
        const f = stillEdges(
            [
                [0.1, 0.1],
                [0.101, 0.1],
            ],
            1,
            0.045,
        );
        expect(f.edges[2]).not.toBe("");
        expect(f.edges[0] + f.edges[1]).toBe("");
    });
});

describe("stillEdges — the degree cap", () => {
    // A tight cluster of twelve points inside one link: uncapped it would draw all 66
    // pairs, a knot. Capped, no point keeps more than `degree` hairlines.
    const cluster = Array.from({ length: 12 }, (_, i) => [
        0.5 + 0.004 * Math.cos(i),
        0.5 + 0.004 * Math.sin(i),
    ] as const);
    const ends = (d: string) =>
        [...d.matchAll(/M([\d.]+) ([\d.]+)L([\d.]+) ([\d.]+)/g)].flatMap((m) => [
            `${m[1]},${m[2]}`,
            `${m[3]},${m[4]}`,
        ]);

    it("keeps at most `degree` hairlines per point, nearest first", () => {
        for (const degree of [1, 2, 3]) {
            const f = stillEdges(cluster, 1, 0.045, degree);
            const counts = new Map<string, number>();
            for (const p of ends(f.edges.join(""))) counts.set(p, (counts.get(p) ?? 0) + 1);
            expect(Math.max(...counts.values())).toBeLessThanOrEqual(degree);
            expect((f.edges.join("").match(/M/g) ?? []).length).toBeLessThanOrEqual((12 * degree) / 2);
        }
    });

    it("leaves a sparse field's links alone", () => {
        const f = stillEdges(
            [
                [0.1, 0.1],
                [0.13, 0.1],
                [0.16, 0.1],
            ],
            1,
            0.045,
            3,
        );
        expect((f.edges.join("").match(/M/g) ?? []).length).toBe(2);
    });

    it("is the same field every build", () => {
        expect(stillEdges(cluster, 1, 0.045, 2)).toEqual(stillEdges(cluster, 1, 0.045, 2));
    });
});

describe("StillConstellation", () => {
    it("paints one decorative SVG of four paths, with no canvas", () => {
        const wrapper = mount(StillConstellation, {
            props: {
                nodes: [
                    [0.2, 0.2],
                    [0.21, 0.2],
                    [0.7, 0.6],
                ],
                aspect: 2.67,
                fit: "slice",
            },
        });
        const svg = wrapper.get("svg");
        expect(svg.attributes("aria-hidden")).toBe("true");
        expect(svg.attributes("preserveAspectRatio")).toBe("xMidYMid slice");
        expect(wrapper.findAll("path")).toHaveLength(4);
        expect(wrapper.find("canvas").exists()).toBe(false);
    });
});
