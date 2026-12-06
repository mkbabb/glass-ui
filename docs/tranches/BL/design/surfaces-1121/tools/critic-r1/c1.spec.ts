// The surfaces-1121 critic, round 1: the cells. Each prints one "C1 <cell> {json}" line to
// the run's log, then asserts the behaviour the cure should keep or give.
import { expect, test, type Page } from "@playwright/test";

const at = (q: string) => `/tests-visual/surfaces1121/c1.html?${q}`;
async function ready(page: Page, q: string) {
    await page.goto(at(q));
    await page.waitForFunction(() => (window as any).__read?.().ready === true);
    await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
}
const frame = (page: Page) => page.evaluate(() => new Promise((r) => requestAnimationFrame(r)));
const log = (cell: string, v: unknown) => console.log(`C1 ${cell} ${JSON.stringify(v)}`);

for (const host of ["row", "grid", "fr", "column", "block"] as const)
    for (const margins of [false, true])
        test(`narrow · a detached studio in a 288 px ${host}${margins ? " with 16 px margins" : ""} stays inside it`, async ({ page }) => {
            await ready(page, `case=narrow&host=${host}&width=288&margins=${margins ? 1 : 0}`);
            const r = await page.evaluate(() => {
                const col = document.querySelector("[data-testid=column]")!.getBoundingClientRect();
                const b = document.querySelector(".configurator-shell")!.getBoundingClientRect();
                return { column: [col.left, col.right], shell: [b.left, b.right], width: b.width, docWidth: document.documentElement.scrollWidth };
            });
            log(`narrow ${host}${margins ? " margins" : ""}`, r);
            expect(r.shell[1]).toBeLessThanOrEqual(r.column[1] - (margins ? 16 : 0) + 0.5);
        });

test("shrink-late · a header given shrink after mount condenses on its host", async ({ page }) => {
    await ready(page, "case=shrink-late");
    await page.evaluate(() => (window as any).__shrink());
    for (let i = 0; i < 4; i++) await frame(page);
    await page.getByTestId("host").evaluate((el) => (el.scrollTop = 120));
    let condensed = "";
    for (let i = 0; i < 20; i++) {
        await frame(page);
        condensed = (await page.getByTestId("head").getAttribute("data-condensed")) ?? "";
        if (condensed === "true") break;
    }
    log("shrink-late", { condensed });
    expect(condensed).toBe("true");
});

for (const reduce of [false, true])
    test(`two-line · a two-line title's centre travels on the condense${reduce ? " (Reduce Motion, read only)" : ""}`, async ({ page }) => {
        if (reduce) await page.emulateMedia({ reducedMotion: "reduce" });
        await ready(page, "case=two-line");
        const host = page.getByTestId("host");
        const read = () =>
            page.evaluate(() => {
                const t = document.querySelector("[data-testid=head] [data-slot=card-title]") as HTMLElement;
                const b = t.getBoundingClientRect();
                return { c: b.top + b.height / 2, lines: Math.round(t.offsetHeight / parseFloat(getComputedStyle(t).lineHeight)) };
            });
        const before = await read();
        await host.evaluate((el) => (el.scrollTop = 40));
        const path: number[] = [];
        let lines = 0;
        for (let i = 0; i < 30; i++) {
            await frame(page);
            const r = await read();
            lines = r.lines;
            path.push(Math.round(r.c * 10) / 10);
        }
        const steps = path.map((y, i) => Math.abs(y - (i ? path[i - 1] : before.c)));
        const largest = Math.max(...steps);
        log(`two-line${reduce ? " reduce" : ""}`, { linesBefore: before.lines, linesAfter: lines, before: Math.round(before.c * 10) / 10, after: path.at(-1), first: steps[0], largest, path: path.slice(0, 12) });
        if (!reduce) expect(largest).toBeLessThan(4);
    });

test("option · what the selectable Card's descendant-focus lift reaches", async ({ page }) => {
    await ready(page, "case=option");
    await page.getByTestId("start").focus();
    const rung = (id: string) =>
        page.evaluate((id) => {
            const el = document.querySelector(`[data-testid=${id}]`)!;
            return {
                rung: getComputedStyle(el).getPropertyValue("--card-cast-rung").trim().slice(0, 40),
                hasLift: el.matches(".card[role=option]:has(:focus-visible)"),
                anyLift: el.matches(".card:has(:focus-visible)"),
                active: (document.activeElement as HTMLElement)?.dataset.testid ?? null,
            };
        }, id);
    await page.keyboard.press("Tab");
    const option = await rung("option");
    await page.keyboard.press("Tab");
    const rest = await rung("rest");
    log("option", { option, rest });
    expect(option.active).toBe("option");
    expect(rest.active).toBe("press");
});

