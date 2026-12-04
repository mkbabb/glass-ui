// Round 2's second pass, row 85 on Home Assistant's own nesting (its live check of 2026-12-04):
// the open sheet in the accessibility tree seven shadow roots down, the page beside it hidden at
// every level, the live headline kept, and nothing left hidden after each of three closes; the
// same tree with no shadow roots; and where focus goes when the sheet is closed by Escape.
import { expect, test, type Page } from "@playwright/test";

const R3 = "/tests-visual/surfaces/r3.html";
const SHEET = '[data-testid="s-content"]';

async function load(page: Page, query: string): Promise<string[]> {
    const errors: string[] = [];
    page.on("console", (m) => {
        if (m.type() === "error") errors.push(m.text().slice(0, 160));
    });
    await page.goto(`${R3}?${query}`);
    await page.locator("body[data-ready='1']").waitFor({ state: "attached" });
    await page.waitForTimeout(300);
    return errors;
}

const bodyChildren = (page: Page) =>
    page.evaluate(() =>
        Array.from(document.body.children)
            .filter((el) => el.tagName !== "SCRIPT")
            .map((el) => `${el.tagName.toLowerCase()}${el.getAttribute("aria-hidden") === "true" ? " aria-hidden" : ""}${el.hasAttribute("data-aria-hidden") ? " marker" : ""}`),
    );

/** Every element from the sheet's layer up to `body` that carries aria-hidden="true". */
const hiddenOnChain = (page: Page) =>
    page.evaluate(() => {
        const out: string[] = [];
        const find = (root: ParentNode): Element | null => {
            const hit = root.querySelector(".glass-layer");
            if (hit) return hit;
            for (const el of Array.from(root.querySelectorAll("*")))
                if (el.shadowRoot) {
                    const inner = find(el.shadowRoot);
                    if (inner) return inner;
                }
            return null;
        };
        for (let n: Node | null = find(document); n; n = n instanceof ShadowRoot ? n.host : n.parentNode)
            if (n instanceof Element && n.getAttribute("aria-hidden") === "true") out.push(n.tagName.toLowerCase());
        return out;
    });

async function nest(page: Page, query: string) {
    const errors = await load(page, query);
    const cycles: Record<string, unknown>[] = [];
    for (let cycle = 1; cycle <= 3; cycle++) {
        const before = errors.length;
        await page.getByTestId("home-open").click();
        await page.locator(`${SHEET}[data-state="open"]`).waitFor();
        await page.waitForTimeout(700);
        const dialog = page.getByRole("dialog");
        const byRole = await dialog.count();
        const open = {
            byRole,
            byRoleHidden: await page.getByRole("dialog", { includeHidden: true }).count(),
            heading: await page.getByRole("heading", { name: "Home" }).count(),
            snapshot: byRole === 1 ? (await dialog.ariaSnapshot()).length : 0,
            lock: await page.getByRole("button", { name: "Lock the door" }).count(),
            headline: await page.getByRole("button", { name: "3 devices need you" }).count(),
            lights: await page.getByRole("button", { name: "Lights" }).count(),
            beside: await page.getByRole("button", { name: /^Beside / }).count(),
            body: await bodyChildren(page),
            chain: await hiddenOnChain(page),
            ariaErrors: errors.slice(before).filter((e) => e.includes("aria-hidden")).length,
        };
        await page.keyboard.press("Escape");
        await page.locator(SHEET).waitFor({ state: "detached" });
        await page.waitForTimeout(300);
        cycles.push({
            cycle,
            open,
            closed: {
                lights: await page.getByRole("button", { name: "Lights" }).count(),
                beside: await page.getByRole("button", { name: /^Beside / }).count(),
                headline: await page.getByRole("button", { name: "3 devices need you" }).count(),
                body: await bodyChildren(page),
                chain: await hiddenOnChain(page),
            },
        });
    }
    return cycles;
}

