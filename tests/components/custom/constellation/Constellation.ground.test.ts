// The live field as a ground: its links at any size, the theme it hears, the page's pointer,
// and what a frame asks of the page. The Canvas2D substrate is mocked, one render a frame.
import { readFileSync } from "node:fs";
import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import type { ConstellationField } from "@glass/components/constellation";

const substrate = vi.hoisted(() => ({
    render: undefined as ((ctx: CanvasRenderingContext2D, now: number) => void) | undefined,
    wake: vi.fn(),
}));
vi.mock("@glass/composables/glass/canvas2d", () => ({
    useCanvas2D: (o: { setup: (c: unknown) => { render: typeof substrate.render } }) => {
        substrate.render = o.setup({}).render;
        return { reducedMotion: false, dispose() {}, wake: substrate.wake, suspend() {}, resume() {} };
    },
}));
import Constellation from "@glass/components/constellation/Constellation.vue";
import { DEFAULT_PALETTE } from "@glass/components/constellation";

let wall = 0;
let lines: [number, number, number, number][] = [];
let strokes = 0;
let fills: number[] = [];
let from: [number, number] = [0, 0];
const ctx = {
    clearRect() {}, beginPath() {}, arc() {}, save() {}, restore() {},
    fill: () => fills.push(ctx.globalAlpha),
    moveTo: (x: number, y: number) => (from = [x, y]),
    lineTo: (x: number, y: number) => lines.push([...from, x, y]),
    stroke: () => strokes++,
    globalAlpha: 1,
};
function frames(n = 1, ms = 16) {
    for (; n > 0; n--) {
        wall += ms;
        [lines, strokes, fills] = [[], 0, []];
        substrate.render?.(ctx as unknown as CanvasRenderingContext2D, wall);
    }
}
const wrappers: { unmount(): void }[] = [];
function field(props: Record<string, unknown> = {}, w = 1440, h = 900) {
    vi.spyOn(HTMLCanvasElement.prototype, "width", "get").mockReturnValue(w);
    vi.spyOn(HTMLCanvasElement.prototype, "height", "get").mockReturnValue(h);
    vi.spyOn(HTMLCanvasElement.prototype, "getBoundingClientRect").mockImplementation(
        () => new DOMRect(0, 0, w, h),
    );
    const mounted = mount(Constellation, { props: { seed: "ground", ...props }, attachTo: document.body });
    wrappers.push(mounted);
    frames();
    return Object.assign(mounted, { field: (mounted.vm as unknown as { field: ConstellationField }).field });
}
beforeEach(() => {
    wall = 1000;
    vi.spyOn(performance, "now").mockImplementation(() => wall);
});
afterEach(() => {
    wrappers.splice(0).forEach((w) => w.unmount());
    vi.restoreAllMocks();
});

it.each([[390, 844], [1440, 900], [2560, 1440]])("with no link given, joins all but a few nodes at %i by %i", (w, h) => {
    const { field: f } = field({}, w, h);
    const joined = new Set(lines.flatMap(([a, b, c, d]) => [`${a},${b}`, `${c},${d}`]));
    expect(f.nodes.filter((n) => !joined.has(`${n.x},${n.y}`)).length).toBeLessThanOrEqual(3);
});

it("hears a theme that is only a data-theme", async () => {
    field();
    substrate.wake.mockClear();
    document.documentElement.dataset.theme = "white";
    await vi.waitFor(() => expect(substrate.wake).toHaveBeenCalled());
    delete document.documentElement.dataset.theme;
});

const send = (type: string, x: number, y: number, pointerType = "touch") =>
    window.dispatchEvent(new PointerEvent(type, { clientX: x, clientY: y, pointerType }));
/** The farthest a node within reach of the hand has moved over `n` frames, less its own turn. */
function moved(f: ConstellationField, n: number, x: number, y: number) {
    const at = f.nodes.map((p) => [p.x, p.y] as const);
    frames(n);
    return Math.max(0, ...f.nodes.flatMap((p, i) => (Math.hypot(at[i]![0] - x, at[i]![1] - y) < 260 ? [Math.hypot(p.x - at[i]![0], p.y - at[i]![1])] : [])));
}
it.each(["pointerup", "pointercancel"])("behind the page, answers a tap that never moves, and %s ends it", (end) => {
    vi.stubGlobal("innerWidth", 1440);
    vi.stubGlobal("innerHeight", 900);
    const { field: f } = field({ backgroundInteractive: true });
    frames(600); // on their turns
    const p = f.nodes.reduce((a, b) => (Math.hypot(a.x - 720, a.y - 450) + -3 * a.z! < Math.hypot(b.x - 720, b.y - 450) - 3 * b.z! ? a : b));
    const [x, y] = [Math.round(p.x) + 54, Math.round(p.y)];
    expect(moved(f, 10, x, y)).toBeLessThan(1);
    send("pointerdown", x, y);
    expect(moved(f, 5, x, y)).toBeGreaterThan(1);
    send(end, x, y);
    frames(80);
    expect(moved(f, 10, x, y)).toBeLessThan(1);
    vi.unstubAllGlobals();
});

