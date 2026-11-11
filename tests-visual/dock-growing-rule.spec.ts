// GS-03 (U/OW glass-shell): the dock growing rule, measured per frame. Every dock state
// change animates the plate's width AND height on the one dock spring, from the anchored
// edge, eased at both ends, its content clipped to the plate, its corner half the visible
// cross size, a reversal continuing from the live box. The frame log is attached to the
// report (`frames-*.json`).
import { writeFileSync } from "node:fs";
import { expect, test, type Page, type TestInfo } from "@playwright/test";

/** Keep the frame log beside the test's output (and in the report). */
async function keep(info: TestInfo, name: string, frames: unknown): Promise<void> {
    const body = JSON.stringify(frames, null, 1);
    writeFileSync(info.outputPath(name), body);
    await info.attach(name, { body, contentType: "application/json" });
}

type Frame = {
    t: number;
    morphing: string | null;
    w: number;
    h: number;
    left: number;
    top: number;
    rx: number;
    ry: number;
    overflowX: string;
    overflowY: string;
    escaped: number;
};

async function open(page: Page): Promise<void> {
    await page.goto("/tests-visual/b7-shape/harness.html?scene=gs-dock&theme=dark");
    await page.waitForFunction(() => (window as unknown as { __ready?: boolean }).__ready);
    await page.waitForTimeout(400);
    await page.evaluate(() => {
        const w = window as unknown as { __errors: string[] };
        w.__errors = [];
        window.addEventListener("error", (e) => w.__errors.push(String(e.message)));
    });
}

/** Window errors since the page opened (a ResizeObserver loop shows up here). */
const errors = (page: Page) => page.evaluate(() => (window as unknown as { __errors: string[] }).__errors);

/** Record one frame per rAF for `ms`, running `act` after `atMs` of each step. */
async function record(page: Page, witness: string, steps: { atMs: number; act: string; arg?: string }[], ms: number): Promise<Frame[]> {
    return page.evaluate(
        ({ witness, steps, ms }) =>
            new Promise<Frame[]>((resolve) => {
                const w = window as unknown as Record<string, (v?: string) => void>;
                const el = document.querySelector<HTMLElement>(`[data-witness="${witness}"]`)!;
                const frames: Frame[] = [];
                const start = performance.now();
                const pending = [...steps];
                const tick = (now: number) => {
                    const t = now - start;
                    while (pending.length && t >= pending[0]!.atMs) {
                        const step = pending.shift()!;
                        w[step.act]!(step.arg);
                    }
                    const r = el.getBoundingClientRect();
                    const cs = getComputedStyle(el);
                    const [ax, ay] = cs.borderTopLeftRadius.split(" ").map(Number.parseFloat);
                    const sx = r.width / el.offsetWidth;
                    const sy = r.height / el.offsetHeight;
                    // A control painted outside the plate: its box past the root's
                    // visible box while the root does not clip that axis.
                    let escaped = 0;
                    for (const c of el.querySelectorAll<HTMLElement>(".dock-layer.is-active button, .dock-persistent button")) {
                        const b = c.getBoundingClientRect();
                        if (b.width === 0) continue;
                        const outX = b.left < r.left - 0.5 || b.right > r.right + 0.5;
                        const outY = b.top < r.top - 0.5 || b.bottom > r.bottom + 0.5;
                        if ((outX && cs.overflowX !== "clip") || (outY && cs.overflowY !== "clip")) escaped++;
                    }
                    frames.push({
                        t,
                        morphing: el.getAttribute("data-morphing"),
                        w: r.width,
                        h: r.height,
                        left: r.left,
                        top: r.top,
                        rx: ax! * sx,
                        ry: (ay ?? ax!) * sy,
                        overflowX: cs.overflowX,
                        overflowY: cs.overflowY,
                        escaped,
                    });
                    if (t < ms) requestAnimationFrame(tick);
                    else resolve(frames);
                };
                requestAnimationFrame(tick);
            }),
        { witness, steps, ms },
    );
}

/** The morph's frames: from the first frame whose box moved to the settle. */
function morphFrames(frames: Frame[]): Frame[] {
    const i0 = frames.findIndex((f) => f.morphing !== null);
    let i1 = frames.length - 1;
    for (let i = i0; i < frames.length; i++) {
        if (frames[i]!.morphing === null) {
            i1 = i;
            break;
        }
    }
    return frames.slice(Math.max(0, i0 - 1), i1 + 1);
}

