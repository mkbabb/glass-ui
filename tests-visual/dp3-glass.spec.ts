// Design pass 3 (glass lane) — the browser witnesses.
//
//   P3-filters-21, -motion-25   an off-screen toggle group, mounted inside a running
//                               reveal scale, lands on its active item when it arrives
//                               (painted pixels, not the indicator element's rect), and
//                               nothing glides on the way in
//   P3-filters-22               dark: the selected pill reads ≥ 3:1 against its track
//   P3-dock-2, -7, -9           the chrome plate register on the dock, popover and
//                               select; the select is never narrower than its trigger
//   P3-dock-3                   the dock's border progress lies on its border box
//   P3-filters-24               coarse: SelectTrigger and CommandInput are 44px
//   P3-dock-1, -8, -13          the filter sheet is paper with no sampler under it, none
//                               stays after it closes, and a flush phone sheet is square
//   P3-motion-16                the sheet's background does not restart a transition
//                               on every opening frame
//
// Captures land under .u-build/out/dp/p3/glass-fix/<project>/ for the critic.
import { mkdirSync } from "node:fs";
import { PNG } from "pngjs";
import { expect, test, type Page, type TestInfo } from "@playwright/test";

const OUT = `${process.env.HOME}/Programming/.u-build/out/dp/p3/glass-fix`;

async function open(page: Page, scene: string, query = ""): Promise<void> {
    await page.goto(`/tests-visual/b7-shape/harness.html?scene=${scene}${query}`);
    await page.waitForFunction(() => (window as unknown as { __ready?: boolean }).__ready);
    await page.waitForTimeout(600);
}

async function shot(page: Page, info: TestInfo, name: string): Promise<void> {
    const dir = `${OUT}/${info.project.name}`;
    mkdirSync(dir, { recursive: true });
    await page.screenshot({ path: `${dir}/${name}.png` });
}

const desktop = (info: TestInfo) => info.project.name !== "chromium-coarse";

async function material(page: Page, selector: string): Promise<{ alpha: number; bf: string }> {
    return page.locator(selector).first().evaluate((el) => {
        const cs = getComputedStyle(el);
        const bg = cs.backgroundColor;
        const slash = bg.match(/\/\s*([\d.]+)\s*\)$/);
        const rgba = bg.match(/rgba\([^,]+,[^,]+,[^,]+,\s*([\d.]+)\)/);
        return {
            alpha: slash ? Number(slash[1]) : rgba ? Number(rgba[1]) : 1,
            bf: cs.backdropFilter || (cs as unknown as Record<string, string>).webkitBackdropFilter || "",
        };
    });
}

const lin = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const luminance = ([r, g, b]: number[]) =>
    0.2126 * lin(r! / 255) + 0.7152 * lin(g! / 255) + 0.0722 * lin(b! / 255);
const contrast = (a: number, b: number) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);

/** Bring the group in the way a reader does: mount it off screen while the reveal's
 *  entrance scale is still at 0.6, then scroll it in and let the reveal run. */
async function arrive(page: Page): Promise<string[]> {
    await page.evaluate(() => (window as unknown as { __mountGroup: () => void }).__mountGroup());
    await page.waitForTimeout(300);
    return page.evaluate(
        () =>
            new Promise<string[]>((resolve) => {
                const runs: string[] = [];
                const ind = document.querySelector<HTMLElement>('[data-witness="group"] .segmented-indicator')!;
                ind.addEventListener("transitionrun", (e) => runs.push((e as TransitionEvent).propertyName));
                document.querySelector('[data-witness="reveal"]')!.scrollIntoView({ block: "center" });
                (window as unknown as { __reveal: () => void }).__reveal();
                setTimeout(() => resolve(runs), 900);
            }),
    );
}

