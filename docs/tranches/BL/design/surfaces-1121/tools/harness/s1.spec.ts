// The 11.2.1 surfaces lane, round 1: the cells. Each prints one "S1 <cell> {json}" line
// to the run's log, then asserts the cured behaviour (so a cell is red on the base).
import { expect, test, type Page } from "@playwright/test";

const at = (q: string) => `/tests-visual/surfaces1121/s1.html?${q}`;

async function ready(page: Page, q: string) {
    await page.goto(at(q));
    await page.waitForFunction(() => (window as any).__read?.().ready === true);
    await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
}
const frame = (page: Page) => page.evaluate(() => new Promise((r) => requestAnimationFrame(r)));
const log = (cell: string, v: unknown) => console.log(`S1 ${cell} ${JSON.stringify(v)}`);

for (const [kind, reduce] of [["dialog", false], ["sheet", false], ["dialog", true], ["sheet", true]] as const)
    test(`focus outside · a non-modal ${kind} leaves focus where the person put it${reduce ? " (Reduce Motion)" : ""}`, async ({ page }) => {
        if (reduce) await page.emulateMedia({ reducedMotion: "reduce" });
        await ready(page, `case=focus-outside&kind=${kind}`);
        await page.getByTestId("opener").click();
        await page.waitForFunction(() => (window as any).__mounted());
        await page.waitForTimeout(400);
        const box = (await page.getByTestId("outside").boundingBox())!;
        await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
        const frames: string[] = [];
        for (let i = 0; i < 180; i++) {
            const [w, m] = await page.evaluate(() => [(window as any).__where(), (window as any).__mounted()]);
            frames.push(w);
            if (!m) break;
            await frame(page);
        }
        for (let i = 0; i < 6; i++) await frame(page);
        const end = await page.evaluate(() => (window as any).__where());
        log(`focus-outside ${kind}${reduce ? " reduce" : ""}`, { frames: frames.length, during: [...new Set(frames)], end });
        expect(frames.every((w) => w === "outside")).toBe(true);
        expect(end).toBe("outside");
    });

test("card listen · a header without shrink adds no scroll listener; a shrinking one listens on its host", async ({ page }) => {
    await ready(page, "case=card-listen");
    const listens = await page.evaluate(() => ({ ...(window as any).__read().listens }));
    await page.getByTestId("host").evaluate((el) => (el.scrollTop = 120));
    let condensed = "";
    for (let i = 0; i < 20; i++) {
        await frame(page);
        condensed = (await page.getByTestId("head").getAttribute("data-condensed")) ?? "";
        if (condensed === "true") break;
    }
    log("card-listen", { listens, condensed });
    expect(listens.document).toBe(0);
    expect(listens.host).toBeGreaterThan(0);
    expect(condensed).toBe("true");
});

test("card anchor · a stuck shrinking header holds the host's scroll across its thresholds", async ({ page }) => {
    await ready(page, "case=card-anchor");
    const host = page.getByTestId("host");
    const anchor = await host.evaluate((el) => getComputedStyle(el).overflowAnchor ?? "unsupported");
    // A slow scroll down past the condense line and back up past the release line, 2 px
    // a frame, as a wheel or a finger moves it. Every frame reads where the host sits
    // and whether the header is condensed.
    const trail: Array<[number, number, string]> = [];
    let set = 0;
    const step = async (to: number) => {
        set = to;
        await host.evaluate((el, y) => (el.scrollTop = y), to);
        await frame(page);
        const [top, c] = await host.evaluate((el) => [el.scrollTop, el.querySelector("[data-slot=card-header]")!.getAttribute("data-condensed")!]);
        trail.push([set, Math.round(top * 10) / 10, c]);
    };
    for (let y = 0; y <= 40; y += 2) await step(y);
    for (let i = 0; i < 20; i++) {
        await frame(page);
        const [top, c] = await host.evaluate((el) => [el.scrollTop, el.querySelector("[data-slot=card-header]")!.getAttribute("data-condensed")!]);
        trail.push([set, Math.round(top * 10) / 10, c]);
    }
    for (let y = 40; y >= 0; y -= 2) await step(y);
    const flips = trail.reduce((n, [, , c], i) => n + (i > 0 && c !== trail[i - 1][2] ? 1 : 0), 0);
    const moved = trail.filter(([s, t]) => Math.abs(s - t) > 0.6);
    log("card-anchor", { anchor, flips, moved: moved.length, firstMoved: moved.slice(0, 6) });
    expect(moved).toEqual([]);
    expect(flips).toBe(2);
});

