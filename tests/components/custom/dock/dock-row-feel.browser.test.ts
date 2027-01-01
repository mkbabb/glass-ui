// A dock's row under a hand, in a REAL ENGINE: the row and the chosen plate arrive together, the plate is a
// circle, the row shows that it goes on as it opens, and a lifted plate stays inside the dock.

import type { Browser, Page } from "playwright";
import { afterAll, beforeAll, expect, it } from "vitest";
import { buildPage, launch } from "../../presentations/harness";

type Fixture = { fixture: typeof import("./dock-row-feel.fixture") };
type Change = Parameters<Fixture["fixture"]["film"]>[0];

let browser: Browser;
let page: Page;

beforeAll(async () => {
    const built = await buildPage(false, "../custom/dock/dock-row-feel.fixture.ts");
    browser = await launch();
    page = await browser.newPage({ viewport: { width: 390, height: 700 }, hasTouch: true });
    await page.setContent(`<!doctype html><html><head><style>${built.sheet}</style></head><body></body></html>`);
    await page.addScriptTag({ content: built.bundle });
    await page.evaluate(() => (window as unknown as Fixture).fixture.mount());
    await page.waitForTimeout(600);
}, 180_000);
afterAll(async () => {
    await browser?.close();
});

const film = (change: Change, ms?: number, holds?: number) => page.evaluate(([c, ms, h]) => (window as unknown as Fixture).fixture.film(c, ms, h), [change, ms, holds] as const);
const choose = (name: string) => page.evaluate((name) => (window as unknown as Fixture).fixture.choose(name), name);

it("the row and the plate go to the next places on one clock, and the plate is a circle all the way", async () => {
    await choose("b");
    const frames = await film({ chosen: "d" });
    const moving = frames.filter((f) => f.plate);
    expect(moving.length).toBeGreaterThan(5);
    for (const f of moving) expect(Math.abs(f.plate![1] - 44), `${f.t}`).toBeLessThan(0.5);
    // How much of its way each has left: the row's, and the plate's along the places.
    const [first, last] = [frames[0]!, frames.at(-1)!];
    const row = (f: (typeof frames)[0]) => (f.at.d! - last.at.d!) / (first.at.d! - last.at.d!);
    const plate = (f: (typeof frames)[0]) => (f.at.d! - f.plate![0]) / (first.at.d! - first.at.b!);
    expect(first.at.d! - last.at.d!).toBeGreaterThan(90);
    for (const f of moving) expect(Math.abs(row(f) - plate(f)), `${f.t}: ${row(f)} ${plate(f)}`).toBeLessThan(0.02);
}, 30_000);

it("a press on the row on its way stops it where it is drawn", async () => {
    await choose("b");
    const frames = await film({ chosen: "f" }, 500, 70);
    const at = frames.findIndex((f, i) => i > 0 && f.t - frames[i - 1]!.t < 4 && f.offset !== frames[i - 1]!.offset);
    expect(at).toBeGreaterThan(0);
    const [before, after] = [frames[at - 1]!, frames[at]!];
    expect(Math.abs(after.at.f! - before.at.f!)).toBeLessThan(6);
    expect(after.at.f! - frames[0]!.at.f!).toBeLessThan(-10);
    for (const f of frames.slice(at)) expect(Math.abs(f.at.f! - after.at.f!)).toBeLessThan(1.5);
}, 30_000);

it("a row longer than its room comes in from further along as the dock opens; not under Reduce Motion, nor a row that fits", async () => {
    await choose("a");
    const off = (frames: Awaited<ReturnType<typeof film>>) => Math.min(...frames.slice(1).map((f) => f.at.a! - frames.at(-1)!.at.a!));
    const opens = async (seats?: string[]) => {
        await film({ open: false, seats });
        return film({ open: true });
    };
    const frames = await opens();
    expect(off(frames)).toBeLessThan(-52);
    expect(new Set(frames.slice(1).map((f) => f.offset)).size).toBe(1);
    await page.emulateMedia({ reducedMotion: "reduce" });
    expect(off(await opens())).toBeGreaterThan(-1);
    await page.emulateMedia({ reducedMotion: "no-preference" });
    expect(off(await opens(["a", "b", "c"]))).toBeGreaterThan(-1);
    await film({ seats: ["a", "b", "c", "d", "e", "f", "g"] });
}, 30_000);

it("a lifted plate stays inside the dock, with no line round it", async () => {
    await choose("d");
    const seat = (await page.locator("#row .dock-run [data-place=d]").boundingBox())!;
    await page.mouse.move(seat.x + 22, seat.y + 22);
    await page.waitForTimeout(100);
    await page.mouse.down();
    await page.waitForTimeout(500);
    const read = await page.evaluate(() => {
        const [glass, near] = ["#row.glass-dock", "#row .glass-lens__near"].map((s) => document.querySelector(s)!.getBoundingClientRect());
        return { height: near!.height, over: near!.top - glass!.top, under: glass!.bottom - near!.bottom, line: getComputedStyle(document.querySelector("#row .glass-lens__edge")!).opacity };
    });
    await page.mouse.up();
    await page.mouse.move(380, 690);
    expect(read.height).toBeGreaterThan(44);
    expect(read.height).toBeLessThanOrEqual(52);
    expect(Math.min(read.over, read.under)).toBeGreaterThan(1);
    expect(read.line).toBe("0");
}, 30_000);

it("the chosen place's sign is larger and the others' smaller, in seats of one size", async () => {
    await choose("b");
    const read = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>("#row .dock-run [data-place]")].map((el) => [el.offsetWidth, el.getBoundingClientRect().width, getComputedStyle(el.querySelector("svg")!).scale]));
    expect(new Set(read.map((r) => `${r[0]} ${r[1]}`)).size).toBe(1);
    expect(read.map((r) => r[2])).toEqual(["0.9", "1.06", "0.9", "0.9", "0.9", "0.9", "0.9"]);
});

it("a row of icons right to left shows whole places", async () => {
    await choose("d");
    const cut = await page.evaluate(() => {
        const port = document.querySelector("#rtl .dock-run")!.getBoundingClientRect();
        // What shows of a place, less than all of it: the row's clip stands 4 px past its end places.
        return [...document.querySelectorAll("#rtl .dock-run [data-place]")].map((el) => el.getBoundingClientRect()).map((b) => Math.min(b.right, port.right) - Math.max(b.left, port.left)).filter((px) => px > 4.5 && px < 43.5);
    });
    expect(cut).toEqual([]);
});
