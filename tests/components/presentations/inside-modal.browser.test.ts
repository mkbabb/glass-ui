// What is opened from inside a surface on the modal rung stands over that surface. Red
// before it: a Select, a menu, a popover or a hover card opened in a Dialog, a Sheet or an
// enlarged ExpandableContainer was drawn under it, on `--z-popover` below `--z-modal`.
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
/** The z-index each stands on in `body`: a popper's is its wrapper's. */
const rungs = (page: Page, ...selectors: string[]) =>
    page.evaluate(
        (all) =>
            all.map((selector) => {
                const el = document.querySelector(selector)!;
                return Number(getComputedStyle(el.closest("[data-reka-popper-content-wrapper]") ?? el).zIndex);
            }),
        selectors,
    );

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
        const [panel, dialog] = await rungs(page, at("popover"), id("surface"));
        expect(panel).toBeLessThan(dialog!);
    });
    await on("dialog", "popover", async (page) => {
        await set(page, { surface: true });
        await set(page, { part: true, pinned: true });
        await set(page, { second: true });
        const [first, panel, second] = await rungs(page, id("surface"), at("popover"), id("second"));
        readings.order = { first, panel, second };
        expect(panel).toBeGreaterThan(first!);
        expect(second).toBeGreaterThan(panel!);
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
            const [first, late, second] = await rungs(page, id("surface"), at(part), id("second"));
            seen[part] = { first, late, second, top: (await top(page, id("second")))[0] };
            await set(page, { second: false });
            expect(await top(page, at(part)), `${part}, the second closed`).toEqual(["itself"]);
        });
    readings.late = seen;
    for (const part of Object.values(seen)) expect(part).toEqual({ first: 51, late: 52, second: 140, top: "itself" });
}, 60_000);

it("puts a Dialog without a scrim over the popover it was opened from", async () => {
    await on("dialog", "popover", async (page) => {
        await set(page, { surface: true, secondModal: false });
        await set(page, { part: true, pinned: true });
        await set(page, { second: true });
        const [first, panel, second] = await rungs(page, id("surface"), at("popover"), id("second"));
        readings.nonmodal = { first, panel, second };
        expect(panel).toBeGreaterThan(first!);
        expect(second).toBeGreaterThan(panel!);
        expect(await top(page, id("second"))).toEqual(["itself"]);
        await set(page, { second: false });
        expect(await top(page, at("popover"))).toEqual(["itself"]);
    });
}, 30_000);

it("gives a site's own z-index back once the second Dialog has closed", async () => {
    await on("dialog", "popover", async (page) => {
        await set(page, { raised: true, surface: true });
        await set(page, { part: true, pinned: true });
        const before = await rungs(page, at("popover"));
        await set(page, { second: true });
        const [panel, second] = await rungs(page, at("popover"), id("second"));
        await set(page, { second: false });
        readings.raised = { before, panel, second, after: await rungs(page, at("popover")) };
        expect(panel).toBeLessThan(second!);
        expect(readings.raised).toMatchObject({ before: [200], after: [200] });
        expect(await page.locator("[data-rung]").count()).toBe(0);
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
