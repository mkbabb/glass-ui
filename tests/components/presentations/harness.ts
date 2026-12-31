// The presentations witnesses' shared harness. The page is built by Vite in memory from
// `presentations.fixture.ts` with glass's sheet, and each cell opens it in a fresh context
// of one browser: light and dark, at 1440 and 390 (390 with touch), with and without
// Reduce Motion. `GLASS_BROWSER=webkit` runs Playwright's WebKit.

import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { chromium, webkit, type Browser, type BrowserContext, type Page } from "playwright";
import { build } from "vite";
import type { Kind } from "./presentations.fixture";
import { partSheets } from "../../../vite.part-sheets";

export const engineName = process.env.GLASS_BROWSER === "webkit" ? "webkit" : "chromium";
export const engine = engineName === "webkit" ? webkit : chromium;
const at = (path: string) => fileURLToPath(new URL(path, import.meta.url));

export interface Built {
    bundle: string;
    sheet: string;
}

/** Builds the page of one fixture: this folder's, or the one `entry` names from here. */
export async function buildPage(minify = false, entry = "./presentations.fixture.ts"): Promise<Built> {
    const out = await build({
        configFile: false,
        logLevel: "silent",
        plugins: [tailwindcss(), vue(), ...partSheets()],
        resolve: { alias: { "@glass": at("../../../src") } },
        define: { "process.env.NODE_ENV": JSON.stringify("production") },
        build: {
            write: false,
            minify,
            cssCodeSplit: false,
            lib: { entry: at(entry), formats: ["iife"], name: "fixture" },
            rollupOptions: { output: { inlineDynamicImports: true } },
        },
    });
    let bundle = "";
    let sheet = "";
    for (const output of [out].flat())
        if ("output" in output)
            for (const file of output.output) {
                if (file.type === "chunk") bundle += file.code;
                else if (file.fileName.endsWith(".css")) sheet += String(file.source);
            }
    return { bundle, sheet };
}

export interface Cell {
    scheme: "light" | "dark";
    width: 1440 | 390;
    motion: "no-preference" | "reduce";
    /** Forced colours, or more contrast, on top of the cell. */
    access?: "forced" | "more";
}

export const CELLS: Cell[] = (["light", "dark"] as const).flatMap((scheme) =>
    ([1440, 390] as const).flatMap((width) =>
        (["no-preference", "reduce"] as const).map((motion) => ({ scheme, width, motion })),
    ),
);

/** Two more cells for the parts a key closes: forced colours and more contrast. */
export const ACCESS_CELLS: Cell[] = (["forced", "more"] as const).map((access) => ({
    scheme: "light",
    width: 1440,
    motion: "no-preference",
    access,
}));

export const cellName = (c: Cell) =>
    `${engineName} ${c.scheme} ${c.width} ${c.motion}${c.access ? ` ${c.access}` : ""}`;

export async function openCell(
    browser: Browser,
    built: Built,
    cell: Cell,
    kind: Kind,
): Promise<{ context: BrowserContext; page: Page }> {
    const touch = cell.width === 390;
    const context = await browser.newContext({
        reducedMotion: cell.motion,
        colorScheme: cell.scheme,
        forcedColors: cell.access === "forced" ? "active" : "none",
        contrast: cell.access === "more" ? "more" : "no-preference",
        viewport: { width: cell.width, height: touch ? 844 : 900 },
        hasTouch: touch,
    });
    const page = await context.newPage();
    await page.setContent(`<!doctype html><html><head><style>${built.sheet}</style></head><body></body></html>`);
    await page.addScriptTag({ content: built.bundle });
    await page.evaluate(
        ([k, d]) =>
            (window as unknown as { fixture: { mount: (k: string, d: boolean) => void } }).fixture.mount(
                k as string,
                d as boolean,
            ),
        [kind, cell.scheme === "dark"] as const,
    );
    await page.waitForTimeout(150);
    return { context, page };
}

