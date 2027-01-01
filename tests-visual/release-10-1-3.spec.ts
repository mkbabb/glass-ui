// glass-ui 10.1.3 — the engine witnesses for an edge-anchored dock's first expand frame
// (value.js O-110, DOCK-ANCHOR-FIRST-FRAME). Each drives
// `release-10-1-3/harness.html?scene=edge-anchor` (fourier's canvas dock, pinned to the
// stage's right edge by `right` alone, or its mirror on the left; the real components
// from `src/` under the demo's own cascade) at fourier's widths, 360/390/430 (its
// `f-w14v-au2` L2-15) and 1440 (its `f-w14-control-row` G-h). Each reads boxes per
// frame and what a click reached, never pixels. Engines: the `chromium-headless-new`
// project, and the `webkit` project on Playwright WebKit 2287 (`webkit-2287.config.ts`,
// under `guarded --exclusive webkit`). RED on a 10.1.2 tree carrying this spec and
// harness, GREEN on 10.1.3; the click cell is RED in Chromium only (see it).
//
// From 11.1.4 a pointer resting on a folded dock's persistent seat leaves the dock folded,
// so the seat takes the first click where it stands. On 10.1.3 a rest on "Edit contour"
// opened this dock, and the cells that opened it that way now open it by a hover on the
// summary, each with its own assertions; the 11.1.4 cell after the O-110 cells reads the
// rest itself.
import { expect, test, type Page } from "@playwright/test";
import { PNG } from "pngjs";
import { installPaintReads } from "./dock-paint";

// W-I.8 (RU-22 (a)): the dock paints on its plate; the root is its layout box, from the
// first row of a travel the new posture's. Every box read as "the dock" is the plate's, and
// a seat's visible box is cut by its lane's inset clip as well as by overflow.
test.beforeEach(({ page }) => installPaintReads(page));
const PLATE = ".glass-dock > .dock-plate";

type W = {
    __ready?: boolean;
    __edits: number;
    __events: string[][];
    __frames: Frame[];
};
type Box = { left: number; right: number; top: number; bottom: number };
type Frame = {
    morphing: boolean;
    /** The frame's time from the recording's start, and the root's box (RU-276). */
    t: number;
    root: Box;
    dock: Box;
    edit: Box;
    summary: Box;
    collapsed: boolean;
    scrollWidth: number;
};

const EDIT = '[data-witness="Edit contour"]';
const SUMMARY = '[data-witness="summary"]';

type Anchor = "right" | "left" | "bottom" | "top";

async function open(
    page: Page,
    anchor: Anchor,
    seat: "anchored" | "open" = "anchored",
    query = "",
): Promise<void> {
    await page.goto(
        `/tests-visual/release-10-1-3/harness.html?scene=edge-anchor&anchor=${anchor}&seat=${seat}${query}`,
    );
    await page.waitForFunction(() => (window as unknown as W).__ready);
    await page.locator(EDIT).waitFor();
    await page.evaluate(() => document.fonts.ready);
    // The pointer starts off the dock, which rests collapsed.
    await page.mouse.move(4, 700);
    await page.waitForTimeout(300);
    await expect(page.locator(".glass-dock")).toHaveClass(/collapsed/);
    await expect(page.locator(".glass-dock")).not.toHaveAttribute("data-morphing");
}

/** Record every pointer event and click the page dispatches, with its target. */
async function listen(page: Page): Promise<void> {
    await page.evaluate((sel) => {
        const w = window as unknown as W;
        w.__events = [];
        const edit = document.querySelector(sel)!;
        for (const type of ["pointerdown", "pointerup", "click"]) {
            document.addEventListener(
                type,
                (e) => {
                    const t = e.target as Element;
                    w.__events.push([
                        type,
                        edit.contains(t) ? "edit" : t.className.toString().slice(0, 40),
                    ]);
                },
                true,
            );
            // What reached the page after the dock's capture-phase guard.
            window.addEventListener(type, (e) => {
                if (type === "click" && e.defaultPrevented)
                    w.__events.push(["click-prevented"]);
            });
        }
    }, EDIT);
}

