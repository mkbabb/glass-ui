// The row a key moves to is in view: wholly inside the table's own box and the window, and
// under no header. It comes by the least distance, at once, and nothing moves sideways; a
// row in view moves nothing, and a press on a row half in view scrolls nothing. As a table
// and as cards, in a box of its own, in the page, and under a header a site pins to the
// window. Light and dark, at 1440 and 390, in the engine `GLASS_BROWSER` names.

import type { Browser, Page } from "playwright";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { buildPage, engineName, launch, type Built } from "../../presentations/harness";
import type { Kind } from "./key-row.fixture";

let browser: Browser;
let built: Built;

beforeAll(async () => {
    built = await buildPage(false, "../ui/data-table/key-row.fixture.ts");
    browser = await launch();
}, 180_000);

afterAll(async () => {
    await browser?.close();
});

/** The focused row's index and how much of it is hidden at each end, by the table's box, the
 *  window or the header, and where every box is scrolled. */
const read = (page: Page) =>
    page.evaluate(() => {
        const rows = [...document.querySelectorAll<HTMLElement>('tbody > tr, .data-table-card')];
        const row = document.activeElement as HTMLElement;
        const view = document.querySelector<HTMLElement>(".data-table-viewport")!;
        const r = row.getBoundingClientRect();
        const v = view.getBoundingClientRect();
        const pinned = getComputedStyle(view).overflowY === "visible";
        const head = view.querySelector("thead th")?.getBoundingClientRect();
        const top = Math.max(0, pinned ? 0 : v.top, head ? head.bottom : 0);
        const bottom = Math.min(innerHeight, pinned ? innerHeight : v.bottom);
        return {
            row: rows.indexOf(row),
            above: Math.max(0, top - r.top),
            below: Math.max(0, r.bottom - bottom),
            page: scrollY,
            box: view.scrollTop,
            sideways: [scrollX, view.scrollLeft],
        };
    });

const inView = (at: Awaited<ReturnType<typeof read>>, row: number, step: string) => {
    expect(at.row, `${step}: the focused row`).toBe(row);
    expect(at.above, `${step}: hidden at its head`).toBeLessThanOrEqual(0.5);
    expect(at.below, `${step}: hidden at its foot`).toBeLessThanOrEqual(0.5);
};

const KINDS: [Kind, boolean][] = [
    ["box", false],
    ["page", false],
    ["pinned", false],
    ["smooth", false],
    ["box", true],
    ["page", true],
];

describe("the row a key moves to is in view", () => {
    for (const scheme of ["light", "dark"] as const)
        for (const width of [1440, 390] as const)
            for (const [kind, cards] of KINDS) {
                const name = `${kind}${cards ? " cards" : ""}, ${engineName} ${scheme} ${width}`;
                const open = async (body: (page: Page) => Promise<void>) => {
                    const context = await browser.newContext({ colorScheme: scheme, viewport: { width, height: 900 } });
                    try {
                        const page = await context.newPage();
                        await page.setContent(`<!doctype html><html><head><style>${built.sheet}</style></head><body></body></html>`);
                        await page.addScriptTag({ content: built.bundle });
                        await page.evaluate(
                            ([k, c, d]) => (window as unknown as { fixture: { mount(k: Kind, c: boolean, d: boolean): void } }).fixture.mount(k, c, d),
                            [kind, cards, scheme === "dark"] as const,
                        );
                        await page.waitForTimeout(150);
                        await body(page);
                    } finally {
                        await context.close();
                    }
                };
                const ROW = 'tbody > tr, .data-table-card';

                it(`keys, ${name}`, async () => {
                    await open(async (page) => {
                        await page.locator(ROW).first().focus();
                        // Sideways first, where the table is wider than its box: no key undoes it.
                        await page.evaluate(() => {
                            document.querySelector(".data-table-viewport")!.scrollTo({ left: 40, behavior: "instant" });
                            scrollTo({ left: 24, top: scrollY, behavior: "instant" });
                        });
                        const { sideways } = await read(page);
                        for (let n = 1; n <= 30; n++) {
                            await page.keyboard.press("ArrowDown");
                            inView(await read(page), n, `ArrowDown ${n}`);
                        }
                        // A row above that is still in view moves nothing.
                        const before = await read(page);
                        await page.keyboard.press("ArrowUp");
                        const after = await read(page);
                        inView(after, 29, "back one");
                        expect([after.page, after.box], "a row in view moves nothing").toEqual([before.page, before.box]);
                        await page.keyboard.press("End");
                        inView(await read(page), 59, "End");
                        await page.keyboard.press("Home");
                        inView(await read(page), 0, "Home");
                        await page.keyboard.press("End");
                        for (let n = 58; n >= 28; n--) {
                            await page.keyboard.press("ArrowUp");
                            inView(await read(page), n, `ArrowUp to ${n}`);
                        }
                        const last = await read(page);
                        expect(last.sideways, "nothing moved sideways").toEqual(sideways);
                        // Nothing is still on its way.
                        await page.waitForTimeout(250);
                        const rest = await read(page);
                        expect([rest.page, rest.box]).toEqual([last.page, last.box]);
                    });
                }, 60_000);

                it(`a held key, ${name}`, async () => {
                    await open(async (page) => {
                        await page.locator(ROW).first().focus();
                        for (let n = 0; n < 40; n++) await page.keyboard.down("ArrowDown");
                        inView(await read(page), 40, "held");
                        await page.keyboard.up("ArrowDown");
                    });
                }, 60_000);

                it(`a press on a row half in view, ${name}`, async () => {
                    await open(async (page) => {
                        // The window's foot, or the box's, cuts a row in half.
                        const at = await page.evaluate(() => {
                            const view = document.querySelector<HTMLElement>(".data-table-viewport")!;
                            const boxed = view.scrollHeight > view.clientHeight + 1 && getComputedStyle(view).overflowY !== "visible";
                            const foot = boxed ? view.getBoundingClientRect().bottom : innerHeight;
                            const rows = [...document.querySelectorAll<HTMLElement>("tbody > tr, .data-table-card")];
                            const row = rows.find((r) => r.getBoundingClientRect().bottom > foot + 1)!;
                            const r = row.getBoundingClientRect();
                            const by = r.top + r.height / 2 - foot;
                            if (boxed) view.scrollTo({ top: view.scrollTop + by, behavior: "instant" });
                            else scrollTo({ top: scrollY + by, behavior: "instant" });
                            const now = row.getBoundingClientRect();
                            return { x: Math.max(now.left, 0) + 60, y: now.top + 6, row: rows.indexOf(row), page: scrollY, box: view.scrollTop };
                        });
                        await page.mouse.click(at.x, at.y);
                        await page.waitForTimeout(250);
                        const now = await read(page);
                        expect(now.row).toBe(at.row);
                        expect(now.below, "the row is still cut").toBeGreaterThan(2);
                        expect([now.page, now.box]).toEqual([at.page, at.box]);
                    });
                }, 60_000);
            }
});
