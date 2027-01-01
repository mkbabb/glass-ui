// A Popover with an `origin` is placed by its anchor and grows from the box its site names: here a
// tray's panel, placed against the whole tray, out of one button in it and back into that button.
// The trip is read from the keyframes the browser plays, so no frame is timed.
import { afterAll, beforeAll, expect, it } from "vitest";
import type { Browser, Page } from "playwright";
import { buildPage, launch, record, type Built } from "./harness";

let browser: Browser;
let built: Built;
beforeAll(async () => {
    built = await buildPage(false, "./origin.fixture.ts");
    browser = await launch();
}, 180_000);
afterAll(() => browser?.close());

const PLATE = '[data-slot="popover-content"]';
/** What is seen of the plate at one end of its trip, and its corner; null where none is played. */
const seen = (page: Page, end: 0 | -1) =>
    page.evaluate(
        ([sel, end]) => {
            const plate = document.querySelector<HTMLElement>(sel as string)!;
            const keys = (property: string) =>
                plate.getAnimations().map((a) => (a.effect as KeyframeEffect).getKeyframes()).find((k) => k[0] && property in k[0])?.at(end as number)?.[property] as string | undefined;
            const px = (text = "") => text.match(/-?[\d.]+(?=px)/g)?.map(Number) ?? [];
            const [sides, round] = keys("clipPath")?.split("round").map(px) ?? [];
            if (!sides) return null;
            const [x = 0, y = 0] = (keys("translate") ?? "").match(/-?[\d.]+(?=px\))/g)?.map(Number) ?? [];
            const rest = plate.parentElement!.getBoundingClientRect();
            const [top = 0, right = 0, bottom = top, left = right] = sides;
            const box = { l: rest.left + left + x, r: rest.right - right + x, t: rest.top + top + y, b: rest.bottom - bottom + y };
            return { x: (box.l + box.r) / 2, y: (box.t + box.b) / 2, w: box.r - box.l, h: box.b - box.t, corner: round?.[0] ?? 0 };
        },
        [PLATE, end] as const,
    );

it("grows from the button it names, placed by the tray, and goes back into it", async () => {
    const context = await browser.newContext({ viewport: { width: 1000, height: 800 } });
    try {
        const page = await context.newPage();
        page.setDefaultTimeout(5_000);
        await page.setContent(`<!doctype html><style>${built.sheet}</style><body></body>`);
        await page.addScriptTag({ content: built.bundle });
        await page.evaluate(() => (window as any).fixture.mount("popover"));
        const box = (await page.locator("#index").boundingBox())!;
        const at = { x: box.x + box.width / 2, y: box.y + box.height / 2 };
        await page.click("#index");
        await page.waitForFunction((sel) => !!document.querySelector(sel)?.getAnimations().length, PLATE);
        const first = await seen(page, 0);
        await page.waitForFunction((sel) => !document.querySelector("[data-growing]") && !document.querySelector(sel)?.getAnimations().length, PLATE);
        const rest = await page.evaluate((sel) => {
            const [plate, tray, button] = [document.querySelector(sel)!, document.getElementById("tray")!, document.getElementById("index")!];
            const [p, t, b] = [plate, tray, button].map((el) => el.getBoundingClientRect()) as [DOMRect, DOMRect, DOMRect];
            return {
                off: (p.left + p.right - t.left - t.right) / 2,
                gap: t.top - p.bottom,
                button: getComputedStyle(button).opacity,
                top: document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2)?.id,
            };
        }, PLATE);
        await page.evaluate(() => void ((window as any).fixture.open.panel = false));
        await page.waitForFunction((sel) => !!document.querySelector(sel)?.getAnimations().some((a) => "clipPath" in ((a.effect as KeyframeEffect).getKeyframes()[0] ?? {})), PLATE);
        const last = await seen(page, -1);
        await page.waitForSelector(PLATE, { state: "detached" });
        await record("origin", { at, first, rest, last });
        for (const end of [first, last]) {
            expect(Math.abs(end!.x - at.x)).toBeLessThan(1);
            expect(Math.abs(end!.y - at.y)).toBeLessThan(1);
            expect(Math.max(end!.w, end!.h)).toBeLessThan(box.width + 16);
            expect(end!.corner).toBeGreaterThan(end!.h / 2 - 3);
        }
        // Placed by the tray; the button the plate rests beside is there, and takes a press.
        expect(Math.abs(rest.off)).toBeLessThan(1);
        expect(Math.abs(rest.gap - 4)).toBeLessThan(1);
        expect(rest).toMatchObject({ button: "1", top: "index" });
    } finally {
        await context.close();
    }
}, 60_000);

// The button is the panel's trigger. Pressed again while the plate is over it and let go once the
// plate has left it, the press goes down on one of the two and comes up on the other.
it("turns round at a second press on the button, wherever the press comes up", async () => {
    const context = await browser.newContext({ viewport: { width: 1000, height: 800 } });
    try {
        const page = await context.newPage();
        page.setDefaultTimeout(5_000);
        await page.setContent(`<!doctype html><style>${built.sheet}</style><body></body>`);
        await page.addScriptTag({ content: built.bundle });
        await page.evaluate(() => (window as any).fixture.mount("popover", "button", false, true));
        const box = (await page.locator("#index").boundingBox())!;
        await page.mouse.move(box.x + 22, box.y + 22);
        const ends: boolean[] = [];
        for (const wait of [20, 60, 1000]) {
            await page.mouse.down();
            await page.mouse.up();
            await page.waitForTimeout(wait);
            await page.mouse.down();
            await page.waitForTimeout(100);
            await page.mouse.up();
            await page.waitForTimeout(700);
            ends.push(await page.evaluate((sel) => (window as any).fixture.open.panel || !!document.querySelector(sel), PLATE));
            await page.evaluate(() => void ((window as any).fixture.open.panel = false));
            await page.waitForSelector(PLATE, { state: "detached" });
        }
        await record("origin-press", { ends });
        expect(ends).toEqual([false, false, false]);
    } finally {
        await context.close();
    }
}, 60_000);
