// An ExpandableContainer's fullscreen chrome sits inside its panel, laid out above the
// content, and comes and goes with it. Two pages:
//
// - glass's own collapse button over a figure with a raised tool in its corner (a figure's
//   open dock at z-index 1): the button is inside `[data-part="panel"]`, it takes its own
//   press at its centre, and that press collapses the container;
// - a head row a site puts in `#fullscreen-chrome`, in flow, above a figure that fills the
//   panel: the head row is inside the panel at its own height, and the figure's foot is at
//   the viewport's foot;
// - glass's own button over content sized by itself (an image, two paragraphs with 24 px
//   margins): with no head row the panel stays a block, so the image keeps its own size and
//   the paragraphs stand 24 px apart, as on 11.3.0.
//
// Through each expand and collapse every frame reads the chrome's opacity and the panel's
// (each with its ancestors'): the chrome is never more opaque than the panel, so it neither
// stands at full strength before the panel nor goes in one frame after it. Light and dark,
// at 1440 and 390, with and without Reduce Motion, in the engine `GLASS_BROWSER` names.

import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { Browser, Page } from "playwright";
import { CELLS, buildPage, cellName, launch, openCell, press, record, type Built } from "./harness";

let browser: Browser;
let built: Built;
const readings: Record<string, unknown> = {};

beforeAll(async () => {
    built = await buildPage();
    browser = await launch();
}, 180_000);

afterAll(async () => {
    await record("chrome-in-panel", readings);
    await browser?.close();
});

const PANEL = '.expandable-container[data-state="expanded"] > [data-part="panel"]';

/** Reads, every frame for `ms`, the effective opacity of the chrome (by selector) and of the
 *  panel; null where either is not shown. */
const sampleOpacity = (page: Page, chrome: string, ms: number) =>
    page.evaluate(
        ([sel, panel, max]) =>
            new Promise<{ t: number; chrome: number | null; panel: number | null }[]>((done) => {
                const out: { t: number; chrome: number | null; panel: number | null }[] = [];
                const t0 = performance.now();
                const eff = (el: Element | null) => {
                    if (!el || !(el as HTMLElement).getClientRects().length) return null;
                    let o = 1;
                    for (let n: Element | null = el; n; n = n.parentElement) o *= Number(getComputedStyle(n).opacity);
                    return Number(o.toFixed(3));
                };
                const read = () => {
                    const t = performance.now() - t0;
                    out.push({ t, chrome: eff(document.querySelector(sel as string)), panel: eff(document.querySelector(panel as string)) });
                    if (t > (max as number)) return done(out);
                    requestAnimationFrame(read);
                };
                read();
            }),
        [chrome, PANEL, ms] as const,
    );

/** The most the chrome shows over the panel on any frame it is shown. */
const ahead = (frames: { chrome: number | null; panel: number | null }[]) =>
    frames.reduce((most, f) => (f.chrome === null ? most : Math.max(most, f.chrome - (f.panel ?? 0))), 0);

describe("glass's collapse button sits in the panel, above the content", () => {
    for (const cell of CELLS)
        it(cellName(cell), async () => {
            const { context, page } = await openCell(browser, built, cell, "expandable");
            try {
                const BUTTON = '[data-mode="collapse"]';
                const opening = sampleOpacity(page, BUTTON, 900);
                await page.waitForTimeout(16);
                await press(page, cell, '[data-mode="expand"]');
                const open = await opening;
                await page.waitForSelector('.expandable-container[data-state="expanded"]');
                const reading: Record<string, unknown> = await page.evaluate((sel) => {
                    const panel = document.querySelector('.expandable-container [data-part="panel"]')!;
                    const button = document.querySelector(sel) as HTMLElement;
                    const r = button.getBoundingClientRect();
                    const hit = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
                    return {
                        inPanel: panel.contains(button),
                        takesPress: hit === button || button.contains(hit),
                        button: [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)],
                        inView: r.x >= 0 && r.y >= 0 && r.right <= innerWidth && r.bottom <= innerHeight,
                    };
                }, BUTTON);
                const closing = sampleOpacity(page, BUTTON, 900);
                await page.waitForTimeout(16);
                if (reading.takesPress) await press(page, cell, BUTTON);
                else await page.keyboard.press("Escape");
                const close = await closing;
                await page.waitForSelector('.expandable-container[data-state="collapsed"]', { timeout: 3000 });
                reading.aheadIn = Number(ahead(open).toFixed(3));
                reading.aheadOut = Number(ahead(close).toFixed(3));
                readings[`button ${cellName(cell)}`] = reading;
                expect(reading.inPanel).toBe(true);
                expect(reading.takesPress).toBe(true);
                expect(reading.inView).toBe(true);
                expect(reading.aheadIn).toBeLessThanOrEqual(0.02);
                expect(reading.aheadOut).toBeLessThanOrEqual(0.02);
            } finally {
                await context.close();
            }
        }, 30_000);
});

