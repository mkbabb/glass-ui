// Design pass 4 (glass lane) — the browser witnesses.
//
//   P4-filters-10, P3-crit-14   a range filter at its bounds is a thin quiet rail; full
//                               ink only once narrowed; the handles are circles
//   P3-crit-13                  coarse: the period tabs and the range handles take a
//                               finger 20px off their centre, at their visual size
//   P4-dock-5                   a horizontal pill dock is a stadium (r = height / 2) at
//                               all four corners, in every engine
//   P4-dock-8                   dark: the band just outside the dock equals the page
//                               ground, and the chrome samples at no more than 4px
//   P4-crit-22                  a detented side sheet's header shares the ✕ row
//   U-B9-MO-09                  the segmented indicator settles inside 300ms, n ≥ 5
//
// Captures land under .u-build/out/dp/p4/glass-fix/<project>/ for the critic.
import { mkdirSync, writeFileSync } from "node:fs";
import { loadavg } from "node:os";
import { PNG } from "pngjs";
import { expect, test, type Page, type TestInfo } from "@playwright/test";

const OUT = `${process.env.HOME}/Programming/.u-build/out/dp/p4/glass-fix`;

async function open(page: Page, scene: string, query = ""): Promise<void> {
    await page.goto(`/tests-visual/b7-shape/harness.html?scene=${scene}${query}`);
    await page.waitForFunction(() => (window as unknown as { __ready?: boolean }).__ready);
    await page.waitForTimeout(600);
}

async function shot(page: Page, info: TestInfo, name: string): Promise<Buffer> {
    const dir = `${OUT}/${info.project.name}`;
    mkdirSync(dir, { recursive: true });
    return page.screenshot({ path: `${dir}/${name}.png` });
}

function record(info: TestInfo, name: string, data: unknown): void {
    const dir = `${OUT}/${info.project.name}`;
    mkdirSync(dir, { recursive: true });
    writeFileSync(`${dir}/${name}.json`, JSON.stringify(data, null, 2));
}

const coarse = (info: TestInfo) => info.project.name === "chromium-coarse";

/** The alpha of a computed colour, whatever syntax the engine serialises. */
function alphaOf(bg: string): number {
    const slash = bg.match(/\/\s*([\d.]+)\s*\)$/);
    const rgba = bg.match(/rgba\([^,]+,[^,]+,[^,]+,\s*([\d.]+)\)/);
    return slash ? Number(slash[1]) : rgba ? Number(rgba[1]) : 1;
}

for (const theme of ["light", "dark"] as const) {
    test(`range filter: quiet rail at its bounds, full ink when narrowed (${theme})`, async ({ page }, info) => {
        await open(page, "dp4-filters", theme === "dark" ? "&theme=dark" : "");
        const read = (witness: string) =>
            page.locator(`[data-witness="${witness}"]`).evaluate((root) => {
                const track = root.querySelector(".slider-track")!.getBoundingClientRect();
                const fill = getComputedStyle(root.querySelector(".slider-range")!);
                const thumbs = [...root.querySelectorAll<HTMLElement>(".slider-thumb")].map((t) => {
                    const r = t.getBoundingClientRect();
                    return { w: r.width, h: r.height, radius: getComputedStyle(t).borderTopLeftRadius };
                });
                return {
                    narrowed: root.getAttribute("data-narrowed"),
                    railH: track.height,
                    rootH: root.getBoundingClientRect().height,
                    fillBg: fill.backgroundColor,
                    fillShadow: fill.boxShadow,
                    thumbs,
                };
            });
        const bounds = await read("bounds");
        const narrowed = await read("narrowed");
        record(info, `range-${theme}`, { bounds, narrowed });
        await shot(page, info, `range-${theme}`);

        expect(bounds.narrowed).toBeNull();
        expect(narrowed.narrowed).toBe("true");
        for (const s of [bounds, narrowed]) {
            expect(s.railH).toBeGreaterThanOrEqual(4);
            expect(s.railH).toBeLessThanOrEqual(6);
            // The root reserves the handle's box.
            expect(s.rootH).toBeGreaterThanOrEqual(s.thumbs[0]!.h);
            for (const t of s.thumbs) {
                expect(t.w).toBeGreaterThanOrEqual(20);
                expect(Math.abs(t.w - t.h)).toBeLessThan(0.5);
                // A circle: the corner is at least half the side (50% or the px half).
                const r = t.radius.endsWith("%") ? (Number.parseFloat(t.radius) / 100) * t.w : Number.parseFloat(t.radius);
                expect(r).toBeGreaterThanOrEqual(t.w / 2 - 0.5);
            }
        }
        expect(alphaOf(bounds.fillBg)).toBeLessThanOrEqual(0.3);
        expect(alphaOf(narrowed.fillBg)).toBeGreaterThanOrEqual(0.95);
        expect(bounds.fillShadow).toBe("none");
    });
}

