// The round 2 critic's cells. Each prints one JSON line per reading ("C2 <cell> {...}").
import { expect, test, type Page } from "@playwright/test";

const url = (q: string) => `/tests-visual/critic2/c2.html?${q}`;
const frames = (page: Page, n: number) =>
    page.evaluate((k) => new Promise<void>((done) => {
        const step = (i: number) => (i <= 0 ? done() : requestAnimationFrame(() => step(i - 1)));
        step(k);
    }), n);
const say = (cell: string, data: unknown) => console.log(`C2 ${cell} ${JSON.stringify(data)}`);

async function plate(page: Page) {
    return page.evaluate(() => {
        const el = document.querySelector('[data-slot="sheet-content"]') as HTMLElement;
        const cs = getComputedStyle(el);
        const r = el.getBoundingClientRect();
        return {
            flush: el.hasAttribute("data-flush"),
            radii: [cs.borderTopLeftRadius, cs.borderTopRightRadius, cs.borderBottomRightRadius, cs.borderBottomLeftRadius].map((v) => parseFloat(v)),
            padEnd: cs.paddingBottom,
            gap: Math.round((innerHeight - r.bottom) * 10) / 10,
        };
    });
}

test.describe("c2 floor", () => {
    for (const inset of [0, 34]) {
        test(`a flush bottom sheet at its lowest rung, home bar ${inset}`, async ({ page, browserName }) => {
            test.skip(browserName !== "chromium" && inset > 0, "the inset override is a Chromium protocol call");
            if (inset > 0) {
                const cdp = await page.context().newCDPSession(page);
                await cdp.send("Emulation.setSafeAreaInsetsOverride", {
                    insets: { top: 47, topMax: 47, bottom: inset, bottomMax: inset, left: 0, leftMax: 0, right: 0, rightMax: 0 },
                });
            }
            await page.goto(url("case=floor"));
            await page.waitForSelector('[data-testid="act"]');
            await page.waitForTimeout(1500);
            const read = await page.evaluate(() => {
                const probe = document.createElement("div");
                probe.style.paddingBottom = "env(safe-area-inset-bottom, 0px)";
                document.body.append(probe);
                const env = getComputedStyle(probe).paddingBottom;
                probe.remove();
                const q = (s: string) => document.querySelector(s) as HTMLElement;
                const el = q('[data-slot="sheet-content"]');
                const region = q('[data-slot="sheet-content-region"]');
                const grip = q('[data-slot="sheet-detent-handle"]');
                const headEl = q('[data-slot="dialog-header"]');
                const r = (e: Element) => {
                    const b = e.getBoundingClientRect();
                    return { top: Math.round(b.top * 10) / 10, bottom: Math.round(b.bottom * 10) / 10 };
                };
                return {
                    env,
                    t: el.style.getPropertyValue("--detent-t"),
                    flush: el.hasAttribute("data-flush"),
                    padEnd: getComputedStyle(el).paddingBottom,
                    plate: r(el),
                    region: r(region),
                    rows: { scroll: region.scrollHeight, client: region.clientHeight },
                    grip: r(grip),
                    head: r(headEl),
                };
            });
            say(`floor inset=${inset}`, read);
            // The crown stays below the grip, and the region holds its rows.
            expect(read.head.top, "the header's top against the grip's bottom").toBeGreaterThanOrEqual(read.grip.bottom - 0.5);
            expect(read.rows.scroll - read.rows.client, "rows past the region").toBeLessThanOrEqual(1);
        });
    }
});

test.describe("c2 lift", () => {
    test("flush at the open, then lifted 300 px while open", async ({ page }) => {
        await page.goto(url("case=lift&at=0"));
        await page.waitForSelector('[data-testid="s-content"]');
        await page.waitForTimeout(1200);
        const before = await plate(page);
        await page.evaluate(() => document.documentElement.style.setProperty("--keyboard", "300px"));
        await frames(page, 4);
        const after = await plate(page);
        say("lift up", { before, after });
        expect(after.gap).toBeGreaterThan(250);
        expect(after.flush, "a plate 300 px above the edge is not flush").toBe(false);
    });
    test("lifted 300 px at the open, then down to the edge while open", async ({ page }) => {
        await page.goto(url("case=lift&at=300"));
        await page.waitForSelector('[data-testid="s-content"]');
        await page.waitForTimeout(1200);
        const before = await plate(page);
        await page.evaluate(() => document.documentElement.style.setProperty("--keyboard", "0px"));
        await frames(page, 4);
        const after = await plate(page);
        say("lift down", { before, after });
        expect(after.gap).toBeLessThan(0.5);
        expect(after.flush, "a plate on the edge is flush").toBe(true);
    });
});

test.describe("c2 clip", () => {
    test("a menu drawn above a short sheet's first row", async ({ page }) => {
        await page.goto(url("case=clip"));
        await page.waitForSelector('[data-testid="menu"]');
        await page.waitForTimeout(1200);
        const read = await page.evaluate(() => {
            const menu = document.querySelector('[data-testid="menu"]') as HTMLElement;
            const el = document.querySelector('[data-slot="sheet-content"]') as HTMLElement;
            const region = document.querySelector('[data-slot="sheet-content-region"]') as HTMLElement;
            const m = menu.getBoundingClientRect();
            const p = el.getBoundingClientRect();
            const x = m.left + m.width / 2;
            const y = m.top + m.height / 2;
            const hit = document.elementFromPoint(x, y);
            const cs = getComputedStyle(region);
            return {
                menu: { top: Math.round(m.top), bottom: Math.round(m.bottom) },
                plateTop: Math.round(p.top),
                region: `${cs.overflowX}/${cs.overflowY}`,
                hit: hit === menu ? "menu" : `${hit?.tagName.toLowerCase()}[${hit?.getAttribute("data-slot") ?? ""}]`,
            };
        });
        say("clip", read);
        expect(read.menu.top, "the menu reaches above the plate's top edge").toBeLessThan(read.plateTop);
        expect(read.hit, "the menu takes a press where it is drawn").toBe("menu");
    });
});

test.describe("c2 fit", () => {
    for (const side of ["bottom", "top"]) {
        test(`a short ${side} sheet without rungs lays out as before`, async ({ page }) => {
            await page.goto(url(`case=fit&side=${side}`));
            await page.waitForSelector('[data-testid="act"]');
            await page.waitForTimeout(1200);
            const read = await page.evaluate(() => {
                const el = document.querySelector('[data-slot="sheet-content"]') as HTMLElement;
                const p = el.getBoundingClientRect();
                const rel = (s: string) => {
                    const b = (document.querySelector(s) as HTMLElement).getBoundingClientRect();
                    return [b.left - p.left, b.top - p.top, b.width, b.height].map((v) => Math.round(v * 10) / 10);
                };
                return {
                    plate: [p.width, p.height].map((v) => Math.round(v * 10) / 10),
                    close: rel('[data-slot="dialog-close"]'),
                    head: rel('[data-slot="dialog-header"]'),
                    para: rel('[data-testid="para"]'),
                    foot: rel('[data-slot="dialog-footer"]'),
                    act: rel('[data-testid="act"]'),
                };
            });
            say(`fit ${side}`, read);
        });
    }
});
