// U/ST glass rows (2026-11-12 stories plan), measured per frame on the b7-shape harness.
//   GLASS_UI_DEMO_PORT=7881 guarded -- npx playwright test -c tests-visual/st.config.ts --workers=1
//   GLASS_UI_DEMO_PORT=7881 guarded --exclusive webkit -- npx playwright test -c tests-visual/st.config.ts --workers=1 --project=webkit u-st-glass
import { expect, test, type Page } from "@playwright/test";

async function open(page: Page, scene: string, width = 1440): Promise<void> {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(`/tests-visual/b7-shape/harness.html?scene=${scene}`);
    await page.waitForFunction(() => (window as unknown as { __ready?: boolean }).__ready);
    await page.waitForTimeout(300);
}
const W = (s: string) => `[data-witness="${s}"]`;

test.describe("G-01 Metric lede", () => {
    test("2xl is 86.1 px at 1440 and 55.6 px at 390, right-aligned", async ({ page }) => {
        for (const [width, px] of [
            [1440, 86.1],
            [390, 55.6],
        ] as const) {
            await open(page, "st-metric", width);
            const m = await page.locator(`${W("lede")} .metric__value`).evaluate((e) => {
                // The reading (value, then its unit) is what sits at the end: its rightmost
                // part meets the host's end edge.
                const host = e.closest(".metric")!.getBoundingClientRect();
                const parts = [...e.closest(".metric__reading")!.children].map((c) => c.getBoundingClientRect().right);
                return { size: parseFloat(getComputedStyle(e).fontSize), right: host.right - Math.max(...parts) };
            });
            expect(Math.abs(m.size - px), `size at ${width}`).toBeLessThan(0.6);
            expect(m.right, "the value sits at the end").toBeLessThan(1.5);
        }
    });

    test("fit keeps a nine-character value on one line inside a 320 px box", async ({ page }) => {
        await open(page, "st-metric");
        const m = await page.locator(`${W("fit")} .metric__value`).evaluate((e) => {
            const r = e.getBoundingClientRect();
            const box = e.closest('[data-witness="fit-box"]')!.getBoundingClientRect();
            const lh = parseFloat(getComputedStyle(e).fontSize) * 1.5;
            return { right: r.right, boxRight: box.right, left: r.left, boxLeft: box.left, h: r.height, lh };
        });
        expect(m.h, "one line").toBeLessThan(m.lh);
        expect(m.right).toBeLessThanOrEqual(m.boxRight + 0.5);
        expect(m.left).toBeGreaterThanOrEqual(m.boxLeft - 0.5);
    });
});

