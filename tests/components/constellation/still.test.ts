import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { StillConstellation, buildEdges, appendPointerWeb } from "@glass/components/constellation";
import * as barrel from "@glass/components/constellation";
import { edgeAlpha } from "@glass/components/constellation/constellationField";
import { stillEdges } from "@glass/components/constellation/stillField";

type Field = Parameters<typeof buildEdges>[0];

describe("edgeAlpha, the one falloff law", () => {
    it("is 1 at zero distance, 1 - d²/r² inside, 0 at and past the reach", () => {
        expect(edgeAlpha(0, 100)).toBe(1);
        expect(edgeAlpha(25, 100)).toBe(0.75);
        expect(edgeAlpha(100, 100)).toBe(0);
        expect(edgeAlpha(144, 100)).toBe(0);
        expect(edgeAlpha(1, 0)).toBe(0);
    });

    // The live lattice draws exactly what it drew: its scan now calls the law, and each
    // weight is the same double the inline `1 - d2 / reach2` gave.
    it("leaves the live lattice's edges and pointer web unchanged", () => {
        let seed = 7;
        const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
        const nodes = Array.from({ length: 64 }, () => ({ x: rand() * 400, y: rand() * 300 }));
        const field = { nodes, k: 1 } as unknown as Field;
        const link = 60;
        const reach2 = link * link;
        const edges = buildEdges(field, link);
        expect(edges.length).toBeGreaterThan(20);
        for (const e of edges) {
            const d2 = (e.ax - e.bx) ** 2 + (e.ay - e.by) ** 2;
            expect(e.alpha).toBe(1 - d2 / reach2);
        }
        const web: typeof edges = [];
        appendPointerWeb(web, field, link, { x: 200, y: 150 } as never);
        expect(web.length).toBeGreaterThan(0);
        for (const e of web) {
            const d2 = (e.ax - e.bx) ** 2 + (e.ay - e.by) ** 2;
            expect(e.alpha).toBe(1 - d2 / reach2);
        }
    });
});

describe("stillEdges", () => {
    it("joins only pairs inside the reach, measured in the field's own aspect", () => {
        // aspect 2: the viewBox is 1000 x 500. Points 0.04 apart across are 40 units, 0.08
        // apart down are 40 units: both inside a 0.045 link (45 units).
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
        // (0,1) and (0,2) join; (1,2) is about 56.6 apart; the far point joins nothing.
        expect((f.edges.join("").match(/M/g) ?? []).length).toBe(2);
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

describe("stillEdges, the degree cap", () => {
    // Twelve points inside one link: uncapped they draw all 66 pairs, a knot.
    const cluster = Array.from(
        { length: 12 },
        (_, i) => [0.5 + 0.004 * Math.cos(i), 0.5 + 0.004 * Math.sin(i)] as const,
    );
    const ends = (d: string) =>
        [...d.matchAll(/M([\d.]+) ([\d.]+)L([\d.]+) ([\d.]+)/g)].flatMap((m) => [
            `${m[1]},${m[2]}`,
            `${m[3]},${m[4]}`,
        ]);

    it("keeps at most `degree` hairlines a point", () => {
        for (const degree of [1, 2, 3]) {
            const f = stillEdges(cluster, 1, 0.045, degree);
            const counts = new Map<string, number>();
            for (const p of ends(f.edges.join(""))) counts.set(p, (counts.get(p) ?? 0) + 1);
            expect(Math.max(...counts.values())).toBeLessThanOrEqual(degree);
            expect((f.edges.join("").match(/M/g) ?? []).length).toBeLessThanOrEqual(
                (12 * degree) / 2,
            );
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
    afterEach(() => vi.restoreAllMocks());

    it("paints one decorative SVG of four paths, with no canvas and no frame loop", async () => {
        const raf = vi.spyOn(window, "requestAnimationFrame");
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
        await wrapper.setProps({ degree: 2 });
        const svg = wrapper.get("svg");
        expect(svg.attributes("aria-hidden")).toBe("true");
        expect(svg.attributes("preserveAspectRatio")).toBe("xMidYMid slice");
        expect(wrapper.findAll("path")).toHaveLength(4);
        expect(wrapper.find("canvas").exists()).toBe(false);
        expect(raf).not.toHaveBeenCalled();
        wrapper.unmount();
    });

    it("is exported with its point type and nothing else new", () => {
        expect(barrel.StillConstellation).toBe(StillConstellation);
        expect("stillEdges" in barrel).toBe(false);
        expect("edgeAlpha" in barrel).toBe(false);
    });
});