const shell = (page: Page) =>
    page.evaluate(() => {
        const col = document.querySelector("[data-testid=column]")!.getBoundingClientRect();
        const el = document.querySelector(".configurator-shell")!;
        const b = el.getBoundingClientRect();
        return { column: [col.left, col.right], shell: [b.left, b.right], width: b.width, min: getComputedStyle(el).minInlineSize };
    });

test("shell floor · a detached Configurator with 16 px margins stays inside a 345 px column", async ({ page }) => {
    await ready(page, "case=shell-floor&width=345");
    const r = await shell(page);
    log("shell-floor block 345", r);
    expect(r.shell[1]).toBeLessThanOrEqual(r.column[1] - 16 + 0.5);
    expect(r.width).toBeCloseTo(313, 0);
});

for (const [host, width, floor] of [["block", 600, 568], ["center", 600, 320], ["row", 600, 320], ["center", 345, 313]] as const)
    test(`shell floor · the studio keeps its floor in a ${host} ${width} px wide`, async ({ page }) => {
        await ready(page, `case=shell-floor&host=${host}&width=${width}`);
        const r = await shell(page);
        log(`shell-floor ${host} ${width}`, r);
        expect(r.width).toBeGreaterThanOrEqual(floor - 0.5);
        // Where the column holds the floor and both margins, the studio keeps them. A
        // centred column narrower than that sizes the studio from its floor, on the base
        // as here (read, not asserted).
        if (width >= 320 + 32) expect(r.shell[1]).toBeLessThanOrEqual(r.column[1] - 16 + 0.5);
    });

for (const modal of [true, false])
    for (const kind of ["dialog", "sheet"] as const)
        test(`focus back · Escape from a field in a ${modal ? "modal" : "non-modal"} ${kind} returns focus to its opener`, async ({ page }) => {
            await ready(page, `case=focus-outside&kind=${kind}&modal=${modal ? 1 : 0}`);
            await page.getByTestId("opener").click();
            await page.waitForFunction(() => (window as any).__mounted());
            await page.waitForTimeout(400);
            const box = (await page.getByTestId("inner").boundingBox())!;
            await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
            const took = await page.evaluate(() => (window as any).__where());
            await page.keyboard.press("Escape");
            for (let i = 0; i < 180; i++) {
                if (!(await page.evaluate(() => (window as any).__mounted()))) break;
                await frame(page);
            }
            for (let i = 0; i < 6; i++) await frame(page);
            const end = await page.evaluate(() => (window as any).__where());
            log(`focus-back ${modal ? "modal" : "non-modal"} ${kind}`, { took, end });
            expect(took).toBe("inner");
            expect(end).toBe("opener");
        });

test("toast · a bottom toast sits at the bottom of the screen", async ({ page }) => {
    await ready(page, "case=toast&position=bottom-right");
    const toastEl = page.locator("[data-slot=toast]").first();
    await toastEl.waitFor();
    await page.waitForTimeout(500);
    const r = await toastEl.evaluate((el) => {
        const b = el.getBoundingClientRect();
        return { top: b.top, bottom: b.bottom, left: b.left, right: b.right, vh: innerHeight, vw: innerWidth };
    });
    log("toast bottom-right", r);
    expect(r.vh - r.bottom).toBeLessThan(40);
});

test("toast · a top toast sits at the top of the screen", async ({ page }) => {
    await ready(page, "case=toast&position=top-right");
    const toastEl = page.locator("[data-slot=toast]").first();
    await toastEl.waitFor();
    await page.waitForTimeout(500);
    const r = await toastEl.evaluate((el) => {
        const b = el.getBoundingClientRect();
        return { top: b.top, bottom: b.bottom, vh: innerHeight };
    });
    log("toast top-right", r);
    expect(r.top).toBeLessThan(40);
});

test("truncate · a display heading that wears truncate stays on one line", async ({ page }) => {
    await ready(page, "case=truncate");
    const r = await page.evaluate(() => {
        const head = document.querySelector("[data-testid=head]") as HTMLElement;
        const line = document.querySelector("[data-testid=line]") as HTMLElement;
        const cs = getComputedStyle(head) as CSSStyleDeclaration & { textWrapMode?: string; textWrapStyle?: string };
        const lcs = getComputedStyle(line) as CSSStyleDeclaration & { textWrapStyle?: string };
        return {
            height: head.getBoundingClientRect().height,
            oneLine: line.getBoundingClientRect().height,
            whiteSpace: cs.whiteSpace,
            mode: cs.textWrapMode ?? null,
            style: cs.textWrapStyle ?? null,
            lineStyle: lcs.textWrapStyle ?? null,
            overflow: head.scrollWidth > head.clientWidth,
        };
    });
    log("truncate", r);
    expect(r.height).toBeCloseTo(r.oneLine, 0);
    expect(r.overflow).toBe(true);
});