test.describe("G-02/G-03/G-08 plain figure docks", () => {
    test("no element in a plain dock computes overflow auto or scroll, at rest, collapsed or open", async ({ page }) => {
        await open(page, "st-docks");
        const scan = () =>
            page.evaluate(() =>
                [...document.querySelectorAll('[data-witness^="dock-"], [data-witness^="dock-"] *')].filter((e) => {
                    const cs = getComputedStyle(e);
                    return /auto|scroll/.test(cs.overflowX) || /auto|scroll/.test(cs.overflowY);
                }).length,
            );
        expect(await scan(), "collapsed").toBe(0);
        const box = (await page.locator(W("dock-0")).boundingBox())!;
        await page.mouse.move(box.x + 5, box.y + box.height / 2);
        await page.mouse.move(box.x + 10, box.y + box.height / 2);
        await expect(page.locator(W("dock-0"))).toHaveClass(/expanded/, { timeout: 1500 });
        await page.waitForTimeout(700);
        expect(await scan(), "expanded").toBe(0);
        const clip = await page.locator(`${W("dock-0")} .dock-run`).evaluate((e) => ({
            wider: e.scrollWidth > e.clientWidth,
            x: getComputedStyle(e).overflowX,
        }));
        expect(clip.x).toBe("clip");
    });

    test("the fold starts after the dwell linger, re-entry holds it, Escape folds through frames", async ({ page }) => {
        await open(page, "st-docks");
        const dock = page.locator(W("dock-0"));
        const box = (await dock.boundingBox())!;
        const cy = box.y + box.height / 2;
        // Enter with a real move, wait for the open, dwell, then arm a class observer and
        // leave with a real pointer move; the fold time is read from the observer's clock.
        const measure = async (dwellMs: number) => {
            const t0 = Date.now();
            await page.mouse.move(box.x + 4, cy);
            await page.mouse.move(box.x + 8, cy);
            await expect(dock).toHaveClass(/expanded/, { timeout: 1500 });
            await page.waitForTimeout(Math.max(0, dwellMs - (Date.now() - t0)));
            await page.evaluate((sel) => {
                const el = document.querySelector(sel)!;
                const w = window as unknown as { __fold: Promise<number> };
                const at = performance.now();
                w.__fold = new Promise<number>((resolve) => {
                    const mo = new MutationObserver(() => {
                        if (el.classList.contains("collapsed")) {
                            mo.disconnect();
                            resolve(performance.now() - at);
                        }
                    });
                    mo.observe(el, { attributes: true, attributeFilter: ["class"] });
                });
            }, W("dock-0"));
            await page.mouse.move(box.x + 4, cy + 200);
            const ms = await page.evaluate(() => (window as unknown as { __fold: Promise<number> }).__fold);
            await page.waitForTimeout(600);
            return ms;
        };
        const short = await measure(300);
        const mid = await measure(1000);
        expect(Math.abs(short - 400), `0.3 s dwell → ${short}`).toBeLessThan(110);
        expect(Math.abs(mid - 500), `1 s dwell → ${mid}`).toBeLessThan(110);

        // Re-entry within the wait leaves it open with no size change.
        await page.mouse.move(box.x + 4, cy);
        await page.mouse.move(box.x + 8, cy);
        await expect(dock).toHaveClass(/expanded/, { timeout: 1500 });
        await page.waitForTimeout(900);
        const w0 = (await dock.boundingBox())!.width;
        await page.mouse.move(box.x + 4, cy + 200);
        await page.waitForTimeout(200);
        await page.mouse.move(box.x + 8, cy);
        await page.waitForTimeout(1200);
        await expect(dock).toHaveClass(/expanded/);
        expect(Math.abs((await dock.boundingBox())!.width - w0)).toBeLessThan(1);

        // Escape folds at once, through intermediate frames.
        await page.locator(`${W("dock-0")} button`).first().focus();
        const widths = await page.evaluate(
            (sel) =>
                new Promise<number[]>((resolve) => {
                    const el = document.querySelector(sel) as HTMLElement;
                    const out: number[] = [];
                    const t0 = performance.now();
                    const tick = () => {
                        out.push(el.getBoundingClientRect().width);
                        if (performance.now() - t0 < 700) requestAnimationFrame(tick);
                        else resolve(out);
                    };
                    el.querySelector(".dock-run")!.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
                    requestAnimationFrame(tick);
                }),
            W("dock-0"),
        );
        const first = widths[0]!;
        const last = widths.at(-1)!;
        expect(last).toBeLessThan(first - 20);
        expect(widths.filter((x) => x < first - 1 && x > last + 1).length, "intermediate frames").toBeGreaterThan(3);
    });

    test("a dock scrolled under a still pointer stays closed", async ({ page }) => {
        await open(page, "st-docks");
        const box = (await page.locator(W("dock-1")).boundingBox())!;
        // Park the pointer where dock-1 will arrive after a scroll of 120 px.
        await page.mouse.move(box.x + 20, box.y + box.height / 2 - 120);
        await page.mouse.wheel(0, 120);
        await page.waitForTimeout(900);
        await expect(page.locator(W("dock-1"))).not.toHaveClass(/expanded/);
    });

    test("G-08: two idle seconds, three docks: no morph frames and no dock style writes", async ({ page }) => {
        await open(page, "st-docks");
        await page.waitForTimeout(800);
        const idle = await page.evaluate(
            () =>
                new Promise<{ mutations: number }>((resolve) => {
                    let mutations = 0;
                    const mo = new MutationObserver((r) => (mutations += r.length));
                    for (const d of document.querySelectorAll('[data-witness^="dock-"]')) {
                        mo.observe(d, { attributes: true, attributeFilter: ["style", "data-morphing"], subtree: true });
                    }
                    setTimeout(() => {
                        mo.disconnect();
                        resolve({ mutations });
                    }, 2000);
                }),
        );
        expect(idle.mutations).toBe(0);
    });
});

