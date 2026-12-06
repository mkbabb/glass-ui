// The 11.2.1 surfaces lane, round 2: the cells. Each prints one "R2 <cell> {json}" line to
// the run's log, then asserts the cured behaviour. A "read" cell asserts nothing; a "probe"
// cell reads a candidate rule.
import { expect, test, type Page } from "@playwright/test";

const at = (q: string) => `/tests-visual/surfaces1121/r2.html?${q}`;
async function ready(page: Page, q: string) {
    await page.goto(at(q));
    await page.waitForFunction(() => (window as any).__read?.().ready === true);
    await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
}
const frame = (page: Page) => page.evaluate(() => new Promise((r) => requestAnimationFrame(r)));
const log = (cell: string, v: unknown) => console.log(`R2 ${cell} ${JSON.stringify(v)}`);

const shell = (page: Page) =>
    page.evaluate(() => {
        const col = document.querySelector("[data-testid=column]")!.getBoundingClientRect();
        const b = document.querySelector(".configurator-shell")!.getBoundingClientRect();
        return { column: [col.left, col.right], shell: [b.left, b.right], width: Math.round(b.width * 10) / 10 };
    });

/* [host, width, margins, what the cure owes]: "inside" keeps the studio within the column's
   inner edge; "floor" keeps its 20rem beside a wide sibling; "read" is the trade, logged. */
const FLOOR = [
    ["block", 345, true, "inside"],
    ["column", 345, true, "inside"],
    ["block", 288, true, "inside"],
    ["column", 288, true, "inside"],
    ["row", 288, false, "inside"],
    ["column", 288, false, "inside"],
    ["rowsib", 600, false, "floor"],
    ["rowsib", 600, true, "floor"],
    ["gridsib", 600, false, "floor"],
    ["grid", 288, false, "read"],
    ["fr", 288, false, "read"],
    ["row", 288, true, "read"],
    ["grid", 288, true, "read"],
] as const;

for (const [host, width, margins, owed] of FLOOR)
    test(`floor · a detached studio in a ${width} px ${host}${margins ? " with 16 px margins" : ""} (${owed})`, async ({ page }) => {
        await ready(page, `case=floor&host=${host}&width=${width}&margins=${margins ? 1 : 0}`);
        const r = await shell(page);
        log(`floor ${host} ${width}${margins ? " margins" : ""}`, r);
        if (owed === "inside") expect(r.shell[1]).toBeLessThanOrEqual(r.column[1] - (margins ? 16 : 0) + 0.5);
        if (owed === "floor") expect(r.width).toBeGreaterThanOrEqual(319.5);
    });

for (const [host, width, margins] of FLOOR)
    test(`probe · the candidate floor in a ${width} px ${host}${margins ? " with margins" : ""}`, async ({ page }) => {
        await ready(page, `case=floor&host=${host}&width=${width}&margins=${margins ? 1 : 0}&cand=max`);
        log(`probe-max ${host} ${width}${margins ? " margins" : ""}`, await shell(page));
    });

test("shrink-lost · a header that loses shrink stops reading and never reads the page", async ({ page }) => {
    await ready(page, "case=shrink-lost");
    const host = page.getByTestId("host");
    await host.evaluate((el) => (el.scrollTop = 120));
    for (let i = 0; i < 6; i++) await frame(page);
    const before = await page.evaluate(() => ({ ...(window as any).__read().listens }));
    const condensed = await page.getByTestId("head").getAttribute("data-condensed");
    await page.evaluate(() => (window as any).__unshrink());
    for (let i = 0; i < 6; i++) await frame(page);
    const after = await page.evaluate(() => ({ ...(window as any).__read().listens }));
    log("shrink-lost", { condensed, before, after });
    expect(condensed).toBe("true");
    expect(after).toEqual({ document: 0, window: 0 });
});

