// ring.mjs <tree> <out-prefix>: the focused row after thirty ArrowDown and thirty ArrowUp, as
// table and as cards, one Chromium, a picture each. For looking at the focus ring.
import { createRequire } from "node:module";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
const [tree, out] = process.argv.slice(2);
const req = createRequire(`${tree}/`);
const load = async (n) => import(pathToFileURL(req.resolve(n)).href);
const { build } = await load("vite");
const res = await build({ root: tree, configFile: false, logLevel: "silent", plugins: [(await load("@tailwindcss/vite")).default(), (await load("@vitejs/plugin-vue")).default()], resolve: { alias: { "@glass": join(tree, "src") } }, define: { "process.env.NODE_ENV": '"production"' }, build: { write: false, minify: false, cssCodeSplit: false, lib: { entry: join(tree, "tests/components/ui/data-table/key-row.fixture.ts"), formats: ["iife"], name: "fixture" }, rollupOptions: { output: { inlineDynamicImports: true } } } });
let js = "", css = "";
for (const o of [res].flat()) for (const f of o.output) f.type === "chunk" ? (js += f.code) : f.fileName.endsWith(".css") && (css += f.source);
const browser = await req("playwright").chromium.launch();
try {
    for (const cards of [false, true]) {
        const ctx = await browser.newContext({ viewport: { width: 700, height: 700 } });
        try {
            const page = await ctx.newPage();
            await page.setContent(`<!doctype html><style>${css}</style><body></body>`);
            await page.addScriptTag({ content: js });
            await page.evaluate((c) => window.fixture.mount("box", c, false), cards);
            await page.locator("tbody > tr, .data-table-card").first().focus();
            for (let n = 0; n < 30; n++) await page.keyboard.press("ArrowDown");
            await page.waitForTimeout(300);
            await page.screenshot({ path: `${out}-${cards ? "cards" : "table"}-down.png`, clip: { x: 0, y: 180, width: 700, height: 460 } });
            for (let n = 0; n < 20; n++) await page.keyboard.press("ArrowUp");
            await page.waitForTimeout(300);
            await page.screenshot({ path: `${out}-${cards ? "cards" : "table"}-up.png`, clip: { x: 0, y: 180, width: 700, height: 460 } });
        } finally { await ctx.close(); }
    }
} finally { await browser.close(); }
