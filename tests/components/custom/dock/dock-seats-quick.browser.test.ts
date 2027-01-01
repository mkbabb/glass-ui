// Seats that change again while the last change still moves, in a REAL ENGINE, in a row and in a side dock.

import type { Browser, Page } from "playwright";
import { afterAll, beforeAll, expect, it } from "vitest";
import { buildPage, launch } from "../../presentations/harness";

type Step = { at: number; seats?: string[]; chosen?: string };
type Fixture = { fixture: { mount(): void; turn(next: string[]): Promise<number[]>; follow(steps: Step[]): Promise<{ step: number; off: number; mark: number; scrolled: number[] }> } };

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
    const far: number[][] = [];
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

it("a row that scrolls moves no seat as its seats change, and comes to rest on its chosen one", async () => {
    const all = ["Plan", "Maps", "Notes", "Team"];
    const far: number[] = [];
    const frames = () => page.evaluate(() => (window as unknown as { scrolled: number[] }).scrolled.splice(0));
    await page.evaluate(() => {
        const run = document.querySelector("#short .dock-run")!;
        const seen = ((window as unknown as { scrolled: number[] }).scrolled = []) as number[];
        const read = () => (seen.push(run.scrollLeft), requestAnimationFrame(read));
        read();
    });
    for (const next of [["Inbox", "Drafts", ...all], ["Inbox", "Drafts", "Plan", "Maps", "Team"], all, ["Inbox", ...all]]) {
        await frames();
        far.push((await page.evaluate((next) => (window as unknown as Fixture).fixture.turn(next), next))[1]!);
        await page.waitForTimeout(1400);
        // The offset is written once, before they set out. A seat on its way past the end lengthens the range,
        // and a rest read against that would write it again.
        const at = (await frames()).slice(1);
        expect(Math.max(...at) - Math.min(...at), JSON.stringify(at)).toBeLessThan(1);
    }
    expect(far.filter((px) => px > 6), JSON.stringify(far)).toEqual([]);
    const off = await page.evaluate(() => {
        const [seat, run] = ["#short [data-place=Maps]", "#short .dock-run"].map((s) => document.querySelector(s)!.getBoundingClientRect());
        return seat!.left + seat!.width / 2 - run!.left - run!.width / 2;
    });
    expect(Math.abs(off)).toBeLessThan(1.5);
}, 30_000);

const every = ["Inbox", "Drafts", "Plan", "Maps", "Notes", "Team", "Files", "People"];
const but = (...names: string[]) => every.filter((name) => !names.includes(name));
it.each<[string, string[], Step[]]>([
    ["the last is chosen as two leave", every, [{ at: 0, seats: but("Notes", "Team"), chosen: "People" }]],
    ["one is chosen 60 ms before two join", but("Inbox", "Drafts"), [{ at: 0, chosen: "Team" }, { at: 60, seats: every }]],
    ["two join 60 ms before one is chosen", but("Inbox", "Drafts"), [{ at: 0, seats: every }, { at: 60, chosen: "Team" }]],
    ["the last is chosen 60 ms before two leave", every, [{ at: 0, chosen: "People" }, { at: 60, seats: but("Notes", "Team") }]],
    ["two leave 60 ms before the last is chosen", every, [{ at: 0, seats: but("Notes", "Team") }, { at: 60, chosen: "People" }]],
])("a row that scrolls goes to its new seat in one travel: %s", async (_, from, steps) => {
    const follow = (steps: Step[]) => page.evaluate((steps) => (window as unknown as Fixture).fixture.follow(steps), steps);
    await follow([{ at: 0, seats: from, chosen: "Plan" }]);
    const { step, off, mark, scrolled } = await follow(steps);
    console.log(_, Math.round(step), off, mark, scrolled.map(Math.round).join(" "));
    expect(step, JSON.stringify(scrolled)).toBeLessThan(50);
    expect(off).toBeLessThan(1.5);
    // The chosen mark goes with its seat, and is on it as it lands.
    expect(mark).toBeLessThan(2);
    expect(threw).toEqual([]);
}, 30_000);