for (const size of ["md", "sm"] as const)
    for (const dir of ["condense", "release"] as const)
        test(`two-line · a ${size} card's two-line title travels on the ${dir}, never jumps`, async ({ page }) => {
            await ready(page, `case=two-line&size=${size}`);
            const host = page.getByTestId("host");
            const read = () =>
                page.evaluate(() => {
                    const t = document.querySelector("[data-testid=head] [data-slot=card-title]") as HTMLElement;
                    const b = t.getBoundingClientRect();
                    return { c: b.top + b.height / 2, lines: Math.round(t.offsetHeight / parseFloat(getComputedStyle(t).lineHeight)) };
                });
            if (dir === "release") {
                await host.evaluate((el) => (el.scrollTop = 40));
                for (let i = 0; i < 30; i++) await frame(page);
            }
            const before = await read();
            await host.evaluate((el, y) => (el.scrollTop = y), dir === "condense" ? 40 : 0);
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
            log(`two-line ${size} ${dir}`, { lines: [before.lines, lines], before: Math.round(before.c * 10) / 10, after: path.at(-1), first: steps[0], largest, path: path.slice(0, 10) });
            // The jump lands on the flip's frame. A later step can carry two frames of the
            // glide when a read misses a frame, so it is held under 6 px (the base jumps 10 to 17).
            expect(Math.abs(path.at(-1)! - before.c)).toBeGreaterThan(4);
            expect(steps[0]).toBeLessThan(1);
            expect(largest).toBeLessThan(6);
        });

test("reduce · under Reduce Motion the condensing title runs no animation and paints no keyframe", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await ready(page, "case=two-line");
    const host = page.getByTestId("host");
    const read = () =>
        page.evaluate(() => {
            const t = document.querySelector("[data-testid=head] [data-slot=card-title]") as HTMLElement;
            const b = t.getBoundingClientRect();
            return { c: Math.round((b.top + b.height / 2) * 10) / 10, running: t.getAnimations().length, name: getComputedStyle(t).animationName };
        });
    const before = await read();
    await host.evaluate((el) => (el.scrollTop = 40));
    const seen = [];
    for (let i = 0; i < 8; i++) {
        await frame(page);
        seen.push(await read());
    }
    const after = seen.at(-1)!.c;
    log("reduce", { before: before.c, after, seen });
    // Every frame shows the title where it stood or where it lands, never a keyframe between,
    // and the reduced rule is the one that applies: no animation is named on the title.
    expect(after).not.toBe(before.c);
    expect(seen.every((s) => s.running === 0 && (s.c === before.c || s.c === after))).toBe(true);
    expect(seen.every((s) => s.name === "none")).toBe(true);
});

for (const dark of [false, true])
    test(`print read · a ${dark ? "dark" : "light"} page under print emulation`, async ({ page }) => {
        await ready(page, `case=print&dark=${dark ? 1 : 0}`);
        await page.emulateMedia({ media: "print" });
        await frame(page);
        const r = await page.evaluate(() => {
            const q = (s: string) => document.querySelector(s)!;
            const cs = (el: Element) => getComputedStyle(el);
            const pick = (el: Element) => ({ color: cs(el).color, background: cs(el).backgroundColor, scheme: cs(el).colorScheme });
            return {
                print: matchMedia("print").matches,
                root: { ...pick(document.documentElement), adjust: (cs(document.documentElement) as any).printColorAdjust ?? null },
                body: pick(document.body),
                heading: pick(q("[data-testid=heading]")),
                text: pick(q("[data-testid=body]")),
                card: pick(q("[data-testid=card]")),
                cardText: pick(q("[data-testid=card-text]")),
                plate: { ...pick(q("[data-testid=plate]")), filter: cs(q("[data-testid=plate]")).backdropFilter },
            };
        });
        log(`print ${dark ? "dark" : "light"}`, r);
    });

for (const dark of [false, true])
    test(`tier · a glass rung inside Card's opaque tier samples no backdrop${dark ? " (dark)" : ""}`, async ({ page }) => {
        await ready(page, `case=tier&dark=${dark ? 1 : 0}`);
        const r = await page.evaluate(() => {
            const bf = (el: Element) => getComputedStyle(el).backdropFilter || (getComputedStyle(el) as any).webkitBackdropFilter;
            const card = document.querySelector("[data-testid=card]")!;
            const rung = document.querySelector("[data-testid=rung]")!;
            return { surface: card.getAttribute("data-surface"), card: bf(card), rung: bf(rung) };
        });
        log(`tier${dark ? " dark" : ""}`, r);
        expect(r.surface).toBe("opaque");
        expect(r.card).toBe("none");
        expect(r.rung).toBe("none");
    });
