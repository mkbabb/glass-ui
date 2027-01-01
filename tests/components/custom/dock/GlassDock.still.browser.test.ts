// A folded dock's capsule stays out of sight while the dock goes to another chosen place.
//
// A folded side dock's glass travels to the place a key or a route chooses. The capsule is the
// dock's round end then and shows nothing, but its rule hid it only while nothing travelled, so
// its seats were drawn on the page beside the glass for the length of the travel, and again
// after a fold a choice was made in. A REAL ENGINE, because happy-dom plays no animation and
// lays nothing out. `GLASS_BROWSER=webkit` runs it in Playwright's WebKit. The page is
// dock-still.fixture.ts, built by Vite in memory with glass's sheet.

import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { chromium, webkit, type Browser, type Page } from "playwright";
import { build } from "vite";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { Page as Fixed } from "./dock-still.fixture";

type Fixture = typeof import("./dock-still.fixture");

const engine = process.env.GLASS_BROWSER === "webkit" ? webkit : chromium;
const at = (path: string) => fileURLToPath(new URL(path, import.meta.url));

let browser: Browser;
let bundle = "";
let sheet = "";

beforeAll(async () => {
    const out = await build({
        configFile: false,
        logLevel: "silent",
        plugins: [tailwindcss(), vue()],
        resolve: { alias: { "@glass": at("../../../../src") } },
        define: { "process.env.NODE_ENV": JSON.stringify("production") },
        build: {
            write: false,
            minify: false,
            cssCodeSplit: false,
            lib: { entry: at("./dock-still.fixture.ts"), formats: ["iife"], name: "fixture" },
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

interface Frame {
    /** How strongly the capsule's seats are drawn, 0 where they are hidden. */
    capsule: number;
    /** The capsule's top left corner. */
    corner: [number, number];
    travels: boolean;
}

/** Chooses `place`, `after` ms into a fold or, where that is null, folded and at rest, and reads
 *  every frame from the choice on until the dock has been still for a while. */
function choose(page: Page, place: number, after: number | null): Promise<Frame[]> {
    return page.evaluate(
        async ({ place, after }) => {
            const { dock, choose } = window as unknown as Fixed;
            const root = document.querySelector<HTMLElement>(".glass-dock")!;
            const region = root.querySelector<HTMLElement>(".dock-capsule")!;
            const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));
            const frames: Frame[] = [];
            const read = () => {
                const seat = getComputedStyle(region.querySelector("svg")!);
                const { opacity } = getComputedStyle(region);
                const box = region.getBoundingClientRect();
                frames.push({ capsule: seat.visibility === "visible" ? Number(opacity) : 0, corner: [box.left, box.top], travels: root.hasAttribute("data-carried") });
            };
            if (after !== null) {
                dock.expand();
                await wait(1200);
                dock.collapse();
                await wait(after);
            }
            choose(place);
            const end = performance.now() + 1800;
            while (performance.now() < end) {
                await new Promise(requestAnimationFrame);
                read();
            }
            return frames;
        },
        { place, after },
    );
}

describe.each([
    ["a side dock", true, 700],
    ["a side dock longer than its room", true, 300],
    ["a row", false, 0],
] as const)("%s", (_name, standing, length) => {
    async function onPage(body: (page: Page) => Promise<void>) {
        const context = await browser.newContext({ viewport: { width: 900, height: 760 } });
        try {
            const page = await context.newPage();
            await page.setContent(`<style>${sheet}</style>`);
            await page.addScriptTag({ content: bundle });
            await page.evaluate(([standing, length]) => (window as unknown as { fixture: Fixture }).fixture.mount(standing, length), [standing, length] as const);
            await page.waitForTimeout(600);
            await body(page);
        } finally {
            await context.close();
        }
    }

    it("a place chosen while it is folded draws nothing of the capsule on any frame", () =>
        onPage(async (page) => {
            const frames = await choose(page, 2, null);
            expect(frames.some((f) => f.travels)).toBe(true);
            expect(Math.max(...frames.map((f) => f.capsule))).toBe(0);
        }));

    it("a place chosen as it folds lets the capsule finish going out, and it does not come back", () =>
        onPage(async (page) => {
            const frames = await choose(page, 2, 40);
            const drawn = frames.filter((f) => f.capsule > 0);
            const gone = frames.findIndex((f) => f.capsule === 0);
            expect(gone).toBeGreaterThanOrEqual(0);
            expect(frames.slice(gone).every((f) => f.capsule === 0)).toBe(true);
            // It goes out where it stands, never stronger than the frame before.
            expect(drawn.every((f, i) => i === 0 || f.capsule <= drawn[i - 1]!.capsule)).toBe(true);
            for (const axis of [0, 1] as const) expect(Math.max(0, ...drawn.map((f) => Math.abs(f.corner[axis] - drawn[0]!.corner[axis])))).toBeLessThan(0.25);
        }));
});
