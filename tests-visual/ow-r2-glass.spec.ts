// U/OW-R2 (glass repair seat) — the three rows the 2026-11-11 judge filed against glass,
// read per painted frame in Chromium on the b7-shape harness. Run:
//   GLASS_UI_DEMO_PORT=7871 guarded -- npx playwright test -c tests-visual/gs.config.ts --workers=1 ow-r2-glass
//
//   RG-F1  the pager neck on a neighbour hop is never wider than pitch + D (was 301 px on
//          a 28 px pitch: the worm read `.75rem` as 0.75 px).
//   RG-F2  a start-anchored rail: on close the top edge and the crest hold and the bottom
//          edge travels, the disc is the last frame; on open the crest holds from frame 0
//          and the foot never paints outside the plate.
//   RG-M-01 a vertical wheel over a horizontal run scrolls the document.
import { expect, test, type Page } from "@playwright/test";

async function open(page: Page, scene: string): Promise<void> {
    await page.goto(`/tests-visual/b7-shape/harness.html?scene=${scene}&theme=dark`);
    await page.waitForFunction(() => (window as unknown as { __ready?: boolean }).__ready);
    await page.waitForTimeout(400);
}

type Box = [number, number, number, number];
type RailFrame = { morphing: boolean; root: Box; crest: Box; foot: Box | null };

/** One record per rAF for `ms` after `act` runs. */
async function railFrames(page: Page, act: "__expand" | "__collapse", ms: number): Promise<RailFrame[]> {
    return page.evaluate(
        ({ act, ms }) =>
            new Promise<RailFrame[]>((resolve) => {
                const w = window as unknown as Record<string, () => void>;
                const q = (s: string) => document.querySelector<HTMLElement>(`[data-witness="${s}"]`);
                const box = (e: HTMLElement | null): Box | null => {
                    if (!e || !e.getClientRects().length) return null;
                    const r = e.getBoundingClientRect();
                    return [r.left, r.top, r.width, r.height];
                };
                const out: RailFrame[] = [];
                const t0 = performance.now();
                const tick = () => {
                    const root = q("rail")!;
                    out.push({
                        morphing: root.hasAttribute("data-morphing"),
                        root: box(root)!,
                        crest: box(q("crest"))!,
                        foot: box(q("foot")),
                    });
                    if (performance.now() - t0 < ms) requestAnimationFrame(tick);
                    else resolve(out);
                };
                w[act]!();
                requestAnimationFrame(tick);
            }),
        { act, ms },
    );
}

test.describe("RG-F2 — the start-anchored rail morph", () => {
    test("close: the top edge and crest hold, the bottom edge travels, the disc is last", async ({ page }) => {
        await open(page, "rg-rail");
        await page.evaluate(() => (window as unknown as Record<string, () => void>).__expand());
        await page.waitForTimeout(900);
        const rest = await page.evaluate(() => {
            const r = document.querySelector('[data-witness="rail"]')!.getBoundingClientRect();
            return [r.left, r.top, r.width, r.height];
        });
        const frames = await railFrames(page, "__collapse", 900);
        const moving = frames.filter((f) => f.morphing);
        expect(moving.length, "the close is a morph").toBeGreaterThan(6);
        for (const f of frames) {
            expect(Math.abs(f.root[1] - rest[1]), `root top ${f.root[1]}`).toBeLessThan(1.5);
            // the crest stays at the top of the plate (within the open rail's padding)
            expect(f.crest[1] - f.root[1], `crest offset ${f.crest[1]}`).toBeLessThan(20);
            expect(f.crest[1]).toBeGreaterThanOrEqual(f.root[1] - 1.5);
        }
        // the bottom edge travels up, never down
        const bottoms = moving.map((f) => f.root[1] + f.root[3]);
        for (let i = 1; i < bottoms.length; i++) expect(bottoms[i]!).toBeLessThanOrEqual(bottoms[i - 1]! + 1);
        // the last morph frame is the disc, where the settled disc is
        const last = moving.at(-1)!;
        const settled = frames.at(-1)!;
        expect(settled.morphing).toBe(false);
        expect(Math.abs(last.root[3] - settled.root[3])).toBeLessThan(2);
        expect(Math.abs(last.root[1] - settled.root[1])).toBeLessThan(1.5);
    });

    test("open: the crest holds from frame 0 and the foot stays inside the plate", async ({ page }) => {
        await open(page, "rg-rail");
        const disc = await page.evaluate(() => {
            const r = document.querySelector('[data-witness="crest"]')!.getBoundingClientRect();
            return [r.left, r.top];
        });
        const frames = await railFrames(page, "__expand", 900);
        const moving = frames.filter((f) => f.morphing);
        expect(moving.length, "the open is a morph").toBeGreaterThan(6);
        // frame 0 of the morph: the crest is where the disc's crest was
        expect(Math.abs(moving[0]!.crest[1] - disc[1]!)).toBeLessThan(2);
        for (const f of moving) {
            expect(f.crest[1], "crest never above the plate").toBeGreaterThanOrEqual(f.root[1] - 1.5);
            if (f.foot) {
                expect(f.foot[0], "foot never left of the plate").toBeGreaterThanOrEqual(f.root[0] - 1.5);
                expect(f.foot[1], "foot never above the plate").toBeGreaterThanOrEqual(f.root[1] - 1.5);
            }
        }
    });
});

