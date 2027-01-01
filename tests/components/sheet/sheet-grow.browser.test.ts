// A sheet with stops that grows out of a button: to the stop it opens at, dragged to another, and
// back into the button from there. The trips are read from the keyframes the browser plays, so no
// frame is timed.
import { afterAll, beforeAll, expect, it } from "vitest";
import type { Browser, Page } from "playwright";
import { buildPage, launch, record, type Built } from "../presentations/harness";

let browser: Browser;
let built: Built;
beforeAll(async () => {
    built = await buildPage(false, "../sheet/sheet-grow.fixture.ts");
    browser = await launch();
}, 180_000);
afterAll(() => browser?.close());

const PLATE = '[data-slot="sheet-content"]';
const BUTTON = { l: 315, t: 771, r: 371, b: 827 };

async function onPage(run: (page: Page) => Promise<void>): Promise<void> {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
    try {
        const page = await context.newPage();
        page.setDefaultTimeout(5_000);
        await page.setContent(`<!doctype html><meta name="viewport" content="width=device-width"><style>${built.sheet}</style><body></body>`);
        await page.addScriptTag({ content: built.bundle });
        await page.evaluate(() => (window as any).fixture.mount());
        await run(page);
    } finally {
        await context.close();
    }
}
/** The cut's box at one end of the trip that plays, its corner, and the plate's box under it. */
const cut = (page: Page, end: 0 | -1) =>
    page.evaluate(
        ([sel, end]) => {
            const plate = document.querySelector<HTMLElement>(sel as string)!;
            const keys = plate.getAnimations().map((a) => (a.effect as KeyframeEffect).getKeyframes()).find((k) => k[0] && "clipPath" in k[0]);
            if (!keys) return null;
            const px = (text: string) => text.match(/-?[\d.]+(?=px)/g)!.map(Number);
            const [sides, round] = (keys.at(end as number)!.clipPath as string).split("round").map(px);
            const [top, right = top, bottom = top, left = right] = sides! as [number, ...number[]];
            const box = plate.getBoundingClientRect();
            return { l: box.left + left, t: box.top + top, r: box.right - right, b: box.bottom - bottom, corner: round![0]!, height: box.height };
        },
        [PLATE, end] as const,
    );
const moving = (page: Page) => page.waitForFunction((sel) => !!document.querySelector(sel)?.getAnimations().some((a) => "clipPath" in ((a.effect as KeyframeEffect).getKeyframes()[0] ?? {})), PLATE);
const still = (page: Page) => page.waitForFunction((sel) => !document.querySelector("[data-growing]") && !document.querySelector(sel)?.getAnimations().length, PLATE);
const rest = (page: Page) =>
    page.evaluate((sel) => {
        const plate = document.querySelector(sel)!;
        const [box, style] = [plate.getBoundingClientRect(), getComputedStyle(plate)];
        return { top: Math.round(box.top), foot: Math.round(box.bottom), clip: style.clipPath, button: getComputedStyle(document.getElementById("filters")!).opacity };
    }, PLATE);
const drag = async (page: Page, from: number, to: number) => {
    await page.mouse.move(195, from);
    await page.mouse.down();
    for (let i = 1; i <= 8; i++) await page.mouse.move(195, from + ((to - from) * i) / 8);
    await page.mouse.up();
};
const onButton = (box: Record<"l" | "t" | "r" | "b", number> | null) => {
    for (const side of ["l", "t", "r", "b"] as const) expect(Math.abs(box![side] - BUTTON[side])).toBeLessThan(1);
};

it("grows out of the button to its stop, is dragged to another, and goes back into the button", () =>
    onPage(async (page) => {
        await page.tap("#filters");
        await moving(page);
        const first = await cut(page, 0);
        await still(page);
        const low = await rest(page);
        await drag(page, low.top + 10, low.top - 220);
        await page.waitForFunction(() => (window as any).fixture.state.rung === 0.76);
        await page.waitForTimeout(700);
        const high = await rest(page);
        await page.click('[data-slot="dialog-close"]');
        await moving(page);
        const last = await cut(page, -1);
        await page.waitForSelector(PLATE, { state: "detached" });
        const settled = await page.evaluate(() => [...(window as any).fixture.state.settled]);
        const button = await page.evaluate(() => getComputedStyle(document.getElementById("filters")!).opacity);
        await record("sheet-grow", { first, low, high, last, settled, button });
        onButton(first);
        expect(first!.corner).toBeGreaterThan(26);
        // Laid out at its stop from the first frame.
        expect(first!.height).toBeCloseTo(0.46 * 844, 0);
        expect(low).toEqual({ top: Math.round(836 - 0.46 * 844), foot: 836, clip: "none", button: "0" });
        expect(high).toEqual({ top: Math.round(836 - 0.76 * 844), foot: 836, clip: "none", button: "0" });
        onButton(last);
        expect(settled).toEqual(["open", "closed"]);
        expect(button).toBe("1");
    }), 60_000);

