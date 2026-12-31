// One blur under a modal dialog, and that blur under the whole plate. With a modal Dialog
// open and settled, every element that paints a live `backdrop-filter` is counted: the focus
// veil is the one blur, and the plate is a tint over it. Three plates: the default one, a
// tall one whose head and foot reach past the veil's default core, and the command palette,
// which hangs from a fixed top. Each must lie inside the veil's full-strength core, read
// from the veil's own centre and core, unless it keeps its own blur; a Dialog grown from its
// opener keeps its own, since it crosses the page outside the veil on its way in. A side
// Sheet has no veil and is not this rule's; its count is read beside.
//
// In Chromium the page under the plate is read as well, over a full-viewport layer of
// words: how sharp the words paint under the plate's edges, its head and its centre (its
// content hidden, its tint and rim kept), against the same strips with no blur at all. Under
// the default plate the layer is read twice, on the page's own rung and on the overlay rung
// (z 50, a site's `z-50` bar), which the frost must cover as 11.3.0's did. The
// words above the plate are read at rest, halfway through a fade and with no veil, so a blur
// that stops under a fading ancestor shows. Screenshots of Playwright's WebKit do not paint
// a backdrop blur, so the pixel readings are Chromium's. Light and dark, at 1440 and 390
// (touch), with and without Reduce Motion, in the engine `GLASS_BROWSER` names.

import { PNG } from "pngjs";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { Browser, Page } from "playwright";
import { CELLS, buildPage, cellName, engineName, launch, openCell, press, record, type Built } from "./harness";

let browser: Browser;
let built: Built;
const readings: Record<string, unknown> = {};

beforeAll(async () => {
    built = await buildPage();
    browser = await launch();
}, 180_000);

afterAll(async () => {
    await record("veil", readings);
    await browser?.close();
});

const PLATE = '[data-slot="dialog-content"]';
const SURFACE = '[data-testid="surface"]';

/** Every element that paints a live backdrop blur: shown, with an effective opacity. */
const liveBlurs = (page: Page) =>
    page.evaluate(() =>
        [...document.querySelectorAll<HTMLElement>("body *")]
            .filter((el) => {
                const cs = getComputedStyle(el) as CSSStyleDeclaration & { webkitBackdropFilter?: string };
                const filter = cs.backdropFilter || cs.webkitBackdropFilter || "none";
                if (filter === "none" || cs.visibility === "hidden" || el.getClientRects().length === 0) return false;
                let opacity = 1;
                for (let n: Element | null = el; n; n = n.parentElement) opacity *= Number(getComputedStyle(n).opacity);
                return opacity > 0.01;
            })
            .map((el) => el.dataset.slot ?? el.className.toString().split(" ")[0]),
    );

/** The plate's box, whether it keeps its own blur, and the veil's full-strength core, read
 *  from the veil's centre (`--veil-x/-y`, a share of its box) and half size
 *  (`--glass-focus-veil-core-x/-y`). */
const seat = (page: Page) =>
    page.$eval(PLATE, (plate) => {
        const cs = getComputedStyle(plate) as CSSStyleDeclaration & { webkitBackdropFilter?: string };
        const own = (cs.backdropFilter || cs.webkitBackdropFilter || "none") !== "none";
        const p = plate.getBoundingClientRect();
        const veil = document.querySelector(".glass-focus-veil");
        const box = [p.left, p.top, p.right, p.bottom].map((v) => Math.round(v));
        if (!veil) return { own, plate: box, core: null, outside: null };
        const v = getComputedStyle(veil);
        const vr = veil.getBoundingClientRect();
        const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
        const length = (text: string) => {
            const t = text.trim();
            return t.endsWith("rem") ? parseFloat(t) * rem : parseFloat(t);
        };
        const cx = vr.left + (parseFloat(v.getPropertyValue("--veil-x")) / 100) * vr.width;
        const cy = vr.top + (parseFloat(v.getPropertyValue("--veil-y")) / 100) * vr.height;
        const hx = length(v.getPropertyValue("--glass-focus-veil-core-x"));
        const hy = length(v.getPropertyValue("--glass-focus-veil-core-y"));
        const core = [cx - hx, cy - hy, cx + hx, cy + hy];
        // How far the plate reaches past the core on its worst side, in px.
        const outside = Math.max(core[0] - p.left, core[1] - p.top, p.right - core[2], p.bottom - core[3], 0);
        return { own, plate: box, core: core.map((n) => Math.round(n)), outside: Number(outside.toFixed(1)) };
    });

