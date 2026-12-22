// Critic round 3, readings only: each cell prints a C3 line and asserts only its own set-up.
import { expect, test, type Page } from "@playwright/test";

const say = (...a: unknown[]) => console.log("C3", ...a);
type Box = { left: number; right: number; top: number; bottom: number };
const rect = async (page: Page, sel: string): Promise<Box> => {
    const b = (await page.locator(sel).boundingBox())!;
    return { left: b.x, right: b.x + b.width, top: b.y, bottom: b.y + b.height };
};
const mid = (b: Box) => ({ x: (b.left + b.right) / 2, y: (b.top + b.bottom) / 2 });

// ── row 2: a seat's tooltip after Escape and a hover ─────────────────────────────────

const tipState = (page: Page) =>
    page.evaluate(() => {
        const at = document.activeElement as HTMLElement | null;
        const open = [...document.querySelectorAll<HTMLElement>("[data-witness]")]
            .filter((el) => /open/.test(el.getAttribute("data-state") ?? ""))
            .map((el) => el.getAttribute("data-witness"));
        const tips = [...document.querySelectorAll<HTMLElement>("[data-tip]")]
            .filter((el) => el.getClientRects().length > 0)
            .map((el) => el.getAttribute("data-tip"));
        return {
            expanded: document.querySelector(".glass-dock")?.classList.contains("expanded") ?? false,
            active: at?.getAttribute("data-witness") ?? at?.tagName ?? null,
            visible: at ? at.matches(":focus-visible") : false,
            open,
            tips,
        };
    });

for (const current of ["", "Equation"]) {
    test.describe(`c3 · 390 · touch · tooltip after Escape and a hover ${current || "no current"}`, () => {
        test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });
        test(`c3 r2 tip ${current || "none"}`, async ({ page }, info) => {
            await page.goto(`/tests-visual/zz-c3/harness.html${current ? `?current=${current}` : ""}`);
            await page.waitForFunction(() => (window as unknown as { __ready?: boolean }).__ready);
            await page.locator('[data-witness="summary"]').waitFor();
            await page.mouse.move(4, 700);
            await page.waitForTimeout(600);
            const dock = page.locator(".glass-dock");
            await expect(dock).toHaveClass(/collapsed/);
            const s = mid(await rect(page, '[data-witness="summary"]'));
            await page.touchscreen.tap(s.x, s.y);
            await page.waitForTimeout(1300);
            await expect(dock, "the tap expanded the dock").toHaveClass(/expanded/);
            await page.locator('[data-witness="Equation"]').focus();
            await page.keyboard.press("Escape");
            await page.waitForTimeout(1300);
            await expect(dock, "Escape collapsed the dock").toHaveClass(/collapsed/);
            const pre = await tipState(page);
            await page.mouse.move(4, 700);
            const h = mid(await rect(page, '[data-witness="summary"]'));
            await page.mouse.move(h.x, h.y, { steps: 3 });
            const t0 = Date.now();
            const reads: unknown[] = [];
            for (const at of [100, 250, 500, 900, 1500]) {
                await page.waitForTimeout(Math.max(0, at - (Date.now() - t0)));
                const pointer = await page.evaluate(
                    ({ x, y }) => document.elementFromPoint(x, y)?.closest("[data-witness]")?.getAttribute("data-witness") ?? null,
                    h,
                );
                reads.push({ at, pointer, ...(await tipState(page)) });
            }
            say("r2tip", info.project.name, current || "none", JSON.stringify({ pre, reads }));
        });
    });
}

// ── row 3: rests the run reaches by its own glide, a right-to-left run, a shared start ──

async function scrollScene(page: Page, width: number, n: number, query = ""): Promise<void> {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(`/tests-visual/release-10-1-2/harness.html?scene=scroll&n=${n}${query}`);
    await page.waitForFunction(() => (window as unknown as { __ready?: boolean }).__ready);
    await page.locator('[data-witness="seat-0"]').waitFor();
    await page.waitForTimeout(900);
}

const restOf = (page: Page) =>
    page.locator(".dock-run").evaluate((el) => {
        const port = el.getBoundingClientRect();
        const centre = port.left + port.width / 2;
        const seats = [...el.querySelectorAll('[data-witness^="seat-"]')];
        const gaps = seats.map((s) => {
            const r = s.getBoundingClientRect();
            return r.width > 0 ? Math.abs((r.left + r.right) / 2 - centre) : Infinity;
        });
        const i = gaps.indexOf(Math.min(...gaps));
        return { offset: el.scrollLeft, max: el.scrollWidth - el.clientWidth, centred: i, gap: Math.round(gaps[i] * 10) / 10 };
    });

const growFrames = (page: Page, seat: number, count = 10) =>
    page.evaluate(
        ({ seat, count }) =>
            new Promise<number[]>((resolve) => {
                const el = document.querySelector<HTMLElement>(".dock-run")!;
                (window as unknown as { __grow: (i: number) => void }).__grow(seat);
                const out: number[] = [];
                const tick = () =>
                    requestAnimationFrame(() =>
                        setTimeout(() => {
                            out.push(el.scrollLeft);
                            if (out.length < count) tick();
                            else resolve(out);
                        }, 0),
                    );
                tick();
            }),
        { seat, count },
    );

