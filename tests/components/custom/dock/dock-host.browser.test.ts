// A dock in a site's form, on the page and in a house's shadow root (dock-host.fixture.ts).
//
// A theme turn in a view transition, pressed on day and night in the open dock, leaves the
// dock open, and a second press turns the theme back. The transition lays its picture over
// the page, and the engine sends the dock a leave at the point where the pointer stands,
// still on day and night: the dock read it as the pointer leaving and folded under the
// pointer half a second later, so the second press met the folded face.
//
// When the dock folds with focus on a capsule seat, focus goes to the folded face, in a
// shadow root as on the page: the dock read where focus stood from `document`, which names
// only the shadow root's host, so in a shadow root focus fell to the page's body.
//
// Under reduced motion the capsule fades in over frames as the dock opens, in the shadow
// root as on the page.
//
// Where the run scrolls (six pages in a 390 px window's dock), it takes no room at its ends:
// with the first or the last page current it rests flush on that seat, whole, with only the
// ring's reserve beside it and that end's cut cap off, and a page between rests centred with
// a neighbour peeking each side. Room at each end, so the end seats could centre, showed as
// empty plate beside an end seat at rest.
//
// A REAL ENGINE, because happy-dom lays nothing out, starts no view transition and has no
// `:hover`. `GLASS_BROWSER=webkit` runs it in Playwright's WebKit. The page is built by Vite
// in memory with glass's sheet.

import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { chromium, webkit, type Browser, type Page } from "playwright";
import { build } from "vite";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { Where } from "./dock-host.fixture";
import { partSheets } from "../../../../vite.part-sheets";

type Fixture = typeof import("./dock-host.fixture");
type Motion = "no-preference" | "reduce";

const engine = process.env.GLASS_BROWSER === "webkit" ? webkit : chromium;
const at = (path: string) => fileURLToPath(new URL(path, import.meta.url));

let browser: Browser;
let bundle = "";
let sheet = "";

beforeAll(async () => {
    const out = await build({
        configFile: false,
        logLevel: "silent",
        plugins: [tailwindcss(), vue(), ...partSheets()],
        resolve: { alias: { "@glass": at("../../../../src") } },
        define: { "process.env.NODE_ENV": JSON.stringify("production") },
        build: {
            write: false,
            minify: false,
            cssCodeSplit: false,
            lib: { entry: at("./dock-host.fixture.ts"), formats: ["iife"], name: "fixture" },
        },
    });
    for (const output of [out].flat())
        if ("output" in output)
            for (const file of output.output) {
                if (file.type === "chunk") bundle += file.code;
                else if (file.fileName.endsWith(".css")) sheet += String(file.source);
            }
    browser = await engine.launch();
}, 120_000);

afterAll(async () => {
    await browser?.close();
});

/** A fresh page `width` wide holding the dock `where`, mounted `collapse` with page
 *  `current` current (2 by default), under `motion`; `body` runs on it and the page's context
 *  closes after. */
async function onPage(
    how: { where: Where; collapse: "open" | "closed"; motion: Motion; width: number; current?: number },
    body: (page: Page) => Promise<void>,
) {
    const context = await browser.newContext({
        reducedMotion: how.motion,
        colorScheme: "light",
        viewport: { width: how.width, height: 800 },
    });
    try {
        const page = await context.newPage();
        await page.setContent(`<style>${sheet}</style>`);
        await page.addScriptTag({ content: bundle });
        await page.evaluate(
            ({ where, collapse, current }) => (window as unknown as { fixture: Fixture }).fixture.mount(where, collapse, current),
            how,
        );
        await page.waitForTimeout(600);
        await body(page);
    } finally {
        await context.close();
    }
}

/** The centre of the element named `testid` in the dock's tree. */
function centreOf(page: Page, testid: string) {
    return page.evaluate((id) => {
        const root = (window as unknown as { root: ParentNode }).root;
        const box = root.querySelector(`[data-testid="${id}"]`)!.getBoundingClientRect();
        return { x: box.left + box.width / 2, y: box.top + box.height / 2 };
    }, testid);
}

const folded = (page: Page) =>
    page.evaluate(() => (window as unknown as { root: ParentNode }).root.querySelector(".glass-dock")!.classList.contains("collapsed"));
const dark = (page: Page) => page.evaluate(() => document.documentElement.classList.contains("dark"));

/** Whether the dock folds at any read over `ms`. */
async function foldsWithin(page: Page, ms: number) {
    const end = Date.now() + ms;
    while (Date.now() < end) {
        if (await folded(page)) return true;
        await page.waitForTimeout(50);
    }
    return false;
}

/** A press as a hand makes one, where the pointer stands. */
async function press(page: Page) {
    await page.mouse.down();
    await page.waitForTimeout(70);
    await page.mouse.up();
}