test("opaque dark · a glass rung at level 0 samples no backdrop in dark", async ({ page }) => {
    await ready(page, "case=opaque&dark=1");
    const r = await page.evaluate(() => {
        const bf = (el: Element | null) => (el ? getComputedStyle(el).backdropFilter || (getComputedStyle(el) as any).webkitBackdropFilter : null);
        const q = (s: string) => document.querySelector(s);
        const regions = [...document.querySelectorAll(".configurator-shell.glass-opaque :is(.configurator-stage, .configurator-aside, .configurator-presets)")];
        return {
            dark: document.documentElement.classList.contains("dark"),
            self: bf(q("[data-testid=self]")),
            under: bf(q("[data-testid=under]")),
            live: bf(q("[data-testid=live]")),
            regions: regions.map((el) => bf(el)),
        };
    });
    log("opaque dark", r);
    expect(r.dark).toBe(true);
    expect(r.live).not.toBe("none");
    expect(r.self).toBe("none");
    expect(r.under).toBe("none");
    for (const f of r.regions) expect(f).toBe("none");
});

for (const kind of ["dialog", "sheet"] as const)
    test(`close button · a non-modal ${kind} closed by its own close button returns focus to its opener`, async ({ page }) => {
        await page.goto(`/tests-visual/surfaces1121/s1.html?case=focus-outside&kind=${kind}&modal=0`);
        await page.waitForFunction(() => (window as any).__read?.().ready === true);
        await page.getByTestId("opener").click();
        await page.waitForFunction(() => (window as any).__mounted());
        await page.waitForTimeout(400);
        const inner = (await page.getByTestId("inner").boundingBox())!;
        await page.mouse.click(inner.x + inner.width / 2, inner.y + inner.height / 2);
        const close = (await page.locator(`[data-slot=${kind}-content] [data-slot=dialog-close]`).first().boundingBox())!;
        await page.mouse.click(close.x + close.width / 2, close.y + close.height / 2);
        for (let i = 0; i < 180; i++) {
            if (!(await page.evaluate(() => (window as any).__mounted()))) break;
            await frame(page);
        }
        for (let i = 0; i < 6; i++) await frame(page);
        const end = await page.evaluate(() => (window as any).__where());
        log(`close-button ${kind}`, { end });
        expect(end).toBe("opener");
    });

// probe · the candidate floor (fix=1: `max-inline-size: 100%` beside the cure's intrinsic floor),
// read in every host the lane and the critic use.
for (const [host, width, margins] of [
    ["row", 288, false], ["grid", 288, false], ["fr", 288, false], ["column", 288, true], ["block", 288, true],
    ["block", 345, true], ["column", 345, true], ["rowsib", 600, false], ["rowsib", 600, true],
] as const)
    for (const fix of [false, true])
        test(`probe · floor in a ${width} px ${host}${margins ? " with margins" : ""}${fix ? " with the candidate" : ""}`, async ({ page }) => {
            await ready(page, `case=narrow&host=${host}&width=${width}&margins=${margins ? 1 : 0}&fix=${fix ? 1 : 0}`);
            const r = await page.evaluate(() => {
                const col = document.querySelector("[data-testid=column]")!.getBoundingClientRect();
                const b = document.querySelector(".configurator-shell")!.getBoundingClientRect();
                return { column: [col.left, col.right], shell: [b.left, b.right], width: b.width };
            });
            log(`probe ${host} ${width}${margins ? " margins" : ""}${fix ? " fix" : ""}`, r);
        });

// probe · under Reduce Motion, which animation the condensing title runs, and on what clock.
test("probe · the condensing title's animation under Reduce Motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await ready(page, "case=two-line");
    await page.getByTestId("host").evaluate((el) => (el.scrollTop = 40));
    const seen: string[] = [];
    for (let i = 0; i < 4; i++) {
        seen.push(
            await page.evaluate(() => {
                const t = document.querySelector("[data-testid=head] [data-slot=card-title]") as HTMLElement;
                const cs = getComputedStyle(t);
                return `${cs.animationName}/${cs.animationDuration}/${t.getAnimations().length}`;
            }),
        );
        await frame(page);
    }
    log("probe reduce-glide", { seen });
});

for (const position of ["bottom-left", "bottom-center"] as const)
    test(`toast · a ${position} toast sits at the bottom, inside the screen`, async ({ page }) => {
        await page.goto(`/tests-visual/surfaces1121/s1.html?case=toast&position=${position}`);
        await page.waitForFunction(() => (window as any).__read?.().ready === true);
        const t = page.locator("[data-slot=toast]").first();
        await t.waitFor();
        await page.waitForTimeout(500);
        const r = await t.evaluate((el) => {
            const b = el.getBoundingClientRect();
            return { top: b.top, bottom: b.bottom, left: b.left, right: b.right, vh: innerHeight, vw: innerWidth };
        });
        log(`toast ${position}`, r);
        expect(r.vh - r.bottom).toBeLessThan(40);
        expect(r.left).toBeGreaterThanOrEqual(0);
        expect(r.right).toBeLessThanOrEqual(r.vw);
    });

test("probe · a rung inside Card's opaque tier (`[data-surface=opaque]`)", async ({ page }) => {
    await ready(page, "case=opaque");
    const r = await page.evaluate(() => {
        const el = document.querySelector("[data-testid=undersurface]")!;
        const cs = getComputedStyle(el);
        return { level: cs.getPropertyValue("--glass-level").trim(), filter: cs.backdropFilter || (cs as any).webkitBackdropFilter };
    });
    log("probe undersurface", r);
});