test("RG-M-01 — a vertical wheel over a horizontal run scrolls the document", async ({ page }) => {
    await open(page, "rg-wheel");
    const run = page.locator('[data-witness="dock"] .dock-run');
    const info = await run.evaluate((e) => {
        const cs = getComputedStyle(e);
        return { overflow: e.scrollWidth > e.clientWidth, x: cs.overscrollBehaviorX, y: cs.overscrollBehaviorY };
    });
    expect(info.overflow, "the run is a real scroller").toBe(true);
    await run.scrollIntoViewIfNeeded();
    const box = (await run.boundingBox())!;
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    const y0 = await page.evaluate(() => scrollY);
    for (let i = 0; i < 3; i++) {
        await page.mouse.wheel(0, 100);
        await page.waitForTimeout(80);
    }
    await page.waitForTimeout(250);
    const y1 = await page.evaluate(() => scrollY);
    expect(y1 - y0, "the page moved under the dock").toBeGreaterThan(150);
    // contained on its own axis only
    expect(info).toMatchObject({ x: "contain", y: "auto" });
});

test("RG-F1 — a neighbour hop paints a neck no wider than pitch + D", async ({ page }) => {
    await open(page, "rg-worm");
    const geo = await page.evaluate(() => {
        const dots = [...document.querySelectorAll<HTMLElement>('[data-witness="pager"] .goo-dot')];
        const body = document.querySelector<HTMLElement>('[data-witness="pager"] .goo-body')!;
        const a = dots[0]!.getBoundingClientRect();
        const b = dots[1]!.getBoundingClientRect();
        return { pitch: b.left - a.left, dot: body.offsetWidth, token: getComputedStyle(body).getPropertyValue("--pager-dot-size").trim() };
    });
    expect(geo.dot).toBeGreaterThan(4);
    for (const to of [1, 2, 1, 0]) {
        const widths = await page.evaluate(
            (to) =>
                new Promise<number[]>((resolve) => {
                    const neck = document.querySelector<HTMLElement>('[data-witness="pager"] .goo-neck')!;
                    const out: number[] = [];
                    const t0 = performance.now();
                    const tick = () => {
                        if (getComputedStyle(neck).opacity !== "0") out.push(neck.getBoundingClientRect().width);
                        if (performance.now() - t0 < 700) requestAnimationFrame(tick);
                        else resolve(out);
                    };
                    (window as unknown as Record<string, (i: number) => void>).__go(to);
                    requestAnimationFrame(tick);
                }),
            to,
        );
        expect(widths.length, `the neck bridged the hop to ${to}`).toBeGreaterThan(0);
        expect(Math.max(...widths), `token ${geo.token}`).toBeLessThanOrEqual(geo.pitch + geo.dot + 0.5);
    }
});