function holds(cycles: Record<string, unknown>[], at: string) {
    for (const c of cycles as { cycle: number; open: Record<string, unknown>; closed: Record<string, unknown> }[]) {
        const o = c.open;
        expect(o.byRole, `cycle ${c.cycle}: the open sheet is found by role ${at}`).toBe(1);
        expect(o.heading, `cycle ${c.cycle}: its heading too ${at}`).toBe(1);
        expect(o.snapshot, `cycle ${c.cycle}: its aria snapshot is not empty ${at}`).toBeGreaterThan(0);
        expect(o.lock, `cycle ${c.cycle}: its button ${at}`).toBe(1);
        expect(o.chain, `cycle ${c.cycle}: nothing on its path is hidden ${at}`).toEqual([]);
        expect(o.body, `cycle ${c.cycle}: beside home-assistant, action-handler is hidden ${at}`).toEqual([
            "home-assistant",
            expect.stringMatching(/^action-handler aria-hidden/),
        ]);
        expect(o.headline, `cycle ${c.cycle}: the live headline is kept ${at}`).toBe(1);
        expect(o.lights, `cycle ${c.cycle}: the tile's other button is hidden ${at}`).toBe(0);
        expect(o.beside, `cycle ${c.cycle}: every level's sibling is hidden ${at}`).toBe(0);
        expect(o.ariaErrors, `cycle ${c.cycle}: aria-hidden logs nothing ${at}`).toBe(0);
        expect(c.closed.body, `cycle ${c.cycle}: after the close nothing in body is hidden ${at}`).toEqual(["home-assistant", "action-handler"]);
        expect(c.closed.chain, `cycle ${c.cycle}: nor on the path ${at}`).toEqual([]);
        expect([c.closed.lights, c.closed.beside, c.closed.headline], `cycle ${c.cycle}: every button back ${at}`).toEqual([1, 7, 1]);
    }
}

for (const variant of [
    { name: "seven roots", query: "opener=pass" },
    { name: "seven roots, dark", query: "opener=pass&dark=1" },
    { name: "seven roots, Reduce Motion", query: "opener=pass", reduced: true },
    { name: "no shadow roots", query: "opener=pass&light=1" },
    { name: "no shadow roots, Reduce Motion", query: "opener=pass&light=1", reduced: true },
])
    test(`r3 nest · ${variant.name}: the sheet in the tree, the page beside it hidden, three closes leave nothing hidden`, async ({ page }, info) => {
        if (variant.reduced) await page.emulateMedia({ reducedMotion: "reduce" });
        const cycles = await nest(page, variant.query);
        const at = JSON.stringify({ project: info.project.name, variant: variant.name, cycles });
        console.log("READ r3-nest", at);
        holds(cycles, at);
    });

