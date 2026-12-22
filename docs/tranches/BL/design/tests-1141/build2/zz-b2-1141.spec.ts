// Untracked build-seat readings for the 11.4.1 rows, round 2. Prints B lines; asserts only
// its own set-up.
import { expect, test, type Page } from "@playwright/test";

type Box = { left: number; right: number; top: number; bottom: number };
const rect = async (page: Page, sel: string): Promise<Box> => {
    const b = (await page.locator(sel).boundingBox())!;
    return { left: b.x, right: b.x + b.width, top: b.y, bottom: b.y + b.height };
};
const mid = (b: Box) => ({ x: (b.left + b.right) / 2, y: (b.top + b.bottom) / 2 });
const EDIT = '[data-witness="Edit contour"]';
const SUMMARY = '[data-witness="summary"]';

async function openEdge(page: Page, query = ""): Promise<void> {
    await page.goto(`/tests-visual/release-10-1-3/harness.html?scene=edge-anchor&anchor=right&seat=anchored${query}`);
    await page.waitForFunction(() => (window as unknown as { __ready?: boolean }).__ready);
    await page.locator(EDIT).waitFor();
    await page.evaluate(() => document.fonts.ready);
    await page.mouse.move(4, 700);
    await page.waitForTimeout(300);
    await expect(page.locator(".glass-dock")).toHaveClass(/collapsed/);
}

const state = (page: Page) =>
    page.evaluate(() => {
        const d = document.querySelector(".glass-dock")!;
        const a = document.activeElement as HTMLElement | null;
        const w = window as unknown as { __outs?: string[] };
        return {
            posture: d.classList.contains("expanded") ? "expanded" : d.classList.contains("collapsed") ? "collapsed" : "?",
            active: a ? (a.getAttribute("aria-label") ?? a.getAttribute("data-witness") ?? a.tagName) : "null",
            visible: !!a?.matches(":focus-visible"),
            inDock: d.contains(a),
            outs: w.__outs,
            hover: matchMedia("(hover: hover)").matches,
        };
    });

async function trail(page: Page): Promise<void> {
    await page.locator(".glass-dock").evaluate((el) => {
        const w = window as unknown as { __outs?: string[] };
        w.__outs = [];
        el.addEventListener("focusout", (e) => {
            const t = e.target as HTMLElement;
            const r = e.relatedTarget as HTMLElement | null;
            w.__outs!.push(`${t.id || t.getAttribute("aria-label") || t.tagName}->${r ? (r.getAttribute("aria-label") ?? r.tagName) : "null"}`);
        });
    });
}

// B1: Escape, then a mouse hover, with no swipe before it, on a screen with hover (mouse)
// and one without (touch). Where does focus go, is it visible, and is the dock open 1 s on.
for (const ctx of ["mouse", "touch"] as const) {
    test.describe(`b1 · escape then hover · ${ctx}`, () => {
        test.use({ viewport: { width: 390, height: 844 }, hasTouch: ctx === "touch" });
        test(`b1 · escape then hover (${ctx})`, async ({ page }, info) => {
            await openEdge(page);
            const dock = page.locator(".glass-dock");
            const s = mid(await rect(page, SUMMARY));
            if (ctx === "touch") await page.touchscreen.tap(s.x, s.y);
            else await page.mouse.move(s.x, s.y, { steps: 3 });
            await page.waitForTimeout(1300);
            await expect(dock).toHaveClass(/expanded/);
            const afterOpen = await state(page);
            await page.locator('[data-witness="Equation"]').focus();
            await page.keyboard.press("Escape");
            await page.mouse.move(4, 700);
            await page.waitForTimeout(1300);
            await expect(dock).toHaveClass(/collapsed/);
            const afterEscape = await state(page);
            await trail(page);
            const h = mid(await rect(page, SUMMARY));
            await page.mouse.move(h.x, h.y, { steps: 3 });
            await page.waitForTimeout(250);
            const at250 = await state(page);
            await page.waitForTimeout(750);
            const at1000 = await state(page);
            console.log(
                `B1 ${info.project.name} ${ctx} | open: ${JSON.stringify(afterOpen)} | escape: ${JSON.stringify(afterEscape)} | +250: ${JSON.stringify(at250)} | +1000: ${JSON.stringify(at1000)}`,
            );
        });
    });
}

