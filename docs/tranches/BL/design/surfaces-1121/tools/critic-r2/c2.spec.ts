// The surfaces-1121 critic, round 2: the cells. Each prints one "C2 <cell> {json}" line to
// the run's log. A cell asserts only what the cure claims; a "read" cell asserts nothing.
import { expect, test, type Page } from "@playwright/test";

const at = (q: string) => `/tests-visual/surfaces1121/c2.html?${q}`;
async function ready(page: Page, q: string) {
    await page.goto(at(q));
    await page.waitForFunction(() => (window as any).__read?.().ready === true);
    await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
}
const frame = (page: Page) => page.evaluate(() => new Promise((r) => requestAnimationFrame(r)));
const settle = async (page: Page, n = 8) => {
    for (let i = 0; i < n; i++) await frame(page);
};
const log = (cell: string, v: unknown) => console.log(`C2 ${cell} ${JSON.stringify(v)}`);

for (const surface of ["opaque", "glass"] as const)
    for (const dark of [false, true])
        test(`stretch read · a ${surface} Card whose stretched action takes keyboard focus${dark ? " (dark)" : ""}`, async ({ page }) => {
            await ready(page, `case=stretch&surface=${surface}&dark=${dark ? 1 : 0}`);
            const card = () =>
                page.evaluate(() => {
                    const c = document.querySelector("[data-testid=card]") as HTMLElement;
                    const cs = getComputedStyle(c);
                    return { rung: cs.getPropertyValue("--card-cast-rung").trim().slice(0, 40), shadow: cs.boxShadow.slice(0, 120), border: cs.borderTopColor };
                });
            const rest = await card();
            await page.keyboard.press("Shift");
            await page.getByTestId("open").evaluate((el: HTMLElement) => el.focus());
            await settle(page, 30);
            const visible = await page.getByTestId("open").evaluate((el) => el.matches(":focus-visible"));
            const focused = await card();
            log(`stretch ${surface}${dark ? " dark" : ""}`, { visible, lifts: focused.shadow !== rest.shadow, rest, focused });
        });

for (const dark of [false, true])
    test(`inside · what samples a backdrop inside an opaque plate and Card's opaque tier${dark ? " (dark)" : ""}`, async ({ page }) => {
        await ready(page, `case=inside&dark=${dark ? 1 : 0}`);
        const r = await page.evaluate(() => {
            const bf = (el: Element) => getComputedStyle(el).backdropFilter || (getComputedStyle(el) as any).webkitBackdropFilter;
            const out: Record<string, unknown> = {};
            for (const scope of ["opaque", "tier"]) {
                const root = document.querySelector(`[data-testid=${scope}]`)!;
                out[scope] = { self: bf(root) };
                for (const piece of ["plain", "deep", "search", "track", "field", "control", "pill"]) {
                    const el = root.querySelector(`[data-testid=${piece}]`)!;
                    (out[scope] as any)[piece] = { filter: bf(el), fill: getComputedStyle(el).backgroundColor };
                }
            }
            return out;
        });
        const hover: Record<string, string> = {};
        if (await page.evaluate(() => matchMedia("(hover: hover)").matches))
            for (const scope of ["opaque", "tier"]) {
                await page.locator(`[data-testid=${scope}] [data-testid=field]`).hover();
                await settle(page, 4);
                hover[scope] = await page.locator(`[data-testid=${scope}] [data-testid=field]`).evaluate((el) => getComputedStyle(el).backdropFilter || (getComputedStyle(el) as any).webkitBackdropFilter);
            }
        log(`inside${dark ? " dark" : ""}`, { ...r, fieldHover: hover });
        // ROOT: "the plate, and every rung inside it, samples nothing".
        for (const scope of ["opaque", "tier"]) {
            expect((r as any)[scope].plain.filter).toBe("none");
            expect((r as any)[scope].deep.filter).toBe("none");
        }
    });

