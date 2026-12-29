// A busy ring inside a modal cannot hold the page hidden. A centred Dialog, and a bottom
// Sheet (Home Assistant's form), each with a ring that spins without end, is opened and
// closed by Escape; each frame reads whether any element outside it is still `aria-hidden`
// or the plate is still in the document. Both are gone within a second (the exit's clock,
// at most 250 ms, on a loaded headless page), so presence waits only on the plate's own
// finite legs. Light and dark, at 1440 and 390, with and without Reduce Motion, in the
// engine `GLASS_BROWSER` names.

import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { Browser } from "playwright";
import { CELLS, buildPage, cellName, launch, openCell, press, record, type Built } from "./harness";

let browser: Browser;
let built: Built;
const readings: Record<string, unknown> = {};

beforeAll(async () => {
    built = await buildPage();
    const { gzipSync } = await import("node:zlib");
    const gz = (text: string) => gzipSync(text, { level: 9 }).length;
    // The page's bytes, minified: every overlay part and glass's sheet. The cure's cost reads
    // as the difference from the base's.
    const small = await buildPage(true);
    readings.bytes = { js: small.bundle.length, jsGz: gz(small.bundle), css: small.sheet.length, cssGz: gz(small.sheet) };
    browser = await launch();
}, 180_000);

afterAll(async () => {
    await record("presence", readings);
    await browser?.close();
});

describe("a busy ring inside a modal does not hold the page hidden", () => {
    for (const cell of CELLS)
        for (const kind of ["dialog-ring", "sheet-ring"] as const)
            it(`${kind}, ${cellName(cell)}`, async () => {
                const { context, page } = await openCell(browser, built, cell, kind);
                try {
                    await press(page, cell, '[data-testid="trigger"]');
                    await page.waitForSelector('[data-testid="ring"]');
                    await page.waitForTimeout(1200);
                    const hiddenWhileOpen = await page.$$eval('[aria-hidden="true"]', (els) =>
                        els.filter((el) => !el.closest('[role="dialog"]')).length,
                    );
                    const start = page.evaluate(
                        () =>
                            new Promise<number>((done) => {
                                const t0 = performance.now();
                                const read = () => {
                                    const hidden = [...document.querySelectorAll('[aria-hidden="true"]')].filter(
                                        (el) => !el.closest('[role="dialog"]') && !el.classList.contains("glass-focus-veil"),
                                    ).length;
                                    const plate = document.querySelector('[data-testid="surface"]');
                                    if (!hidden && !plate) return done(performance.now() - t0);
                                    if (performance.now() - t0 > 4000) return done(-1);
                                    requestAnimationFrame(read);
                                };
                                requestAnimationFrame(read);
                            }),
                    );
                    await page.keyboard.press("Escape");
                    const ms = Math.round(await start);
                    readings[`${kind} ${cellName(cell)}`] = { hiddenWhileOpen, releasedAfterMs: ms };
                    expect(hiddenWhileOpen).toBeGreaterThan(0);
                    expect(ms).toBeGreaterThan(0);
                    expect(ms).toBeLessThan(1000);
                } finally {
                    await context.close();
                }
            }, 30_000);
});
