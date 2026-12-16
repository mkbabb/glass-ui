// What a turn costs on a long page: from the click to the class, and to the first frame after
// it, with 0, 500 and 1500 glass panels (three elements each). Form "none" is the theme change
// alone; "cure" un-names the elements that have a name; "every" un-names every element by a rule. Usage: guarded [--exclusive webkit] -- node
// probe-turn-cost.mjs chromium|webkit
import { writeFileSync } from "node:fs";
import { chromium, webkit } from "/Users/mkbabb/Programming/glass-ui/node_modules/playwright/index.mjs";
import { build } from "/Users/mkbabb/Programming/glass-ui/node_modules/vite/dist/node/index.js";
import vue from "/Users/mkbabb/Programming/glass-ui/node_modules/@vitejs/plugin-vue/dist/index.mjs";
import tailwindcss from "/Users/mkbabb/Programming/glass-ui/node_modules/@tailwindcss/vite/dist/index.mjs";
const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-1";
const T = `${L}/trees/t`;
const eng = process.argv[2];
const built = await build({ configFile: false, logLevel: "silent", root: T, plugins: [tailwindcss(), vue()], resolve: { alias: { "@glass": `${T}/src` } }, define: { "process.env.NODE_ENV": JSON.stringify("production") },
    build: { write: false, minify: false, cssCodeSplit: false, lib: { entry: `${T}/tests/components/dark-mode-toggle/theme-turn.fixture.ts`, formats: ["iife"], name: "fixture" } } });
let js = "", css = "";
for (const o of [built].flat()) for (const f of o.output) f.type === "chunk" ? (js += f.code) : f.fileName.endsWith(".css") && (css += f.source);
const everyone = css + '@layer components{:root[data-glass-theme-turn="view"] *{view-transition-name:none !important}}';
const browser = await (eng === "webkit" ? webkit : chromium).launch();
const out = {};
try {
    for (const n of [0, 500, 1500]) for (const form of ["none", "cure", "every"]) {
        const ctx = await browser.newContext({ viewport: { width: 900, height: 900 }, colorScheme: "light" });
        try {
            const page = await ctx.newPage();
            await page.setContent(`<!doctype html><style>${form === "every" ? everyone : css}</style>`);
            // "none": no view transitions and no colour form, the cost of the theme change alone.
            if (form === "none") await page.addStyleTag({ content: ":root{--_theme-turn: initial !important}" });
            await page.addScriptTag({ content: js });
            await page.evaluate(() => window.fixture.mount({ disableTransitions: true }));
            await page.evaluate((n) => { const m = document.createElement("section"); m.innerHTML = "<p class='glass-resting'>words <b>and</b> more</p>".repeat(n); document.body.append(m); }, n);
            await page.waitForTimeout(500);
            const runs = [];
            for (let i = 0; i < 5; i++) {
                runs.push(await page.evaluate(async () => {
                    const root = document.documentElement, was = root.classList.contains("dark"), t0 = performance.now(); let cls = 0;
                    const seen = new Promise((r) => new MutationObserver((_, o) => { if (root.classList.contains("dark") !== was) { cls = performance.now() - t0; o.disconnect(); r(); } }).observe(root, { attributeFilter: ["class"] }));
                    document.getElementById("toggle").click(); await seen;
                    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
                    return [cls, performance.now() - t0];
                }));
                await page.waitForTimeout(700);
            }
            const mid = (k) => Math.round(runs.map((r) => r[k]).sort((a, b) => a - b)[2]);
            out[`${n} panels, ${form}`] = { toClass: mid(0), toFrameAfter: mid(1) };
        } finally { await ctx.close(); }
    }
} finally { await browser.close(); }
writeFileSync(`${L}/readings/probe/turn-cost-${eng}.json`, JSON.stringify(out, null, 1));
for (const [k, v] of Object.entries(out)) console.log(k, JSON.stringify(v));
