// A menu grows from a seed, never from nothing. A menu opened from its button, and a
// context menu opened by a right press at a point, each show their first row on their
// first frame (the transitions held at their start): the clip starts from a strip at least
// one row high at the button or at the pointer. Light and dark, at 1440 and 390, with and
// without Reduce Motion (where a menu has no clip and fades in whole), in the engine
// `GLASS_BROWSER` names.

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
    await record("grow-seed", readings);
    await browser?.close();
});

const SURFACE = '[data-testid="surface"]';

/** Holds the menu's transitions at their start and asks what the first row's centre hits;
 *  then at 200 ms (value.js's reading of an opening "done by 200 ms"), how many of its rows
 *  the grow shows. */
const firstFrame = (page: Page) =>
    page.$eval(SURFACE, (el) => {
        const legs = el.getAnimations();
        const shown = (at: number) => {
            for (const a of legs) {
                a.pause();
                a.currentTime = at;
            }
            return [...el.querySelectorAll('[role="menuitem"]')].map((row) => {
                const r = row.getBoundingClientRect();
                const hit = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
                return !!hit && el.contains(hit);
            });
        };
        const first = shown(0);
        const clip = getComputedStyle(el).clipPath;
        const at200 = shown(200);
        const row = el.querySelector('[role="menuitem"]')!.getBoundingClientRect();
        return {
            firstRowShows: first[0],
            clip,
            rowHeight: row.height,
            rowsShownAt200: `${at200.filter(Boolean).length}/${at200.length}`,
        };
    });

describe("a menu grows from a seed, never from nothing", () => {
    for (const cell of CELLS)
        for (const kind of ["context", "menu"] as const)
            it(`${kind}, ${cellName(cell)}`, async () => {
                const { context, page } = await openCell(browser, built, cell, kind);
                try {
                    if (kind === "context") await page.mouse.click(180, 140, { button: "right" });
                    else await press(page, cell, '[data-testid="trigger"]');
                    await page.waitForSelector(SURFACE);
                    const reading = await firstFrame(page);
                    readings[`${kind} ${cellName(cell)}`] = reading;
                    expect(reading.firstRowShows).toBe(true);
                } finally {
                    await context.close();
                }
            }, 30_000);
});
