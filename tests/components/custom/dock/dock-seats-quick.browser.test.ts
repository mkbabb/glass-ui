// Seats that change again while the last change still moves, in a REAL ENGINE, in a row and in a side dock.

import type { Browser, Page } from "playwright";
import { afterAll, beforeAll, expect, it } from "vitest";
import { buildPage, engineName, launch } from "../../presentations/harness";

type Step = { at: number; seats?: string[]; chosen?: string; called?: Record<string, string>; open?: boolean; lands?: boolean; room?: number };
type Which = "short" | "rtl" | "tall" | "fold";
type Fixture = { fixture: { mount(): void; turn(next: string[]): Promise<number[]>; follow(steps: Step[], which?: Which): Promise<{ step: number; off: number; cut: number; mark: number; longer: number; scrolled: number[] }> } };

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
const follow = (steps: Step[], which: Which) => page.evaluate(([steps, which]) => (window as unknown as Fixture).fixture.follow(steps, which), [steps, which] as const);
const longer = { Drafts: "Drafts and more" };
const moved = ["Inbox", "Drafts", "Plan", "Notes", "Team", "Maps", "Files", "People"];
const turned = [{ at: 0, chosen: "Team" }, { at: 90, seats: every }, { at: 90, chosen: "Inbox" }];
it.each<[string, Which, string[], string, Step[]]>([
    ["the last is chosen as two leave", "short", every, "Plan", [{ at: 0, seats: but("Notes", "Team"), chosen: "People" }]],
    ["one is chosen 60 ms before two join", "short", but("Inbox", "Drafts"), "Plan", [{ at: 0, chosen: "Team" }, { at: 60, seats: every }]],
    ["two join 60 ms before one is chosen", "short", but("Inbox", "Drafts"), "Plan", [{ at: 0, seats: every }, { at: 60, chosen: "Team" }]],
    ["the last is chosen 60 ms before two leave", "short", every, "Plan", [{ at: 0, chosen: "People" }, { at: 60, seats: but("Notes", "Team") }]],
    ["two leave 60 ms before the last is chosen", "short", every, "Plan", [{ at: 0, seats: but("Notes", "Team") }, { at: 60, chosen: "People" }]],
    ["another is chosen in the frame two join, on a glide", "short", but("Plan", "Maps"), "Inbox", turned],
    ["the same, right to left", "rtl", but("Plan", "Maps"), "Inbox", turned],
    ["the last is chosen and nothing else", "short", every, "Notes", [{ at: 0, chosen: "People" }]],
    ["a seat is renamed 100 ms after two join", "short", but("Plan", "Maps"), "Team", [{ at: 0, seats: every }, { at: 100, called: longer }]],
    ["a seat is renamed 100 ms after one is chosen", "rtl", every, "Inbox", [{ at: 0, chosen: "Team" }, { at: 100, called: longer }]],
    ["two join well after a seat is renamed", "short", but("Plan", "Maps"), "Team", [{ at: 0, called: longer }, { at: 700, seats: every }]],
    ["three leave 40 ms after one is chosen, in a side dock", "tall", but("Maps"), "Notes", [{ at: 0, chosen: "Files" }, { at: 40, seats: ["Notes", "Team", "Files", "People"] }]],
    ["another is chosen 90 ms after the last, right to left", "rtl", every, "Plan", [{ at: 0, chosen: "People" }, { at: 90, chosen: "Maps" }]],
    ["the last is chosen and the first again at once", "short", every, "Notes", [{ at: 0, chosen: "People" }, { at: 0, chosen: "Notes" }]],
    ["the seats take another order", "short", every, "Notes", [{ at: 0, seats: moved }]],
    ["the seats take another order, in a side dock", "tall", every, "Notes", [{ at: 0, seats: moved }]],
    ["a seat is renamed in the frame the seats land", "short", but("Plan", "Maps"), "Team", [{ at: 0, seats: every }, { at: 300, called: longer, lands: true }]],
    ["a seat is renamed at rest", "short", every, "Team", [{ at: 300, called: longer }]],
])("a row that scrolls goes to its new seat in one travel: %s", async (_, which, from, first, steps) => {
    await follow([{ at: 0, seats: from, chosen: first, called: {} }], which);
    const { step, off, cut, mark, longer, scrolled } = await follow(steps, which);
    console.log(_, Math.round(step), off, cut, mark, longer, scrolled.map(Math.round).join(" "));
    // With no seat changed the travel is the browser's own glide. WebKit's, turned back, is read still for two or
    // three frames and then where it had got to: 40 px on, or 72 on a busy machine.
    const glides = !steps.some((step) => step.seats || step.called);
    expect(step, JSON.stringify(scrolled)).toBeLessThan(which === "tall" ? 40 : glides && engineName === "webkit" ? 100 : 50);
    // A side dock that shows two places has no middle one: its chosen place rests half a place from it.
    expect(off).toBeLessThan(which === "tall" ? 24.5 : 1.5);
    expect(cut).toBeLessThan(1);
    // The chosen mark goes with its seat, and is on it as it lands.
    if (steps.some((step) => step.chosen)) expect(mark).toBeLessThan(2);
    // The mark makes the row no longer, where no seat does.
    if (glides) expect(longer).toBe(0);
    expect(threw).toEqual([]);
}, 30_000);

