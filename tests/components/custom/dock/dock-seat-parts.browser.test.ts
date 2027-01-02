// A seat's parts in a REAL ENGINE: the ring on a button whose list Escape closed, where a count stands, a word cut short
// at its end, the Tab stop after a script's focus, and a dock round a box that grows by itself.

import type { Browser, Page } from "playwright";
import { afterAll, beforeAll, expect, it } from "vitest";
import { buildPage, launch } from "../../presentations/harness";

type Fixture = { fixture: typeof import("./dock-seat-parts.fixture") };

let browser: Browser;
let page: Page;

beforeAll(async () => {
    const built = await buildPage(false, "../custom/dock/dock-seat-parts.fixture.ts");
    browser = await launch();
    page = await browser.newPage({ viewport: { width: 1100, height: 700 } });
    await page.setContent(`<!doctype html><html><head><style>${built.sheet}</style></head><body></body></html>`);
    await page.addScriptTag({ content: built.bundle });
}, 180_000);
afterAll(async () => {
    await browser?.close();
});

const mount = async (name: Parameters<Fixture["fixture"]["mount"]>[0]) => {
    await page.evaluate((name) => (window as unknown as Fixture).fixture.mount(name), name);
    await page.waitForTimeout(400);
};

it("a list opened by a pointer and closed with Escape leaves the keyboard's ring on its button, and one closed by a pointer leaves none", async () => {
    await mount("lists");
    for (const name of ["select", "menu", "dock select", "dock menu"]) {
        const ring = () =>
            page.evaluate((name) => {
                const el = document.querySelector(`[data-opens="${name}"]`)!;
                const { outlineStyle, outlineWidth, outlineColor } = getComputedStyle(el);
                return [el.matches(":focus-visible"), outlineStyle !== "none" && Number.parseFloat(outlineWidth) >= 2 && !/, 0\)$/.test(outlineColor)];
            }, name);
        const opens = async () => {
            await page.click(`[data-opens="${name}"]`);
            await page.waitForTimeout(350);
        };
        await opens();
        await page.keyboard.press("Escape");
        await page.waitForTimeout(500);
        expect(await ring(), `${name}, Escape`).toEqual([true, true]);
        await opens();
        await page.mouse.click(900, 600);
        await page.waitForTimeout(500);
        expect(await ring(), `${name}, a press`).toEqual([false, false]);
    }
}, 60_000);

it("a count lies on no letter, and a seat with an icon and a word is as high as its row", async () => {
    await mount("counts");
    const read = await page.evaluate(() => (window as unknown as Fixture).fixture.counted());
    expect(read.length).toBe(18);
    for (const [i, { on, apart }] of read.entries()) {
        expect(on, `${i}`).toBeLessThan(0.1);
        expect(apart, `${i}`).toBeLessThan(0.6);
    }
}, 30_000);

it("a word cut short at its end keeps its accents and its tails", async () => {
    await mount("words");
    const cut = await page.evaluate(() =>
        [...document.querySelectorAll(".truncate")].map((el) => {
            const range = document.createRange();
            range.selectNodeContents(el.firstChild!);
            const [box, ink] = [el.getBoundingClientRect(), range.getBoundingClientRect()];
            return Math.max(box.top - ink.top, ink.bottom - box.bottom);
        }),
    );
    expect(cut.length).toBe(2);
    for (const px of cut) expect(px).toBeLessThanOrEqual(0.5);
}, 30_000);

it("a place that takes focus from a script or a press is the Tab stop", async () => {
    await mount("places");
    const stops = () => page.evaluate(() => [...document.querySelectorAll<HTMLElement>("[data-place]")].filter((el) => el.tabIndex === 0).map((el) => el.dataset.place));
    const focus = (name: string) => page.evaluate((name) => document.querySelector<HTMLElement>(`[data-place=${name}]`)!.focus(), name);
    expect(await stops()).toEqual(["a"]);
    for (const name of ["c", "y", "b"]) {
        await focus(name);
        expect(await stops()).toEqual([name]);
    }
    await page.keyboard.press("ArrowRight");
    expect(await stops()).toEqual(["c"]);
    await page.evaluate(() => (document.activeElement as HTMLElement).blur());
    expect(await stops()).toEqual(["c"]);
}, 30_000);

it("a dock and its plate go with a box in it that grows in every frame, and sets out no more than it has to", async () => {
    await mount("box");
    const { sets, frames, off, plate, after } = await page.evaluate(() => (window as unknown as Fixture).fixture.grows());
    expect(frames).toBeGreaterThan(12);
    expect(sets / frames).toBeLessThan(0.7);
    expect(off).toBeLessThan(8);
    expect(plate).toBeLessThan(2);
    expect(after).toBeLessThan(60);
}, 30_000);

it("a place pressed while the dock folds, as it can still be seen, is pressed", async () => {
    await mount("folds");
    const lost: string[] = [];
    let hits = 0;
    for (const ms of [5, 15, 20, 24, 26, 28, 30, 32]) {
        const box = (await page.locator("#dock .dock-run [data-place=a]").boundingBox())!;
        await page.evaluate(() => {
            const { fixture } = window as unknown as Fixture;
            fixture.pressed.length = 0;
            addEventListener("pointerdown", (e) => ((window as unknown as { hit?: string }).hit = (e.target as Element).closest<HTMLElement>("[data-place]")?.dataset.place), { capture: true, once: true });
            fixture.fold(true);
        });
        await page.waitForTimeout(ms);
        await page.mouse.move(box.x + 22, box.y + 22);
        await page.mouse.down();
        await page.waitForTimeout(50);
        await page.mouse.up();
        await page.waitForTimeout(500);
        const [hit, got] = await page.evaluate(() => [(window as unknown as { hit?: string }).hit ?? "", (window as unknown as Fixture).fixture.pressed.join()]);
        if (hit) hits++;
        if (got !== hit) lost.push(`${ms}: ${hit} > ${got}`);
        await page.mouse.move(900, 600);
        await page.evaluate(() => (window as unknown as Fixture).fixture.fold(false));
        await page.waitForTimeout(500);
    }
    expect(lost).toEqual([]);
    expect(hits).toBeGreaterThan(0);
}, 30_000);