test("an off-screen group lands on its active item, painted, with no glide on arrival", async ({ page }, info) => {
    await open(page, "dp3-tabs");
    const runs = await arrive(page);
    expect(runs.filter((p) => p === "translate"), "a glide on arrival").toEqual([]);
    const geo = await page.evaluate(() => {
        const g = document.querySelector('[data-witness="group"]')!;
        const ind = g.querySelector(".segmented-indicator")!.getBoundingClientRect();
        const act = g.querySelector(".segmented-tab[data-active]")!.getBoundingClientRect();
        return { ind: ind.toJSON() as DOMRect, act: act.toJSON() as DOMRect, dpr: devicePixelRatio };
    });
    expect(Math.abs(geo.ind.left - geo.act.left)).toBeLessThanOrEqual(1);
    expect(Math.abs(geo.ind.width - geo.act.width)).toBeLessThanOrEqual(1);
    // The PAINTED pill: scan one row just inside the pill's top edge, above the label,
    // and find where the paint departs from the track on either side.
    const buf = await page.screenshot();
    const png = PNG.sync.read(buf);
    const y = Math.round((geo.act.top + 4) * geo.dpr);
    const px = (x: number) => {
        const i = (png.width * y + Math.round(x * geo.dpr)) * 4;
        return [png.data[i]!, png.data[i + 1]!, png.data[i + 2]!];
    };
    const pill = px(geo.act.left + geo.act.width / 2);
    const near = (a: number[], b: number[]) => a.every((v, i) => Math.abs(v - b[i]!) <= 6);
    let left = geo.act.left + geo.act.width / 2;
    while (left > geo.act.left - 20 && near(px(left - 1), pill)) left -= 1;
    let right = geo.act.left + geo.act.width / 2;
    while (right < geo.act.right + 20 && near(px(right + 1), pill)) right += 1;
    // The pill's rounded ends pull the scanned row in by a few pixels at y = top + 4.
    expect(left - geo.act.left).toBeGreaterThanOrEqual(-1);
    expect(left - geo.act.left).toBeLessThanOrEqual(8);
    expect(geo.act.right - right).toBeGreaterThanOrEqual(-1);
    expect(geo.act.right - right).toBeLessThanOrEqual(8);
    await shot(page, info, "tabs-arrived-light");
});

test("dark: the selected pill reads at least 3:1 against its track", async ({ page }, info) => {
    await open(page, "dp3-tabs", "&theme=dark");
    await arrive(page);
    const geo = await page.evaluate(() => {
        const g = document.querySelector('[data-witness="group"]')!;
        const tabs = g.querySelectorAll(".segmented-tab");
        const act = g.querySelector(".segmented-tab[data-active]")!;
        const idle = [...tabs].find((t) => t !== act)!;
        const r = (e: Element) => e.getBoundingClientRect().toJSON() as DOMRect;
        return { act: r(act), idle: r(idle), group: r(g), dpr: devicePixelRatio, label: getComputedStyle(act).color };
    });
    const png = PNG.sync.read(await page.screenshot());
    const at = (x: number, y: number) => {
        const i = (png.width * Math.round(y * geo.dpr) + Math.round(x * geo.dpr)) * 4;
        return [png.data[i]!, png.data[i + 1]!, png.data[i + 2]!];
    };
    const pill = at(geo.act.left + geo.act.width / 2, geo.act.top + 3);
    const track = at(geo.idle.left + geo.idle.width / 2, geo.idle.top + 3);
    const ratio = contrast(luminance(pill), luminance(track));
    test.info().annotations.push({ type: "contrast", description: `pill ${pill} track ${track} ${ratio.toFixed(2)}:1` });
    expect(ratio).toBeGreaterThanOrEqual(3);
    const rgb = geo.label.match(/[\d.]+/g)!.slice(0, 3).map(Number);
    expect(contrast(luminance(rgb), luminance(pill))).toBeGreaterThanOrEqual(4.5);
    await shot(page, info, "tabs-arrived-dark");
});

for (const theme of ["light", "dark"] as const) {
    test(`the chrome plate register: dock, popover and select read one material (${theme})`, async ({ page }, info) => {
        test.skip(!desktop(info));
        await open(page, "dp3-chrome", theme === "dark" ? "&theme=dark" : "");
        await page.locator('[data-witness="pager"]').click();
        await page.waitForTimeout(500);
        for (const sel of ['[data-witness="dock"] .dock-plate', '[data-witness="options"]', '[data-slot="select-content"]']) {
            const m = await material(page, sel);
            expect(m.alpha, `${sel} paper`).toBeGreaterThanOrEqual(0.92);
            expect(m.bf, `${sel} frost`).toContain("blur(4px)");
            expect(m.bf, `${sel} chroma`).toContain("saturate(1)");
        }
        const widths = await page.evaluate(() => ({
            trigger: document.querySelector('[data-witness="pager"]')!.getBoundingClientRect().width,
            menu: document.querySelector('[data-slot="select-content"]')!.getBoundingClientRect().width,
        }));
        expect(widths.menu).toBeGreaterThanOrEqual(widths.trigger - 0.5);
        await shot(page, info, `chrome-${theme}`);
    });
}