describe("a head row in flow sits in the panel above a figure that fills the rest", () => {
    for (const cell of CELLS)
        it(cellName(cell), async () => {
            const { context, page } = await openCell(browser, built, cell, "expandable-flow");
            try {
                const opening = sampleOpacity(page, '[data-testid="headrow"]', 900);
                await page.waitForTimeout(16);
                await press(page, cell, '[data-mode="expand"]');
                const open = await opening;
                await page.waitForSelector('.expandable-container[data-state="expanded"]');
                const reading: Record<string, unknown> = await page.evaluate(() => {
                    const panel = document.querySelector('.expandable-container [data-part="panel"]')!;
                    const row = document.querySelector('[data-testid="headrow"]') as HTMLElement;
                    const figure = document.querySelector('.expandable-container [data-testid="plate"]') as HTMLElement;
                    const p = panel.getBoundingClientRect();
                    const r = row.getBoundingClientRect();
                    const f = figure.getBoundingClientRect();
                    return {
                        inPanel: panel.contains(row),
                        row: [Math.round(r.y), Math.round(r.height)],
                        figure: [Math.round(f.y), Math.round(f.bottom)],
                        panel: [Math.round(p.y), Math.round(p.bottom)],
                        viewport: innerHeight,
                        rowHeight: Number(r.height.toFixed(1)),
                        rowOverFigure: Number((f.y - r.bottom).toFixed(1)),
                        footBelowViewport: Number((f.bottom - innerHeight).toFixed(1)),
                    };
                });
                const closing = sampleOpacity(page, '[data-testid="headrow"]', 900);
                await page.waitForTimeout(16);
                await press(page, cell, '[data-testid="head"]');
                const close = await closing;
                await page.waitForSelector('.expandable-container[data-state="collapsed"]', { timeout: 3000 });
                reading.aheadIn = Number(ahead(open).toFixed(3));
                reading.aheadOut = Number(ahead(close).toFixed(3));
                readings[`head row ${cellName(cell)}`] = reading;
                expect(reading.inPanel).toBe(true);
                expect(reading.rowHeight).toBeCloseTo(48, 0);
                expect(reading.rowOverFigure).toBeGreaterThanOrEqual(-0.5);
                expect(Math.abs(reading.footBelowViewport as number)).toBeLessThanOrEqual(1);
                expect(reading.aheadIn).toBeLessThanOrEqual(0.02);
                expect(reading.aheadOut).toBeLessThanOrEqual(0.02);
            } finally {
                await context.close();
            }
        }, 30_000);
});

describe("with glass's own button, content sized by itself keeps its layout", () => {
    for (const cell of CELLS)
        it(cellName(cell), async () => {
            const { context, page } = await openCell(browser, built, cell, "expandable-media");
            try {
                const size = () =>
                    page.$eval('[data-testid="media"]', (m) => {
                        const r = m.getBoundingClientRect();
                        return [Number(r.width.toFixed(1)), Number(r.height.toFixed(1))];
                    });
                await page.waitForFunction(() => (document.querySelector('[data-testid="media"]') as HTMLImageElement | null)?.complete);
                const rest = await size();
                await press(page, cell, '[data-mode="expand"]');
                await page.waitForSelector('.expandable-container[data-state="expanded"]');
                await page.waitForTimeout(1200);
                const reading: Record<string, unknown> = await page.evaluate(() => {
                    const r = (sel: string) => document.querySelector(sel)!.getBoundingClientRect();
                    const panel = document.querySelector('.expandable-container [data-part="panel"]')!;
                    return {
                        panelDisplay: getComputedStyle(panel).display,
                        gap: Number((r('[data-testid="second"]').top - r('[data-testid="first"]').bottom).toFixed(1)),
                    };
                });
                reading.rest = rest;
                reading.media = await size();
                readings[`media ${cellName(cell)}`] = reading;
                const [w, h] = reading.media as number[];
                expect(Math.abs(w - rest[0])).toBeLessThanOrEqual(1);
                expect(Math.abs(h - rest[1])).toBeLessThanOrEqual(1);
                expect(Math.abs((reading.gap as number) - 24)).toBeLessThanOrEqual(1);
            } finally {
                await context.close();
            }
        }, 30_000);
});
