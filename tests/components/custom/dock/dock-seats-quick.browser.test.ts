// Seats that change again while the last change still moves, in a REAL ENGINE, in a row and in a side dock.

import type { Browser, Page } from "playwright";
import { afterAll, beforeAll, expect, it } from "vitest";
import { buildPage, launch } from "../../presentations/harness";

type Fixture = { fixture: { mount(): void; turn(next: string[]): Promise<[number, number]> } };

let browser: Browser;
let page: Page;
const threw: string[] = [];

beforeAll(async () => {
    const built = await buildPage(false, "../custom/dock/dock-seats-quick.fixture.ts");
    browser = await launch();
    page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    page.on("pageerror", (e) => threw.push(e.message));
    await page.setContent(`<!doctype html><html><head><style>${built.sheet}</style></head><body></body></html>`);
    await page.addScriptTag({ content: built.bundle });
    await page.evaluate(() => (window as unknown as Fixture).fixture.mount());
    await page.waitForTimeout(600);
}, 180_000);

afterAll(async () => {
    await browser?.close();
});

it("a seat sets out from where it is drawn, however soon the seats change again", async () => {
    const all = ["Plan", "Maps", "Notes", "Team"];
    const far: [number, number][] = [];
    // A row with room for every seat does not scroll under them, whatever is on its way out of it.
    await page.evaluate(() => {
        const run = document.querySelector("#row .dock-run")!;
        const seen = ((window as unknown as { scrolled: number[] }).scrolled = []) as number[];
        const read = () => (seen.push(run.scrollLeft), requestAnimationFrame(read));
        read();
    });
    for (const next of [["Inbox", ...all], all, ["Inbox", "Drafts", ...all], ["Drafts", ...all], all]) {
        far.push(await page.evaluate((next) => (window as unknown as Fixture).fixture.turn(next), next));
        await page.waitForTimeout(80);
    }
    expect(threw).toEqual([]);
    // A frame's own travel between the two readings is a few px.
    expect(far.flat().filter((px) => px > 6), JSON.stringify(far)).toEqual([]);
    await page.waitForTimeout(900);
    expect(await page.evaluate(() => document.querySelectorAll("[data-carried]").length)).toBe(0);
    expect(await page.evaluate(() => Math.max(...(window as unknown as { scrolled: number[] }).scrolled))).toBe(0);
}, 30_000);

it("a row that scrolls comes to rest on its chosen seat, where that is laid and not where it was drawn", async () => {
    const all = ["Plan", "Maps", "Notes", "Team"];
    for (const next of [["Inbox", "Drafts", ...all], all, ["Inbox", ...all]]) {
        await page.evaluate((next) => (window as unknown as Fixture).fixture.turn(next), next);
        await page.waitForTimeout(1400);
    }
    const off = await page.evaluate(() => {
        const [seat, run] = ["#short [data-place=Maps]", "#short .dock-run"].map((s) => document.querySelector(s)!.getBoundingClientRect());
        return seat!.left + seat!.width / 2 - run!.left - run!.width / 2;
    });
    expect(Math.abs(off)).toBeLessThan(1.5);
}, 30_000);