test("the dock's border progress lies on its border box, edge to edge", async ({ page }, info) => {
    // glass 11.1.0: a `ScrollProgressRim edge="border"` seated in `#persistent` strokes
    // the dock's own border box at its corner, clipped to the fill on the stroke alone.
    await open(page, "dp3-chrome", "&popover=0&progress=0.5");
    const g = await page.evaluate(() => {
        const dock = document.querySelector<HTMLElement>('[data-witness="dock"]')!;
        const stroke = dock.querySelector<HTMLElement>('.scroll-progress-rim[data-edge="border"] .scroll-progress-rim__stroke')!;
        const cs = getComputedStyle(stroke);
        return {
            dock: dock.getBoundingClientRect().toJSON() as DOMRect,
            stroke: stroke.getBoundingClientRect().toJSON() as DOMRect,
            strokeRadius: Number.parseFloat(cs.borderTopLeftRadius),
            dockRadius: Number.parseFloat(getComputedStyle(dock).borderTopLeftRadius),
            fill: cs.getPropertyValue("--scroll-progress-rim-fill").trim(),
            clip: cs.clipPath,
        };
    });
    for (const k of ["left", "top", "width", "height"] as const)
        expect(Math.abs(g.stroke[k] - g.dock[k]), `stroke box ${k}`).toBeLessThanOrEqual(1.5);
    expect(g.strokeRadius).toBeGreaterThanOrEqual(g.dock.height / 2 - 1.5);
    expect(g.fill).toBe("50.000%");
    expect(g.clip).toContain("inset(");
    await shot(page, info, "dock-border-progress");
});

test("coarse floors: SelectTrigger and CommandInput are 44px", async ({ page }, info) => {
    test.skip(desktop(info));
    await open(page, "dp3-chrome", "&popover=0");
    for (const sel of ['[data-witness="pager"]', '[data-slot="command-input"]']) {
        const box = (await page.locator(sel).first().boundingBox())!;
        expect(box.height, sel).toBeGreaterThanOrEqual(44);
    }
});

test("the filter sheet is paper, with no sampler under it while open or after it closes", async ({ page }, info) => {
    const side = desktop(info) ? "right" : "bottom";
    await open(page, "dp3-sheet", `&side=${side}`);
    const runs = await page.evaluate(
        () =>
            new Promise<number>((resolve) => {
                let bg = 0;
                document.addEventListener(
                    "transitionrun",
                    (e) => {
                        const t = e.target as Element;
                        if (t.matches('[data-slot="sheet-content"]') && (e as TransitionEvent).propertyName === "background-color")
                            bg += 1;
                    },
                    true,
                );
                (window as unknown as { __open: (v: boolean) => void }).__open(true);
                setTimeout(() => resolve(bg), 900);
            }),
    );
    expect(runs, "background-color transition restarts while opening").toBeLessThanOrEqual(1);
    const sheet = await material(page, '[data-slot="sheet-content"]');
    expect(sheet.alpha).toBe(1);
    expect(sheet.bf === "" || sheet.bf === "none").toBe(true);
    const samplers = () =>
        page.evaluate(() => {
            const out: string[] = [];
            for (const el of document.querySelectorAll<HTMLElement>("body *")) {
                const cs = getComputedStyle(el);
                const bf = cs.backdropFilter || (cs as unknown as Record<string, string>).webkitBackdropFilter;
                if (bf && bf !== "none") out.push(`${el.tagName}.${el.className} ${bf}`.slice(0, 120));
            }
            return out;
        });
    expect(await samplers()).toEqual([]);
    await shot(page, info, `sheet-${side}`);
    await page.evaluate(() => (window as unknown as { __open: (v: boolean) => void }).__open(false));
    await page.waitForTimeout(900);
    expect(await page.locator('[data-slot="glass-graded-halo"]').count()).toBe(0);
    expect(await samplers()).toEqual([]);
});

test("a phone sheet seated flush takes no corner against the screen edge", async ({ page }, info) => {
    test.skip(desktop(info));
    await open(page, "dp3-sheet", "&side=right&full=1");
    await page.evaluate(() => (window as unknown as { __open: (v: boolean) => void }).__open(true));
    await page.waitForTimeout(1200);
    const g = await page.locator('[data-slot="sheet-content"]').evaluate((el) => {
        const cs = getComputedStyle(el);
        return { w: el.getBoundingClientRect().width, vw: innerWidth, tl: cs.borderTopLeftRadius, bl: cs.borderBottomLeftRadius };
    });
    expect(g.w).toBeCloseTo(g.vw, 0);
    expect(Number.parseFloat(g.tl)).toBe(0);
    expect(Number.parseFloat(g.bl)).toBe(0);
    await shot(page, info, "sheet-flush-390");
});
