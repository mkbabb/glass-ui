// A Dialog leaves by its fade where it stands. A centred dialog closes by each route (Escape,
// a press on the scrim, its ✕), and each frame of the leave is read: the plate keeps its place
// and its size (no shrink, no drop) while its opacity falls to nothing. One with an `origin`
// goes back over the control that opened it instead, and under Reduce Motion fades in place as
// the other does. Light and dark, at 1440 and 390 (touch), with and without Reduce Motion, and
// at 1440 under forced colours and more contrast, in the engine `GLASS_BROWSER` names.
//
// Two turns as well. A Dialog closed while it is still opening fades from where it stands:
// from the close's first frame its box does not move. A Dialog opened again as it leaves turns
// round, and ends whole at its rest.

import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { Browser } from "playwright";
import {
    ACCESS_CELLS,
    CELLS,
    buildPage,
    cellName,
    collect,
    drift,
    largestStep,
    largestStep60,
    launch,
    openCell,
    press,
    pressAt,
    record,
    startSampling,
    type Built,
    type Cell,
    type Frame,
} from "./harness";

let browser: Browser;
let built: Built;
const readings: Record<string, unknown> = {};

beforeAll(async () => {
    built = await buildPage();
    browser = await launch();
}, 180_000);

afterAll(async () => {
    await record("dialog-leave", readings);
    await browser?.close();
});

const SURFACE = '[data-testid="surface"]';
type Route = "escape" | "scrim" | "close";
/** Whether this one goes back into its opener, or fades where it stands. */
const goesBack = (kind: string, cell: Cell) => kind === "dialog-origin" && cell.motion === "no-preference";

describe("a Dialog leaves by its fade where it stands", () => {
    for (const cell of [...CELLS, ...ACCESS_CELLS])
        for (const kind of ["dialog", "dialog-origin"] as const)
            for (const route of ["escape", "scrim", "close"] as Route[])
                it(`${kind} by ${route}, ${cellName(cell)}`, async () => {
                    const { context, page } = await openCell(browser, built, cell, kind);
                    try {
                        await press(page, cell, '[data-testid="trigger"]');
                        await page.waitForSelector(SURFACE);
                        await page.waitForTimeout(1200);
                        const opener = await page.evaluate(() => {
                            const { x, y, width, height } = document.querySelector('[data-testid="trigger"]')!.getBoundingClientRect();
                            return { x: x + width / 2, y: y + height / 2 };
                        });
                        await startSampling(page, SURFACE);
                        if (route === "escape") await page.keyboard.press("Escape");
                        else if (route === "scrim") await pressAt(page, cell, 8, cell.width === 390 ? 830 : 880);
                        else await press(page, cell, `${SURFACE} [data-slot="dialog-close"]`);
                        const frames = await collect(page);
                        const reading = {
                            frames: frames.length,
                            drift: Number(drift(frames).toFixed(2)),
                            largestStep: Number(largestStep(frames).toFixed(3)),
                        largestStep60: Number(largestStep60(frames).toFixed(3)),
                            gone: !frames[frames.length - 1].on,
                            ms: Math.round(frames[frames.length - 1].t),
                        };
                        readings[`${kind} ${route} ${cellName(cell)}`] = reading;
                        expect(reading.gone).toBe(true);
                        if (goesBack(kind, cell)) {
                            const last = frames.filter((f) => f.on).at(-1)!;
                            expect(last.x).toBeLessThan(opener.x);
                            expect(last.x + last.w).toBeGreaterThan(opener.x);
                            expect(last.y).toBeLessThan(opener.y);
                            expect(last.y + last.h).toBeGreaterThan(opener.y);
                        } else expect(reading.drift).toBeLessThanOrEqual(0.5);
                    } finally {
                        await context.close();
                    }
                }, 30_000);
});