/** Record the dock's and the Edit seat's painted boxes on every frame for `ms`. */
async function record(page: Page, ms: number): Promise<void> {
    await page.evaluate(
        ({ sel, ms }) => {
            const w = window as unknown as W;
            w.__frames = [];
            const dock = document.querySelector<HTMLElement>(".glass-dock")!;
            const plate = dock.querySelector<HTMLElement>(":scope > .dock-plate")!;
            const edit = document.querySelector<HTMLElement>(sel)!;
            const summary = document.querySelector<HTMLElement>('[data-witness="summary"]')!;
            const box = (el: Element): Box => {
                const r = el.getBoundingClientRect();
                return { left: r.left, right: r.right, top: r.top, bottom: r.bottom };
            };
            const t0 = performance.now();
            const tick = () => {
                w.__frames.push({
                    morphing: dock.hasAttribute("data-morphing"),
                    t: performance.now() - t0,
                    root: box(dock),
                    dock: box(plate),
                    edit: box(edit),
                    summary: box(summary),
                    collapsed: (w as unknown as { __collapsedAt?: number }).__collapsedAt !== undefined,
                    scrollWidth: document.scrollingElement!.scrollWidth,
                });
                if (performance.now() - t0 < ms) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
        },
        { sel: EDIT, ms },
    );
}

const frames = (page: Page) => page.evaluate(() => (window as unknown as W).__frames);
const edits = (page: Page) => page.evaluate(() => (window as unknown as W).__edits);
const events = (page: Page) => page.evaluate(() => (window as unknown as W).__events);
const rect = async (page: Page, sel: string): Promise<Box> => {
    const b = (await page.locator(sel).boundingBox())!;
    return { left: b.x, right: b.x + b.width, top: b.y, bottom: b.y + b.height };
};
const mid = (b: Box) => ({ x: (b.left + b.right) / 2, y: (b.top + b.bottom) / 2 });

for (const [width, cell] of [
    [360, "fourier f-w14v-au2 L2-15"],
    [390, "fourier f-w14v-au2 L2-15"],
    [430, "fourier f-w14v-au2 L2-15"],
    [1440, "fourier f-w14-control-row G-h"],
] as const) {
    for (const anchor of ["right", "left"] as const) {
        test.describe(`10.1.3 · ${width} · ${anchor}-anchored (${cell})`, () => {
            test.use({ viewport: { width, height: width > 1000 ? 900 : 844 } });

            // fourier's gesture: Playwright's click on the collapsed dock's persistent
            // "Edit contour". The press focuses the seat, which expands the dock between
            // pointerdown and pointerup; the click must reach the seat it was aimed at.
            // A Chromium witness only: WebKit does not focus a button on press, so there
            // the dock expands after the click and this cell is GREEN on 10.1.2 too. The
            // two cells below witness WebKit.
            test("O-110 · a click on the anchored persistent seat of a collapsed dock reaches it", async ({
                page,
            }) => {
                await open(page, anchor);
                await listen(page);
                await page.locator(EDIT).click();
                await page.waitForTimeout(900);
                const seen = await events(page);
                expect(
                    seen,
                    "pointerdown, pointerup and click all on the seat",
                ).toEqual([
                    ["pointerdown", "edit"],
                    ["pointerup", "edit"],
                    ["click", "edit"],
                ]);
                expect(await edits(page), "the seat's own click handler ran once").toBe(
                    1,
                );
            });

            // The hover that expands the dock, read per frame: the first morph frame paints
            // the collapsed box, the anchored edge never moves, the seat never leaves the
            // point it rested at (a pointer there stays on it), and no frame widens the
            // document. The hover is on the summary: from 11.1.4 a rest on the seat
            // leaves the folded dock folded.
            test("O-110 · the expand grows from the anchored edge from its first frame; the seat stays under the pointer", async ({
                page,
            }) => {
                await open(page, anchor);
                const rest = await rect(page, PLATE);
                const seat = await rect(page, EDIT);
                const x = (seat.left + seat.right) / 2;
                const y = (seat.top + seat.bottom) / 2;
                const s = mid(await rect(page, SUMMARY));
                await record(page, 1100);
                await page.mouse.move(s.x, s.y);
                await page.waitForTimeout(1200);
                const all = await frames(page);
                const morph = all.filter((f) => f.morphing);
                expect(morph.length, "the hover armed a morph").toBeGreaterThan(3);
                expect(all.at(-1)!.morphing, "the morph settled").toBe(false);

                const first = morph[0];
                expect(
                    first.dock.left,
                    "first frame: the collapsed box's left edge",
                ).toBeCloseTo(rest.left, 0);
                expect(
                    first.dock.right,
                    "first frame: the collapsed box's right edge",
                ).toBeCloseTo(rest.right, 0);
                const edge = (b: Box) => (anchor === "right" ? b.right : b.left);
                const drift = Math.max(
                    ...morph.map((f) => Math.abs(edge(f.dock) - edge(rest))),
                );
                expect(drift, "the anchored edge holds through the morph").toBeLessThan(
                    0.5,
                );
                const off = morph.filter(
                    (f) =>
                        x < f.edit.left ||
                        x > f.edit.right ||
                        y < f.edit.top ||
                        y > f.edit.bottom,
                );
                expect(off.length, "frames whose seat is not under the pointer").toBe(
                    0,
                );
                expect(
                    Math.max(...all.map((f) => f.scrollWidth)),
                    "no frame widens the document",
                ).toBeLessThanOrEqual(width);
                expect(
                    Math.max(...all.map((f) => f.dock.right)),
                    "no frame exceeds the viewport",
                ).toBeLessThanOrEqual(width);
                expect(
                    Math.min(...all.map((f) => f.dock.left)),
                    "no frame exceeds the viewport",
                ).toBeGreaterThanOrEqual(0);
            });

            // fourier's probe (frames.mjs): hover, and press once the morph is in flight. The
            // seat only moved (if at all) by the dock's own morph, so the guard keeps the
            // click (ask 2). The hover is on the summary (from 11.1.4 a rest on the seat
            // opens nothing), and the pointer reaches the seat once the morph is in flight.
            test("O-110 · a press on the anchored persistent seat mid-expand is kept", async ({
                page,
            }) => {
                await open(page, anchor);
                await listen(page);
                const seat = await rect(page, EDIT);
                const s = mid(await rect(page, SUMMARY));
                await page.mouse.move(s.x, s.y);
                await page.waitForFunction(() =>
                    document
                        .querySelector(".glass-dock")!
                        .hasAttribute("data-morphing"),
                );
                await page.mouse.move(
                    (seat.left + seat.right) / 2,
                    (seat.top + seat.bottom) / 2,
                );
                await page.mouse.down();
                await page.mouse.up();
                await page.waitForTimeout(900);
                expect(await events(page)).toEqual([
                    ["pointerdown", "edit"],
                    ["pointerup", "edit"],
                    ["click", "edit"],
                ]);
                expect(await edits(page)).toBe(1);
            });
        });
    }
}

// 11.1.4 (the owner, 2026-12-02): a folded dock stays folded while the pointer rests on
// its persistent end, and the seat there acts on the first click; a hover on the folded
// face opens it after the wait. This reverses 10.1.3 on purpose: there a rest on the
// anchored seat opened the dock and held the seat under the pointer (the O-110 cells
// above opened it that way), and on a dock whose open carries the persistent end away,
// the open moved the seat from under the pointer before the click. RED on 11.1.3 (the
// rest opens the dock), GREEN from 11.1.4.
for (const [anchor, width] of [
    ["right", 390],
    ["right", 1440],
    ["left", 390],
    ["bottom", 390],
] as const) {
    test.describe(`11.1.4 · ${width} · ${anchor}-anchored, a rest on the persistent seat`, () => {
        test.use({ viewport: { width, height: width > 1000 ? 900 : 844 } });
        test("11.1.4 · a pointer resting on the folded dock's persistent seat leaves it folded and the first click acts; the summary opens it", async ({
            page,
        }) => {
            await open(page, anchor);
            await listen(page);
            const dock = page.locator(".glass-dock");
            const seat = mid(await rect(page, EDIT));
            await record(page, 1000);
            await page.mouse.move(seat.x, seat.y);
            await page.waitForTimeout(1100);
            expect(
                (await frames(page)).filter((f) => f.morphing).length,
                "frames of a morph under the pointer resting on the seat",
            ).toBe(0);
            await expect(dock, "folded under the resting pointer").toHaveClass(/collapsed/);
            await page.mouse.down();
            await page.mouse.up();
            await page.waitForTimeout(400);
            expect(await events(page), "pointerdown, pointerup and click all on the seat").toEqual([
                ["pointerdown", "edit"],
                ["pointerup", "edit"],
                ["click", "edit"],
            ]);
            expect(await edits(page), "the seat's own click handler ran once").toBe(1);
            await expect(dock, "the click leaves the dock folded").toHaveClass(/collapsed/);
            const s = mid(await rect(page, SUMMARY));
            await page.mouse.move(s.x, s.y);
            await page.waitForTimeout(1300);
            await expect(dock, "a hover on the summary opens it").toHaveClass(/expanded/);
        });
    });
}

// ── critique-1 (round 1) ─────────────────────────────────────────────────────────────

const anchoredEdge = (anchor: Anchor) => (b: Box) =>
    anchor === "right" ? b.right : anchor === "left" ? b.left : anchor === "top" ? b.top : b.bottom;
const sides = ["left", "right", "top", "bottom"] as const;
const boxDistance = (a: Box, b: Box) => Math.max(...sides.map((k) => Math.abs(a[k] - b[k])));

// D-1 (ask 2): a persistent seat on the OPEN side, the side the expand grows toward.
// The expand has to move it; the press that began on it must still reach it. In
// Chromium the press focuses the seat and the focus expands the dock before pointerup
// (pointer), or before the gesture's click is hit-tested (touch): RED on 10.1.2 and on
// the first 10.1.3 cure, GREEN on 10.1.1. WebKit does not focus on press, so it is
// GREEN on every tree.
//
// O-194 (the owner, 2026-11-09): a press on a persistent seat is that seat's own act and
// never expands the dock. These cells asserted that the press expanded it; from 11.1.0
// they assert that it does not, and every other assertion stands.
for (const [anchor, width] of [
    ["right", 390],
    ["right", 1440],
    ["left", 390],
    ["bottom", 390],
] as const) {
    test.describe(`10.1.3 · ${width} · ${anchor}-anchored, open-side seat`, () => {
        test.use({ viewport: { width, height: width > 1000 ? 900 : 844 } });
        test("D-1 · a click on the open-side persistent seat of a collapsed dock reaches it and does not expand it", async ({
            page,
        }) => {
            await open(page, anchor, "open");
            await listen(page);
            await page.locator(EDIT).click();
            await page.waitForTimeout(900);
            expect(await events(page), "pointerdown, pointerup and click all on the seat").toEqual([
                ["pointerdown", "edit"],
                ["pointerup", "edit"],
                ["click", "edit"],
            ]);
            expect(await edits(page), "the seat's own click handler ran once").toBe(1);
            await expect(
                page.locator(".glass-dock"),
                "the press does not expand the dock (O-194)",
            ).not.toHaveClass(/expanded/);
        });
    });
}

for (const width of [360, 390, 430]) {
    test.describe(`10.1.3 · ${width} · touch · right-anchored, open-side seat`, () => {
        test.use({ viewport: { width, height: 844 }, hasTouch: true });
        test("D-1 · a tap on the open-side persistent seat of a collapsed dock reaches it", async ({
            page,
        }) => {
            await open(page, "right", "open");
            await listen(page);
            const { x, y } = mid(await rect(page, EDIT));
            await page.touchscreen.tap(x, y);
            await page.waitForTimeout(900);
            const seen = await events(page);
            expect(seen.filter(([type]) => type === "click"), "the tap's click is on the seat").toEqual([
                ["click", "edit"],
            ]);
            expect(await edits(page), "the seat's own click handler ran once").toBe(1);
        });
    });
}

// D-2: the collapse, read per frame. The anchored edge holds, the box does not snap at
// settle, and the persistent seat never paints outside the shrinking plate. RED on
// 10.1.1, 10.1.2 and the first 10.1.3 cure (the collapse shrank toward the reserved
// box's centre). The settle is read on every frame after the morph (critique-4 D-2):
// a vertical dock (bottom, top) re-eased its `scale` from a third of its height when
// `[data-morphing]` cleared, on 10.1.2 and on every 10.1.3 round before round 4.
for (const anchor of ["right", "left", "bottom", "top"] as const) {
    test.describe(`10.1.3 · 390 · ${anchor}-anchored collapse`, () => {
        test.use({ viewport: { width: 390, height: 844 } });
        test("D-2 · the collapse shrinks toward the anchored edge and settles without a snap", async ({
            page,
        }) => {
            await open(page, anchor);
            const { x, y } = mid(await rect(page, SUMMARY));
            await page.mouse.move(x, y);
            await page.waitForTimeout(1300);
            await expect(page.locator(".glass-dock")).toHaveClass(/expanded/);
            await expect(page.locator(".glass-dock")).not.toHaveAttribute("data-morphing");
            const expanded = await rect(page, PLATE);
            await record(page, 1600);
            // The click-away: a press outside the dock collapses it at once.
            await page.mouse.move(4, 700);
            await page.mouse.down();
            await page.mouse.up();
            await page.waitForTimeout(1700);
            const all = await frames(page);
            const settled = await rect(page, PLATE);
            const morph = all.filter((f) => f.morphing);
            expect(morph.length, "the click-away armed a morph").toBeGreaterThan(3);
            expect(all.at(-1)!.morphing, "the morph settled").toBe(false);
            const edge = anchoredEdge(anchor);
            expect(
                Math.max(...morph.map((f) => Math.abs(edge(f.dock) - edge(expanded)))),
                "the anchored edge holds through the collapse",
            ).toBeLessThan(0.5);
            expect(
                boxDistance(morph.at(-1)!.dock, settled),
                "the last morph frame is the settled box",
            ).toBeLessThan(1);
            const outside = morph.filter(
                (f) =>
                    f.edit.left < f.dock.left - 1 ||
                    f.edit.right > f.dock.right + 1 ||
                    f.edit.top < f.dock.top - 1 ||
                    f.edit.bottom > f.dock.bottom + 1,
            );
            expect(outside.length, "frames whose seat paints outside the plate").toBe(0);
            let last = all.length - 1;
            while (last >= 0 && !all[last].morphing) last -= 1;
            const settling = all.slice(last + 1);
            expect(settling.length, "frames read after the morph settled").toBeGreaterThan(10);
            expect(
                Math.max(...settling.map((f) => boxDistance(f.dock, settled))),
                "every frame after the morph paints the settled box (no snap)",
            ).toBeLessThan(1);
        });
    });
}

// D-1 (critique-3): a collapse that reverses an expand mid-morph. The public `collapse()`
// lands 120 ms into a hover expand; the reversal starts scaled. From then on the entering
// summary glyph paints inside the plate on every frame and settles without a jump. RED on
// 10.1.2 and on the round-2 branch for the right- and bottom-anchored docks (the summary
// laid out at the reserved box's start, outside the plate, and jumped ~245 px at settle);
// the left-anchored dock held there already, since its reserved start is the rest.
for (const anchor of ["right", "left", "bottom"] as const) {
    test.describe(`10.1.3 · 390 · ${anchor}-anchored reversal`, () => {
        test.use({ viewport: { width: 390, height: 844 } });
        test("D-1 (critique-3) · a collapse() mid-expand keeps the summary glyph inside the plate", async ({
            page,
        }) => {
            await open(page, anchor);
            await page.evaluate(() => {
                const w = window as unknown as {
                    __dock: { collapse: () => void };
                    __collapsedAt?: number;
                };
                const dock = document.querySelector(".glass-dock")!;
                const seen = new MutationObserver(() => {
                    if (!dock.hasAttribute("data-morphing")) return;
                    seen.disconnect();
                    setTimeout(() => {
                        w.__collapsedAt = performance.now();
                        w.__dock.collapse();
                    }, 120);
                });
                seen.observe(dock, { attributes: true, attributeFilter: ["data-morphing"] });
            });
            await record(page, 2200);
            const { x, y } = mid(await rect(page, '[data-witness="summary"]'));
            await page.mouse.move(x, y);
            await page.waitForTimeout(400);
            // The pointer leaves, so nothing re-expands the dock once it has collapsed.
            await page.mouse.move(4, 700);
            await page.waitForTimeout(2000);
            await expect(page.locator(".glass-dock")).toHaveClass(/collapsed/);
            const all = await frames(page);
            const settled = await rect(page, '[data-witness="summary"]');
            const after = all.filter((f) => f.collapsed && f.morphing);
            expect(after.length, "the reversal morphed").toBeGreaterThan(3);
            expect(all.at(-1)!.morphing, "the morph settled").toBe(false);
            const outside = after.filter(
                (f) =>
                    f.summary.left < f.dock.left - 1 ||
                    f.summary.right > f.dock.right + 1 ||
                    f.summary.top < f.dock.top - 1 ||
                    f.summary.bottom > f.dock.bottom + 1,
            );
            // W-I.8 RU-110: a failing frame is kept with its numbers, the witness of its fault.
            test.info().annotations.push({
                type: "outside",
                description: JSON.stringify(outside.map((f) => ({ frame: after.indexOf(f), of: after.length, summary: f.summary, dock: f.dock }))),
            });
            expect(outside.length, "frames whose summary glyph paints outside the plate").toBe(0);
            expect(
                boxDistance(after.at(-1)!.summary, settled),
                "the summary glyph's last morph frame is its rest",
            ).toBeLessThan(1);
        });
    });
}

// D-3: under `prefers-reduced-motion: reduce` nothing travels on the dock spring. Restated by the
// dock redesign (RU-276, RU-278): the root's box lands in its new size at once, and the glass
// eases to it over the reduced clock while the faces fade, so the plate's frames between the
// two rests all fall within 150 ms and one frame of its first move. `reducedMotion` is a
// context option, not a test option: `test.use({ reducedMotion })` is ignored without a word
// and the page reads no-preference, which is how critique-1 saw a 530 ms morph.
test.describe("10.1.3 · 390 · reduced motion", () => {
    test.use({ viewport: { width: 390, height: 844 }, contextOptions: { reducedMotion: "reduce" } });
    test("D-3 · under reduced motion the expand's box lands at once and its glass eases on the reduced clock", async ({ page }) => {
        await open(page, "right");
        expect(
            await page.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches),
            "the page reads reduce",
        ).toBe(true);
        const rest = await rect(page, PLATE);
        const restRoot = await rect(page, ".glass-dock");
        const { x, y } = mid(await rect(page, SUMMARY));
        await record(page, 900);
        await page.mouse.move(x, y);
        await page.waitForTimeout(1000);
        const all = await frames(page);
        const settled = await rect(page, PLATE);
        const settledRoot = await rect(page, ".glass-dock");
        expect(boxDistance(rest, settled), "the hover expanded the dock").toBeGreaterThan(10);
        const rootBetween = all.filter(
            (f) => boxDistance(f.root, restRoot) > 0.5 && boxDistance(f.root, settledRoot) > 0.5,
        );
        expect(rootBetween.length, "frames whose root box lies between its two rests").toBe(0);
        const gaps = all.slice(1).map((f, i) => f.t - all[i]!.t).sort((a, b) => a - b);
        const frame = gaps[gaps.length >> 1] ?? 17;
        const first = all.findIndex((f) => boxDistance(f.dock, rest) > 0.5);
        const between = all.filter(
            (f) => boxDistance(f.dock, rest) > 0.5 && boxDistance(f.dock, settled) > 0.5,
        );
        const span = between.length ? between.at(-1)!.t - all[first]!.t : 0;
        expect(span, `the glass eases between the rests for ${span.toFixed(1)} ms (frame ${frame.toFixed(1)} ms)`).toBeLessThanOrEqual(150 + frame);
    });
});