it("backgroundInteractive turns on and off while the field runs", async () => {
    vi.stubGlobal("innerWidth", 1440);
    vi.stubGlobal("innerHeight", 900);
    const w = field();
    const p = w.field.nodes[30]!;
    const [x, y] = [Math.round(p.x) + 54, Math.round(p.y)];
    frames(60);
    send("pointermove", x, y);
    expect(moved(w.field, 6, x, y)).toBeLessThan(1);
    await w.setProps({ backgroundInteractive: true });
    send("pointermove", x + 1, y);
    expect(moved(w.field, 6, x, y)).toBeGreaterThan(1);
    vi.unstubAllGlobals();
});

it("a frame reads no style and no box, but once when a pointer arrives, and strokes once a weight", () => {
    vi.stubGlobal("innerWidth", 1440);
    vi.stubGlobal("innerHeight", 900);
    field({ backgroundInteractive: true, count: 256 });
    const style = vi.spyOn(window, "getComputedStyle");
    const box = vi.mocked(HTMLCanvasElement.prototype.getBoundingClientRect);
    box.mockClear();
    frames(30);
    expect(style).not.toHaveBeenCalled();
    expect(box).not.toHaveBeenCalled();
    for (let i = 0; i < 30; i++) {
        send("pointermove", 700 + i, 450, "mouse");
        frames();
    }
    expect(box).toHaveBeenCalledTimes(1);
    expect(style).not.toHaveBeenCalled();
    expect(lines.length).toBeGreaterThan(300);
    expect(strokes).toBeLessThanOrEqual(16);
    vi.unstubAllGlobals();
});

it("a hand that comes back is met where the page now stands, though nothing scrolled", () => {
    vi.stubGlobal("innerWidth", 1440);
    vi.stubGlobal("innerHeight", 900);
    field({ backgroundInteractive: true });
    /** Whether a line leaves the place `y` px down the field. */
    const from = (y: number) => lines.some(([a, b]) => Math.hypot(a - 700, b - y) < 3);
    const hold = () => {
        for (let i = 0; i < 30; i++) {
            send("pointermove", 700 + (i % 2) * 0.2, 450, "mouse");
            frames();
        }
    };
    hold();
    expect(from(450)).toBe(true);
    frames(90); // let go
    expect(from(450)).toBe(false);
    vi.mocked(HTMLCanvasElement.prototype.getBoundingClientRect).mockImplementation(() => new DOMRect(0, 100, 1440, 900));
    send("pointermove", 710, 450, "mouse");
    frames();
    hold();
    expect(from(350)).toBe(true);
    expect(from(450)).toBe(false);
    vi.unstubAllGlobals();
});

it("a node shows at its ceiling alone", () => {
    field({ opacityCeiling: 0.5 });
    expect(Math.max(...fills)).toBeCloseTo(0.5, 5);
});

it.each([["light", [251, 250, 248], 2, 1.59], ["dark", [11, 10, 9], 2.69, 2.08]] as const)("glass's node colours stand off its %s page as the law has them", (theme, page, near, far) => {
    const sheet = readFileSync(`src/styles/tokens/${theme === "light" ? "color-radius" : "dark-arm"}.css`, "utf8");
    const lin = (v: number) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
    const lum = (c: readonly number[]) => 0.2126 * lin(c[0]!) + 0.7152 * lin(c[1]!) + 0.0722 * lin(c[2]!) + 0.05;
    for (const [name, want] of [["node", near], ["node-dim", far]] as const) {
        const c = sheet.match(new RegExp(`--constellation-${name}:\\s+rgb\\((\\d+) (\\d+) (\\d+)\\)`))!.slice(1).map(Number);
        const [a, b] = [lum(c), lum(page)];
        expect(Math.abs(Math.max(a, b) / Math.min(a, b) - want)).toBeLessThan(0.03);
    }
});
