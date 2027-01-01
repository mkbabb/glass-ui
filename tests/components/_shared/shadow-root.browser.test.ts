// Glass in an open shadow root, in a house's form (shadow-root.fixture.ts): the document
// resolves none of glass's tokens and names the shadow host as its focused element.
//
// - The clocks a surface leaves and fades on are read in its own tree: a Dialog and a Sheet
//   under Reduce Motion fade in and out over frames, as a detented Sheet does, each opened by
//   its trigger, as Home Assistant opens its sheet (no trigger: by its `open`, or mounted open
//   into its box) and mounted open in the render that makes its box; and a reveal from a second trigger
//   lets the shown plate leave before it blooms again.
// - The focused element is read through each shadow root: a menu closed by Escape hands focus
//   back to its trigger, a popover opened with no trigger hands it back to where it was, manual Tabs keep the focused tab as the tab stop when the selection
//   changes, a pressed Slider thumb drops its ring and a key brings it back, and a PagerDots
//   dot that leaves the window hands focus to the active dot. A Dialog closed by Escape
//   returns focus to its trigger (a control: read the same before).
//
// Light and dark (`dark` on the box in the shadow root, which every surface reads), at 1440
// and 390. A REAL ENGINE: `GLASS_BROWSER=webkit` runs it in
// Playwright's WebKit. The page is built by Vite in memory with glass's sheet.

import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { chromium, webkit, type Browser, type Page } from "playwright";
import { build } from "vite";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { Mode, Scene } from "./shadow-root.fixture";
import { partSheets } from "../../../vite.part-sheets";