// ── critique-2 (round 2) ─────────────────────────────────────────────────────────────

// D-1: a touch gesture need not tap. A vertical swipe across the expanded run, whose
// `touch-action` is `pan-x`, dispatches `pointerdown` and `pointerup` and nothing else:
// no click, no cancel. Escape then collapses the dock without a click anywhere, and a
// keyboard focus or a mouse hover must still expand it. RED on the round-1 cure (the
// touch press held until some later click), GREEN on 10.1.2 and here. From 11.1.2 a run
// whose seats all show takes `touch-action: pan-x pan-y` (run.css), so a vertical swipe
// across it is a pan and ends in a `pointercancel`. This scene's five seats fit at 390,
// so the cell adds four (`?seats=4`): a long run keeps `pan-x` and refuses the swipe.
// The swipe is a CDP touch sequence, so this cell is Chromium's; the next one witnesses
// WebKit. The dock opens by a tap on its summary: a tap on the persistent seat no longer
// expands it (O-194).
for (const after of ["focus", "hover"] as const) {
    test.describe(`10.1.3 · 390 · touch · run swipe, Escape, then ${after}`, () => {
        test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });
        test(`D-1 (critique-2) · after a clickless, cancel-less touch press, a ${after} expands the collapsed dock`, async ({
            page,
            browserName,
        }) => {
            test.skip(browserName !== "chromium", "a CDP touch swipe");
            await open(page, "right", "anchored", "&seats=4");
            const dock = page.locator(".glass-dock");
            const { x, y } = mid(await rect(page, '[data-witness="summary"]'));
            await page.touchscreen.tap(x, y);
            await page.waitForTimeout(1300);
            await expect(dock, "the summary tap expanded the dock").toHaveClass(/expanded/);
            expect(
                await dock.locator(".dock-run.is-active").evaluate((el) => getComputedStyle(el).touchAction),
                "the long run refuses a vertical pan",
            ).toBe("pan-x");
            await listen(page);
            const cdp = await page.context().newCDPSession(page);
            const q = mid(await rect(page, '[data-witness="Equation"]'));
            const at = (dy: number) => [{ x: q.x, y: q.y + dy, id: 1 }];
            await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: at(0) });
            for (let i = 1; i <= 8; i++) {
                await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: at(i * 8) });
                await page.waitForTimeout(16);
            }
            await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
            await page.waitForTimeout(400);
            expect(
                (await events(page)).map(([type]) => type),
                "the swipe dispatched a press with no click",
            ).toEqual(["pointerdown", "pointerup"]);
            await page.locator('[data-witness="Equation"]').focus();
            await page.keyboard.press("Escape");
            await page.waitForTimeout(1300);
            await expect(dock, "Escape collapsed the dock").toHaveClass(/collapsed/);
            if (after === "focus") {
                await page.locator(EDIT).focus();
            } else {
                await page.mouse.move(4, 700);
                const s = mid(await rect(page, '[data-witness="summary"]'));
                await page.mouse.move(s.x, s.y, { steps: 3 });
            }
            await page.waitForTimeout(1000);
            await expect(dock).toHaveClass(/expanded/);
        });
    });
}

