// Every exit fades where it is. A popover, a menu and a Select close by each of their
// routes, and each frame of the leave is read: the surface keeps its place and its size
// (no slide toward its side), and a menu's clip stays open (it does not run back into a
// strip). A Select of more than seven options opens as a sheet on a phone, and still leaves
// the way a sheet came, down past the foot, and keeps its whole plate. Light and dark, at
// 1440 and 390 (touch), with and without Reduce Motion, and at 1440 under forced colours
// and more contrast, in the engine `GLASS_BROWSER` names.

import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { Browser, Page } from "playwright";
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
} from "./harness";

let browser: Browser;
let built: Built;
const readings: Record<string, unknown> = {};

beforeAll(async () => {
    built = await buildPage();
    browser = await launch();
}, 180_000);

afterAll(async () => {
    await record("exits", readings);
    await browser?.close();
});

type Route = "escape" | "outside" | "pick";
const SURFACE = '[data-testid="surface"]';

async function leave(page: Page, cell: Cell, route: Route) {
    await startSampling(page, SURFACE);
    if (route === "escape") await page.keyboard.press("Escape");
    else if (route === "outside") await pressAt(page, cell, cell.width - 30, 600);
    else await press(page, cell, `${SURFACE} [role="menuitem"]:nth-child(2), ${SURFACE} [role="option"]:nth-child(2)`);
    return collect(page);
}

const CASES: { kind: "popover" | "menu" | "select" | "select-long"; route: Route }[] = [
    { kind: "popover", route: "escape" },
    { kind: "popover", route: "outside" },
    { kind: "menu", route: "escape" },
    { kind: "menu", route: "pick" },
    { kind: "select", route: "escape" },
    { kind: "select", route: "pick" },
    { kind: "select-long", route: "escape" },
];

describe("every exit fades where it is", () => {
    for (const cell of [...CELLS, ...ACCESS_CELLS])
        for (const { kind, route } of CASES)
            it(`${kind} by ${route}, ${cellName(cell)}`, async () => {
                const { context, page } = await openCell(browser, built, cell, kind);
                try {
                    await press(page, cell, '[data-testid="trigger"]');
                    await page.waitForSelector(SURFACE);
                    await page.waitForTimeout(900);
                    const sheet = (await page.getAttribute(SURFACE, "data-form")) === "sheet";
                    const frames = await leave(page, cell, route);
                    const clips = new Set(frames.filter((f) => f.on && f.opacity > 0.01).map((f) => f.clip));
                    const reading = {
                        sheet,
                        frames: frames.length,
                        drift: Number(drift(frames).toFixed(2)),
                        clips: [...clips],
                        largestStep: Number(largestStep(frames).toFixed(3)),
                        largestStep60: Number(largestStep60(frames).toFixed(3)),
                        gone: !frames[frames.length - 1].on,
                    };
                    readings[`${kind} ${route} ${cellName(cell)}`] = reading;
                    expect(reading.gone).toBe(true);
                    expect(sheet).toBe(kind === "select-long" && cell.width === 390);
                    // The plate's clip never runs back as it fades: one clip on every frame.
                    expect(reading.clips.length).toBe(1);
                    // The sheet form leaves the way it came (down past the foot) unless
                    // Reduce Motion holds it; every other surface keeps its box.
                    if (sheet && cell.motion === "no-preference") expect(reading.drift).toBeGreaterThan(20);
                    else expect(reading.drift).toBeLessThanOrEqual(0.5);
                } finally {
                    await context.close();
                }
            }, 30_000);
});