type Fixture = typeof import("./shadow-root.fixture");
type Win = Window & { fixture: Fixture };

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
        resolve: { alias: { "@glass": at("../../../src") } },
        define: { "process.env.NODE_ENV": JSON.stringify("production") },
        build: {
            write: false,
            minify: false,
            cssCodeSplit: false,
            lib: { entry: at("./shadow-root.fixture.ts"), formats: ["iife"], name: "fixture" },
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

async function open<T>(
    scene: Scene,
    cell: { width: number; dark: boolean; motion: "no-preference" | "reduce" },
    body: (page: Page) => Promise<T>,
    mode: Mode = "trigger",
): Promise<T> {
    const context = await browser.newContext({
        reducedMotion: cell.motion,
        viewport: { width: cell.width, height: 800 },
    });
    try {
        const page = await context.newPage();
        await page.setContent(`<style>${sheet}</style>`);
        await page.addScriptTag({ content: bundle });
        await page.evaluate(
            ([s, d, m]) => (window as unknown as Win).fixture.mount(s, d, m),
            [scene, cell.dark, mode] as const,
        );
        await page.waitForTimeout(300);
        return await body(page);
    } finally {
        await context.close();
    }
}

/** Each frame for `ms`, the opacity of `selector` in the shadow root (-1 while it is absent),
 *  after `act` runs in the same task: "open" opens the surface as its mode does. */
function fade(page: Page, selector: string, act: "open" | "close" | "b", ms = 700): Promise<number[]> {
    return page.evaluate(
        ([selector, act, ms]) =>
            new Promise<number[]>((done) => {
                const f = (window as unknown as Win).fixture;
                if (act === "b") f.q('[data-testid="b"]')!.click();
                else if (act === "open") f.show();
                else f.setOpen(false);
                const reads: number[] = [];
                const t0 = performance.now();
                const step = () => {
                    const el = f.q(selector);
                    reads.push(el ? +Number(getComputedStyle(el).opacity).toFixed(3) : -1);
                    if (performance.now() - t0 < ms) requestAnimationFrame(step);
                    else done(reads);
                };
                requestAnimationFrame(step);
            }),
        [selector, act, ms] as const,
    );
}

/** The frames between the first and the last that read strictly between 0.02 and 0.98. */
const between = (reads: number[]) => reads.filter((o) => o > 0.02 && o < 0.98).length;
/** The largest one-frame change of opacity, counting an absent element as 0. */
const largestStep = (reads: number[]) =>
    Math.max(0, ...reads.slice(1).map((o, i) => Math.abs(Math.max(o, 0) - Math.max(reads[i]!, 0))));

const focusedIs = (page: Page) => page.evaluate(() => (window as unknown as Win).fixture.focused());
const press = (page: Page, testid: string) =>
    page.evaluate((id) => (window as unknown as Win).fixture.q(`[data-testid="${id}"]`)!.focus(), testid);

const CELLS = [1440, 390].flatMap((width) => [false, true].map((dark) => ({ width, dark })));

describe.each(CELLS)("at $width px, dark $dark", ({ width, dark }) => {
    describe("under Reduce Motion, the clock is read in the surface's own tree", () => {
        const reduce = { width, dark, motion: "reduce" as const };
        const SURFACES = [
            ["dialog", '[data-slot="dialog-content"]'],
            ["sheet", '[data-slot="sheet-content"]'],
            ["detented", '[data-slot="sheet-content"]'],
        ] as const;
        const MODES: [Mode, string][] = [
            ["trigger", "by its trigger"],
            ["prop", "by its open, with no trigger"],
            ["mounted", "mounted open into its box"],
            ["together", "mounted open with its box"],
        ];
        it.each(SURFACES.flatMap(([scene, selector]) => MODES.map(([mode, how]) => [scene, how, selector, mode] as const)))(
            "a %s opened %s fades in and out over frames",
            async (scene, _how, selector, mode) => {
                const { opened, closed, drawn } = await open(
                    scene,
                    reduce,
                    async (page) => {
                        const opened = await fade(page, selector, "open");
                        const drawn = await page.evaluate((s) => (window as unknown as Win).fixture.scheme(s), selector);
                        await page.waitForTimeout(200);
                        const closed = await fade(page, selector, "close");
                        return { opened, closed, drawn };
                    },
                    mode,
                );
                expect(drawn === "dark", `color-scheme ${drawn}`).toBe(dark);
                expect(between(opened), `open: ${opened.join(" ")}`).toBeGreaterThanOrEqual(3);
                expect(largestStep(opened), `open: ${opened.join(" ")}`).toBeLessThan(0.6);
                expect(between(closed), `close: ${closed.join(" ")}`).toBeGreaterThanOrEqual(3);
                expect(largestStep(closed), `close: ${closed.join(" ")}`).toBeLessThan(0.6);
            },
            30_000,
        );
    });

    // The box a site names for its overlays is known a render late, and the portal moves there. A
    // popover that is moved closes.
    it.each(["dialog", "sheet", "detented"] as const)("a %s mounted open with its box is shown", async (scene) => {
        const seen = await open(scene, { width, dark, motion: "no-preference" }, async (page) => {
            await page.evaluate(() => (window as unknown as Win).fixture.show());
            await page.waitForTimeout(900);
            return page.evaluate(() => {
                const el = (window as unknown as Win).fixture.q('[data-slot$="-content"]')!;
                const { width, height } = el.getBoundingClientRect();
                return width > 100 && height > 100;
            });
        }, "together");
        expect(seen).toBe(true);
    }, 30_000);

    it("a reveal from a second trigger lets the shown plate leave over frames", async () => {
        const reads = await open("reveal", { width, dark, motion: "no-preference" }, async (page) => {
            await page.evaluate(() => (window as unknown as Win).fixture.q('[data-testid="a"]')!.click());
            await page.waitForTimeout(1500);
            return fade(page, '[data-testid="surface"]', "b", 400);
        });
        expect(reads[0], reads.join(" ")).toBeGreaterThan(0.5);
        expect(largestStep(reads.slice(0, 8)), reads.join(" ")).toBeLessThan(0.5);
    }, 30_000);

    describe("the focused element is read through each shadow root", () => {
        const still = { width, dark, motion: "no-preference" as const };

        it("a menu closed by Escape hands focus back to its trigger", async () => {
            const where = await open("menu", still, async (page) => {
                await press(page, "trigger");
                await page.keyboard.press("Enter");
                await page.waitForTimeout(400);
                const inside = await focusedIs(page);
                await page.keyboard.press("Escape");
                await page.waitForTimeout(600);
                return { inside, after: await focusedIs(page) };
            });
            expect(where.inside).toBe("menuitem");
            expect(where.after).toBe("trigger");
        }, 30_000);

        it("a popover opened with no trigger and closed by Escape hands focus back to where it was", async () => {
            const where = await open("popover", still, async (page) => {
                await press(page, "opener");
                await page.keyboard.press("Enter");
                await page.waitForTimeout(400);
                await press(page, "inside");
                const inside = await focusedIs(page);
                await page.keyboard.press("Escape");
                await page.waitForTimeout(600);
                return { inside, after: await focusedIs(page) };
            });
            expect(where.inside).toBe("inside");
            expect(where.after).toBe("opener");
        }, 30_000);

        it("manual Tabs keep the focused tab as the tab stop when the selection changes", async () => {
            const stops = await open("tabs", still, async (page) => {
                await page.evaluate(() => (window as unknown as Win).fixture.q('[role="tab"]')!.focus());
                await page.keyboard.press("ArrowRight");
                await page.waitForTimeout(100);
                await page.evaluate(() => (window as unknown as Win).fixture.setValue("three"));
                await page.waitForTimeout(200);
                return page.evaluate(() =>
                    [...(window as unknown as Win).fixture.q('[role="tablist"]')!.querySelectorAll('[role="tab"]')].map(
                        (tab) => (tab as HTMLElement).tabIndex,
                    ),
                );
            });
            expect(stops).toEqual([-1, 0, -1]);
        }, 30_000);

        it("a pressed Slider thumb drops its ring, and a key brings it back", async () => {
            const rings = await open("slider", still, async (page) => {
                await press(page, "before");
                await page.keyboard.press("Tab");
                const ring = () =>
                    page.evaluate(() => (window as unknown as Win).fixture.q(".slider-thumb")!.matches(":focus-visible"));
                const keyed = await ring();
                const box = await page.evaluate(() => {
                    const r = (window as unknown as Win).fixture.q(".slider-thumb")!.getBoundingClientRect();
                    return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
                });
                await page.mouse.move(box.x, box.y);
                await page.mouse.down();
                await page.waitForTimeout(100);
                const pressed = await ring();
                await page.mouse.up();
                await page.waitForTimeout(100);
                await page.keyboard.press("ArrowRight");
                await page.waitForTimeout(100);
                return { keyed, pressed, again: await ring(), where: await focusedIs(page) };
            });
            expect(rings).toEqual({ keyed: true, pressed: false, again: true, where: "slider" });
        }, 30_000);

        it("a PagerDots dot that leaves the window hands focus to the active dot", async () => {
            const where = await open("pager", still, async (page) => {
                await page.evaluate(() =>
                    (window as unknown as Win).fixture.q('[aria-label="Go to slide 2 of 12"]')!.focus(),
                );
                await page.evaluate(() => (window as unknown as Win).fixture.setActive(11));
                await page.waitForTimeout(400);
                return page.evaluate(() => {
                    const f = (window as unknown as Win).fixture;
                    let at: Element | null = document.activeElement;
                    while (at?.shadowRoot?.activeElement) at = at.shadowRoot.activeElement;
                    return { label: at?.getAttribute("aria-label") ?? f.focused() };
                });
            });
            expect(where.label).toBe("Go to slide 12 of 12");
        }, 30_000);

        it("a Dialog closed by Escape returns focus to its trigger", async () => {
            const where = await open("dialog", still, async (page) => {
                await press(page, "trigger");
                await page.keyboard.press("Enter");
                await page.waitForTimeout(600);
                const inside = await focusedIs(page);
                await page.keyboard.press("Escape");
                await page.waitForTimeout(800);
                return { inside, after: await focusedIs(page) };
            });
            expect(where.inside).not.toBe("trigger");
            expect(where.after).toBe("trigger");
        }, 30_000);
    });
});