/** A full-viewport layer of words on rung `z`, first in the page, so every part of a plate
 *  has words behind it. */
const wordLayer = (page: Page, z: number) =>
    page.evaluate((z) => {
        const d = document.createElement("div");
        d.dataset.words = "";
        d.style.cssText = `position:fixed;inset:0;z-index:${z};pointer-events:none;font:14px/18px sans-serif;overflow:hidden;color:currentColor;word-break:break-all`;
        d.textContent = "Wordsbehindtheplate ".repeat(2400);
        document.body.prepend(d);
    }, z);

/** How sharp a strip of the page paints: the mean step in luminance between neighbouring
 *  pixels along each row. */
async function sharpness(page: Page, clip: { x: number; y: number; width: number; height: number }) {
    const png = PNG.sync.read(await page.screenshot({ clip }));
    const l = (k: number) => 0.2126 * png.data[k] + 0.7152 * png.data[k + 1] + 0.0722 * png.data[k + 2];
    let sum = 0;
    let n = 0;
    for (let y = 0; y < png.height; y++)
        for (let x = 1; x < png.width; x++) {
            const i = (y * png.width + x) * 4;
            sum += Math.abs(l(i) - l(i - 4));
            n++;
        }
    return Number((sum / n).toFixed(2));
}

/** The page under the plate over a layer of words on rung `z`, the plate's content hidden:
 *  four 24 px strips (its left edge, its head, its top-left corner and its centre), then the
 *  same with no blur anywhere. The layer and the styles go after the read. */
async function underPlate(page: Page, z: number) {
    await wordLayer(page, z);
    const hide = await page.addStyleTag({ content: `${PLATE} * { visibility: hidden !important; }` });
    await page.waitForTimeout(100);
    const p = (await page.locator(PLATE).boundingBox())!;
    const strip = (x: number, y: number) => ({ x: Math.round(x), y: Math.round(y), width: 24, height: 24 });
    const strips = {
        leftEdge: strip(p.x + 8, p.y + p.height / 2 - 12),
        head: strip(p.x + p.width / 2 - 12, p.y + 8),
        // Inside the 28 px corner: nearer than this the strip holds the edge's own curve.
        topLeft: strip(p.x + 14, p.y + 14),
        centre: strip(p.x + p.width / 2 - 12, p.y + p.height / 2 - 12),
    };
    const read = async () =>
        Object.fromEntries(
            await Promise.all(Object.entries(strips).map(async ([k, c]) => [k, await sharpness(page, c)] as const)),
        ) as Record<keyof typeof strips, number>;
    const blurred = await read();
    const noBlur = await page.addStyleTag({
        content: `.glass-focus-veil { display: none !important; } ${PLATE} { backdrop-filter: none !important; -webkit-backdrop-filter: none !important; }`,
    });
    await page.waitForTimeout(100);
    const bare = await read();
    for (const el of [hide, noBlur]) await el.evaluate((n) => (n as Element).remove());
    await page.$$eval("[data-words]", (els) => els.forEach((el) => el.remove()));
    // The share of the bare page's sharpness that shows through, on the worst strip.
    const worst = Math.max(...(Object.keys(strips) as (keyof typeof strips)[]).map((k) => blurred[k] / Math.max(bare[k], 1)));
    return { blurred, bare, worst: Number(worst.toFixed(3)) };
}