test("reverse · a two-line title released three frames into its condense glides back without a jump", async ({ page }) => {
    await ready(page, "case=reverse");
    const host = page.getByTestId("host");
    const read = () =>
        page.evaluate(() => {
            const t = document.querySelector("[data-testid=head] [data-slot=card-title]") as HTMLElement;
            const b = t.getBoundingClientRect();
            return { c: Math.round((b.top + b.height / 2) * 10) / 10, h: Math.round(b.height * 10) / 10 };
        });
    const before = await read();
    await host.evaluate((el) => (el.scrollTop = 40));
    const path: { c: number; h: number }[] = [];
    for (let i = 0; i < 3; i++) {
        await frame(page);
        path.push(await read());
    }
    await host.evaluate((el) => (el.scrollTop = 0));
    for (let i = 0; i < 30; i++) {
        await frame(page);
        path.push(await read());
    }
    const cs = path.map((p) => p.c);
    const steps = cs.map((y, i) => Math.round(Math.abs(y - (i ? cs[i - 1] : before.c)) * 10) / 10);
    const hsteps = path.map((p, i) => Math.round(Math.abs(p.h - (i ? path[i - 1].h : before.h)) * 10) / 10);
    log("reverse", { before, after: path.at(-1), steps: steps.slice(0, 12), largest: Math.max(...steps), heightSteps: hsteps.slice(0, 12), largestHeightStep: Math.max(...hsteps) });
    expect(Math.max(...steps)).toBeLessThan(6);
});

test("toggle · a header whose shrink is turned off and on twice holds one host listener and none on the page", async ({ page }) => {
    await ready(page, "case=toggle");
    await settle(page, 4);
    for (const v of [false, true, false, true]) {
        await page.evaluate((x) => (window as any).__shrink(x), v);
        await settle(page, 4);
    }
    await page.getByTestId("host").evaluate((el) => (el.scrollTop = 120));
    let condensed = "";
    for (let i = 0; i < 20; i++) {
        await frame(page);
        condensed = (await page.getByTestId("head").getAttribute("data-condensed")) ?? "";
        if (condensed === "true") break;
    }
    const r = await page.evaluate(() => ({ ...(window as any).__read().host }));
    log("toggle", { ...r, live: r.add - r.remove, condensed });
    expect(condensed).toBe("true");
    expect(r.add - r.remove).toBe(1);
    expect(r.document).toBe(0);
});

test("nowrap read · body and heading lines inside a nowrap box", async ({ page }) => {
    await ready(page, "case=nowrap");
    const r = await page.evaluate(() => {
        const pick = (id: string) => {
            const el = document.querySelector(`[data-testid=${id}]`) as HTMLElement;
            const cs = getComputedStyle(el) as any;
            return { mode: cs.textWrapMode ?? null, style: cs.textWrapStyle ?? null, lines: Math.round(el.offsetHeight / parseFloat(cs.lineHeight)) };
        };
        return { body: pick("body"), heading: pick("heading") };
    });
    log("nowrap", r);
});

const FLOOR_A = [
    ["block", 345, true],
    ["column", 345, true],
    ["block", 288, true],
    ["column", 288, true],
    ["row", 288, false],
    ["column", 288, false],
    ["rowsib", 600, false],
    ["rowsib", 600, true],
    ["gridsib", 600, false],
    ["grid", 288, false],
    ["fr", 288, false],
    ["row", 288, true],
    ["grid", 288, true],
] as const;
for (const [host, width, margins] of FLOOR_A)
    test(`floor-a read · the base floor with the intrinsic size, a ${width} px ${host}${margins ? " with margins" : ""}`, async ({ page }) => {
        await ready(page, `case=floor-a&host=${host}&width=${width}&margins=${margins ? 1 : 0}`);
        const r = await page.evaluate(() => {
            const col = document.querySelector("[data-testid=column]")!.getBoundingClientRect();
            const b = document.querySelector(".configurator-shell")!.getBoundingClientRect();
            return { column: [col.left, col.right], shell: [b.left, b.right], width: Math.round(b.width * 10) / 10 };
        });
        const past = Math.round((r.shell[1] + (margins ? 16 : 0) - r.column[1]) * 10) / 10;
        log(`floor-a ${host} ${width}${margins ? " margins" : ""}`, { width: r.width, past });
    });

for (const modal of [true, false])
    test(`menu-close · a ${modal ? "modal" : "non-modal"} Dialog closed by a menu item inside it returns focus to its opener`, async ({ page }) => {
        await ready(page, `case=menu-close&modal=${modal ? 1 : 0}`);
        await page.getByTestId("opener").click();
        await page.getByTestId("actions").waitFor();
        await settle(page, 20);
        await page.getByTestId("actions").click();
        await page.getByTestId("remove").waitFor();
        await settle(page, 20);
        await page.getByTestId("remove").click();
        const seen: string[] = [];
        for (let i = 0; i < 90; i++) {
            await frame(page);
            const w = await page.evaluate(() => (window as any).__where());
            if (seen.at(-1) !== w) seen.push(w);
        }
        await page.waitForTimeout(400);
        const end = await page.evaluate(() => (window as any).__where());
        log(`menu-close ${modal ? "modal" : "non-modal"}`, { seen, end });
        expect(end).toBe("opener");
    });
