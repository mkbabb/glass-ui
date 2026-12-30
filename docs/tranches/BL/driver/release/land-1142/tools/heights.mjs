// heights.mjs <tree>...: each Select trigger of the witness's page at the usual text size, one
// Chromium, at 1440 under a mouse and at 390 under a mouse and a finger, one line a tree and cell.
// TYPES=1 (or `pairs`: each size with each leading) mounts a trigger in each type class instead, at WIDTHS under a mouse, and prints the ones not at the rung.
// ENTRY names another page (listed.fixture.ts: the triggers whose heights still change).
import { createRequire } from "node:module";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { readFileSync } from "node:fs";
const types = process.env.TYPES && [...new Set([...readFileSync(process.argv.at(-1) + "/.published-roster", "utf8").matchAll(/^(?:utility |theme --)((?:text|leading)-(?!shadow|sm$|xs$)\S+)/gm)].map((l) => l[1])), ...["xl", "2xl", "3xl", "4xl", "5xl", "6xl", "7xl", "8xl", "9xl"].map((t) => `text-${t}`), ...["none", "tight", "snug", "normal", "relaxed", "loose", "7", "8", "9", "10"].map((l) => `leading-${l}`)];
if (process.env.TYPES === "pairs") { const [t, l] = ["text-", "leading-"].map((p) => types.filter((n) => n.startsWith(p))); types.splice(0, Infinity, "", ...t.flatMap((a) => l.map((b) => `${a} ${b}`))); }
const cells = process.env.WIDTHS ? process.env.WIDTHS.split(",").map((w) => [+w, false]) : [[1440, false], [390, false], [390, true]];
const trees = process.argv.slice(2);
const browser = await createRequire(`${trees[0]}/`)("playwright").chromium.launch();
try {
    for (const tree of trees) {
        const req = createRequire(`${tree}/`);
        const load = async (n) => import(pathToFileURL(req.resolve(n)).href);
        const { build } = await load("vite");
        const res = await build({ root: tree, configFile: false, logLevel: "error", plugins: [(await load("@tailwindcss/vite")).default(), (await load("@vitejs/plugin-vue")).default()], resolve: { dedupe: ["vue", "reka-ui"], alias: { "@glass": join(tree, "src") } }, define: { "process.env.NODE_ENV": '"production"' }, build: { write: false, minify: false, cssCodeSplit: false, lib: { entry: process.env.ENTRY ?? join(tree, "tests/components/select/enlarged-text.fixture.ts"), formats: ["iife"], name: "fixture" }, rollupOptions: { output: { inlineDynamicImports: true } } } });
        let js = "", css = "";
        for (const o of [res].flat()) for (const f of o.output) f.type === "chunk" ? (js += f.code) : f.fileName.endsWith(".css") && (css += f.source);
        for (const [width, touch] of cells) {
            const ctx = await browser.newContext({ viewport: { width, height: 900 }, hasTouch: touch, isMobile: touch });
            try {
                const page = await ctx.newPage();
                await page.setContent(`<!doctype html><meta name="viewport" content="width=device-width"><style>${css}</style><body></body>`);
                await page.addScriptTag({ content: js });
                await page.evaluate((t) => window.fixture.mount(false, t), types || undefined);
                await page.waitForTimeout(200);
                console.log(tree.split("/").pop(), width, touch ? "touch" : "mouse", JSON.stringify(Object.fromEntries(Object.entries(await page.evaluate(() => Object.fromEntries([...document.querySelectorAll('[data-slot="select-trigger"]')].map((t) => [t.parentElement.id, Math.round(t.getBoundingClientRect().height * 10) / 10])))).filter(([, h], _, all) => !types || Math.abs(h - all[0][1]) > 0.1))), types ? `of ${types.length}` : "");
            } finally { await ctx.close(); }
        }
    }
} finally { await browser.close(); }