describe("one blur under a modal dialog, and under the whole plate", () => {
    for (const cell of CELLS)
        for (const kind of ["dialog", "dialog-tall", "command", "dialog-origin", "sheet"] as const)
            it(`${kind}, ${cellName(cell)}`, async () => {
                const { context, page } = await openCell(browser, built, cell, kind);
                try {
                    await press(page, cell, '[data-testid="trigger"]');
                    await page.waitForSelector(kind === "command" ? PLATE : SURFACE);
                    await page.waitForTimeout(1200);
                    const blurs = await liveBlurs(page);
                    const reading: Record<string, unknown> = { blurs };
                    if (kind !== "sheet") Object.assign(reading, await seat(page));
                    if (kind === "dialog") {
                        const box = (await page.locator(SURFACE).boundingBox())!;
                        const clip = { x: Math.round(box.x + 24), y: Math.round(box.y - 80), width: Math.round(box.width - 48), height: 56 };
                        reading.sharpAbove = await sharpness(page, clip);
                        const half = (value: string) =>
                            page.evaluate((v) => {
                                const scrim = document.querySelector<HTMLElement>('[data-slot="modal-scrim"]')!;
                                scrim.style.opacity = v;
                                const veil = document.querySelector<HTMLElement>(".glass-focus-veil");
                                if (veil && !scrim.contains(veil)) veil.style.opacity = v;
                            }, value);
                        await half("0.5");
                        await page.waitForTimeout(100);
                        reading.sharpAboveAtHalf = await sharpness(page, clip);
                        await half("1");
                        await page.$$eval(".glass-focus-veil", (els) => els.forEach((el) => ((el as HTMLElement).style.display = "none")));
                        await page.waitForTimeout(100);
                        reading.sharpAboveWithoutVeil = await sharpness(page, clip);
                        await page.$$eval(".glass-focus-veil", (els) => els.forEach((el) => ((el as HTMLElement).style.display = "")));
                    }
                    const underRead = engineName === "chromium" && kind !== "sheet";
                    if (underRead) {
                        reading.under = await underPlate(page, 0);
                        if (kind === "dialog") reading.underOverlayRung = await underPlate(page, 50);
                    }
                    readings[`${kind} ${cellName(cell)}`] = reading;
                    if (kind === "sheet") return;
                    // The plate is covered: it keeps its own blur, or it lies inside the veil's core.
                    expect(reading.own || (reading.outside as number) <= 1).toBe(true);
                    if (kind === "dialog-origin") expect(reading.own).toBe(true);
                    else expect(blurs).toEqual(["glass-focus-veil"]);
                    if (underRead) expect((reading.under as { worst: number }).worst).toBeLessThanOrEqual(0.1);
                    if (reading.underOverlayRung)
                        expect((reading.underOverlayRung as { worst: number }).worst).toBeLessThanOrEqual(0.1);
                } finally {
                    await context.close();
                }
            }, 40_000);
});

/** The page under the plate's foot over a layer of words, the plate's content hidden, as a
 *  share of the same strip with no blur anywhere. */
async function underFoot(page: Page) {
    await wordLayer(page, 0);
    const hide = await page.addStyleTag({ content: `${PLATE} * { visibility: hidden !important; }` });
    await page.waitForTimeout(100);
    const p = (await page.locator(PLATE).boundingBox())!;
    const clip = { x: Math.round(p.x + p.width / 2 - 12), y: Math.round(p.y + p.height - 32), width: 24, height: 24 };
    const blurred = await sharpness(page, clip);
    const noBlur = await page.addStyleTag({
        content: `.glass-focus-veil { display: none !important; } ${PLATE} { backdrop-filter: none !important; -webkit-backdrop-filter: none !important; }`,
    });
    await page.waitForTimeout(100);
    const bare = await sharpness(page, clip);
    for (const el of [hide, noBlur]) await el.evaluate((n) => (n as Element).remove());
    await page.$$eval("[data-words]", (els) => els.forEach((el) => el.remove()));
    return { blurred, bare, worst: Number((blurred / Math.max(bare, 1)).toFixed(3)) };
}

// The palette hangs from a fixed top and keeps its size while the room below allows, so a
// window whose height alone changes moves it with no change of size. The veil's seat must
// follow it there. The default plate is centred and keeps its share of the viewport.
describe("the veil's seat after the window's height alone changes", () => {
    for (const cell of CELLS)
        for (const kind of ["command", "dialog"] as const)
            it(`${kind}, ${cellName(cell)}`, async () => {
                const { context, page } = await openCell(browser, built, cell, kind);
                try {
                    await press(page, cell, '[data-testid="trigger"]');
                    await page.waitForSelector(PLATE);
                    await page.waitForTimeout(1200);
                    const reading: Record<string, unknown> = { rest: await seat(page) };
                    await page.setViewportSize({ width: cell.width, height: cell.width === 1440 ? 680 : 624 });
                    await page.waitForTimeout(600);
                    const shorter = await seat(page);
                    reading.shorter = shorter;
                    if (engineName === "chromium") reading.foot = await underFoot(page);
                    readings[`resize ${kind} ${cellName(cell)}`] = reading;
                    expect(shorter.own || (shorter.outside as number) <= 1).toBe(true);
                    if (reading.foot) expect((reading.foot as { worst: number }).worst).toBeLessThanOrEqual(0.1);
                } finally {
                    await context.close();
                }
            }, 40_000);
});