it.each<[string, Step[], Step[]]>([
    ["another was chosen folded", [{ at: 0, chosen: "Files" }], [{ at: 0, open: true }]],
    ["two leave on the way", [], [{ at: 0, open: true }, { at: 260, seats: but("Inbox", "Maps") }]],
])("a side dock that opens moves no seat in one frame: %s", async (_, folded, steps) => {
    await follow([{ at: 0, seats: every, chosen: "Notes", called: {}, open: true }], "fold");
    await follow([{ at: 0, open: false }, ...folded.map((step) => ({ ...step, at: 700 }))], "fold");
    const { step, cut, scrolled } = await follow(steps, "fold");
    console.log(_, Math.round(step), cut, scrolled.join(" "));
    expect(step, JSON.stringify(scrolled)).toBeLessThan(30);
    expect(cut).toBeLessThan(1);
    await follow([{ at: 0, open: false }], "fold");
}, 30_000);

it.each<[string, Step]>([
    ["one seat joins first", { at: 0, seats: ["Budget", ...every] }],
    ["it has less height", { at: 0, room: 200 }],
])("a side dock that has opened keeps its chosen seat whole: %s", async (_, change) => {
    await follow([{ at: 0, seats: every, chosen: "Inbox", called: {}, room: 260, open: true }], "fold");
    // Folded on its first seats, it opens with the chosen one at its foot, and rests there.
    await follow([{ at: 0, open: false }, { at: 700, chosen: "Notes" }], "fold");
    const before = await follow([{ at: 0, open: true }], "fold");
    const { step, cut, scrolled } = await follow([change], "fold");
    console.log(_, before.scrolled.join(" "), Math.round(step), cut, scrolled.join(" "));
    expect(before.cut).toBeLessThan(1);
    expect(cut).toBeLessThan(1);
    expect(threw).toEqual([]);
    await follow([{ at: 0, open: false, room: 260 }], "fold");
}, 30_000);

const onRun = (which: Which) => page.locator(`#${which} .dock-run`).boundingBox().then((b) => [b!.x + b!.width / 2, b!.y + b!.height / 2] as const);

it("a wheel just before the seats change throws no row", async () => {
    const steps: [Which, string[], string, Step[]][] = [
        ["short", but("Inbox", "Drafts"), "Notes", [{ at: 120, chosen: "Files" }, { at: 180, seats: every }]],
        ["rtl", every, "Notes", [{ at: 120, seats: but("Inbox", "Drafts") }]],
    ];
    for (const [which, seats, chosen, plan] of steps) {
        await follow([{ at: 0, seats, chosen, called: {} }], which);
        await page.mouse.move(...(await onRun(which)));
        const done = follow(plan, which);
        await page.waitForTimeout(60);
        await page.mouse.wheel(20, 0);
        const { step, scrolled } = await done;
        expect(step, `${which} ${JSON.stringify(scrolled)}`).toBeLessThan(50);
    }
    await page.mouse.move(700, 800);
}, 30_000);

it.runIf(engineName === "chromium")("a finger that lifts as the seats travel sends the row to its chosen seat from there", async () => {
    await follow([{ at: 0, seats: but("Inbox", "Drafts"), chosen: "Notes", called: {} }], "short");
    const [x, y] = await onRun("short");
    const cdp = await page.context().newCDPSession(page);
    const finger = (type: "touchStart" | "touchMove" | "touchEnd", dx: number) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x: x - dx, y }] });
    const done = follow([{ at: 120, chosen: "Files" }, { at: 180, seats: every }], "short");
    await finger("touchStart", 0);
    for (let i = 1; i <= 20; i++) await finger("touchMove", i < 6 ? i * 8 : 40).then(() => page.waitForTimeout(8));
    await finger("touchEnd", 0);
    const { step, off, scrolled } = await done;
    expect(step, JSON.stringify(scrolled)).toBeLessThan(50);
    expect(off).toBeLessThan(1.5);
}, 30_000);