test.describe("G-04 ExpandableContainer travel", () => {
    type F = { phase: string | null; inBody: boolean; rect: [number, number, number, number] | null };
    const strip = (page: Page, act: "__open" | "__close", ms: number) =>
        page.evaluate(
            ({ act, ms }) =>
                new Promise<F[]>((resolve) => {
                    const out: F[] = [];
                    const t0 = performance.now();
                    const tick = () => {
                        const root = document.querySelector<HTMLElement>(".expandable-container");
                        const panel = root?.querySelector<HTMLElement>('[data-part="panel"]');
                        const r = panel?.getBoundingClientRect();
                        out.push({
                            phase: root?.getAttribute("data-phase") ?? null,
                            inBody: root?.parentElement === document.body,
                            rect: r ? [r.left, r.top, r.width, r.height] : null,
                        });
                        if (performance.now() - t0 < ms) requestAnimationFrame(tick);
                        else resolve(out);
                    };
                    (window as unknown as Record<string, () => void>)[act]!();
                    requestAnimationFrame(tick);
                }),
            { act, ms },
        );

    test("opens from the origin to the screen and returns, with no frame missing the layer", async ({ page }) => {
        await open(page, "st-expand");
        const openF = await strip(page, "__open", 1200);
        const w0 = openF[0]!.rect![2];
        expect(w0, "first frame near the origin width").toBeLessThan(700);
        const growing = openF.filter((f) => f.rect && f.rect[2] > w0 + 2 && f.rect[2] < 1430);
        expect(growing.length, "intermediate open frames").toBeGreaterThan(4);
        expect(openF.at(-1)!.phase).toBe("open");
        expect(Math.abs(openF.at(-1)!.rect![2] - 1440)).toBeLessThan(2);

        const closeF = await strip(page, "__close", 1200);
        const settledAt = closeF.findIndex((f) => f.phase === "collapsed");
        expect(settledAt, "the close settles").toBeGreaterThan(3);
        for (const f of closeF.slice(0, settledAt)) {
            expect(f.phase).toBe("closing");
            expect(f.inBody, "the layer is present until the close settles").toBe(true);
        }
        const shrinking = closeF.slice(0, settledAt).filter((f) => f.rect![2] < 1430 && f.rect![2] > 330);
        expect(shrinking.length, "intermediate close frames").toBeGreaterThan(3);
        const settles = await page.evaluate(() => (window as unknown as { __settles: string[] }).__settles);
        expect(settles).toEqual(["open", "closed"]);
    });

    test("closing mid-open reverses without a jump", async ({ page }) => {
        await open(page, "st-expand");
        const frames = await page.evaluate(
            () =>
                new Promise<number[]>((resolve) => {
                    const w = window as unknown as Record<string, () => void>;
                    const out: number[] = [];
                    const t0 = performance.now();
                    let closed = false;
                    const tick = () => {
                        const p = document.querySelector('.expandable-container [data-part="panel"]');
                        if (p) out.push(p.getBoundingClientRect().width);
                        if (!closed && performance.now() - t0 > 120) {
                            closed = true;
                            w.__close!();
                        }
                        if (performance.now() - t0 < 1200) requestAnimationFrame(tick);
                        else resolve(out);
                    };
                    w.__open!();
                    requestAnimationFrame(tick);
                }),
        );
        let maxStep = 0;
        for (let i = 1; i < frames.length; i++) maxStep = Math.max(maxStep, Math.abs(frames[i]! - frames[i - 1]!));
        expect(maxStep, "no frame-to-frame jump").toBeLessThan(260);
        expect(Math.max(...frames)).toBeLessThan(1440);
        const settles = await page.evaluate(() => (window as unknown as { __settles: string[] }).__settles);
        expect(settles).toEqual(["closed"]);
    });

    // P2B-07: an exit is an animation too. Escape closes by the same path: the layer
    // stays 200-350 ms, its box changes in at least 10 frames, it ends on the slot's
    // own rect, and the page height never moves.
    for (const width of [1440, 390]) {
        test(`Escape closes by the same path in 200-350 ms at ${width}`, async ({ page }) => {
            await open(page, "st-expand", width);
            const slot = await page.locator(W("slot")).evaluate((e) => {
                const r = e.getBoundingClientRect();
                return [r.left, r.top, r.width, r.height];
            });
            const h0 = await page.evaluate(() => document.documentElement.scrollHeight);
            await page.evaluate(() => (window as unknown as Record<string, () => void>).__open!());
            await page.waitForFunction(
                () => document.querySelector(".expandable-container")?.getAttribute("data-phase") === "open",
            );
            const hOpen = await page.evaluate(() => document.documentElement.scrollHeight);
            const run = page.evaluate(
                () =>
                    new Promise<{ t: number; inBody: boolean; key: string }[]>((resolve) => {
                        const out: { t: number; inBody: boolean; key: string }[] = [];
                        const t0 = performance.now();
                        const tick = () => {
                            const root = document.querySelector<HTMLElement>(".expandable-container");
                            const p = root?.querySelector<HTMLElement>('[data-part="panel"]');
                            const r = p?.getBoundingClientRect();
                            out.push({
                                t: performance.now() - t0,
                                inBody: root?.parentElement === document.body,
                                key: r ? `${r.left.toFixed(1)},${r.top.toFixed(1)},${r.width.toFixed(1)},${r.height.toFixed(1)},${getComputedStyle(p!).opacity}` : "",
                            });
                            if (performance.now() - t0 < 900) requestAnimationFrame(tick);
                            else resolve(out);
                        };
                        requestAnimationFrame(tick);
                    }),
            );
            await page.keyboard.press("Escape");
            const frames = await run;
            const layered = frames.filter((f) => f.inBody);
            const lastIn = layered.at(-1)!;
            const firstIn = layered[0]!;
            const present = lastIn.t - firstIn.t;
            expect(present, "the layer is present 200-350 ms after Escape").toBeGreaterThanOrEqual(200);
            expect(present).toBeLessThanOrEqual(350);
            let changes = 0;
            for (let i = 1; i < layered.length; i++) if (layered[i]!.key !== layered[i - 1]!.key) changes++;
            expect(changes, "the box or opacity changes in at least 10 frames").toBeGreaterThanOrEqual(10);
            const end = await page.locator(`${W("slot")} [data-part="panel"]`).evaluate((e) => {
                const r = e.getBoundingClientRect();
                return [r.left, r.top, r.width];
            });
            for (let i = 0; i < 3; i++) expect(Math.abs(end[i]! - slot[i]!), "ends on the slot's own rect").toBeLessThan(1.5);
            expect(hOpen).toBe(h0);
            expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBe(h0);
        });
    }

    test("reduced motion: a fade and no travel", async ({ page }) => {
        await page.emulateMedia({ reducedMotion: "reduce" });
        await open(page, "st-expand");
        const f = await strip(page, "__open", 500);
        for (const x of f.filter((x) => x.rect)) expect(Math.abs(x.rect![2] - 1440)).toBeLessThan(2);
        expect(f.at(-1)!.phase).toBe("open");
    });
});