test("coarse: the period tabs and range handles take a finger 20px off centre", async ({ page }, info) => {
    test.skip(!coarse(info));
    await open(page, "dp4-filters");
    const hits = await page.evaluate(() => {
        const probe = (el: Element, dx: number, dy: number) => {
            const r = el.getBoundingClientRect();
            const at = document.elementFromPoint(r.left + r.width / 2 + dx, r.top + r.height / 2 + dy);
            return { ok: !!at && (at === el || el.contains(at)), hit: at ? `${at.tagName}.${(at as HTMLElement).className}`.slice(0, 80) : "none" };
        };
        const tab = document.querySelectorAll('[data-witness="tabs"] .segmented-tab')[1]!;
        const thumb = document.querySelectorAll('[data-witness="bounds"] [role="slider"]')[1]!;
        const box = (el: Element) => {
            const r = el.getBoundingClientRect();
            return { w: r.width, h: r.height };
        };
        return {
            tab: box(tab),
            thumb: box(thumb),
            tabUp: probe(tab, 0, -20),
            tabDown: probe(tab, 0, 20),
            thumbUp: probe(thumb, 0, -20),
            thumbDown: probe(thumb, 0, 20),
        };
    });
    record(info, "coarse-hits", hits);
    await shot(page, info, "coarse-filters");
    // The visual size is kept; the target is the slop.
    expect(hits.tab.h).toBeLessThan(44);
    expect(hits.thumb.h).toBeLessThan(44);
    for (const k of ["tabUp", "tabDown", "thumbUp", "thumbDown"] as const)
        expect(hits[k].ok, `${k} → ${hits[k].hit}`).toBe(true);
});

test("a horizontal pill dock is a stadium, open and as a two-cell bar", async ({ page }, info) => {
    test.skip(coarse(info));
    await open(page, "dp4-dock");
    const read = (w: string) =>
        page.locator(`[data-witness="${w}"]`).evaluate((el) => {
            const r = el.getBoundingClientRect();
            const cs = getComputedStyle(el);
            const corners = [cs.borderTopLeftRadius, cs.borderTopRightRadius, cs.borderBottomRightRadius, cs.borderBottomLeftRadius].map((v) => Number.parseFloat(v));
            return { h: r.height, w: r.width, radius: Math.min(...corners), corners };
        });
    const dock = await read("dock");
    const bar = await read("bar");
    record(info, "dock-stadium", { dock, bar });
    await shot(page, info, "dock-stadium");
    for (const d of [dock, bar]) {
        expect(d.w).toBeGreaterThan(d.h);
        expect(Math.abs(d.radius - d.h / 2)).toBeLessThanOrEqual(1);
    }
});

