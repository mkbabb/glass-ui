// How the strip's lens goes. It lands on a tab, whose word has its resting ink from the first
// frame after, or its strip loses its value under it, and it fades. A REAL ENGINE: happy-dom
// runs no transition. `GLASS_BROWSER=webkit` runs Playwright's WebKit.

import type { Browser, Page } from "playwright";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { buildPage, engineName, launch, type Built } from "../../presentations/harness";

type Fixture = typeof import("./tab-lens.fixture");

let browser: Browser;
let built: Built;

beforeAll(async () => {
    built = await buildPage(false, "../custom/tabs/tab-lens.fixture.ts");
    browser = await launch();
}, 180_000);

afterAll(async () => {
    await browser?.close();
});

const drawn = ".glass-lens[data-drawn]";

/** The lens is dragged from the first tab to the last, and still held there. */
async function drag(page: Page): Promise<void> {
    const tabs = page.locator(".segmented-tabs__port > .segmented-tab");
    const [a, b] = [(await tabs.first().boundingBox())!, (await tabs.last().boundingBox())!];
    const y = a.y + a.height / 2;
    const [from, to] = [a.x + a.width / 2, b.x + b.width / 2];
    await page.mouse.move(from, y);
    await page.waitForTimeout(100);
    await page.mouse.down();
    for (let i = 1; i <= 12; i++) await page.mouse.move(from + ((to - from) * i) / 12, y);
    await page.waitForTimeout(500);
    expect(await page.locator(drawn).count()).toBe(1);
}

/** The last tab's ink, and the lens's strength: null once it is no longer drawn. */
interface Frame {
    ink: string;
    lens: number | null;
}

/** Lets go, and reads each frame as it was painted. */
async function letGo(page: Page): Promise<Frame[]> {
    await page.evaluate((drawn) => {
        const tab = [...document.querySelectorAll(".segmented-tabs__port > .segmented-tab")].at(-1)!;
        const frames: Frame[] = ((window as unknown as { frames: unknown }).frames = []);
        const start = performance.now();
        const read = () => {
            const { color, webkitTextStrokeColor } = getComputedStyle(tab);
            const lens = document.querySelector(drawn);
            frames.push({ ink: `${color} ${webkitTextStrokeColor}`, lens: lens ? Number(getComputedStyle(lens).opacity) : null });
            if (performance.now() - start < 1000) next();
        };
        const next = () => requestAnimationFrame(() => setTimeout(read));
        next();
    }, drawn);
    await page.mouse.up();
    await page.waitForTimeout(1200);
    return page.evaluate(() => (window as unknown as { frames: Frame[] }).frames);
}

async function open(reducedMotion: "no-preference" | "reduce", empties: boolean, run: (page: Page) => Promise<void>): Promise<void> {
    const context = await browser.newContext({ reducedMotion, viewport: { width: 900, height: 300 } });
    try {
        const page = await context.newPage();
        await page.setContent(`<!doctype html><html><head><style>${built.sheet}</style></head><body></body></html>`);
        await page.addScriptTag({ content: built.bundle });
        await page.evaluate((empties) => (window as unknown as { fixture: Fixture }).fixture.mount(empties), empties);
        await page.waitForTimeout(400);
        await run(page);
    } finally {
        await context.close();
    }
}

describe.each(["no-preference", "reduce"] as const)(`the strip's lens goes, ${engineName}, motion %s`, (motion) => {
    it("and the tab it landed on has its resting ink in the first frame after", async () => {
        await open(motion, false, async (page) => {
            await drag(page);
            const after = (await letGo(page)).filter((f) => f.lens === null).map((f) => f.ink);
            expect(after.length).toBeGreaterThan(5);
            expect([...new Set(after)]).toEqual([after.at(-1)]);
        });
    });

    // The growing hides what it lends a page, once by the mark a panning strip carries too.
    it("and a strip with more tabs than it shows stays in sight while it is held", async () => {
        await open(motion, false, async (page) => {
            const strip = page.locator(".segmented-tabs");
            await strip.evaluate((el) => {
                el.parentElement!.style.inlineSize = "150px";
                el.style.maxInlineSize = "150px";
            });
            await page.waitForTimeout(300);
            const tab = (await page.locator(".segmented-tabs__port > .segmented-tab").first().boundingBox())!;
            await page.mouse.move(tab.x + tab.width / 2, tab.y + tab.height / 2);
            await page.mouse.down();
            await page.waitForTimeout(500);
            const held = await strip.evaluate((el) => [el.hasAttribute("data-lent"), getComputedStyle(el).opacity]);
            await page.mouse.up();
            expect(held).toEqual([true, "1"]);
        });
    });

    it("fading, where the strip has no value any more, and lifts again once it has one", async () => {
        await open(motion, true, async (page) => {
            await drag(page);
            const lens = (await letGo(page)).map((f) => f.lens);
            expect(lens.at(-1)).toBeNull();
            expect(lens.some((by) => by !== null && by > 0.05 && by < 0.95)).toBe(true);
            expect(await page.locator("[data-lensed]").count()).toBe(0);
            await page.evaluate(() => void ((window as unknown as { fixture: Fixture }).fixture.value.value = "a"));
            await page.waitForTimeout(400);
            await drag(page);
            await page.mouse.up();
        });
    });
});
