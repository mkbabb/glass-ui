// A press held in the theme turn's capture frame goes where the engine would have sent it (BM-1's
// close ruling, from the critic's round-3 probe). Each case presses a control at rest, then the
// same press 20 ms after the toggle's, on a page whose own click work after the toggle's runs
// 120 ms, so the press lands in the frame Chromium gives every press to `<html>`. The turn must
// read as the rest does. In Chromium a case is taken again until its press meets `<html>` (six
// tries), and fails if it never does; WebKit sends no press there, so it reads as at rest.
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { chromium, webkit, type Browser, type Page } from "playwright";
import { build } from "vite";
import { afterAll, beforeAll, expect, it, vi } from "vitest";

const ENGINE = process.env.GLASS_BROWSER === "webkit" ? "webkit" : "chromium";
const at = (path: string) => fileURLToPath(new URL(path, import.meta.url));
vi.setConfig({ testTimeout: 120_000 });

let browser: Browser;
let bundle = "";
let sheet = "";
const readings: Record<string, unknown> = {};

beforeAll(async () => {
    const out = await build({
        configFile: false,
        logLevel: "silent",
        plugins: [tailwindcss(), vue()],
        resolve: { alias: { "@glass": at("../../../src") } },
        define: { "process.env.NODE_ENV": JSON.stringify("production") },
        build: {
            write: false,
            minify: false,
            cssCodeSplit: false,
            lib: { entry: at("./held-press.fixture.ts"), formats: ["iife"], name: "fixture" },
        },
    });
    for (const output of [out].flat())
        if ("output" in output)
            for (const file of output.output) {
                if (file.type === "chunk") bundle += file.code;
                else if (file.fileName.endsWith(".css")) sheet += String(file.source);
            }
    browser = await (ENGINE === "webkit" ? webkit : chromium).launch();
}, 180_000);

afterAll(async () => {
    await browser?.close();
    if (process.env.BM1_OUT) {
        mkdirSync(process.env.BM1_OUT, { recursive: true });
        writeFileSync(`${process.env.BM1_OUT}/held-press-${ENGINE}.json`, JSON.stringify(readings, null, 1));
    }
});

async function onPage(only: string, body: (page: Page) => Promise<void>) {
    const context = await browser.newContext({
        reducedMotion: "no-preference",
        colorScheme: "light",
        viewport: { width: 1440, height: 800 },
    });
    try {
        const page = await context.newPage();
        await page.route("**/*", (route) =>
            route.fulfill({ contentType: "text/html", body: `<!doctype html><style>${sheet}</style>` }),
        );
        await page.goto("http://glass.test/");
        await page.addScriptTag({ content: bundle });
        await page.evaluate((o) => (window as unknown as { fixture: { mount: (h: object) => void } }).fixture.mount({ only: o }), only);
        await page.waitForTimeout(600);
        await body(page);
    } finally {
        await context.close();
    }
}

const centre = (page: Page, sel: string) =>
    page.evaluate((s) => {
        const r = document.querySelector(s)!.getBoundingClientRect();
        return [r.left + r.width / 2, r.top + r.height / 2] as const;
    }, sel);

type Read = () => Promise<unknown>;
type Pts = Record<string, readonly [number, number]>;
type Press = (page: Page, pts: Pts) => Promise<void>;