/** The largest move of the box over the frames from `k` on that still paint, from frame `k - 1`. */
const moveFrom = (frames: Frame[], k: number) => {
    let most = 0;
    for (const f of frames.slice(k))
        if (f.on && f.opacity > 0.01)
            most = Math.max(most, Math.abs(f.x - frames[k - 1].x), Math.abs(f.y - frames[k - 1].y), Math.abs(f.w - frames[k - 1].w), Math.abs(f.h - frames[k - 1].h));
    return most;
};

describe("a Dialog turns where it stands", () => {
    for (const cell of CELLS)
        for (const kind of ["dialog", "dialog-origin"] as const) {
            it(`${kind} closed mid-grow, ${cellName(cell)}`, async () => {
                const { context, page } = await openCell(browser, built, cell, kind);
                try {
                    await press(page, cell, '[data-testid="trigger"]');
                    await page.waitForSelector(SURFACE);
                    await page.waitForTimeout(60);
                    await startSampling(page, SURFACE, 1600);
                    await page.waitForTimeout(40);
                    await page.keyboard.press("Escape");
                    const frames = await collect(page);
                    // The close's first frame: the first whose opacity falls.
                    const k = frames.findIndex((f, i) => i > 0 && f.on && frames[i - 1].on && f.opacity < frames[i - 1].opacity - 0.005);
                    const reading = {
                        closeFrame: k,
                        opacityAtClose: k > 0 ? Number(frames[k - 1].opacity.toFixed(2)) : null,
                        move: k > 0 ? Number(moveFrom(frames, k).toFixed(2)) : null,
                        gone: !frames[frames.length - 1].on,
                    };
                    readings[`${kind} mid-grow ${cellName(cell)}`] = reading;
                    expect(reading.gone).toBe(true);
                    expect(k).toBeGreaterThan(0);
                    expect(reading.move).toBeLessThanOrEqual(0.5);
                } finally {
                    await context.close();
                }
            }, 30_000);
            it(`${kind} opened again mid-fade, ${cellName(cell)}`, async () => {
                const { context, page } = await openCell(browser, built, cell, kind);
                try {
                    await press(page, cell, '[data-testid="trigger"]');
                    await page.waitForSelector(SURFACE);
                    await page.waitForTimeout(1200);
                    const box = (await page.locator('[data-testid="trigger"]').boundingBox())!;
                    await startSampling(page, SURFACE, 1500);
                    await page.waitForTimeout(30);
                    // The press comes on the first frame that has begun to fade, and not after a
                    // set wait: under Reduce Motion the fade is 150 ms, and a busy machine spent
                    // it before the press.
                    const fading = page.waitForFunction(
                        (sel) => Number(getComputedStyle(document.querySelector(sel)!).opacity) < 0.95,
                        SURFACE,
                        { polling: "raf", timeout: 2000 },
                    );
                    await page.keyboard.press("Escape");
                    await fading;
                    await pressAt(page, cell, box.x + box.width / 2, box.y + box.height / 2);
                    const frames = await collect(page);
                    const last = frames[frames.length - 1];
                    const reading = {
                        frames: frames.length,
                        lowest: Number(Math.min(...frames.map((f) => f.opacity)).toFixed(2)),
                        drift: Number(drift(frames).toFixed(2)),
                        endOpacity: Number(last.opacity.toFixed(2)),
                        stayed: frames.every((f) => f.on),
                    };
                    readings[`${kind} reopen ${cellName(cell)}`] = reading;
                    expect(reading.stayed).toBe(true);
                    expect(reading.lowest).toBeLessThan(0.98);
                    expect(reading.endOpacity).toBeGreaterThan(0.98);
                    if (goesBack(kind, cell)) {
                        expect(Math.abs(last.x - frames[0].x)).toBeLessThanOrEqual(0.5);
                        expect(Math.abs(last.y - frames[0].y)).toBeLessThanOrEqual(0.5);
                    } else expect(reading.drift).toBeLessThanOrEqual(0.5);
                } finally {
                    await context.close();
                }
            }, 30_000);
        }
});