test("opaque · a glass rung at level 0 samples no backdrop", async ({ page }) => {
    await ready(page, "case=opaque");
    const r = await page.evaluate(() => {
        const bf = (el: Element | null) => (el ? getComputedStyle(el).backdropFilter || (getComputedStyle(el) as any).webkitBackdropFilter : null);
        const bg = (el: Element | null) => (el ? getComputedStyle(el).backgroundColor : null);
        const q = (s: string) => document.querySelector(s);
        const studio = q("[data-testid=studio]") ?? q(".configurator-shell.glass-opaque");
        const regions = [...document.querySelectorAll(".configurator-shell.glass-opaque :is(.configurator-stage, .configurator-aside, .configurator-presets)")];
        return {
            self: [bf(q("[data-testid=self]")), bg(q("[data-testid=self]"))],
            under: [bf(q("[data-testid=under]")), bg(q("[data-testid=under]"))],
            live: [bf(q("[data-testid=live]")), bg(q("[data-testid=live]"))],
            shell: bf(studio),
            regions: regions.map((el) => [el.className.split(" ").find((c) => c.startsWith("configurator-")), bf(el), bg(el)]),
        };
    });
    log("opaque", r);
    expect(r.live[0]).not.toBe("none");
    expect(r.self[0]).toBe("none");
    expect(r.under[0]).toBe("none");
    for (const [, f] of r.regions) expect(f).toBe("none");
});

test("card press · a resting Card runs no shadow or edge transition from a focus or press inside it", async ({ page }) => {
    await ready(page, "case=card-press");
    await page.evaluate(() => {
        const w = window as any;
        w.__runs = [] as string[];
        for (const id of ["rest", "option"])
            document.querySelector(`[data-testid=${id}]`)!.addEventListener("transitionrun", (e: Event) => {
                const t = e as TransitionEvent;
                if (t.target === t.currentTarget) w.__runs.push(`${id}:${t.propertyName}`);
            });
    });
    const field = (await page.getByTestId("field").boundingBox())!;
    await page.mouse.click(field.x + 10, field.y + field.height / 2);
    await page.keyboard.press("Tab");
    await page.keyboard.press("Shift+Tab");
    const press = (await page.getByTestId("press").boundingBox())!;
    await page.mouse.move(press.x + 10, press.y + 10);
    await page.mouse.down();
    await page.waitForTimeout(120);
    await page.mouse.up();
    await page.waitForTimeout(300);
    const rest = await page.evaluate(() => (window as any).__runs.filter((r: string) => r.startsWith("rest:")));
    // The selectable Card is a control: Tab onto it still lifts it.
    await page.getByTestId("option").focus();
    await page.keyboard.press("Tab");
    await page.keyboard.press("Shift+Tab");
    await page.waitForTimeout(300);
    const option = await page.evaluate(() => (window as any).__runs.filter((r: string) => r.startsWith("option:")));
    log("card-press", { rest, option });
    expect(rest).toEqual([]);
});

for (const dir of ["condense", "release"] as const)
    test(`title glide · the condensing title's centre travels on the ${dir}, never jumps`, async ({ page }) => {
        await ready(page, "case=card-anchor");
        const host = page.getByTestId("host");
        const centre = () =>
            page.evaluate(() => {
                const b = document.querySelector("[data-testid=head] [data-slot=card-title]")!.getBoundingClientRect();
                return b.top + b.height / 2;
            });
        if (dir === "release") {
            await host.evaluate((el) => (el.scrollTop = 40));
            for (let i = 0; i < 30; i++) await frame(page);
        }
        const before = await centre();
        await host.evaluate((el, y) => (el.scrollTop = y), dir === "condense" ? 40 : 0);
        const path: number[] = [];
        for (let i = 0; i < 30; i++) {
            await frame(page);
            path.push(Math.round((await centre()) * 10) / 10);
        }
        const steps = path.map((y, i) => Math.abs(y - (i ? path[i - 1] : before)));
        const largest = Math.max(...steps);
        log(`title-glide ${dir}`, { before: Math.round(before * 10) / 10, after: path.at(-1), first: steps[0], largest, path: path.slice(0, 8) });
        expect(Math.abs(path.at(-1)! - before)).toBeGreaterThan(4);
        expect(largest).toBeLessThan(4);
    });
