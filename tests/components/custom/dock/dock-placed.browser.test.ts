// A dock where a page puts it, in a REAL ENGINE: its travel in a wrapper that moves as the dock
// changes width, the picture of a menu's button as the menu grows from it, and the one mark of a
// dock that holds places and a strip.

import type { Browser, Page } from "playwright";
import { afterAll, beforeAll, expect, it } from "vitest";
import { buildPage, launch } from "../../presentations/harness";

type Fixture = { fixture: { mount(): void; join(): Promise<void>; turn(open: boolean): Promise<void>; land(): void } };

let browser: Browser;
let page: Page;

beforeAll(async () => {
    const built = await buildPage(false, "../custom/dock/dock-placed.fixture.ts");
    browser = await launch();
    page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.setContent(`<!doctype html><html><head><style>${built.sheet}</style></head><body></body></html>`);
    await page.addScriptTag({ content: built.bundle });
    await page.evaluate(() => (window as unknown as Fixture).fixture.mount());
    await page.waitForTimeout(600);
}, 180_000);

afterAll(async () => {
    await browser?.close();
});

it("a bar in a wrapper the page centres travels from where it stood", async () => {
    const seat = () => page.evaluate(() => document.querySelector("[data-more]")!.getBoundingClientRect().left);
    for (const open of [true, false]) {
        const before = await seat();
        await page.evaluate((open) => (window as unknown as Fixture).fixture.turn(open), open);
        const first = await seat();
        await page.evaluate(() => (window as unknown as Fixture).fixture.land());
        await page.waitForTimeout(400);
        const after = await seat();
        expect(Math.abs(after - before)).toBeGreaterThan(50);
        expect(Math.abs(first - before)).toBeLessThan(1);
    }
}, 30_000);

it("a menu's button keeps its picture as the menu grows from it and goes back", async () => {
    // Every frame's picture, and the button's own look at rest.
    await page.evaluate(() => {
        const look = (root: Element) => [...root.querySelectorAll("svg")].filter((m) => m.getClientRects().length > 0).map((m) => `${m.hasAttribute("data-dots") ? "dots" : "arrow"} ${Math.round(m.getBoundingClientRect().width)}`).join();
        const told = window as unknown as { rest: string; seen: string[] };
        [told.rest, told.seen] = [look(document.querySelector("[data-more]")!), []];
        const frame = () => {
            const copy = document.querySelector(".grow-ghost");
            if (copy) told.seen.push(look(copy));
            requestAnimationFrame(frame);
        };
        frame();
    });
    for (const way of [() => page.click("[data-more]"), () => page.keyboard.press("Escape")]) {
        await page.evaluate(() => void ((window as unknown as { seen: string[] }).seen = []));
        await way();
        await page.waitForTimeout(700);
        const { rest, seen } = await page.evaluate(() => {
            const { rest, seen } = window as unknown as { rest: string; seen: string[] };
            return { rest, seen };
        });
        expect(rest).toMatch(/^dots \d+$/);
        expect(new Set(seen)).toEqual(new Set([rest]));
    }
}, 30_000);

it("the places and the strip of one dock have one mark and one quiet ink", async () => {
    const of = (selector: string, name: "color" | "backgroundColor") =>
        page.evaluate(([selector, name]) => {
            // As it is painted: the two are written in different colour spaces.
            const pen = document.createElement("canvas").getContext("2d")!;
            pen.fillStyle = getComputedStyle(document.querySelector(selector)!)[name];
            pen.fillRect(0, 0, 1, 1);
            return [...pen.getImageData(0, 0, 1, 1).data];
        }, [selector, name] as const);
    for (const dark of [false, true]) {
        await page.evaluate((dark) => document.documentElement.classList.toggle("dark", dark), dark);
        await page.mouse.move(700, 800);
        await page.waitForTimeout(500);
        expect(await of("#both .segmented-indicator", "backgroundColor")).toEqual(await of("#both [aria-current]", "backgroundColor"));
        expect(await of("#both .segmented-tab:not([data-active])", "color")).toEqual(await of("#both [data-place]:not([aria-current])", "color"));
        expect(await of("#both .segmented-tab[data-active]", "color")).toEqual(await of("#both [aria-current]", "color"));
    }
}, 30_000);

it("a rail in a wrapper that sticks stays where it is as a seat joins after a scroll up", async () => {
    const first = () => page.evaluate(() => document.querySelector("#rail [data-place]")!.getBoundingClientRect().top);
    await page.evaluate(() => scrollTo(0, 800));
    await page.waitForTimeout(300);
    // The dock's last reading is made here: a seat joins, and its travel lands.
    await page.evaluate(() => (window as unknown as Fixture).fixture.join());
    await page.evaluate(() => (window as unknown as Fixture).fixture.land());
    await page.waitForTimeout(400);
    await page.evaluate(() => scrollTo(0, 500));
    await page.waitForTimeout(300);
    const before = await first();
    await page.evaluate(() => (window as unknown as Fixture).fixture.join());
    const glass = await page.evaluate(() => document.querySelector("#rail")!.getBoundingClientRect().top);
    expect(glass).toBeCloseTo(200, 0);
    expect(Math.abs((await first()) - before)).toBeLessThan(1);
    await page.evaluate(() => (window as unknown as Fixture).fixture.land());
}, 30_000);

it("a separator parts the dock where it ends the region itself, and is drawn anywhere else", async () => {
    const read = (id: string, parts = true) =>
        page.evaluate(([id, parts]) => {
            const dock = document.getElementById(id as string)!;
            const gap = (a: Element, b: Element) => b.getBoundingClientRect().left - a.getBoundingClientRect().right;
            return {
                line: dock.querySelector(".dock-separator")?.getClientRects().length,
                // The outline is one path: a dock parted in two has more corners in it.
                corners: getComputedStyle(dock.querySelector(".dock-glass")!).clipPath.match(/[ac]/gi)!.length,
                gap: parts ? gap(dock.querySelector(".dock-persistent-start")!, dock.querySelector(".dock-controls")!) : 0,
            };
        }, [id, parts] as const);
    const [inner, own] = [await read("inner"), await read("own")];
    expect(inner.line).toBe(1);
    expect(own.line).toBe(0);
    expect(inner.corners).toBe((await read("both", false)).corners);
    expect(own.corners).toBeGreaterThan(inner.corners);
    expect(own.gap).toBeGreaterThan(inner.gap);
}, 30_000);