for (const width of [390, 393]) {
    for (const how of ["key1", "key2", "press", "wheel"] as const) {
        test(`c3 r3 ${how} (${width})`, async ({ page }, info) => {
            await scrollScene(page, width, 20);
            const run = page.locator(".dock-run");
            const steps: unknown[] = [];
            if (how === "key1" || how === "key2") {
                await run.evaluate((el) => el.scrollTo({ left: 300, behavior: "instant" }));
                await page.waitForTimeout(500);
                const r = await restOf(page);
                steps.push({ scrolled: r });
                await page.locator(`[data-witness="seat-${r.centred}"]`).focus();
                await page.waitForTimeout(600);
                await page.keyboard.press("ArrowRight");
                if (how === "key2") {
                    await page.waitForTimeout(80);
                    await page.keyboard.press("ArrowRight");
                }
                await page.waitForTimeout(1500);
            } else if (how === "press") {
                const cut = await run.evaluate((el) => {
                    const port = el.getBoundingClientRect();
                    const seats = [...el.querySelectorAll<HTMLElement>('[data-witness^="seat-"]')];
                    const s = seats.find((x) => x.getBoundingClientRect().right > port.right + 1)!;
                    return { witness: s.getAttribute("data-witness"), x: port.right - 6, y: (port.top + port.bottom) / 2 };
                });
                steps.push({ pressed: cut.witness });
                await page.mouse.click(cut.x, cut.y);
                await page.waitForTimeout(1500);
            } else {
                const p = mid(await rect(page, ".dock-run"));
                await page.mouse.move(p.x, p.y);
                await page.mouse.wheel(150, 0);
                await page.waitForTimeout(1500);
                steps.push({ wheeled: await restOf(page) });
                await page.mouse.move(4, 4);
                await page.waitForTimeout(300);
            }
            const before = await restOf(page);
            const frames = await growFrames(page, 2);
            await page.waitForTimeout(300);
            const after = await restOf(page);
            say("r3", how, width, info.project.name, JSON.stringify({ steps, before, after, frames: [...new Set(frames)] }));
        });
    }
}

// A current seat that shares the run's start, then widens (seat 2), and a seat before it
// widens (seat 1), so the current seat's own snap position leaves the start.
test("c3 r3 current-shared (390)", async ({ page }, info) => {
    await scrollScene(page, 390, 20, "&current=2");
    const before = await restOf(page);
    await growFrames(page, 2);
    await page.waitForTimeout(300);
    const mid1 = await restOf(page);
    await growFrames(page, 1);
    await page.waitForTimeout(300);
    const after = await restOf(page);
    say("r3", "current-shared", 390, info.project.name, JSON.stringify({ before, mid1, after }));
});

// The handed seat's tooltip frame by frame after the hover, with a current seat and without.
for (const current of ["", "Equation"]) {
    test.describe(`c3 · 390 · touch · tooltip frames ${current || "no current"}`, () => {
        test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });
        test(`c3 t2 tipframes ${current || "none"}`, async ({ page }, info) => {
            await page.goto(`/tests-visual/zz-c3/harness.html${current ? `?current=${current}` : ""}`);
            await page.waitForFunction(() => (window as unknown as { __ready?: boolean }).__ready);
            await page.locator('[data-witness="summary"]').waitFor();
            await page.mouse.move(4, 700);
            await page.waitForTimeout(600);
            const dock = page.locator(".glass-dock");
            const s = mid(await rect(page, '[data-witness="summary"]'));
            await page.touchscreen.tap(s.x, s.y);
            await page.waitForTimeout(1300);
            await expect(dock, "the tap expanded the dock").toHaveClass(/expanded/);
            await page.locator('[data-witness="Equation"]').focus();
            await page.keyboard.press("Escape");
            await page.waitForTimeout(1300);
            await expect(dock, "Escape collapsed the dock").toHaveClass(/collapsed/);
            await page.mouse.move(4, 700);
            const h = mid(await rect(page, '[data-witness="summary"]'));
            const watch = page.evaluate(
                () =>
                    new Promise<string[]>((resolve) => {
                        const out: string[] = [];
                        const t0 = performance.now();
                        const tick = () =>
                            requestAnimationFrame(() => {
                                const at = document.activeElement?.getAttribute("data-witness") ?? document.activeElement?.tagName;
                                const tip = [...document.querySelectorAll<HTMLElement>("[data-tip]")]
                                    .filter((el) => el.getClientRects().length > 0)
                                    .map((el) => `${el.getAttribute("data-tip")}:${getComputedStyle(el).opacity.slice(0, 4)}`)
                                    .join("+");
                                const run = document.querySelector<HTMLElement>(".dock-run");
                                const d = document.querySelector(".glass-dock");
                                const line = `${Math.round(performance.now() - t0)} ${at} tip=${tip || "-"} run=${run?.scrollLeft} ${d?.classList.contains("expanded") ? "open" : "fold"}${d?.hasAttribute("data-morphing") ? " morph" : ""}`;
                                if (out[out.length - 1]?.split(" ").slice(1).join(" ") !== line.split(" ").slice(1).join(" ")) out.push(line);
                                if (performance.now() - t0 < 900) tick();
                                else resolve(out);
                            });
                        tick();
                    }),
            );
            await page.mouse.move(h.x, h.y, { steps: 3 });
            say("t2frames", info.project.name, current || "none", JSON.stringify(await watch));
        });
    });
}
