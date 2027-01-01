// How a dock's glass, seats and inks are laid, in a REAL ENGINE. Each case is one a site met.

import type { Browser, Page } from "playwright";
import { afterAll, beforeAll, expect, it } from "vitest";
import { buildPage, launch } from "../../presentations/harness";

let browser: Browser;
let page: Page;

beforeAll(async () => {
    const built = await buildPage(false, "../custom/dock/dock-laid.fixture.ts");
    browser = await launch();
    page = await browser.newPage({ viewport: { width: 1200, height: 620 } });
    await page.setContent(`<!doctype html><html><head><style>${built.sheet}</style></head><body></body></html>`);
    await page.addScriptTag({ content: built.bundle });
    await page.evaluate(() => (window as unknown as { fixture: { mount(): void } }).fixture.mount());
    await page.waitForTimeout(900);
}, 180_000);

afterAll(async () => {
    await browser?.close();
});

/** The glass as it is cut: its ends across the page and down it, and its corner. */
const glass = (id: string) =>
    page.evaluate((id) => {
        const dock = document.getElementById(id)!;
        const n = dock.querySelector<HTMLElement>(".dock-glass")!.style.clipPath.match(/-?[\d.]+/g)!.map(Number);
        const [width, height] = [0, 1].map((k) => n.filter((_, i) => i % 2 === k)).map((at) => Math.max(...at) - Math.min(...at));
        return { width: width!, height: height!, box: dock.offsetWidth, length: dock.offsetHeight, corner: Number.parseFloat(dock.style.getPropertyValue("--_dock-corner")) };
    }, id);

it("a side dock of words keeps a row's corner, so no word is cut", async () => {
    const { corner, box } = await glass("words");
    expect(box).toBe(320);
    const row = await page.evaluate(() => document.querySelector<HTMLElement>("#words button")!.offsetHeight);
    expect(corner).toBeGreaterThanOrEqual(row / 2);
    expect(corner).toBeLessThanOrEqual(row / 2 + 12);
});

it("a dock that mounts while its host still grows has glass as wide as itself", async () => {
    const { width, box } = await glass("host");
    expect(Math.abs(width - box)).toBeLessThan(1.5);
    // A side dock is narrow: its host's small scale shows along its length alone.
    const side = await glass("side-host");
    expect(side.length).toBeGreaterThan(400);
    expect(Math.abs(side.height - side.length)).toBeLessThan(1.5);
});

it("a pad at a side dock's sides takes no place from its length", async () => {
    const fits = await page.evaluate(() => {
        const dock = document.getElementById("pads")!;
        const run = dock.querySelector(".dock-run")!.getBoundingClientRect();
        return [dock.hasAttribute("data-run-fits"), [...dock.querySelectorAll("button")].every((b) => b.getBoundingClientRect().bottom <= run.bottom + 0.5)];
    });
    expect(fits).toEqual([true, true]);
});

it("a tool that is off wears its neighbours' ink, and the other place of a set a quieter one", async () => {
    const inks = (id: string) => page.evaluate((id) => [...document.querySelectorAll(`#${id} button`)].map((b) => getComputedStyle(b).color), id);
    const [find, table, share] = await inks("acts");
    expect([table, share]).toEqual([find, find]);
    const [map, other] = await inks("set");
    expect(other).not.toBe(map);
});

it("a menu's icons are the size its dock sets, and seven tenths of a seat where none does", async () => {
    await page.click("#sizes button");
    await page.waitForTimeout(900);
    const [listed, outside] = await page.evaluate(() => ["[data-listed]", "#outside"].map((s) => Number.parseFloat(getComputedStyle(document.querySelector(s)!).width)));
    expect(listed).toBe(20);
    expect(outside).toBe(28);
});

it("a dock folds to a circle as tall as its open row, though the row is taller than a layer", async () => {
    const size = () => page.evaluate(() => [document.getElementById("tall")!.offsetWidth, document.getElementById("tall")!.offsetHeight]);
    await page.click("#tall .dock-layer--summary");
    await page.waitForTimeout(900);
    const open = await size();
    // A seat's ring under the keyboard is the colour the page gave its dock.
    await page.keyboard.press("Shift");
    // WebKit shows no ring on a focus a script moves after a mouse press, unless it is asked to.
    await page.evaluate(() => document.querySelector<HTMLElement>("#tall .dock-tab-button")!.focus({ focusVisible: true } as FocusOptions));
    await page.waitForTimeout(200);
    expect(await page.evaluate(() => [document.activeElement!.matches("#tall :focus-visible"), getComputedStyle(document.activeElement!).outlineColor])).toEqual([true, "rgb(1, 2, 3)"]);
    await page.mouse.click(1100, 600);
    await page.waitForTimeout(1500);
    const folded = await size();
    expect(open[1]).toBeGreaterThan(56);
    expect(folded).toEqual([open[1], open[1]]);
});
