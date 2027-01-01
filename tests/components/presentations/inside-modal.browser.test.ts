// What is opened from inside a Dialog, a Sheet or an enlarged ExpandableContainer stands over
// it, and under what opens over that. The overlay contract decides (`_shared/overlay/layer.ts`):
// a modal surface has a box of its own in the top layer, in the order they opened, and what it
// opens is drawn in that box, a step above it.
//
// Each reading asks what is painted on top at the middle of the part, once it has landed
// (`onTop`, inside-modal.fixture.ts).

import { afterAll, beforeAll, expect, it } from "vitest";
import type { Browser, Page } from "playwright";
import { buildPage, launch, record, type Built } from "./harness";
import type * as Fixture from "./inside-modal.fixture";

let browser: Browser;
let built: Built;
beforeAll(async () => {
    built = await buildPage(false, "./inside-modal.fixture.ts");
    browser = await launch();
}, 180_000);
const readings: Record<string, unknown> = {};
afterAll(async () => {
    await record("inside-modal", readings);
    await browser?.close();
});

declare const fixture: typeof Fixture;
const SLOT: Record<Fixture.Part, string> = {
    select: "select-content",
    "select-grow": "select-content",
    popover: "popover-content",
    "popover-grow": "popover-content",
    hover: "popover-content",
    menu: "menu-content",
    sub: "menu-sub-content",
    context: "menu-content",
};
const at = (part: Fixture.Part) => `[data-slot="${SLOT[part]}"]`;
const id = (name: string) => `[data-testid="${name}"]`;

async function on(surface: Fixture.Surface, part: Fixture.Part, read: (page: Page) => Promise<void>) {
    const context = await browser.newContext({ viewport: { width: 1000, height: 800 }, reducedMotion: "reduce" });
    try {
        const page = await context.newPage();
        await page.setContent(`<!doctype html><html><head><style>${built.sheet}</style></head><body></body></html>`);
        await page.addScriptTag({ content: built.bundle });
        await page.evaluate(([s, p]) => fixture.mount(s, p), [surface, part] as const);
        await read(page);
    } finally {
        await context.close();
    }
}
const LANDS = 700;
async function set(page: Page, what: Partial<typeof Fixture.open>): Promise<void> {
    await page.evaluate((w) => void Object.assign(fixture.open, w), what);
    await page.waitForTimeout(LANDS);
}
const top = (page: Page, ...selectors: string[]) =>
    page.evaluate((all) => all.map((selector) => fixture.onTop(selector)), selectors);
/** The z-index a popper stands on: its wrapper's. */
const rung = (page: Page, selector: string) =>
    page.evaluate((q) => Number(getComputedStyle(document.querySelector(q)!.closest("[data-reka-popper-content-wrapper]")!).zIndex), selector);

const surfaces = ["dialog", "dialog-beside", "sheet", "expandable"] as const;
for (const surface of surfaces)
    it(`stands over the ${surface} it was opened in`, async () => {
        const seen: Record<string, string> = {};
        for (const part of Object.keys(SLOT) as Fixture.Part[])
            await on(surface, part, async (page) => {
                await set(page, { surface: true });
                if (part === "context") {
                    await page.click(id("opener"), { button: "right" });
                    await page.waitForTimeout(LANDS);
                } else await set(page, { part: true, sub: part === "sub" });
                expect(await page.evaluate((q) => fixture.over(q), at(part)), `${part} lies over it`).toBe(true);
                seen[part] = (await top(page, at(part)))[0]!;
            });
        readings[surface] = seen;
        expect(seen).toEqual(Object.fromEntries(Object.keys(SLOT).map((part) => [part, "itself"])));
    }, 60_000);

it("keeps the order: what the page opened, a Dialog, its popover, a Dialog opened from that", async () => {
    await on("page", "popover", async (page) => {
        await set(page, { part: true });
        await set(page, { surface: true });
        expect(await top(page, id("surface"))).toEqual(["itself"]);
    });
    await on("dialog", "popover", async (page) => {
        await set(page, { surface: true });
        await set(page, { part: true, pinned: true });
        await set(page, { second: true });
        expect(await top(page, id("second"))).toEqual(["itself"]);
        // The second gone, the panel stands over the first again.
        await set(page, { second: false });
        expect(await top(page, at("popover"))).toEqual(["itself"]);
    });
}, 30_000);

it("keeps what opens in a covered Dialog under the one that covers it", async () => {
    const seen: Record<string, unknown> = {};
    for (const part of ["select", "select-grow", "popover-grow", "hover", "menu", "sub"] as const)
        await on("dialog", part, async (page) => {
            await set(page, { surface: true });
            await set(page, { second: true });
            await set(page, { part: true, pinned: true, sub: part === "sub" });
            seen[part] = (await top(page, id("second")))[0];
            await set(page, { second: false });
            expect(await top(page, at(part)), `${part}, the second closed`).toEqual(["itself"]);
        });
    readings.late = seen;
    for (const part of Object.values(seen)) expect(part).toBe("itself");
}, 60_000);

it("puts a Dialog without a scrim over the popover it was opened from", async () => {
    await on("dialog", "popover", async (page) => {
        await set(page, { surface: true, secondModal: false });
        await set(page, { part: true, pinned: true });
        await set(page, { second: true });
        expect(await top(page, id("second"))).toEqual(["itself"]);
        await set(page, { second: false });
        expect(await top(page, at("popover"))).toEqual(["itself"]);
    });
}, 30_000);

it("keeps a site's own z-index on a panel, under the Dialog that opens over it", async () => {
    await on("dialog", "popover", async (page) => {
        await set(page, { raised: true, surface: true });
        await set(page, { part: true, pinned: true });
        const before = await rung(page, at("popover"));
        await set(page, { second: true });
        expect(await top(page, id("second"))).toEqual(["itself"]);
        await set(page, { second: false });
        readings.raised = { before, after: await rung(page, at("popover")) };
        expect(readings.raised).toEqual({ before: 200, after: 200 });
    });
}, 30_000);

it("leaves a hint and a toast over all of it", async () => {
    await on("dialog", "popover", async (page) => {
        await set(page, { surface: true });
        await set(page, { part: true, hint: true });
        await page.evaluate(() => void fixture.say());
        await page.waitForTimeout(LANDS);
        expect(await top(page, '[data-slot="tooltip-content"]', '[data-slot="toast"]')).toEqual(["itself", "itself"]);
    });
}, 30_000);