it("is taken by a finger while it grows, with no step, and thrown past its last stop leaves by the foot", () =>
    onPage(async (page) => {
        await page.tap("#filters");
        await moving(page);
        await page.evaluate(() => {
            // The title's line keeps the scroll's time, not the clock's.
            const held = ((window as any).held = document.getAnimations().filter((a) => a.timeline === document.timeline));
            held.forEach((a) => (a.pause(), (a.currentTime = 90)));
        });
        const sides = () => page.evaluate((sel) => getComputedStyle(document.querySelector(sel)!).clipPath.split("round")[0]!.match(/-?[\d.]+(?=px)/g)!.map(Number), PLATE);
        const was = await sides();
        await page.mouse.move(250, 790);
        await page.mouse.down();
        await page.mouse.move(250, 760);
        await page.waitForFunction((sel) => document.querySelector(sel)!.getBoundingClientRect().height > 0.46 * 844 + 29, PLATE);
        // The plate has its new size ahead of the cut that goes on over it, in the same frame.
        await page.waitForFunction((sel) => document.querySelector(sel)!.getAnimations().some((a) => !(window as any).held.includes(a) && "clipPath" in ((a.effect as KeyframeEffect).getKeyframes()[0] ?? {})), PLATE);
        const next = await cut(page, 0);
        const plate = await page.evaluate((sel) => document.querySelector(sel)!.getBoundingClientRect().top, PLATE);
        await page.mouse.move(250, 840, { steps: 3 });
        await page.mouse.move(250, 843);
        await page.evaluate(() => document.getAnimations().forEach((a) => a.play()));
        await still(page);
        // Held where it is: however fast its last move was, letting go from still throws nothing.
        await page.waitForTimeout(150);
        await page.mouse.up();
        await page.waitForTimeout(700);
        const back = await rest(page);
        await drag(page, back.top + 10, 835);
        const leaves = await page.evaluate((sel) => document.querySelector(sel)?.getAnimations().flatMap((a) => Object.keys((a.effect as KeyframeEffect).getKeyframes()[0] ?? {})).filter((k) => /transform|clipPath/.test(k)), PLATE);
        await page.waitForSelector(PLATE, { state: "detached" });
        const button = await page.evaluate(() => getComputedStyle(document.getElementById("filters")!).opacity);
        await record("sheet-grow-hand", { was, next, plate, back, leaves, button });
        expect(Math.abs(next!.t - plate - was[0]!)).toBeLessThan(1);
        expect(back.top).toBe(Math.round(836 - 0.46 * 844));
        expect(leaves).toEqual(["transform"]);
        expect(button).toBe("1");
    }), 60_000);

it("takes a new stop while it grows, and its button is back after the close", () =>
    onPage(async (page) => {
        // A site that fits the stop to its body writes it a frame after the open. The clocks run.
        await page.evaluate(() => {
            const { state } = (window as any).fixture;
            document.getElementById("filters")!.addEventListener("click", () => requestAnimationFrame(() => requestAnimationFrame(() => (state.rung = 0.76))));
        });
        await page.tap("#filters");
        await moving(page);
        await still(page);
        const there = await rest(page);
        const dim = await page.evaluate(() => getComputedStyle(document.querySelector('[data-slot="modal-scrim"]')!).opacity);
        await page.click('[data-slot="dialog-close"]');
        await page.waitForSelector(PLATE, { state: "detached" });
        await page.waitForTimeout(100);
        const button = await page.evaluate(() => [document.getElementById("filters")!.style.opacity, getComputedStyle(document.getElementById("filters")!).opacity]);
        await record("sheet-grow-fit", { there, dim, button });
        expect(there).toEqual({ top: Math.round(836 - 0.76 * 844), foot: 836, clip: "none", button: "0" });
        expect(button).toEqual(["", "1"]);
    }), 60_000);

/** What plays on the plate: each property and how long it takes. */
const plays = (page: Page) =>
    page.evaluate((sel) => document.querySelector(sel)!.getAnimations().flatMap((a) => {
        const key = (a.effect as KeyframeEffect).getKeyframes()[0];
        return key ? [`${Object.keys(key).filter((k) => /opacity|clipPath|translate|transform/.test(k)).join()} ${Math.round(Number(a.effect!.getTiming().duration))}`] : [];
    }), PLATE);

it("slides to the foot when its button is gone, turns round after a throw, and fades under Reduce Motion", () =>
    onPage(async (page) => {
        const set = (to: object) => page.evaluate((to) => void Object.assign((window as any).fixture.state, to), to);
        await page.tap("#filters");
        await moving(page);
        await still(page);
        const { top } = await rest(page);
        // Thrown, and asked for again on its way out: it comes back to its stop.
        await drag(page, top + 10, 835);
        await set({ open: true });
        await page.waitForFunction(() => (window as any).fixture.state.settled.length === 2);
        const again = await rest(page);
        const settled = await page.evaluate(() => [...(window as any).fixture.state.settled]);
        await set({ origin: false });
        await page.keyboard.press("Escape");
        await moving(page);
        const gone = await page.evaluate((sel) => document.querySelector(sel)!.getAnimations().map((a) => (a.effect as KeyframeEffect).getKeyframes().at(-1)?.translate).find(Boolean), PLATE);
        await page.waitForSelector(PLATE, { state: "detached" });
        await page.emulateMedia({ reducedMotion: "reduce" });
        await set({ origin: true, open: true });
        await page.waitForFunction((sel) => !!document.querySelector(sel)?.getAnimations().length, PLATE);
        const fadesIn = await plays(page);
        await page.waitForTimeout(400);
        await page.keyboard.press("Escape");
        await page.waitForFunction((sel) => !!document.querySelector(sel)?.getAnimations().length, PLATE);
        const fadesOut = await plays(page);
        await page.waitForSelector(PLATE, { state: "detached" });
        const button = await page.evaluate(() => getComputedStyle(document.getElementById("filters")!).opacity);
        await record("sheet-grow-ends", { top, again, settled, gone, fadesIn, fadesOut, button });
        expect(again).toEqual({ top, foot: 836, clip: "none", button: "0" });
        expect(settled).toEqual(["open", "open"]);
        // Its own height and the 8 px under it.
        expect(Number(String(gone).match(/-?[\d.]+(?=px\)?$)/)![0])).toBeCloseTo(0.46 * 844 + 8, 0);
        expect([fadesIn, fadesOut]).toEqual([["opacity 150"], ["opacity 150"]]);
        expect(button).toBe("1");
    }), 60_000);