/** Presses a point: a tap at 390 (touch), a click at 1440. */
export async function press(page: Page, cell: Cell, selector: string): Promise<void> {
    if (cell.width === 390) await page.tap(selector);
    else await page.click(selector);
}

export async function pressAt(page: Page, cell: Cell, x: number, y: number): Promise<void> {
    if (cell.width === 390) await page.touchscreen.tap(x, y);
    else await page.mouse.click(x, y);
}

export interface Frame {
    t: number;
    on: boolean;
    x: number;
    y: number;
    w: number;
    h: number;
    opacity: number;
    clip: string;
    translate: string;
    scale: string;
    transform: string;
}

/** Starts reading the surface each frame; `collect` returns the frames once it has left
 *  the document (or after `maxMs`). The first frame is the surface at rest. */
export async function startSampling(page: Page, selector: string, maxMs = 1600): Promise<void> {
    await page.evaluate(
        ([sel, max]) => {
            const el = document.querySelector(sel as string) as HTMLElement;
            const frames: unknown[] = [];
            const t0 = performance.now();
            (window as unknown as { __sample: Promise<unknown[]> }).__sample = new Promise((done) => {
                const read = () => {
                    const t = performance.now() - t0;
                    const on = el.isConnected && el.getClientRects().length > 0;
                    const r = el.getBoundingClientRect();
                    const cs = getComputedStyle(el);
                    frames.push({
                        t,
                        on,
                        x: r.x,
                        y: r.y,
                        w: r.width,
                        h: r.height,
                        opacity: Number(cs.opacity),
                        clip: cs.clipPath,
                        translate: cs.translate,
                        scale: cs.scale,
                        transform: cs.transform,
                    });
                    if (!on || t > (max as number)) return done(frames);
                    requestAnimationFrame(read);
                };
                read();
            });
        },
        [selector, maxMs] as const,
    );
}

export async function collect(page: Page): Promise<Frame[]> {
    return (await page.evaluate(
        () => (window as unknown as { __sample: Promise<unknown[]> }).__sample,
    )) as Frame[];
}

/** The largest move of the surface's box from its rest (the first frame) over the frames
 *  in which it still paints, in px: its place and its size. */
export function drift(frames: Frame[]): number {
    const rest = frames[0];
    let most = 0;
    for (const f of frames.slice(1)) {
        if (!f.on || f.opacity <= 0.01) continue;
        most = Math.max(
            most,
            Math.abs(f.x - rest.x),
            Math.abs(f.y - rest.y),
            Math.abs(f.w - rest.w),
            Math.abs(f.h - rest.h),
        );
    }
    return most;
}

/** The largest fall in opacity between two painted frames: the share of the fade one frame
 *  shows. */
export function largestStep(frames: Frame[]): number {
    let most = 0;
    for (let i = 1; i < frames.length; i++)
        if (frames[i].on) most = Math.max(most, frames[i - 1].opacity - frames[i].opacity);
    return most;
}

/** The same, scaled to a 60 Hz frame (16.7 ms), since a headless page under load paints
 *  further apart: the share of the fade one display frame would show. */
export function largestStep60(frames: Frame[]): number {
    let most = 0;
    for (let i = 1; i < frames.length; i++) {
        const dt = frames[i].t - frames[i - 1].t;
        if (frames[i].on && dt > 0) most = Math.max(most, ((frames[i - 1].opacity - frames[i].opacity) * 16.7) / dt);
    }
    return most;
}

export const launch = (): Promise<Browser> => engine.launch();

/** Writes a witness's readings beside the record when `PRESENT_OUT` names a folder. */
export async function record(row: string, readings: unknown): Promise<void> {
    const dir = process.env.PRESENT_OUT;
    if (!dir) return;
    const { writeFile, mkdir } = await import("node:fs/promises");
    await mkdir(dir, { recursive: true });
    await writeFile(
        `${dir}/${row}-${engineName}.json`,
        JSON.stringify({ engine: engineName, at: new Date().toISOString(), readings }, null, 1),
    );
}
