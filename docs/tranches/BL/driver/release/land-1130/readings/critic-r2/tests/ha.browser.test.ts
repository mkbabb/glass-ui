// Critic round 2: Home Assistant's sheet as `apx/ui-r18` draws it (ha.fixture.ts), under Reduce
// Motion: the phone sheet (390) and the wider Dialog (1440), light and dark, mounted open into
// the card's box; and the same surfaces opened by a DialogTrigger (the case round 1's row read,
// whose trigger fallback the cure removed). Each frame's opacity and top edge is written to
// CRITIC_OUT; each open and close asserts 3 or more frames between 0.02 and 0.98 and no one-frame
// opacity step over 0.6, and the dark cells assert `color-scheme: dark`. A cell with motion
// (no-preference) is read and printed, not asserted. `GLASS_BROWSER=webkit` runs WebKit.

import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { chromium, webkit, type Browser, type Page } from "playwright";
import { build } from "vite";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { Kind } from "./ha.fixture";

type Fixture = typeof import("./ha.fixture");
type Win = Window & { fixture: Fixture };

const engine = process.env.GLASS_BROWSER === "webkit" ? webkit : chromium;
const at = (path: string) => fileURLToPath(new URL(path, import.meta.url));
const OUT = process.env.CRITIC_OUT ?? "";
const results: Record<string, unknown> = {};

let browser: Browser;
let bundle = "";
let sheet = "";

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
            lib: { entry: at("./ha.fixture.ts"), formats: ["iife"], name: "fixture" },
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

type Read = [opacity: number, top: number];
function frames(page: Page, selector: string, act: "open" | "close", kind: Kind, ms = 800): Promise<Read[]> {
    return page.evaluate(
        ([selector, act, kind, ms]) =>
            new Promise<Read[]>((done) => {
                const f = (window as unknown as Win).fixture;
                if (act === "open") f.show(kind);
                else f.close();
                const reads: Read[] = [];
                const t0 = performance.now();
                const step = () => {
                    const el = f.q(selector);
                    reads.push(
                        el
                            ? [+Number(getComputedStyle(el).opacity).toFixed(3), Math.round(el.getBoundingClientRect().top)]
                            : [-1, -1],
                    );
                    if (performance.now() - t0 < ms) requestAnimationFrame(step);
                    else done(reads);
                };
                requestAnimationFrame(step);
            }),
        [selector, act, kind, ms] as const,
    );
}

const op = (r: Read[]) => r.map(([o]) => o);
const between = (r: Read[]) => op(r).filter((o) => o > 0.02 && o < 0.98).length;
const largestStep = (r: Read[]) => {
    const o = op(r);
    return Math.max(0, ...o.slice(1).map((v, i) => Math.abs(Math.max(v, 0) - Math.max(o[i]!, 0))));
};

const KINDS: [Kind, number, string][] = [
    ["phone", 390, '[data-slot="sheet-content"]'],
    ["desk", 1440, '[data-slot="dialog-content"]'],
    ["trigger-phone", 390, '[data-slot="sheet-content"]'],
    ["trigger-desk", 1440, '[data-slot="dialog-content"]'],
];

describe.each([false, true])("dark %s", (dark) => {
    it.each(KINDS.flatMap(([k, w, s]) => (["reduce", "no-preference"] as const).map((m) => [k, w, s, m] as const)))(
        "%s at %i (%s), motion %s",
        async (kind, width, selector, motion) => {
            const context = await browser.newContext({ reducedMotion: motion, viewport: { width, height: 800 } });
            let cell: { opened: Read[]; closed: Read[]; drawn: string; log: string[] };
            try {
                const page = await context.newPage();
                await page.setContent(`<style>${sheet}</style>`);
                await page.addScriptTag({ content: bundle });
                await page.evaluate(([k, d]) => (window as unknown as Win).fixture.mount(k, d), [kind, dark] as const);
                await page.waitForTimeout(300);
                const opened = await frames(page, selector, "open", kind);
                const drawn = await page.evaluate((s) => (window as unknown as Win).fixture.scheme(s), selector);
                await page.waitForTimeout(300);
                const closed = await frames(page, selector, "close", kind);
                const log = await page.evaluate(() => (window as unknown as Win).fixture.log.slice());
                cell = { opened, closed, drawn, log };
            } finally {
                await context.close();
            }
            const key = `${kind}-${width}-${dark ? "dark" : "light"}-${motion}`;
            results[key] = cell;
            console.log(
                key,
                JSON.stringify({
                    drawn: cell.drawn,
                    openBetween: between(cell.opened),
                    openStep: largestStep(cell.opened),
                    closeBetween: between(cell.closed),
                    closeStep: largestStep(cell.closed),
                    open: op(cell.opened).slice(0, 14).join(" "),
                    tops: cell.opened.slice(0, 14).map(([, t]) => t).join(" "),
                    log: cell.log,
                }),
            );
            if (motion !== "reduce") return;
            expect(cell.drawn === "dark", `color-scheme ${cell.drawn}`).toBe(dark);
            expect(between(cell.opened), `open ${op(cell.opened).join(" ")}`).toBeGreaterThanOrEqual(3);
            expect(largestStep(cell.opened), `open ${op(cell.opened).join(" ")}`).toBeLessThan(0.6);
            expect(between(cell.closed), `close ${op(cell.closed).join(" ")}`).toBeGreaterThanOrEqual(3);
            expect(largestStep(cell.closed), `close ${op(cell.closed).join(" ")}`).toBeLessThan(0.6);
        },
        30_000,
    );
});