// The same state in any engine: a touch `pointerdown` and `pointerup` on the collapsed
// seat with no click (dispatched by script), then a keyboard focus.
test.describe("10.1.3 · 390 · a touch press with no tap, then focus", () => {
    test.use({ viewport: { width: 390, height: 844 } });
    test("D-1 (critique-2) · a focus after a clickless touch press expands the collapsed dock", async ({
        page,
    }) => {
        await open(page, "right");
        await page.evaluate((sel) => {
            const seat = document.querySelector(sel)!;
            const init = { bubbles: true, composed: true, pointerType: "touch", pointerId: 7, isPrimary: true };
            seat.dispatchEvent(new PointerEvent("pointerdown", init));
            seat.dispatchEvent(new PointerEvent("pointerup", init));
        }, EDIT);
        await page.waitForTimeout(200);
        await page.locator(EDIT).focus();
        await page.waitForTimeout(1000);
        await expect(page.locator(".glass-dock")).toHaveClass(/expanded/);
    });
});

// The hover after Escape, in any engine, with no swipe before it. Escape folds the dock
// and hands focus to its folded face, where the reader sees it. The hover then opens the
// dock and the folded face goes inert, so the engine drops that focus to <body>. The drop
// is the dock's own move, not focus leaving the dock: on this touch screen, which has no
// hover to hold it, the dock is still open a second later. The open moves no focus, so in
// no frame does a seat show a ring or open its hint. RED on 11.4.0 in Chromium and WebKit
// (the dock folded 0.4 s after the hover); RED once the open handed focus to a seat,
// which drew its ring and opened its hint beside a pointer resting on another seat.
test.describe("10.1.3 · 390 · touch · Escape, then hover", () => {
    test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });
    test("D-1 (critique-2) · after Escape a hover expands the dock, which stays open and moves no focus", async ({
        page,
    }) => {
        await open(page, "right", "anchored", "&tips=1");
        const dock = page.locator(".glass-dock");
        const s = mid(await rect(page, SUMMARY));
        await page.touchscreen.tap(s.x, s.y);
        await page.waitForTimeout(1300);
        await expect(dock, "the summary tap expanded the dock").toHaveClass(/expanded/);
        await page.locator('[data-witness="Equation"]').focus();
        await page.keyboard.press("Escape");
        await page.waitForTimeout(1300);
        await expect(dock, "Escape collapsed the dock").toHaveClass(/collapsed/);
        await expect(dock.locator(".dock-layer--summary"), "Escape left focus on the folded face").toBeFocused();
        await page.mouse.move(4, 700);
        const h = mid(await rect(page, SUMMARY));
        // Every seat that showed a ring or a hint, in any frame for a second after the hover.
        // The folded face's own ring, Escape's, is no seat's.
        const shown = page.evaluate(
            () =>
                new Promise<string[]>((resolve) => {
                    const seen = new Set<string>();
                    const t0 = performance.now();
                    const tick = () =>
                        requestAnimationFrame(() => {
                            const ring = document.querySelector(".glass-dock :focus-visible:not(.dock-layer--summary)");
                            if (ring) seen.add(`ring ${ring.getAttribute("data-witness") ?? ring.tagName}`);
                            for (const tip of document.querySelectorAll("[data-tip]"))
                                if (tip.getClientRects().length > 0) seen.add(`hint ${tip.getAttribute("data-tip")}`);
                            if (performance.now() - t0 < 1000) tick();
                            else resolve([...seen]);
                        });
                    tick();
                }),
        );
        await page.mouse.move(h.x, h.y, { steps: 3 });
        expect(await shown, "no seat showed a ring or a hint").toEqual([]);
        await expect(dock, "the hover expanded the dock").toHaveClass(/expanded/);
        expect(
            await dock.locator(".dock-run").evaluate((el) => el.contains(document.activeElement)),
            "the open moved no focus into the run",
        ).toBe(false);
    });
});