/** Escape from the open sheet, then where focus is on every frame for 900 ms. */
async function escapeFocus(page: Page, opener: string) {
    const deep = () =>
        page.evaluate(() => {
            let a = document.activeElement;
            while (a?.shadowRoot?.activeElement) a = a.shadowRoot.activeElement;
            return a ? `${a.tagName.toLowerCase()}${a.getAttribute("data-testid") ? "#" + a.getAttribute("data-testid") : ""}${a.classList.contains("sheet-title") ? ".sheet-title" : ""}` : "null";
        });
    await page.getByTestId(opener).click();
    await page.locator(`${SHEET}[data-state="open"]`).waitFor();
    await page.waitForTimeout(700);
    const whileOpen = await deep();
    await page.evaluate(() => {
        const w = window as unknown as { __focus: { t: number; at: string }[]; __stop: boolean };
        w.__focus = [];
        w.__stop = false;
        const t0 = performance.now();
        const tick = () => {
            let a = document.activeElement;
            while (a?.shadowRoot?.activeElement) a = a.shadowRoot.activeElement;
            const at = a ? `${a.tagName.toLowerCase()}${a.getAttribute("data-testid") ? "#" + a.getAttribute("data-testid") : ""}${a.classList.contains("sheet-title") ? ".sheet-title" : ""}` : "null";
            const last = w.__focus[w.__focus.length - 1];
            if (!last || last.at !== at) w.__focus.push({ t: Math.round(performance.now() - t0), at });
            if (!w.__stop) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    });
    await page.keyboard.press("Escape");
    await page.waitForTimeout(900);
    const steps = await page.evaluate(() => {
        const w = window as unknown as { __focus: { t: number; at: string }[]; __stop: boolean };
        w.__stop = true;
        return w.__focus;
    });
    const reports = await page.evaluate(() => (window as unknown as { __reports: number }).__reports);
    return { whileOpen, steps, end: await deep(), reports };
}

test("r3 focus · the house sheet, its opener handed over: Escape returns focus to it", async ({ page }, info) => {
    await load(page, "opener=pass");
    const read = await escapeFocus(page, "opens-go");
    const at = JSON.stringify({ project: info.project.name, ...read });
    console.log("READ r3-focus-pass", at);
    expect(read.whileOpen, `the title holds focus while open ${at}`).toContain("sheet-title");
    expect(read.end, `focus ends on the opener ${at}`).toContain("#opens-go");
});

test("r3 focus · the house sheet, its opener focused by the host at the press: focus goes to it at the close, never to body", async ({ page }, info) => {
    await load(page, "opener=pass&hand=1");
    const read = await escapeFocus(page, "opens-go");
    const at = JSON.stringify({ project: info.project.name, ...read });
    console.log("READ r3-focus-hand", at);
    expect(read.end, `focus ends on the opener ${at}`).toContain("#opens-go");
    expect(read.steps.map((s) => s.at).includes("body"), `focus never rests on body ${at}`).toBe(false);
});

test("r3 focus · the room sheet, its opener dropped: the host falls back to what held focus (a reading)", async ({ page }, info) => {
    await load(page, "opener=drop");
    const read = await escapeFocus(page, "opens-go");
    const at = JSON.stringify({ project: info.project.name, ...read });
    console.log("READ r3-focus-drop", at);
    expect(read.reports, `the host's close-auto-focus ran ${at}`).toBe(1);
});

for (const light of [false, true])
    test(`r3 focus · glass's own trigger${light ? ", no shadow roots" : ""}: focus goes to it at the close, never to body`, async ({ page }, info) => {
        await load(page, `opener=trigger${light ? "&light=1" : ""}`);
        const read = await escapeFocus(page, "trigger");
        const at = JSON.stringify({ project: info.project.name, light, ...read });
        console.log("READ r3-focus-trigger", at);
        expect(read.end, `focus ends on the trigger ${at}`).toContain("#trigger");
        expect(read.steps.map((s) => s.at).includes("body"), `focus never rests on body ${at}`).toBe(false);
    });

/** The close by Escape, filmed: where the plate is on each frame, and when the host reports. */
for (const variant of [
    { name: "seven roots", query: "opener=pass" },
    { name: "no shadow roots", query: "opener=pass&light=1" },
])
    test(`r3 leave · ${variant.name}: the sheet plays its exit before the host hears the close`, async ({ page }, info) => {
        await load(page, variant.query);
        await page.getByTestId("home-open").click();
        await page.locator(`${SHEET}[data-state="open"]`).waitFor();
        await page.waitForTimeout(700);
        await page.evaluate((sel) => {
            type F = { t: number; top: number | null; o: string | null; reports: number };
            const w = window as unknown as { __film: F[]; __stop: boolean; __reports: number };
            w.__film = [];
            w.__stop = false;
            const find = (root: ParentNode): Element | null => {
                const hit = root.querySelector(sel);
                if (hit) return hit;
                for (const el of Array.from(root.querySelectorAll("*")))
                    if (el.shadowRoot) {
                        const inner = find(el.shadowRoot);
                        if (inner) return inner;
                    }
                return null;
            };
            const t0 = performance.now();
            const tick = () => {
                const el = find(document);
                const b = el?.getBoundingClientRect();
                w.__film.push({ t: Math.round(performance.now() - t0), top: b ? Math.round(b.top * 10) / 10 : null, o: el ? getComputedStyle(el).opacity : null, reports: w.__reports });
                if (!w.__stop) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
        }, SHEET);
        await page.keyboard.press("Escape");
        await page.waitForTimeout(900);
        const film = await page.evaluate(() => {
            const w = window as unknown as { __film: { t: number; top: number | null; o: string | null; reports: number }[]; __stop: boolean };
            w.__stop = true;
            return w.__film;
        });
        const shown = film.filter((f) => f.top !== null);
        const reportAt = film.find((f) => f.reports > 0)?.t ?? null;
        const goneAt = film.find((f) => f.top === null)?.t ?? null;
        const at = JSON.stringify({ project: info.project.name, variant: variant.name, frames: shown.length, first: shown[0], last: shown[shown.length - 1], reportAt, goneAt, film: film.slice(0, 50) });
        console.log("READ r3-leave", at);
        expect(shown.length, `the plate is on screen for several frames after Escape ${at}`).toBeGreaterThan(5);
        // The phone's sheet slides to its edge; the wider form's centred plate fades out.
        const last = shown[shown.length - 1]!;
        expect(last.top! - shown[0]!.top! > 100 || Number(last.o) < 0.05, `and leaves by its own exit ${at}`).toBe(true);
        expect(reportAt === null || goneAt === null || reportAt >= goneAt - 20, `the host hears the close as the plate goes ${at}`).toBe(true);
    });