test("dark: no halo outside the dock, and the chrome samples at 4px or less", async ({ page }, info) => {
    test.skip(coarse(info));
    await open(page, "dp4-dock", "&theme=dark");
    const geo = await page.locator('[data-witness="dock"]').evaluate((el) => {
        const r = el.getBoundingClientRect();
        const radii = [el, ...el.querySelectorAll("*")]
            .map((n) => getComputedStyle(n).backdropFilter || (getComputedStyle(n) as unknown as Record<string, string>).webkitBackdropFilter || "")
            .flatMap((bf) => [...bf.matchAll(/blur\(([\d.]+)px\)/g)].map((m) => Number(m[1])));
        return { x: r.left, y: r.top, w: r.width, h: r.height, radii, dpr: devicePixelRatio };
    });
    const png = PNG.sync.read(await shot(page, info, "dock-dark"));
    const px = (x: number, y: number) => {
        const i = (Math.round(y * geo.dpr) * png.width + Math.round(x * geo.dpr)) * 4;
        return [png.data[i]!, png.data[i + 1]!, png.data[i + 2]!];
    };
    const cx = geo.x + geo.w / 2;
    const ground = px(cx, geo.y - 60);
    const band: { d: number; rgb: number[]; delta: number }[] = [];
    for (let d = 2; d <= 16; d++) {
        for (const [x, y] of [
            [cx, geo.y - d],
            [cx, geo.y + geo.h + d],
            [geo.x - d, geo.y + geo.h / 2],
            [geo.x + geo.w + d, geo.y + geo.h / 2],
        ] as const) {
            const rgb = px(x, y);
            band.push({ d, rgb, delta: Math.max(...rgb.map((c, i) => Math.abs(c - ground[i]!))) });
        }
    }
    const worst = Math.max(...band.map((b) => b.delta));
    record(info, "dock-dark-halo", { ground, worst, radii: geo.radii, band });
    expect(worst).toBeLessThanOrEqual(3);
    for (const r of geo.radii) expect(r).toBeLessThanOrEqual(4);
});

test("a detented side sheet's header shares the ✕ row", async ({ page }, info) => {
    test.skip(coarse(info));
    await open(page, "dp4-sheet");
    await page.waitForTimeout(600);
    const g = await page.evaluate(() => {
        const r = (sel: string) => {
            const b = document.querySelector(sel)!.getBoundingClientRect();
            return { top: b.top, bottom: b.bottom, left: b.left, right: b.right };
        };
        return { title: r('[data-witness="title"]'), close: r('[data-slot="dialog-close"]'), header: r('[data-witness="header"]') };
    });
    record(info, "sheet-header", g);
    await shot(page, info, "sheet-header");
    // One row: the title's line lies within the ✕'s band, and never runs under it.
    expect(g.title.top).toBeLessThan(g.close.bottom);
    expect(g.title.bottom).toBeGreaterThan(g.close.top);
    expect(g.title.right).toBeLessThanOrEqual(g.close.left + 0.5);
});

test("the segmented indicator settles inside 300ms (n ≥ 5)", async ({ page }, info) => {
    test.skip(coarse(info));
    await open(page, "dp4-filters");
    const runs: number[] = [];
    const tabs = page.locator('[data-witness="tabs"] .segmented-tab');
    for (let i = 0; i < 6; i++) {
        const target = i % 2 === 0 ? 2 : 0;
        const sampling = page.evaluate(
            () =>
                new Promise<number>((resolve) => {
                    const ind = document.querySelector('[data-witness="tabs"] .segmented-indicator') as HTMLElement;
                    const read = () => {
                        const m = new DOMMatrix(getComputedStyle(ind).transform);
                        const cs = getComputedStyle(ind);
                        return `${cs.translate}|${cs.scale}|${m.m41.toFixed(1)}`;
                    };
                    let t0 = 0;
                    let last = read();
                    let lastChange = 0;
                    const startOn = () => {
                        t0 = performance.now();
                        lastChange = t0;
                    };
                    document.addEventListener("pointerdown", startOn, { once: true, capture: true });
                    const tick = (now: number) => {
                        const v = read();
                        if (v !== last) {
                            last = v;
                            lastChange = now;
                        }
                        if (t0 && now - lastChange > 250) resolve(lastChange - t0);
                        else requestAnimationFrame(tick);
                    };
                    requestAnimationFrame(tick);
                }),
        );
        await page.waitForTimeout(50);
        await tabs.nth(target).click();
        runs.push(Math.round(await sampling));
        await page.waitForTimeout(150);
    }
    const load = loadavg()[0];
    record(info, "indicator-settle", { runs, load1: load });
    test.info().annotations.push({ type: "settle", description: `runs ${runs.join(",")} ms; load ${load.toFixed(1)}` });
    expect(runs.length).toBeGreaterThanOrEqual(5);
    for (const r of runs) expect(r).toBeLessThan(300);
});