// ── critique-4 (round 4) ─────────────────────────────────────────────────────────────

// D-1: nothing the dock paints shows outside its plate during a morph. The layers lay
// out where they rest and the plate grows over them from the anchored edge, so on an
// edge-anchored dock the full pane's open-side controls painted on the bare stage:
// ahead of the plate on an expand, behind it on a collapse, and on both legs of a
// reversal. fourier's L2-15 predicate (every visible control inside the dock) applied
// to every frame. Per frame and per witnessed element: its painted opacity (the
// product up to the dock), and its box cut by every ancestor that clips it (computed
// `overflow`), against the plate's box. RED on the round-3 branch (right and bottom:
// "Publish" and "View layers" fully outside at full opacity) and on 10.1.2 (the
// symmetric overhang); GREEN once the box clips to the plate while it morphs. The
// frozen-frame cell below shows the same in paint.
type Spill = { label: string; by: number; opacity: number };

async function recordSpill(page: Page, ms: number): Promise<void> {
    await page.evaluate((ms) => {
        const w = window as unknown as { __spill: { morphing: boolean; spill: Spill[] }[] };
        w.__spill = [];
        const dock = document.querySelector<HTMLElement>(".glass-dock")!;
        const plate = dock.querySelector<HTMLElement>(":scope > .dock-plate")!;
        const seen = [...dock.querySelectorAll<HTMLElement>("[data-witness]")];
        const visible = (el: HTMLElement) => window.__visibleBox(el);
        const opacity = (el: HTMLElement) => {
            let o = 1;
            for (let q: HTMLElement | null = el; q && q !== dock.parentElement; q = q.parentElement) {
                const cs = getComputedStyle(q);
                if (cs.visibility === "hidden") return 0;
                o *= Number(cs.opacity);
            }
            return o;
        };
        const t0 = performance.now();
        const tick = () => {
            const p = plate.getBoundingClientRect();
            const spill: Spill[] = [];
            for (const el of seen) {
                const o = opacity(el);
                if (o <= 0.1) continue;
                const v = visible(el);
                if (v.r - v.l <= 0 || v.b - v.t <= 0) continue;
                const by = Math.max(p.left - v.l, v.r - p.right, p.top - v.t, v.b - p.bottom);
                if (by > 1) spill.push({ label: el.dataset.witness!, by: Math.round(by), opacity: Math.round(o * 100) / 100 });
            }
            w.__spill.push({ morphing: dock.hasAttribute("data-morphing"), spill });
            if (performance.now() - t0 < ms) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    }, ms);
}

const spillFrames = (page: Page) =>
    page.evaluate(
        () => (window as unknown as { __spill: { morphing: boolean; spill: Spill[] }[] }).__spill,
    );

for (const [anchor, width] of [
    ["right", 390],
    ["right", 1440],
    ["left", 390],
    ["bottom", 390],
] as const) {
    test.describe(`10.1.3 · ${width} · ${anchor}-anchored, the plate holds what it paints`, () => {
        test.use({ viewport: { width, height: width > 1000 ? 900 : 844 } });
        test("D-1 (critique-4) · no control paints outside the plate on the expand or the collapse", async ({
            page,
        }) => {
            await open(page, anchor);
            const { x, y } = mid(await rect(page, SUMMARY));
            await recordSpill(page, 1300);
            await page.mouse.move(x, y);
            await page.waitForTimeout(1400);
            await expect(page.locator(".glass-dock")).toHaveClass(/expanded/);
            const expand = (await spillFrames(page)).filter((f) => f.morphing);
            await recordSpill(page, 1300);
            await page.mouse.move(4, 700);
            await page.mouse.down();
            await page.mouse.up();
            await page.waitForTimeout(1400);
            await expect(page.locator(".glass-dock")).toHaveClass(/collapsed/);
            const collapse = (await spillFrames(page)).filter((f) => f.morphing);
            expect(expand.length, "the hover morphed").toBeGreaterThan(3);
            expect(collapse.length, "the click-away morphed").toBeGreaterThan(3);
            expect(
                expand.filter((f) => f.spill.length).map((f) => f.spill),
                "expand frames that paint a control outside the plate",
            ).toEqual([]);
            expect(
                collapse.filter((f) => f.spill.length).map((f) => f.spill),
                "collapse frames that paint a control outside the plate",
            ).toEqual([]);
        });
    });
}

// The double reversal (critique-4 R): a hover expand, `collapse()` 120 ms in, then the
// pointer re-hovers 120 ms into that collapse. Three legs, every frame inside the plate.
for (const anchor of ["right", "bottom"] as const) {
    test.describe(`10.1.3 · 390 · ${anchor}-anchored double reversal, the plate holds what it paints`, () => {
        test.use({ viewport: { width: 390, height: 844 } });
        test("D-1 (critique-4) · no control paints outside the plate through a double reversal", async ({
            page,
        }) => {
            await open(page, anchor);
            await page.evaluate(() => {
                const w = window as unknown as { __dock: { collapse: () => void } };
                const dock = document.querySelector(".glass-dock")!;
                const seen = new MutationObserver(() => {
                    if (!dock.hasAttribute("data-morphing")) return;
                    seen.disconnect();
                    setTimeout(() => w.__dock.collapse(), 120);
                });
                seen.observe(dock, { attributes: true, attributeFilter: ["data-morphing"] });
            });
            const s = mid(await rect(page, '[data-witness="summary"]'));
            await recordSpill(page, 2000);
            await page.mouse.move(s.x, s.y);
            await page.waitForTimeout(240);
            // Off the dock and back: the re-hover lands mid-collapse.
            await page.mouse.move(4, 700);
            await page.mouse.move(s.x, s.y);
            await page.waitForTimeout(1900);
            const morph = (await spillFrames(page)).filter((f) => f.morphing);
            expect(morph.length, "the legs morphed").toBeGreaterThan(10);
            expect(
                morph.filter((f) => f.spill.length).map((f) => f.spill),
                "frames that paint a control outside the plate",
            ).toEqual([]);
        });
    });
}

// The same in paint: the page's rAF is frozen mid-morph (the spring stops on that
// frame) and the stage beside the plate's open side is compared with the same stage at
// rest. Any control there paints ink; a box shadow does not reach the threshold. The
// freeze is set by the plate's travel, not a frame count, so both engines stop on the
// same geometry (WebKit's frames advance further apart): the expand at 40 % of its
// travel, the collapse at 30 %. RED on the round-3 branch ("View layers" and "Publish"
// opaque on the stage on the expand, their ghosts on the collapse), GREEN with the
// plate clip.
async function freezeAt(page: Page, leg: "expand" | "collapse", travel: number): Promise<void> {
    await page.evaluate(
        ({ leg, travel }) => {
            const w = window as unknown as { __frozen?: boolean };
            const dock = document.querySelector<HTMLElement>(".glass-dock")!;
            const plate = dock.querySelector<HTMLElement>(":scope > .dock-plate")!;
            const raf = window.requestAnimationFrame.bind(window);
            const from = plate.getBoundingClientRect().width;
            const seen = new MutationObserver(() => {
                if (!dock.hasAttribute("data-morphing")) return;
                seen.disconnect();
                // The plate's other end: the reserved box on an expand (its layout width,
                // which the morph's scale leaves alone), the collapsed plate on a collapse.
                const to = leg === "expand" ? dock.offsetWidth : Number(dock.dataset.restWidth);
                const tick = () => {
                    const at = plate.getBoundingClientRect().width;
                    if ((at - from) / (to - from) >= travel) {
                        window.requestAnimationFrame = (() => 0) as typeof window.requestAnimationFrame;
                        w.__frozen = true;
                        return;
                    }
                    raf(tick);
                };
                raf(tick);
            });
            seen.observe(dock, { attributes: true, attributeFilter: ["data-morphing"] });
        },
        { leg, travel },
    );
}

/** Pixels whose colour differs between the two images by more than 48 in a channel. */
function inkDelta(pa: PNG, pb: PNG): number {
    let n = 0;
    for (let i = 0; i < pa.data.length; i += 4) {
        const d = Math.max(
            Math.abs(pa.data[i] - pb.data[i]),
            Math.abs(pa.data[i + 1] - pb.data[i + 1]),
            Math.abs(pa.data[i + 2] - pb.data[i + 2]),
        );
        if (d > 48) n += 1;
    }
    return n;
}

for (const [leg, travel] of [
    ["expand", 0.4],
    ["collapse", 0.3],
] as const) {
    test.describe(`10.1.3 · 390 · right-anchored ${leg}, frozen at ${travel * 100} % of its travel`, () => {
        test.use({ viewport: { width: 390, height: 844 } });
        test(`D-1 (critique-4) · the stage beside the plate paints no control mid-${leg}`, async ({
            page,
        }) => {
            await open(page, "right");
            const { x, y } = mid(await rect(page, SUMMARY));
            const stage = await rect(page, '[data-witness="stage"]');
            const rest = await rect(page, ".dock-plate");
            // The stage left of the collapsed plate, over the dock's row, read at rest.
            const strip = {
                x: Math.ceil(stage.left + 2),
                y: Math.floor(rest.top),
                width: Math.floor(rest.left - 4 - (stage.left + 2)),
                height: Math.ceil(rest.bottom - rest.top),
            };
            const base = PNG.sync.read(await page.screenshot({ clip: strip }));
            if (leg === "collapse") {
                await page.mouse.move(x, y);
                await page.waitForTimeout(1400);
                await expect(page.locator(".glass-dock")).toHaveClass(/expanded/);
                await expect(page.locator(".glass-dock")).not.toHaveAttribute("data-morphing");
                await page.evaluate(
                    (w) => (document.querySelector<HTMLElement>(".glass-dock")!.dataset.restWidth = `${w}`),
                    rest.right - rest.left,
                );
            }
            await freezeAt(page, leg, travel);
            if (leg === "expand") {
                await page.mouse.move(x, y);
            } else {
                await page.mouse.move(4, 700);
                await page.evaluate(() =>
                    (window as unknown as { __dock: { collapse: () => void } }).__dock.collapse(),
                );
            }
            await page.waitForFunction(() => (window as unknown as { __frozen?: boolean }).__frozen);
            await page.waitForTimeout(150);
            expect(
                await page.evaluate(() =>
                    document.querySelector(".glass-dock")!.hasAttribute("data-morphing"),
                ),
                "frozen mid-morph",
            ).toBe(true);
            const plate = await rect(page, ".dock-plate");
            // Only the stage the frozen plate does not cover, less a margin for its rim.
            const width = Math.min(strip.width, Math.floor(plate.left - 6 - strip.x));
            expect(width, "the frozen plate leaves stage to read").toBeGreaterThan(30);
            const shot = PNG.sync.read(await page.screenshot({ clip: { ...strip, width } }));
            // The rest strip cut to the same width, in device pixels.
            const ref = new PNG({ width: shot.width, height: shot.height });
            PNG.bitblt(base, ref, 0, 0, shot.width, shot.height, 0, 0);
            expect(inkDelta(shot, ref), "control ink on the stage beside the plate").toBe(0);
        });
    });
}

// ── critique-6 (round 6) ─────────────────────────────────────────────────────────────

// D-1: a mouse press can end with no `pointerup`, `pointercancel` or `click`. In WebKit a
// native drag of a dock link dispatches `pointerdown`, `mousedown`, `dragstart`,
// `dragend`, and a right-click `pointerdown`, `mousedown`, `contextmenu`. The press must
// still end there, or every later hover and keyboard focus waits on it and the collapsed
// dock no longer expands. RED in WebKit on the round-5 branch (the press held until the
// next click); GREEN on 10.1.2 and here. Chromium cancels the pointer at `dragstart` and
// was GREEN on both; its right-click ends at the `pointerup` it still sends.

/** Collapse the dock, park the pointer, then expand it by a keyboard focus or a hover. */
async function expandsAfter(page: Page, after: "focus" | "hover"): Promise<void> {
    const dock = page.locator(".glass-dock");
    await page.evaluate(() =>
        (window as unknown as { __dock: { collapse: () => void } }).__dock.collapse(),
    );
    await page.mouse.move(4, 700);
    await page.waitForTimeout(600);
    await expect(dock, "collapse() collapsed the dock").toHaveClass(/collapsed/);
    if (after === "focus") {
        // A fresh focus-in: focus leaves the dock first.
        await page.locator('[data-witness="outside"]').focus();
        await page.locator(EDIT).focus();
    } else {
        const s = mid(await rect(page, '[data-witness="summary"]'));
        await page.mouse.move(s.x, s.y, { steps: 3 });
    }
    await page.waitForTimeout(900);
    await expect(dock, `the ${after} expands the collapsed dock`).toHaveClass(/expanded/);
}

for (const anchor of ["right", "left"] as const) {
    for (const after of ["focus", "hover"] as const) {
        test.describe(`10.1.3 · 390 · ${anchor}-anchored · drag a dock link out, then ${after}`, () => {
            test.use({ viewport: { width: 390, height: 844 } });
            test(`D-1 (critique-6) · after a press that became a native drag, a ${after} expands the collapsed dock`, async ({
                page,
            }) => {
                await page.goto(
                    `/tests-visual/release-10-1-3/harness.html?scene=edge-anchor&anchor=${anchor}&link=1`,
                );
                await page.waitForFunction(() => (window as unknown as W).__ready);
                await page.mouse.move(4, 700);
                await page.waitForTimeout(300);
                const l = mid(await rect(page, '[data-witness="Link"]'));
                await page.mouse.move(l.x, l.y);
                await page.mouse.down();
                await page.mouse.move(l.x + (anchor === "right" ? -20 : 20), l.y + 10, { steps: 4 });
                await page.mouse.move(195, 600, { steps: 8 });
                await page.mouse.up();
                await page.waitForTimeout(400);
                await expandsAfter(page, after);
            });
        });
    }
}

// After a right-click, a keyboard focus expands the collapsed dock.
test.describe("10.1.3 · 390 · right-anchored · right-click a collapsed seat, then focus", () => {
    test.use({ viewport: { width: 390, height: 844 } });
    test("D-1 (critique-6) · after a right-click, a focus expands the collapsed dock", async ({
        page,
    }) => {
        await open(page, "right");
        const e = mid(await rect(page, EDIT));
        await page.mouse.move(e.x, e.y);
        await page.mouse.down({ button: "right" });
        await page.mouse.up({ button: "right" });
        await page.keyboard.press("Escape");
        await page.waitForTimeout(300);
        await expandsAfter(page, "focus");
    });
});

// The hover arm. Once WebKit 2287's context menu takes the release, Playwright's later
// mouse moves never reach the page: a right-click outside the dock, then a hover over
// it, expands nothing on 10.1.2 or here. (10.1.2 passed a move-away-and-back version of
// this cell only because its morph slid the seat out from under the pointer, which had
// not moved, and back: the spurious leave and enter that O-110 cures.) So the hover
// lands during the gesture. The pointer enters the collapsed seat and right-clicks it
// inside the hover-intent dwell, and the dwell completes after the press began. The
// press ends at `contextmenu`. While the press stayed held, the expand waited on it
// forever. O-194 (the owner, 2026-11-09): a press on a persistent seat, a right-click
// included, is the seat's own act and never expands the dock, so from 11.1.0 the dwell
// it lands in expands nothing and the dock reads collapsed. From 11.1.4 a pointer
// resting on the persistent seat starts no dwell (the 11.1.4 cell above), so the
// right-click lands with none running, and the dock reads collapsed as before.
test.describe("10.1.3 · 390 · right-anchored · hover-intent dwell across a right-click", () => {
    test.use({ viewport: { width: 390, height: 844 } });
    test("D-1 (critique-6) · a hover dwell across a right-click on the persistent seat leaves the dock collapsed", async ({
        page,
    }) => {
        await open(page, "right");
        await page.evaluate(() => {
            const w = window as unknown as { __atMenu?: string };
            window.addEventListener(
                "contextmenu",
                () => (w.__atMenu = document.querySelector(".glass-dock")!.className),
                { capture: true, once: true },
            );
        });
        const e = mid(await rect(page, EDIT));
        await page.mouse.move(e.x, e.y);
        await page.mouse.down({ button: "right" });
        await page.mouse.up({ button: "right" });
        expect(
            await page.evaluate(() => (window as unknown as { __atMenu?: string }).__atMenu),
            "the dock was collapsed at the contextmenu",
        ).toMatch(/collapsed/);
        await page.waitForTimeout(900);
        await expect(
            page.locator(".glass-dock"),
            "the press on the persistent seat does not expand the dock (O-194)",
        ).not.toHaveClass(/expanded/);
    });
});

// The same state in any engine: a mouse `pointerdown` on a collapsed seat whose release
// the dock never sees, then a `pointerdown` outside the dock. That second press supersedes
// the first, whatever its pointer type, and a keyboard focus then expands the dock. RED
// on the round-5 branch in both engines (only a touch press lapsed there).
test.describe("10.1.3 · 390 · a mouse press with no release, a press outside, then focus", () => {
    test.use({ viewport: { width: 390, height: 844 } });
    test("D-1 (critique-6) · a press outside the dock supersedes an unreleased mouse press", async ({
        page,
    }) => {
        await open(page, "right");
        await page.evaluate((sel) => {
            const init = { bubbles: true, composed: true, pointerType: "mouse", pointerId: 1, isPrimary: true };
            document.querySelector(sel)!.dispatchEvent(new PointerEvent("pointerdown", init));
            document
                .querySelector('[data-witness="outside"]')!
                .dispatchEvent(new PointerEvent("pointerdown", init));
        }, EDIT);
        await page.waitForTimeout(200);
        await page.locator(EDIT).focus();
        await page.waitForTimeout(1000);
        await expect(page.locator(".glass-dock")).toHaveClass(/expanded/);
    });
});

// ── critique-7 (round 7) ─────────────────────────────────────────────────────────────

// D-1 (critique-7): under an ancestor CSS `zoom` (here 1.25 on the stage), each pane
// paints the box it holds through the morph. The leaving summary of an expand holds its
// rest from the first frame and fades there; the entering summary of a collapse arrives
// at its rest without a jump. The glyph is read on every frame with its painted opacity
// (the product over its ancestors up to the dock), and only where it is visible. RED on
// the round-6 branch in WebKit 2287 (the pane shift, a `px` length, landed off its box
// under `zoom`: a 61 px first-frame jump on the expand, 62 px on the collapse) and GREEN
// in Chromium there; GREEN in both after the cure.
type Glyph = { morphing: boolean; left: number; top: number; opacity: number };
for (const anchor of ["right", "left", "bottom"] as const) {
    test.describe(`10.1.3 · 390 · ${anchor}-anchored · ancestor zoom 1.25`, () => {
        test.use({ viewport: { width: 390, height: 844 } });
        test("D-1 (critique-7) · the summary glyph holds its box through the expand and the collapse", async ({
            page,
        }) => {
            await open(page, anchor, "anchored", "&zoom=1.25");
            const glyph = () =>
                page.evaluate(() => {
                    const w = window as unknown as { __glyph: Glyph[] };
                    w.__glyph = [];
                    const dock = document.querySelector(".glass-dock")!;
                    const summary = document.querySelector('[data-witness="summary"]')!;
                    const opacity = () => {
                        let o = 1;
                        for (let el: Element | null = summary; el && el !== dock; el = el.parentElement)
                            o *= Number(getComputedStyle(el).opacity);
                        return o;
                    };
                    const t0 = performance.now();
                    const tick = () => {
                        const r = summary.getBoundingClientRect();
                        w.__glyph.push({
                            morphing: dock.hasAttribute("data-morphing"),
                            left: r.left,
                            top: r.top,
                            opacity: opacity(),
                        });
                        if (performance.now() - t0 < 1600) requestAnimationFrame(tick);
                    };
                    requestAnimationFrame(tick);
                });
            const read = () =>
                page.evaluate(() => (window as unknown as { __glyph: Glyph[] }).__glyph);
            const axis = (g: Glyph) => (anchor === "bottom" ? g.top : g.left);
            const jump = (all: Glyph[]) => {
                let most = 0;
                for (let i = 1; i < all.length; i += 1) {
                    if (Math.min(all[i].opacity, all[i - 1].opacity) <= 0.05) continue;
                    most = Math.max(most, Math.abs(axis(all[i]) - axis(all[i - 1])));
                }
                return most;
            };
            const rest = await rect(page, '[data-witness="summary"]');
            const restAt = anchor === "bottom" ? rest.top : rest.left;

            // The expand: hover the summary.
            await glyph();
            const { x, y } = mid(await rect(page, SUMMARY));
            await page.mouse.move(x, y);
            await page.waitForTimeout(1700);
            await expect(page.locator(".glass-dock")).toHaveClass(/expanded/);
            const expand = await read();
            const firstMorph = expand.find((g) => g.morphing);
            expect(firstMorph, "the expand morphed").toBeDefined();
            expect(
                Math.abs(axis(firstMorph!) - restAt),
                "the leaving summary paints its rest on the first morph frame",
            ).toBeLessThan(1);
            expect(jump(expand), "the leaving summary's largest visible frame step").toBeLessThan(2);

            // The collapse: the public `collapse()`, with the pointer off the dock.
            await glyph();
            await page.mouse.move(4, 700);
            await page.evaluate(() =>
                (window as unknown as { __dock: { collapse: () => void } }).__dock.collapse(),
            );
            await page.waitForTimeout(1700);
            await expect(page.locator(".glass-dock")).toHaveClass(/collapsed/);
            const collapse = await read();
            const morph = collapse.filter((g) => g.morphing);
            expect(morph.length, "the collapse morphed").toBeGreaterThan(3);
            expect(collapse.at(-1)!.morphing, "the morph settled").toBe(false);
            expect(jump(collapse), "the entering summary's largest visible frame step").toBeLessThan(3);
            expect(
                Math.abs(axis(morph.at(-1)!) - restAt),
                "the entering summary's last morph frame is its rest",
            ).toBeLessThan(1);
        });
    });
}