function assertGrowing(frames: Frame[], label: string, opts: { cross: boolean }): void {
    const m = morphFrames(frames);
    expect(m.length, `${label}: a morph ran`).toBeGreaterThan(8);
    const first = m[0]!;
    const last = m[m.length - 1]!;
    const travelW = Math.abs(last.w - first.w);
    const travelH = Math.abs(last.h - first.h);
    expect(travelW, `${label}: width travels`).toBeGreaterThan(4);
    if (opts.cross) expect(travelH, `${label}: height travels`).toBeGreaterThan(4);
    // From the frame after the armed one: the armed frame paints the scalar's start,
    // which is the box the frame before painted.
    const moving = m.slice(2).map((f, i) => ({ dw: Math.abs(f.w - m[i + 1]!.w), dh: Math.abs(f.h - m[i + 1]!.h), f }));
    // Width and height change together in every frame until both are within a pixel of
    // their rest (the spring's tail).
    for (const { dw, dh, f } of moving) {
        const settledW = Math.abs(f.w - last.w) < 1;
        const settledH = Math.abs(f.h - last.h) < 1;
        if (!settledW) expect(dw, `${label}: width moves at ${f.t.toFixed(0)}ms`).toBeGreaterThan(0.01);
        if (opts.cross && !settledH) expect(dh, `${label}: height moves at ${f.t.toFixed(0)}ms`).toBeGreaterThan(0.01);
    }
    // Eased start and end: the first and last frame-to-frame deltas under 10% of travel.
    const active = moving.filter(({ dw, dh }) => dw > 0.01 || dh > 0.01);
    for (const [key, travel] of [["dw", travelW], ["dh", travelH]] as const) {
        if (travel < 4) continue;
        expect(active[0]![key], `${label}: first ${key}`).toBeLessThan(0.1 * travel);
        expect(active[active.length - 1]![key], `${label}: last ${key}`).toBeLessThan(0.1 * travel);
    }
    // Clipped to the plate in every frame; the corner half the visible cross size.
    for (const f of m.filter((f) => f.morphing !== null)) {
        expect(f.escaped, `${label}: a control painted outside the plate at ${f.t.toFixed(0)}ms`).toBe(0);
        expect(f.overflowX, `${label}: clip x`).toBe("clip");
        expect(f.overflowY, `${label}: clip y`).toBe("clip");
        const half = Math.min(f.w, f.h) / 2;
        expect(Math.abs(f.rx - half), `${label}: corner x at ${f.t.toFixed(0)}ms (${f.rx} vs ${half})`).toBeLessThanOrEqual(1);
        expect(Math.abs(f.ry - half), `${label}: corner y at ${f.t.toFixed(0)}ms (${f.ry} vs ${half})`).toBeLessThanOrEqual(1);
    }
    // From the anchored edge: the top-left corner holds.
    for (const f of m) {
        expect(Math.abs(f.left - first.left), `${label}: left edge`).toBeLessThanOrEqual(1);
        expect(Math.abs(f.top - first.top), `${label}: top edge`).toBeLessThanOrEqual(1);
    }
}

test("expand and collapse grow both axes from the anchored edge, eased, clipped, round", async ({ page }, info) => {
    await open(page);
    const expand = await record(page, "rail", [{ atMs: 50, act: "__expand" }], 1400);
    await keep(info, "frames-expand.json", expand);
    assertGrowing(expand, "expand", { cross: true });
    expect(await errors(page), "after expand").toEqual([]);
    const collapse = await record(page, "rail", [{ atMs: 50, act: "__collapse" }], 1400);
    await keep(info, "frames-collapse.json", collapse);
    assertGrowing(collapse, "collapse", { cross: true });
    expect(await errors(page), "after collapse").toEqual([]);
});

test("a reversal at 160 ms continues from the live box", async ({ page }, info) => {
    await open(page);
    const frames = await record(page, "rail", [{ atMs: 50, act: "__expand" }, { atMs: 210, act: "__collapse" }], 1600);
    await keep(info, "frames-reversal.json", frames);
    const i = frames.findIndex((f) => f.t >= 210);
    const before = frames[i - 1]!;
    const after = frames[i]!;
    expect(Math.abs(after.w - before.w) / before.w, "width continues").toBeLessThanOrEqual(0.05);
    expect(Math.abs(after.h - before.h) / before.h, "height continues").toBeLessThanOrEqual(0.05);
    const rest = frames[frames.length - 1]!;
    expect(rest.morphing).toBeNull();
    expect(await errors(page), "after reversal").toEqual([]);
    // It lands collapsed, where it started.
    expect(Math.abs(rest.w - frames[0]!.w)).toBeLessThanOrEqual(1);
    expect(Math.abs(rest.h - frames[0]!.h)).toBeLessThanOrEqual(1);
});

test("an expanded dock whose label widens morphs to it instead of jumping", async ({ page }, info) => {
    await open(page);
    const frames = await record(page, "bar", [{ atMs: 50, act: "__label", arg: "IV. Contract expiration" }], 1200);
    await keep(info, "frames-resize.json", frames);
    expect(frames.some((f) => f.morphing === "resize"), "a resize morph ran").toBe(true);
    assertGrowing(frames, "resize", { cross: false });
    expect(await errors(page), "after resize").toEqual([]);
});



