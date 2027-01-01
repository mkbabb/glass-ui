// What a bar on a phone asks of a dock, at 390 px: glass's own responsive strip folds in it with
// no "ResizeObserver loop" error, a pager draws the dots it has room for, a count takes no width and
// stays inside its seat, places in a wrapper with no box are the
// run's, and a choice is said once however many docks the bar is made of.
import { afterAll, beforeAll, expect, it } from "vitest";
import type { Browser, Page } from "playwright";
import { buildPage, launch, record, type Built } from "../../presentations/harness";

let browser: Browser;
let built: Built;
beforeAll(async () => {
    built = await buildPage(false, "../custom/dock/dock-bar.fixture.ts");
    browser = await launch();
}, 180_000);
afterAll(() => browser?.close());

async function on<T>(name: string, read: (page: Page) => Promise<T>): Promise<T> {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
    try {
        const page = await context.newPage();
        page.setDefaultTimeout(5_000);
        await page.setContent(`<!doctype html><meta name="viewport" content="width=device-width"><style>${built.sheet}</style><body></body>`);
        await page.addScriptTag({ content: built.bundle });
        await page.evaluate((n) => (window as any).fixture.mount(n), name);
        await page.waitForTimeout(400);
        const seen = await read(page);
        await record(`dock-bar-${name}`, seen as object);
        return seen;
    } finally {
        await context.close();
    }
}

it("holds a responsive strip as it folds, with no ResizeObserver loop", async () => {
    const look = (page: Page) =>
        page.evaluate(() => {
            const dock = document.querySelector(".glass-dock > .dock-controls")!.getBoundingClientRect();
            const shown = [...document.querySelectorAll<HTMLElement>(".segmented-tabs, [role=combobox]")].filter((el) => el.getClientRects().length && getComputedStyle(el).visibility !== "hidden");
            const box = shown[0]!.getBoundingClientRect();
            return { select: shown.map((el) => el.getAttribute("role") === "combobox"), in: box.left >= dock.left - 1 && box.right <= dock.right + 1, wide: Math.round(dock.width), loops: (window as any).loops as number };
        });
    const seen = await on("strip", async (page) => {
        const before = await look(page);
        await page.evaluate(() => (window as any).fixture.grow());
        await page.waitForTimeout(500);
        return { before, after: await look(page) };
    });
    expect(seen.before).toMatchObject({ in: true, loops: 0 });
    expect(seen.after).toMatchObject({ select: [true], in: true, loops: 0 });
    expect(seen.after.wide).toBeLessThanOrEqual(390);
}, 60_000);

it("takes no width for a count, and no size from the icon under it", async () => {
    const seats = await on("count", (page) =>
        page.evaluate(() =>
            ["plain", "one", "many"].map((id) => {
                const seat = document.getElementById(id)!;
                const [s, i] = [seat.getBoundingClientRect(), seat.querySelector("svg")!.getBoundingClientRect()];
                return { width: s.width, icon: i.width, middle: Math.round(i.left + i.width / 2 - s.left - s.width / 2) };
            }),
        ),
    );
    expect(seats[1]).toEqual(seats[0]);
    expect(seats[2]).toEqual(seats[0]);
}, 60_000);

it.each(["counted", "words"])("draws a count inside its seat's round shape, so nothing that cuts the seat cuts it (%s)", async (name) => {
    const past = await on(name, (page) =>
        page.evaluate(() =>
            [...document.querySelectorAll<HTMLElement>(".dock-run [data-count]")].map((el) => {
                const [c, s] = [el.getBoundingClientRect(), el.parentElement!.getBoundingClientRect()];
                const [r, big] = [c.height / 2, s.height / 2];
                // How far the count's two round ends stand past the seat's, px.
                const end = (x: number) => Math.hypot(Math.max(0, Math.abs(x - s.left - s.width / 2) - (s.width / 2 - big)), c.top + r - s.top - big) + r - big;
                return Math.max(end(c.right - r), end(c.left + r));
            }),
        ),
    );
    expect(past.length).toBeGreaterThan(1);
    expect(Math.max(...past)).toBeLessThanOrEqual(0.1);
}, 60_000);

