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
    const at = frames.findIndex((f) => f.pressed);
    expect(at).toBeGreaterThan(0);
    const [before, after] = [frames[at - 1]!, frames[at]!];
    // By less than a frame's way: WebKit's clock can go on between two readings in one frame.
    expect(Math.abs(after.at.f! - before.at.f!)).toBeLessThan(12);
    expect(after.at.f! - frames[0]!.at.f!).toBeLessThan(-10);
    for (const f of frames.slice(at)) expect(Math.abs(f.at.f! - after.at.f!)).toBeLessThan(1.5);
}, 30_000);

it("a press late on its way stops it there too, in a dock with room to spare beside its whole places", async () => {
    const wide = (px: number) => page.evaluate((px) => (document.querySelector<HTMLElement>("#row")!.parentElement!.style.width = `${px}px`), px);
    await wide(240);
    await choose("a");
    const frames = await film({ chosen: "f" }, 400, 150);
    await wide(190);
    const at = frames.findIndex((f) => f.pressed);
    expect(at).toBeGreaterThan(0);
    for (const f of frames.slice(at)) expect(Math.abs(f.at.f! - frames[at - 1]!.at.f!), `${f.t}`).toBeLessThan(6);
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

it("a place pressed as the dock opens is pressed, though its row was rolling in", async () => {
    const hits: string[] = [];
    for (const x of [75, 90]) {
        await choose("a");
        await film({ open: false });
        // A pointer that stood on the dock as it opened never aimed at a place, and its press is held back.
        await page.mouse.move(380, 690);
        await page.evaluate(() => {
            const { fixture } = window as unknown as Fixture;
            fixture.pressed.length = 0;
            addEventListener("pointerdown", (e) => ((window as unknown as { hit?: string }).hit = (e.target as Element).closest<HTMLElement>("[data-place]")?.dataset.place), { capture: true, once: true });
            void fixture.film({ open: true }, 1);
        });
        await page.waitForTimeout(90);
        await page.mouse.move(x, 86);
        await page.mouse.down();
        await page.waitForTimeout(70);
        await page.mouse.up();
        await page.waitForTimeout(500);
        const [hit, pressed] = await page.evaluate(() => [(window as unknown as { hit?: string }).hit, (window as unknown as Fixture).fixture.pressed.join()]);
        // A gap between two places is 8 px, so one of the two presses is on a place.
        if (!hit) continue;
        hits.push(hit);
        expect(pressed).toBe(hit);
    }
    await page.mouse.move(380, 690);
    expect(hits.length).toBeGreaterThan(0);
}, 30_000);

it("a dock folded while its row travels, or turned back as it opens, takes no place on in one step", async () => {
    await choose("a");
    /** The longest step of a place in a 60th of a second, while the row can be seen. */
    const step = (frames: Awaited<ReturnType<typeof film>>) =>
        Math.max(
            ...frames.slice(1).flatMap((f, i) => {
                const was = frames[i]!;
                if (Math.min(f.seen, was.seen) < 0.05) return [0];
                return Object.keys(f.at).map((name) => Math.abs(f.row + f.at[name]! - was.row - was.at[name]!) / Math.max(1, (f.t - was.t) / 16.7));
            }),
        );
    expect(step(await film({ chosen: "d", folds: 40 })), "folded").toBeLessThan(30);
    expect(step((await film({ open: true, folds: 120 })).slice(1)), "turned back").toBeLessThan(30);
    await film({ open: true });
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

/** The middle of a place that can be seen now, the first or the last, in the row `#row`. */
const seen = (k: 0 | -1) =>
    page.evaluate((k) => {
        const port = document.querySelector("#row .dock-run")!.getBoundingClientRect();
        const mids = [...document.querySelectorAll("#row .dock-run [data-place]")].map((el) => el.getBoundingClientRect()).map((b) => (b.left + b.right) / 2);
        return mids.filter((x) => x > port.left + 6 && x < port.right - 6).sort((a, b) => a - b).at(k)!;
    }, k);
/** Press there with the mouse for `ms`, and lift, off the dock where it `leaves`, or tap it with a `finger`: the place that was under it. */
async function press(x: number, ms = 60, leaves = false, finger = false): Promise<string | undefined> {
    await page.evaluate(() => {
        const on = window as unknown as { hit?: string };
        on.hit = undefined;
        addEventListener("pointerdown", (e) => (on.hit = (e.target as Element).closest<HTMLElement>("[data-place]")?.dataset.place), { capture: true, once: true });
    });
    if (finger) await page.touchscreen.tap(x, 86);
    else {
        await page.mouse.move(x, 86);
        await page.mouse.down();
        await page.waitForTimeout(ms);
        if (leaves) await page.mouse.move(x, 300, { steps: 8 });
        await page.mouse.up();
    }
    return page.evaluate(() => (window as unknown as { hit?: string }).hit);
}
const pressed = () => page.evaluate(() => (window as unknown as Fixture).fixture.pressed.splice(0).join());

it("a place pressed as more places join a row on its way is pressed", async () => {
    let hits = 0;
    for (const ms of [20, 35, 50]) {
        await choose("a");
        await pressed();
        await page.evaluate(() => void (window as unknown as Fixture).fixture.film({ chosen: "e", joins: 50 }, 1));
        await page.waitForTimeout(50 + ms);
        const hit = await press(await seen(0));
        await page.waitForTimeout(500);
        // A press can fall between two places.
        expect(await pressed(), `${ms}`).toBe(hit ?? "");
        if (hit) hits++;
        await film({ seats: ["a", "b", "c", "d", "e", "f", "g"] });
    }
    expect(hits).toBeGreaterThan(0);
    await page.mouse.move(380, 690);

    // The places that join go with the ones beside them: as far from the last in every frame as at rest.
    await choose("a");
    const apart = (await film({ chosen: "e", joins: 50 })).filter((f) => f.at.h !== undefined).map((f) => f.at.h! - f.at.g!);
    await film({ seats: ["a", "b", "c", "d", "e", "f", "g"] });
    expect(apart.length).toBeGreaterThan(5);
    expect(Math.max(...apart) - Math.min(...apart)).toBeLessThan(1);
}, 30_000);

it("under Reduce Motion a press just after a place has left the row leaves no travel waiting", async () => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    const waiting: string[] = [];
    for (const from of ["e", "g"])
        for (const ms of [0, 10, 20, 30]) {
            await choose("a");
            await page.evaluate((from) => void (window as unknown as Fixture).fixture.film({ chosen: from }, 1), from);
            await page.waitForTimeout(50);
            await page.evaluate(() => void (window as unknown as Fixture).fixture.film({ seats: ["a", "b", "c", "e", "f", "g"] }, 1));
            await page.waitForTimeout(ms);
            await press(await seen(0), 30);
            await page.waitForTimeout(700);
            if (await page.evaluate(() => document.querySelector("#row")!.hasAttribute("data-carried"))) waiting.push(`${from} ${ms}`);
            await film({ open: false });
            await film({ open: true, seats: ["a", "b", "c", "d", "e", "f", "g"] });
        }
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await pressed();
    await page.mouse.move(380, 690);
    expect(waiting).toEqual([]);
}, 60_000);

it("a place pressed as one comes into the middle of a row on its way is pressed, by a mouse and by a finger, and the row rests on its choice", async () => {
    let hits = 0;
    for (const [ms, finger] of [[20, false], [50, false], [80, false], [20, true], [50, true], [80, true]] as const) {
        await choose("a");
        await pressed();
        await page.evaluate(() => void (window as unknown as Fixture).fixture.film({ chosen: "f", slips: 50 }, 1));
        await page.waitForTimeout(50 + ms);
        const hit = await press(await seen(0), 60, false, finger);
        await page.waitForTimeout(700);
        const got = await pressed();
        const cut = await page.evaluate(() => {
            const [port, place] = ["#row .dock-run", "#row .dock-run [aria-current=page]"].map((s) => document.querySelector(s)!.getBoundingClientRect());
            return Math.max(port!.left - place!.left, place!.right - port!.right);
        });
        await film({ seats: ["a", "b", "c", "d", "e", "f", "g"] });
        // A press can fall between two places.
        expect(got, `${ms} ${finger}`).toBe(hit ?? "");
        expect(cut, `${ms} ${finger}`).toBeLessThan(1);
        if (hit) hits++;
    }
    expect(hits).toBeGreaterThan(3);
    await page.mouse.move(380, 690);
}, 30_000);

it("a mouse that stands at the folded dock's edge as it opens presses no place it has not seen", async () => {
    const stand = (how: string) => page.evaluate((how) => (document.querySelector<HTMLElement>("#row")!.parentElement!.style.justifyContent = how), how);
    await stand("center");
    let hits = 0;
    // The folded dock is 60 px round the middle of its 190. Once more with a dock in one of its places.
    for (const [x, ms, inner] of [[92, 200], [92, 230], [146, 200], [146, 230], [92, 200, true], [92, 230, true], [146, 200, true], [146, 230, true]] as const) {
        await page.evaluate((on) => (window as unknown as Fixture).fixture.nest(on), !!inner);
        await choose("a");
        await pressed();
        await page.evaluate(() => void (window as unknown as Fixture).fixture.film({ open: false }, 1));
        await page.waitForTimeout(ms);
        await page.mouse.move(x, 86);
        await page.waitForFunction(() => !document.querySelector("#row")!.classList.contains("collapsed"), null, { polling: 8, timeout: 2000 });
        await page.waitForTimeout(60);
        if (await press(x, 40)) hits++;
        await page.waitForTimeout(500);
        expect(await pressed(), `${x} ${ms} ${inner}`).toBe("");
        await page.mouse.move(380, 690);
        await film({ open: true });
    }
    await page.evaluate(() => (window as unknown as Fixture).fixture.nest(false));
    await stand("");
    expect(hits).toBeGreaterThan(0);
}, 30_000);

it("a mouse that presses a row on its way and leaves the dock lets it go on to its chosen place", async () => {
    let hits = 0;
    for (const ms of [40, 60, 80, 100]) {
        await choose("a");
        await pressed();
        await page.evaluate(() => void (window as unknown as Fixture).fixture.film({ chosen: "f" }, 1));
        await page.waitForTimeout(ms);
        // On the place the row's near end cuts, which a press used to bring in whole.
        const edge = await page.evaluate(() => document.querySelector("#row .dock-run")!.getBoundingClientRect().left + 10);
        if (await press(edge, 60, true)) hits++;
        await page.waitForTimeout(600);
        const cut = await page.evaluate(() => {
            const [port, place] = ["#row .dock-run", "#row .dock-run [data-place=f]"].map((s) => document.querySelector(s)!.getBoundingClientRect());
            return Math.max(port!.left - place!.left, place!.right - port!.right);
        });
        expect(await pressed()).toBe("");
        expect(cut, `${ms}`).toBeLessThan(1);
    }
    expect(hits).toBeGreaterThan(0);
    await page.mouse.move(380, 690);
}, 30_000);

it("a place pressed after a press on the page, as the dock folds from it, is pressed", async () => {
    await choose("a");
    await pressed();
    await page.mouse.move(380, 690);
    await page.mouse.down();
    await page.mouse.up();
    await page.waitForTimeout(40);
    const hit = await press(await seen(0));
    await page.waitForTimeout(700);
    expect(hit).toBeTruthy();
    expect(await pressed()).toBe(hit);
    await page.mouse.move(380, 690);
    await film({ open: true });
}, 30_000);

it("a place held as the dock folds and another joins before it stays under the hand and is pressed", async () => {
    await choose("a");
    await pressed();
    const x = (await page.locator("#row .dock-run [data-place=b]").boundingBox())!.x;
    await page.mouse.move(x + 22, 86);
    await page.mouse.down();
    await page.evaluate(() => void (window as unknown as Fixture).fixture.film({ open: false, seats: ["h", "a", "b", "c", "d", "e", "f", "g"] }, 1));
    await page.waitForTimeout(50);
    const at = (await page.locator("#row .dock-run [data-place=b]").boundingBox())!.x;
    await page.mouse.up();
    await page.waitForTimeout(600);
    expect(Math.abs(at - x)).toBeLessThan(2);
    expect(await pressed()).toBe("b");
    await page.mouse.move(380, 690);
    await film({ open: true, seats: ["a", "b", "c", "d", "e", "f", "g"] });
}, 30_000);

it("the plate goes on as the dock folds under it, though the row stood still", async () => {
    await choose("a");
    const frames = (await film({ chosen: "b", folds: 40 }, 200)).filter((f) => f.t > 40 && f.seen > 0.05);
    expect(frames.length).toBeGreaterThan(2);
    for (const f of frames) expect(Math.abs((f.plate?.[1] ?? 0) - 44), `${f.t}`).toBeLessThan(0.5);
    await film({ open: true });
}, 30_000);

it("half way between two places, what the lifted plate's edge crosses stands where the place does", async () => {
    await choose("d");
    const seat = (await page.locator("#row .dock-run [data-place=d]").boundingBox())!;
    await page.mouse.move(seat.x + 22, seat.y + 22);
    await page.waitForTimeout(100);
    await page.mouse.down();
    await page.mouse.move(seat.x + 22 + 26, seat.y + 22, { steps: 6 });
    await page.waitForTimeout(500);
    const off = await page.evaluate(() => {
        const mid = (el: Element) => ((b) => (b.left + b.right) / 2)(el.getBoundingClientRect());
        const copies = document.querySelectorAll("#row .glass-lens__seat svg");
        return [...document.querySelectorAll("#row .dock-run [data-place] svg")].map((el, i) => Math.abs(mid(el) - mid(copies[i]!))).slice(3, 5);
    });
    await page.mouse.up();
    await page.mouse.move(380, 690);
    await page.waitForTimeout(500);
    for (const px of off) expect(px).toBeLessThan(1);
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
