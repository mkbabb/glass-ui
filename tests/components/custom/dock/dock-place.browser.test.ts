// Where a dock stands while it changes (dock-place.fixture.ts).
//
// The page can move a dock between two of its changes: a block comes above it, or the dock is
// sticky and the page scrolls. The dock read its place at the last change and saw the next one after
// it had happened, so its glass and every icon went back to the old place in one frame, 40 px for a
// 40 px block, and eased from there.
//
// Under Reduce Motion nothing travels: of two faces that change places, the one that leaves fades
// where it stood and the one that comes fades in where it will stand. Both went 10 px aside.
//
// The folded face that an open leaves holds its place on both axes, and so does the word beside its
// glyph: the glyph's 16 px floor went with the posture, so a 14 px glyph shrank as the dock opened
// and the word stepped a pixel aside. And a face shorter than the row it opened to rose by half the
// difference.
//
// A REAL ENGINE, because happy-dom lays nothing out. `GLASS_BROWSER=webkit` runs it in Playwright's
// WebKit.

import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { chromium, webkit, type Browser, type Page } from "playwright";
import { build } from "vite";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { Form, Page as Fixed } from "./dock-place.fixture";

type Fixture = typeof import("./dock-place.fixture");
type Ink = [x: number, y: number, opacity: number];
interface Frame {
    glass: number;
    root: number;
    ink: Record<string, Ink>;
}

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
            lib: { entry: at("./dock-place.fixture.ts"), formats: ["iife"], name: "fixture" },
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

async function onPage(form: Form, motion: "no-preference" | "reduce", width: number, body: (page: Page) => Promise<void>) {
    const context = await browser.newContext({ reducedMotion: motion, viewport: { width, height: 800 } });
    try {
        const page = await context.newPage();
        await page.setContent(`<style>${sheet}</style>`);
        await page.addScriptTag({ content: bundle });
        await page.evaluate((f) => (window as unknown as { fixture: Fixture }).fixture.mount(f), form);
        await page.waitForTimeout(500);
        await body(page);
    } finally {
        await context.close();
    }
}

/** The dock's painted frames for 700 ms, from the frame before `act` on. */
const film = (page: Page, act: "seat" | "swap" | "open", turn = 0) =>
    page.evaluate(
        ({ name, turn }) =>
            new Promise<Frame[]>((done) => {
                const dock = document.querySelector<HTMLElement>(".glass-dock")!;
                const plate = dock.querySelector(":scope > .dock-plate")!;
                const frames: Frame[] = [];
                const read = () => {
                    const ink: Record<string, Ink> = {};
                    for (const el of dock.querySelectorAll<HTMLElement>(".ink")) {
                        const box = el.getBoundingClientRect();
                        let opacity = 1;
                        for (let n: Element | null = el; n; n = n.parentElement) opacity *= Number(getComputedStyle(n).opacity);
                        if (box.width) ink[el.dataset.ink!] = [box.left, box.top, opacity];
                    }
                    frames.push({ glass: plate.getBoundingClientRect().top, root: dock.getBoundingClientRect().top, ink });
                };
                const channel = new MessageChannel();
                const start = performance.now();
                channel.port1.onmessage = () => {
                    read();
                    if (frames.length === 1) {
                        if (name === "open") dock.querySelector<HTMLElement>(".dock-layer--summary")!.click();
                        else void (window as Fixed)[name]!();
                        // The page scrolls under the travel, and the change turns back.
                        if (turn && name !== "open") setTimeout(() => (window.scrollBy(0, 900), void (window as Fixed)[name]!()), turn);
                    }
                    if (performance.now() - start > 700) done(frames);
                    else requestAnimationFrame(() => channel.port2.postMessage(0));
                };
                requestAnimationFrame(() => channel.port2.postMessage(0));
            }),
        { name: act, turn },
    );

const block = (page: Page) => page.evaluate(() => document.querySelector("#row")!.before(Object.assign(document.createElement("div"), { style: "block-size:40px" })));
const moves = { "a block above it": block, "a scroll under it": (page: Page) => page.evaluate(() => window.scrollBy(0, 900)) };

/** The furthest an ink stands from `from` on either axis in the frames that show it. */
const strays = (frames: Frame[], name: string, from: Ink) =>
    Math.max(...frames.map((f) => f.ink[name]).filter((i): i is Ink => !!i && i[2] >= 0.05).flatMap((i) => [Math.abs(i[0] - from[0]), Math.abs(i[1] - from[1])]));

describe.each(["no-preference", "reduce"] as const)("motion %s", (motion) => {
    describe.each([1440, 390])("at %i px", (width) => {
        for (const [how, move] of Object.entries(moves))
            it.each([
                ["folded", "seat"],
                ["faces", "swap"],
            ] as const)(`a dock moved by ${how} changes where it stands: %s`, async (form, act) => {
                await onPage(form, motion, width, async (page) => {
                    // The change and the change back, each after a move of the page.
                    for (let k = 0; k < 2; k++) {
                        await move(page);
                        await page.waitForTimeout(200);
                        const frames = await film(page, act);
                        expect(frames.length).toBeGreaterThan(10);
                        expect(Math.max(...frames.map((f) => Math.abs(f.glass - f.root)))).toBeLessThanOrEqual(0.5);
                        for (const [name, ink] of Object.entries(frames[0]!.ink)) if (ink[2] > 0.5) expect(Math.max(...frames.flatMap((f) => (f.ink[name]?.[2] ?? 0) >= 0.05 ? [Math.abs(f.ink[name]![1] - ink[1])] : [])), name).toBeLessThanOrEqual(0.5);
                    }
                });
            });

        it.each([
            ["folded", "seat"],
            ["faces", "swap"],
        ] as const)("a scroll under a travel, and the change turned back: %s", async (form, act) => {
            await onPage(form, motion, width, async (page) => {
                const frames = await film(page, act, 80);
                expect(Math.max(...frames.map((f) => Math.abs(f.glass - f.root)))).toBeLessThanOrEqual(0.5);
            });
        });

        it("the folded face an open leaves holds its place", async () => {
            await onPage("folded", motion, width, async (page) => {
                const frames = await film(page, "open");
                for (const name of ["face", "word"]) expect(strays(frames, name, frames[0]!.ink[name]!), name).toBeLessThanOrEqual(0.25);
            });
        });

        if (motion === "reduce")
            it("two faces change places with no travel", async () => {
                await onPage("faces", motion, width, async (page) => {
                    for (const [leaves, comes] of [["Grid", "Two"], ["Two", "Grid"]] as const) {
                        const frames = await film(page, "swap");
                        expect(strays(frames, leaves, frames[0]!.ink[leaves]!), `${leaves} leaves`).toBeLessThanOrEqual(0.5);
                        expect(strays(frames, comes, frames.at(-1)!.ink[comes]!), `${comes} comes`).toBeLessThanOrEqual(0.5);
                    }
                });
            });
    });
});