it("gives a pager less room before the row scrolls: fewer dots, and both buttons whole", async () => {
    const seen = await on("pager", (page) =>
        page.evaluate(() => {
            const run = document.querySelector<HTMLElement>(".dock-run")!;
            const box = document.querySelector(".glass-dock > .dock-controls")!.getBoundingClientRect();
            const ends = [...run.querySelectorAll(".dock-icon-button")].map((el) => el.getBoundingClientRect());
            return { over: run.scrollWidth - run.clientWidth, in: ends.every((b) => b.left >= box.left && b.right <= box.right), dots: run.querySelectorAll('[data-slot="pager-dot"]').length };
        }),
    );
    expect(seen).toMatchObject({ over: 0, in: true });
    expect(seen.dots).toBeGreaterThan(1);
    expect(seen.dots).toBeLessThan(9);
}, 60_000);

it("keeps one dot of a pager where its row has room for none, clear of the seats beside it", async () => {
    const seen = await on("crowded", (page) =>
        page.evaluate(() =>
            [...document.querySelectorAll<HTMLElement>("[data-crowd]")].map((host) => {
                const dots = [...host.querySelectorAll('[data-slot="pager-dot"]')].map((el) => el.getBoundingClientRect());
                const seats = [...host.querySelectorAll(".dock-icon-button")].map((el) => el.getBoundingClientRect());
                const run = host.querySelector<HTMLElement>(".dock-run");
                return {
                    dots: dots.length,
                    across: Math.min(...dots.map((d) => Math.min(d.width, d.height))),
                    under: dots.some((d) => seats.some((b) => d.right > b.left + 0.5 && d.left < b.right - 0.5)),
                    scrolls: !run || run.scrollWidth > run.clientWidth,
                };
            }),
        ),
    );
    expect(seen).toHaveLength(3);
    for (const row of seen) {
        expect(row).toMatchObject({ dots: 1, under: false, scrolls: true });
        expect(row.across).toBeGreaterThanOrEqual(24);
    }
}, 60_000);

it("asks no more of the box round it than the cap its page writes", async () => {
    const wide = await on("capped", (page) => page.evaluate(() => ({ holds: document.getElementById("holds")!.getBoundingClientRect().width })));
    expect(wide.holds).toBeLessThanOrEqual(160.5);
}, 60_000);

it("counts the places in a wrapper with no box: in the fit, the keys and the mark", async () => {
    const seen = await on("wrapped", async (page) => {
        const read = () =>
            page.evaluate(() => {
                const seats = [...document.querySelectorAll<HTMLElement>(".dock-run [data-glass-dock-seat]")];
                return {
                    fits: document.querySelector(".glass-dock")!.hasAttribute("data-run-fits"),
                    stops: seats.filter((s) => s.tabIndex === 0).map((s) => seats.indexOf(s)),
                    at: seats.indexOf(document.activeElement as HTMLElement),
                    role: document.querySelector(".dock-run")!.getAttribute("role"),
                    filled: seats.filter((s) => getComputedStyle(s).backgroundColor !== "rgba(0, 0, 0, 0)").map((s) => seats.indexOf(s)),
                };
            });
        const rest = await read();
        await page.keyboard.press("Tab");
        for (let i = 0; i < 3; i++) await page.keyboard.press("ArrowRight");
        const keyed = await read();
        await page.keyboard.press("Enter");
        await page.waitForTimeout(900);
        return { rest, keyed, chosen: await read() };
    });
    expect(seen.rest).toMatchObject({ fits: false, stops: [0], role: "toolbar", filled: [0] });
    expect(seen.keyed).toMatchObject({ at: 3, stops: [3] });
    expect(seen.chosen.filled).toEqual([3]);
}, 60_000);

it("says a choice once, where a bar is two docks in one and a third beside it", async () => {
    const said = await on("bar", async (page) => {
        await page.locator('[data-row="1"] >> text=List').tap();
        await page.waitForTimeout(500);
        return page.evaluate(() => ({ said: (window as any).said as string[] }));
    });
    expect(said.said).toEqual(["List"]);
}, 60_000);
