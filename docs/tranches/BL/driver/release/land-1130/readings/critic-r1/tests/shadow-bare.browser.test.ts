// Critic witness: a Dialog, a right Sheet and a detented Sheet in an open shadow root in Home
// Assistant's form, opened by `open` with no trigger (Home Assistant's own markup), and mounted
// already open, under Reduce Motion. Each fade's frames are printed, not asserted; the scheme the
// shadow tree resolves in a "dark" cell is printed too. `GLASS_BROWSER=webkit` runs WebKit.

import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { chromium, webkit, type Browser, type Page } from "playwright";
import { build } from "vite";
import { afterAll, beforeAll, expect, it } from "vitest";
import type { Scene } from "./shadow-bare.fixture";

type Fixture = typeof import("./shadow-bare.fixture");
type Win = Window & { fixture: Fixture };

const engineName = process.env.GLASS_BROWSER === "webkit" ? "webkit" : "chromium";
const engine = engineName === "webkit" ? webkit : chromium;
const at = (path: string) => fileURLToPath(new URL(path, import.meta.url));
const OUT = process.env.CRITIC_OUT ?? "";

let browser: Browser;
let bundle = "";
let sheet = "";
const results: Record<string, unknown> = {};

beforeAll(async () => {
    const out = await build({
        configFile: false,
        logLevel: "silent",
        plugins: [tailwindcss(), vue()],
        resolve: { alias: { "@glass": at("../../src") } },
        define: { "process.env.NODE_ENV": JSON.stringify("production") },
        build: {
            write: false,
            minify: false,
            cssCodeSplit: false,
            lib: { entry: at("./shadow-bare.fixture.ts"), formats: ["iife"], name: "fixture" },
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
    try {
        await browser?.close();
    } finally {
        if (OUT) writeFileSync(OUT, JSON.stringify(results, null, 1));
    }
});

function frames(page: Page, selector: string, act: "open" | "close" | "none", ms = 700): Promise<number[]> {
    return page.evaluate(
        ([selector, act, ms]) =>
            new Promise<number[]>((done) => {
                const f = (window as unknown as Win).fixture;
                if (act !== "none") f.setOpen(act === "open");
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

const between = (reads: number[]) => reads.filter((o) => o > 0.02 && o < 0.98).length;
const largestStep = (reads: number[]) =>
    Math.max(0, ...reads.slice(1).map((o, i) => Math.abs(Math.max(o, 0) - Math.max(reads[i]!, 0))));

const SEL: Record<Scene, string> = {
    dialog: '[data-slot="dialog-content"]',
    sheet: '[data-slot="sheet-content"]',
    detented: '[data-slot="sheet-content"]',
};

for (const width of [1440, 390])
    for (const dark of [false, true])
        for (const scene of ["dialog", "sheet", "detented"] as const)
            it(`${engineName} ${width} dark=${dark} ${scene}: no trigger, opened by prop, and mounted open, under Reduce Motion`, async () => {
                const cell: Record<string, unknown> = {};
                for (const atMount of [false, true]) {
                    const context = await browser.newContext({ reducedMotion: "reduce", viewport: { width, height: 800 } });
                    try {
                        const page = await context.newPage();
                        const errors: string[] = [];
                        page.on("pageerror", (e) => errors.push(String(e)));
                        await page.setContent(`<style>${sheet}</style>`);
                        await page.addScriptTag({ content: bundle });
                        await page.evaluate(
                            ([s, d, m]) => (window as unknown as Win).fixture.mount(s, d, m),
                            [scene, dark, atMount] as const,
                        );
                        const opened = atMount ? await frames(page, SEL[scene], "none") : (await page.waitForTimeout(300), await frames(page, SEL[scene], "open"));
                        await page.waitForTimeout(200);
                        const closed = await frames(page, SEL[scene], "close");
                        const sch = await page.evaluate(() => (window as unknown as Win).fixture.scheme());
                        cell[atMount ? "mountedOpen" : "openedByProp"] = {
                            open: { between: between(opened), largestStep: largestStep(opened), reads: opened.slice(0, 16) },
                            close: { between: between(closed), largestStep: largestStep(closed), reads: closed.slice(0, 16) },
                            scheme: sch,
                            errors,
                        };
                    } finally {
                        await context.close();
                    }
                }
                results[`${width} dark=${dark} ${scene}`] = cell;
                expect(true).toBe(true);
            }, 60_000);