const CASES: Record<string, { only: string; press: Press; read: (page: Page) => Promise<unknown>; reset?: (page: Page) => Promise<void> }> = {
    // Down on one button, slid onto another, up there.
    "drag off a button onto another": {
        only: "drag",
        press: async (page, pts) => {
            const [ax, ay] = pts["#da"];
            const [bx, by] = pts["#db"];
            await page.mouse.move(ax, ay);
            await page.mouse.down();
            await page.mouse.move(bx, by, { steps: 4 });
            await page.mouse.up();
        },
        read: (page) => page.evaluate(() => (window as unknown as { log: string[] }).log.join(" ")),
    },
    "drag off a button onto a link": {
        only: "drag",
        press: async (page, pts) => {
            const [ax, ay] = pts["#da"];
            const [bx, by] = pts["#lk"];
            await page.mouse.move(ax, ay);
            await page.mouse.down();
            await page.mouse.move(bx, by, { steps: 6 });
            await page.mouse.up();
        },
        read: (page) => page.evaluate(() => location.hash || "none"),
        reset: (page) => page.evaluate(() => history.replaceState(null, "", "/")),
    },
    "a button in a shadow root": {
        only: "shadow",
        press: async (page, pts) => {
            const [x, y] = pts["#sh"];
            await page.mouse.move(x, y);
            await page.mouse.down();
            await page.mouse.up();
        },
        read: (page) => page.evaluate(() => (window as unknown as { log: string[] }).log.join(" ")),
    },
    "a right press on a target with its own menu": {
        only: "menu",
        press: async (page, pts) => {
            const [x, y] = pts["#cx"];
            await page.mouse.move(x, y);
            await page.mouse.down({ button: "right" });
            await page.mouse.up({ button: "right" });
        },
        read: (page) => page.evaluate(() => (window as unknown as { log: string[] }).log.join(" ")),
    },
};

async function once(name: string): Promise<Record<string, unknown>> {
    const c = CASES[name];
    let r: Record<string, unknown> = {};
    await onPage(c.only, async (page) => {
        await page.evaluate(() => {
            const w = window as unknown as { met: boolean; crossed: boolean };
            const root = document.documentElement;
            w.met = false;
            w.crossed = false;
            addEventListener(
                "pointerdown",
                (e) => {
                    if (e.isTrusted && e.target === root) w.met = true;
                },
                true,
            );
            new MutationObserver(() => {
                if (root.hasAttribute("data-glass-theme-turn")) w.crossed = true;
            }).observe(root, { attributeFilter: ["data-glass-theme-turn"] });
        });
        const clear = async () => {
            await page.evaluate(() => {
                (window as unknown as { log: string[] }).log.length = 0;
                (document.activeElement as HTMLElement | null)?.blur?.();
            });
            await c.reset?.(page);
        };
        const pts: Pts = {};
        for (const sel of ["#da", "#db", "#lk", "#sh", "#cx"])
            if (await page.$(sel)) pts[sel] = await centre(page, sel);
        await clear();
        await c.press(page, pts);
        await page.waitForTimeout(400);
        const rest = await c.read(page);
        await clear();
        await page.evaluate(() =>
            document.getElementById("toggle")!.addEventListener("click", () => {
                const t = performance.now();
                while (performance.now() - t < 120);
            }),
        );
        const [tx, ty] = await centre(page, "#toggle");
        await page.mouse.move(tx, ty);
        await page.waitForTimeout(100);
        const first = (async () => {
            await page.mouse.down();
            await page.mouse.up();
        })();
        await page.waitForTimeout(20);
        await c.press(page, pts);
        await first;
        await page.waitForTimeout(700);
        const turn = await c.read(page);
        const flags = await page.evaluate(() => {
            const w = window as unknown as { met: boolean; crossed: boolean };
            return { met: w.met, crossed: w.crossed, dark: document.documentElement.classList.contains("dark") };
        });
        r = { rest, turn, ...flags };
    });
    return r;
}

for (const name of Object.keys(CASES))
    it(name, async () => {
        const tries: Record<string, unknown>[] = [];
        for (let i = 0; i < 6; i++) {
            const r = await once(name);
            tries.push(r);
            if (r.met || ENGINE !== "chromium") break;
        }
        readings[name] = tries;
        const last = tries.at(-1)!;
        console.log(`READ ${ENGINE} ${name}: ${JSON.stringify(tries)}`);
        if (ENGINE === "chromium") expect(last.met, "the press met <html> in the turn").toBe(true);
        expect(last.turn).toEqual(last.rest);
    });
