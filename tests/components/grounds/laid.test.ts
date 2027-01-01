// The field as it is laid: what a marked word hides, and which nodes the hand is joined to.
import { describe, expect, it } from "vitest";
import { handLines, setHand, stepField } from "@glass/components/constellation/constellationField";
import { createLaidField } from "@glass/components/constellation/laidField";
import { createConstellationField } from "@glass/components/constellation/composables/createConstellationField";
import { crosses, type Box } from "@glass/components/grounds/clear";

/** Six places in two rows, 100 px apart, laid and stood. */
function field(places: [number, number][], degree = 2, reach = 150) {
    const { field: f } = createConstellationField(false, false, false, false, false);
    Object.assign(f, { w: 800, h: 600, k: 1 });
    const laid = createLaidField(f, () => 0, () => 4);
    laid.relink(reach, degree, false, true);
    laid.lay(places.map(([x, y]) => ({ x, y, key: `${x},${y}` })), 100, { now: 0, cut: true });
    return { f, laid };
}
const strokes = (f: ReturnType<typeof field>["f"], x: number, y: number, frames = 40) => {
    for (let i = 0; i < frames; i++) {
        setHand(f, { x, y, s: 1, r: 120 }, 100);
        stepField(f, 1, 0.16, undefined, 1 / 60, i * 16);
    }
    return handLines(f).to.map(({ node }) => node);
};
/** The discs a paint puts down, by the arcs it asks for. */
function dots(laid: ReturnType<typeof field>["laid"]) {
    const out: number[] = [];
    const none = () => {};
    const ctx = new Proxy({}, { get: (_, k) => (k === "arc" ? (x: number) => out.push(x) : none), set: () => true });
    const inks = { fine: 0.1, fifth: 0.2, link: 0.3, linkLit: 0.4, node: [0.4, 0.5, 0.6], lit: [0.5, 0.6, 0.7] };
    const c = { paper: [255, 255, 255], word: [0, 0, 0], quiet: [90, 90, 90], ink: [120, 80, 40], clear: false };
    laid.paint(ctx as never, { inks, lineInks: inks, node: c, line: "#000", accent: "#000", accentIndex: -1, accentAlpha: 0, spacing: 100, presence: 1 } as never);
    return out.length;
}

describe("a marked word over a field", () => {
    it("takes a node with it when it hides the node's every link, and gives it back", () => {
        const { laid } = field([[100, 100], [200, 100], [500, 100], [600, 100]]);
        expect(dots(laid)).toBe(4);
        const word: Box = [140, 80, 160, 120]; // across the first link, on neither node
        laid.clear([word], true);
        expect(dots(laid)).toBe(2);
        laid.clear([], true);
        expect(dots(laid)).toBe(4);
    });
    it("is kept clear of all a node can reach, by its turn and a hand", () => {
        const word: Box = [220, 80, 300, 120];
        for (const [x, shown] of [[219, 0], [205, 0], [180, 1]] as const) {
            const { f, laid } = field([[x, 100]], 0);
            laid.clear([word], true);
            expect(dots(laid)).toBe(shown);
            if (shown)
                for (let i = 0; i < 2000; i++) {
                    setHand(f, { x: x + 54, y: 100, s: 1, r: 120 }, 100);
                    stepField(f, 1, 0.16, undefined, 1 / 60, i * 16);
                    expect(f.nodes[0]!.x + f.nodes[0]!.r).toBeLessThan(220);
                }
        }
    });
    it("leaves a field with no links whole", () => {
        const { laid } = field([[100, 100], [200, 100], [500, 100]], 0);
        laid.clear([[140, 80, 160, 120]], true);
        expect(dots(laid)).toBe(3);
    });
});

describe("the hand's lines", () => {
    const places: [number, number][] = [[300, 200], [400, 330], [520, 210], [300, 420], [620, 340]];
    it("run to the nearest three it reaches without crossing a marked word, and to none from inside one", () => {
        const { f, laid } = field(places, 0);
        expect(strokes(f, 420, 240)).toHaveLength(3);
        const words: Box[] = [[330, 150, 370, 300], [330, 280, 360, 440]]; // two that overlap, left of the hand
        laid.clear(words, true);
        const to = strokes(f, 420, 240);
        expect(to.length).toBeGreaterThan(0);
        for (const n of to) for (const b of words) expect(crosses(b, 420, 240, n.x, n.y)).toBe(false);
        expect(strokes(f, 350, 290)).toHaveLength(0);
    });
    it("leave out one that would lie along a link", () => {
        // The first two are linked; the hand stands almost on the line past the second.
        const { f } = field([[300, 200], [400, 200], [420, 420]], 1, 150);
        const to = strokes(f, 460, 203);
        // Toward 400,200 the link goes on away from the hand, and at 300,200 it runs along the line.
        expect(to.some((n) => Math.abs(n.x - 400) < 20)).toBe(true);
        expect(to.some((n) => Math.abs(n.x - 300) < 20)).toBe(false);
    });
    it("run past no other dot by less than 8 px, unless a word has hidden that dot", () => {
        // From a hand at 460,200 the way to 340 passes 5 px under a dot at 400.
        const row: [number, number][] = [[340, 200], [400, 205], [460, 300]];
        const ends = (f: ReturnType<typeof field>["f"]) => strokes(f, 460, 200).map((n) => Math.round(n.x / 20) * 20).sort();
        const { f, laid } = field(row, 0);
        expect(ends(f)).toEqual([400, 460]);
        expect(ends(field([[340, 200], [400, 222], [460, 300]], 0).f)).toEqual([340, 400, 460]);
        laid.clear([[395, 201, 405, 230]], true); // hides that dot; the way to 340 runs above it
        expect(dots(laid)).toBe(2);
        expect(ends(f)).toEqual([340, 460]);
    });
});