/** The focused element, read through shadow roots: is it the folded face, and its test id. */
function deepFocus(page: Page) {
    return page.evaluate(() => {
        let at = document.activeElement;
        while (at?.shadowRoot?.activeElement) at = at.shadowRoot.activeElement;
        return { testid: at?.getAttribute("data-testid") ?? null, face: !!at?.matches(".dock-layer--summary") };
    });
}

describe.each(["no-preference", "reduce"] as const)("motion %s", (motion) => {
    it.each([1440, 390])("a theme turn pressed in the open dock leaves it open, at %i px", async (width) => {
        await onPage({ where: "page", collapse: "open", motion, width }, async (page) => {
            await page.mouse.move(5, 5);
            const toggle = await centreOf(page, "theme");
            await page.mouse.move(toggle.x, toggle.y, { steps: 4 });
            await page.waitForTimeout(300);
            await press(page);
            expect(await foldsWithin(page, 1600), "the dock stays open through the turn").toBe(false);
            expect(await dark(page)).toBe(true);
            await press(page);
            expect(await foldsWithin(page, 1600), "the dock stays open through the second turn").toBe(false);
            expect(await dark(page), "the second press turns the theme back").toBe(false);
        });
    });

    it.each([
        ["shadow", "Escape"],
        ["shadow", "collapse()"],
        ["page", "Escape"],
        ["page", "collapse()"],
    ] as const)("focus on a capsule seat goes to the folded face when the dock folds (%s root, %s)", async (where, how) => {
        await onPage({ where, collapse: "open", motion, width: 1440 }, async (page) => {
            await page.mouse.move(5, 5);
            await page.focus('[data-testid="before"]');
            await page.keyboard.press("Tab");
            if ((await deepFocus(page)).testid === "home") await page.keyboard.press("Tab");
            for (let i = 0; i < 12 && (await deepFocus(page)).testid !== "song"; i++) await page.keyboard.press("ArrowRight");
            expect((await deepFocus(page)).testid, "the arrows reach the song").toBe("song");
            if (how === "Escape") await page.keyboard.press("Escape");
            else await page.evaluate(() => (window as unknown as { dock: { collapse: () => void } }).dock.collapse());
            await page.waitForTimeout(900);
            expect(await folded(page)).toBe(true);
            expect((await deepFocus(page)).face, "focus is on the folded face").toBe(true);
        });
    });
});

/**
 * The run's rest: its offset and range, its reserve and gap, the current seat's centre from
 * the port's, the empty plate at each side of the port (from its edge to the first seat's
 * pixel inside it), whether each end seat shows whole, how much of each neighbour of the
 * current seat shows, and the plate's two cut-cap arms' progress (0 is the rest corner; null
 * where the engine runs no scroll-driven animation).
 */
function runRest(page: Page) {
    return page.evaluate(() => {
        const root = (window as unknown as { root: ParentNode }).root.querySelector<HTMLElement>(".glass-dock")!;
        const run = root.querySelector<HTMLElement>(".dock-run.is-active")!;
        const style = getComputedStyle(run);
        const port = run.getBoundingClientRect();
        const seats = [...run.children].filter((el) => !el.classList.contains("dock-run-mark"));
        const boxes = seats.map((s) => s.getBoundingClientRect());
        const shows = boxes.map((b) => Math.max(0, Math.min(b.right, port.right) - Math.max(b.left, port.left)));
        const inside = boxes.filter((b) => b.right > port.left + 0.5 && b.left < port.right - 0.5);
        const cur = seats.findIndex((s) => s.matches('[aria-current="true"]'));
        const plate = root.querySelector(":scope > .dock-plate:not(.dock-capsule-plate)")!;
        const arm = (name: string) => {
            const a = plate.getAnimations().find((x) => (x as CSSAnimation).animationName === name);
            return a?.effect?.getComputedTiming().progress ?? null;
        };
        return {
            pos: run.scrollLeft,
            max: run.scrollWidth - run.clientWidth,
            reserve: Number.parseFloat(style.paddingInlineStart),
            gap: Number.parseFloat(style.columnGap),
            offset: boxes[cur]!.left + boxes[cur]!.width / 2 - (port.left + port.width / 2),
            start: Math.min(...inside.map((b) => b.left)) - port.left,
            end: port.right - Math.max(...inside.map((b) => b.right)),
            firstWhole: Math.abs(shows[0]! - boxes[0]!.width) < 0.5,
            lastWhole: Math.abs(shows.at(-1)! - boxes.at(-1)!.width) < 0.5,
            beside: [shows[cur - 1] ?? null, shows[cur + 1] ?? null],
            lead: arm("gl-dock-cap-inline-start"),
            trail: arm("gl-dock-cap-inline-end"),
        };
    });
}

type Rest = Awaited<ReturnType<typeof runRest>>;