test.describe("G-05 table wrapper", () => {
    test("a tall table shows no native bar; a 1-3 px wider table is not a horizontal scroller", async ({ page }) => {
        await open(page, "st-table");
        const tall = await page.locator(`${W("tall")} [data-slot="table-container"]`).evaluate((e) => {
            const cs = getComputedStyle(e);
            return { bar: e.offsetWidth - e.clientWidth, scrolls: e.scrollHeight > e.clientHeight, mask: cs.maskImage || cs.webkitMaskImage };
        });
        expect(tall.scrolls).toBe(true);
        expect(tall.bar, "no native bar").toBe(0);
        expect(tall.mask).toContain("gradient");
        const narrow = await page.locator(`${W("narrow")} [data-slot="table-container"]`).evaluate((e) => {
            const cs = getComputedStyle(e);
            const before = e.scrollLeft;
            e.dispatchEvent(new WheelEvent("wheel", { deltaX: 50, bubbles: true }));
            return { x: cs.overflowX, over: e.scrollWidth - e.clientWidth, before };
        });
        expect(narrow.over).toBeGreaterThan(0);
        expect(narrow.over).toBeLessThan(4);
        expect(["hidden", "clip"]).toContain(narrow.x);
    });
});

test.describe("G-06 hover note", () => {
    test("blooms from the anchor, the link is clickable and tabbable, Escape returns focus", async ({ page }) => {
        await open(page, "st-note");
        const t = (await page.locator(W("trigger")).boundingBox())!;
        await page.mouse.move(t.x + t.width / 2, t.y + t.height / 2);
        const note = page.locator('[data-popover-arm="note"]');
        await expect(note).toBeVisible({ timeout: 1500 });
        expect(await note.evaluate((e) => getComputedStyle(e).transformOrigin)).not.toBe("");
        const link = page.locator(W("link"));
        const l = (await link.boundingBox())!;
        await page.mouse.move(l.x + l.width / 2, l.y + l.height / 2, { steps: 8 });
        await link.click();
        expect(await page.evaluate(() => (window as unknown as { __linkClicked?: boolean }).__linkClicked)).toBe(true);

        await page.mouse.move(5, 5);
        await expect(note).toBeHidden({ timeout: 1500 });
        await page.locator(W("trigger")).focus();
        await expect(note).toBeVisible({ timeout: 1500 });
        await page.keyboard.press("Tab");
        expect(await page.evaluate(() => document.activeElement?.getAttribute("data-witness"))).toBe("link");
        await page.keyboard.press("Escape");
        await expect(note).toBeHidden({ timeout: 1500 });
        expect(await page.evaluate(() => document.activeElement?.getAttribute("data-witness"))).toBe("trigger");
    });

    test("a coarse pointer opens it by press", async ({ browser }) => {
        const ctx = await browser.newContext({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } });
        const page = await ctx.newPage();
        try {
            await page.goto(`/tests-visual/b7-shape/harness.html?scene=st-note`);
            await page.waitForFunction(() => (window as unknown as { __ready?: boolean }).__ready);
            await page.locator(W("trigger")).tap();
            await expect(page.locator('[data-popover-arm="note"]')).toBeVisible({ timeout: 1500 });
        } finally {
            await ctx.close();
        }
    });
});

test.describe("G-07 still grounds", () => {
    test("no canvas, no animations; constellation within 162 svg elements; the grid knob reaches the paint", async ({ page }) => {
        await open(page, "st-grounds");
        const r = await page.evaluate(() => ({
            canvases: document.querySelectorAll("canvas").length,
            animations: document.getAnimations().length,
            svg: document.querySelectorAll('[data-witness="constellation"] svg, [data-witness="constellation"] svg *').length,
            aurora: getComputedStyle(document.querySelector('[data-witness="aurora"]')!).backgroundImage,
            grid: getComputedStyle(document.querySelector('[data-witness="grid"]')!).backgroundImage,
            gridDefault: getComputedStyle(document.querySelector('[data-witness="grid-default"]')!).backgroundImage,
        }));
        expect(r.canvases).toBe(0);
        expect(r.animations).toBe(0);
        expect(r.svg).toBeLessThanOrEqual(162);
        expect(r.aurora).toContain("radial-gradient");
        expect(r.aurora).not.toContain("url(");
        expect(r.grid).not.toBe(r.gridDefault);
    });
});