// B3: a press on the summary opens the dock. Where focus stands after it.
for (const ctx of ["mouse", "touch"] as const) {
    test.describe(`b3 · press on the summary · ${ctx}`, () => {
        test.use({ viewport: { width: 390, height: 844 }, hasTouch: ctx === "touch" });
        test(`b3 · press on the summary (${ctx})`, async ({ page }, info) => {
            await openEdge(page);
            const dock = page.locator(".glass-dock");
            await trail(page);
            const s = mid(await rect(page, SUMMARY));
            if (ctx === "touch") await page.touchscreen.tap(s.x, s.y);
            else await page.mouse.click(s.x, s.y);
            await page.waitForTimeout(1300);
            const after = await state(page);
            await expect(dock).toHaveClass(/expanded/);
            console.log(`B3 ${info.project.name} ${ctx} | ${JSON.stringify(after)}`);
        });
    });
}

// B2: the scroll scene. Cases: an interior rest with no current seat, the run at its
// start, at its end, a current seat, and a run moved away from its current seat. Seat 2
// widens; the offset and the centred seat before and after, and the offset each frame
// reads after its paint.
const read = (page: Page) =>
    page.locator(".dock-run").evaluate((el) => {
        const port = el.getBoundingClientRect();
        const centre = port.left + port.width / 2;
        const seats = [...el.querySelectorAll('[data-witness^="seat-"]')].map((s) => s.getBoundingClientRect());
        const d = seats.map((r) => Math.abs((r.left + r.right) / 2 - centre));
        const off = Math.min(...d);
        return { offset: el.scrollLeft, max: el.scrollWidth - el.clientWidth, centred: d.indexOf(off), off: Math.round(off * 100) / 100 };
    });

for (const [width, n] of [
    [390, 20],
    [1440, 60],
] as const) {
    for (const kind of ["interior", "start", "end", "current", "strayed"] as const) {
        test(`b2 · ${kind} · seat 2 widens (${width})`, async ({ page }, info) => {
            await page.setViewportSize({ width, height: 844 });
            await page.goto(`/tests-visual/release-10-1-2/harness.html?scene=scroll&n=${n}`);
            await page.waitForFunction(() => (window as unknown as { __ready?: boolean }).__ready);
            await page.locator('[data-witness="seat-0"]').waitFor();
            await page.waitForTimeout(600);
            const run = page.locator(".dock-run");
            const cur = width === 390 ? 10 : 21;
            if (kind === "current" || kind === "strayed") {
                await page.evaluate((i) => document.querySelector(`[data-witness="seat-${i}"]`)!.setAttribute("aria-current", "page"), cur);
                await page.waitForTimeout(900);
            }
            const to = kind === "interior" ? 300 : kind === "start" ? 0 : kind === "end" ? 1e5 : kind === "strayed" ? 150 : null;
            if (to !== null) {
                await run.evaluate((el, v) => el.scrollTo({ left: v, behavior: "instant" }), to);
                await page.waitForTimeout(400);
            }
            const before = await read(page);
            const frames = await page.evaluate(
                () =>
                    new Promise<number[]>((resolve) => {
                        const el = document.querySelector<HTMLElement>(".dock-run")!;
                        const out: number[] = [];
                        (window as unknown as { __grow: () => void }).__grow();
                        const tick = () =>
                            requestAnimationFrame(() =>
                                setTimeout(() => {
                                    out.push(el.scrollLeft);
                                    if (out.length < 12) tick();
                                    else resolve(out);
                                }, 0),
                            );
                        tick();
                    }),
            );
            await page.waitForTimeout(300);
            const after = await read(page);
            console.log(
                `B2 ${info.project.name} ${width} ${kind} | before ${JSON.stringify(before)} | after ${JSON.stringify(after)} | frames ${frames.join(",")} | kept ${after.centred === before.centred} original ${after.offset >= before.offset}`,
            );
        });
    }
}