/** Flush at the run's start: its first seat whole beside the reserve, the leading cap off. */
function expectStart(r: Rest) {
    const why = JSON.stringify(r);
    expect(r.max, "the run scrolls").toBeGreaterThan(1);
    expect(r.pos, why).toBeLessThanOrEqual(1);
    expect(r.firstWhole, why).toBe(true);
    expect(Math.abs(r.start - r.reserve), why).toBeLessThanOrEqual(1);
    expect(r.lead ?? 0, why).toBeLessThanOrEqual(0.02);
}

/** Flush at the run's end: its last seat whole beside the reserve, the trailing cap off. */
function expectEnd(r: Rest) {
    const why = JSON.stringify(r);
    expect(r.max, "the run scrolls").toBeGreaterThan(1);
    expect(r.pos, why).toBeGreaterThanOrEqual(r.max - 1);
    expect(r.lastWhole, why).toBe(true);
    expect(Math.abs(r.end - r.reserve), why).toBeLessThanOrEqual(1);
    expect(r.trail ?? 0, why).toBeLessThanOrEqual(0.02);
}

describe.each(["page", "shadow"] as const)("a run that scrolls, at its ends (%s root)", (where) => {
    it.each([
        [1, "start"],
        [6, "end"],
    ] as const)("opens flush on page %i at its %s", async (current, end) => {
        await onPage({ where, collapse: "open", motion: "no-preference", width: 390, current }, async (page) => {
            await page.mouse.move(5, 5);
            const r = await runRest(page);
            if (end === "start") expectStart(r);
            else expectEnd(r);
        });
    });

    it("rests a page between centred, and goes flush to each end as aria-current moves there", async () => {
        await onPage({ where, collapse: "open", motion: "no-preference", width: 390, current: 3 }, async (page) => {
            await page.mouse.move(5, 5);
            const r = await runRest(page);
            const why = JSON.stringify(r);
            expect(r.pos, why).toBeGreaterThan(1);
            expect(r.pos, why).toBeLessThan(r.max - 1);
            expect(Math.abs(r.offset), why).toBeLessThanOrEqual(1);
            expect(r.beside[0]!, why).toBeGreaterThan(0);
            expect(r.beside[1]!, why).toBeGreaterThan(0);
            expect(Math.max(r.start, r.end), why).toBeLessThanOrEqual(r.reserve + r.gap + 1);
            for (const [k, check] of [
                [6, expectEnd],
                [1, expectStart],
            ] as const) {
                await page.evaluate((to) => (window as unknown as { setCurrent: (k: number) => void }).setCurrent(to), k);
                await page.waitForTimeout(1300);
                check(await runRest(page));
            }
        });
    });
});

describe("motion reduce", () => {
    it.each(["shadow", "page"] as const)("the capsule fades in over frames as the dock opens (%s root)", async (where) => {
        await onPage({ where, collapse: "closed", motion: "reduce", width: 1440 }, async (page) => {
            await page.mouse.move(5, 5);
            const face = await centreOf(page, "dock");
            await page.evaluate(() => {
                const w = window as unknown as { root: ParentNode; seen: { open: boolean; seat: number }[] };
                const dock = w.root.querySelector<HTMLElement>(".glass-dock")!;
                // A seat's strength: its opacity and its filter's opacity(), and every
                // ancestor's in the dock.
                const strength = (el: Element) => {
                    let k = 1;
                    for (let node: Element | null = el; node && node !== dock.parentElement; node = node.parentElement) {
                        const style = getComputedStyle(node);
                        k *= Number(style.opacity);
                        const f = /opacity\(([^)]+)\)/.exec(style.filter)?.[1];
                        if (f) k *= Number.parseFloat(f) / (f.endsWith("%") ? 100 : 1);
                    }
                    return k;
                };
                w.seen = [];
                const t0 = performance.now();
                const tick = () => {
                    const seats = [...dock.querySelectorAll(".dock-capsule:not([data-copy]) [data-testid]")];
                    w.seen.push({ open: !dock.classList.contains("collapsed"), seat: Math.min(...seats.map(strength)) });
                    if (performance.now() - t0 < 900) requestAnimationFrame(tick);
                };
                requestAnimationFrame(tick);
            });
            await page.mouse.move(face.x, face.y, { steps: 3 });
            await page.waitForTimeout(1100);
            const seen = await page.evaluate(() => (window as unknown as { seen: { open: boolean; seat: number }[] }).seen);
            const open = seen.findIndex((f) => f.open);
            expect(open, "the dock opens").toBeGreaterThanOrEqual(0);
            // The seats' strength at rest (a seat may rest below full), and the frames on the
            // way to it.
            const rest = seen.at(-1)!.seat;
            const between = seen.slice(open).filter((f) => f.seat > 0.02 * rest && f.seat < 0.98 * rest).length;
            expect(rest).toBeGreaterThan(0.5);
            expect(between, `strengths ${seen.slice(open, open + 16).map((f) => f.seat.toFixed(2)).join(" ")}`).toBeGreaterThanOrEqual(2);
        });
    });
});
