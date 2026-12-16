// Stills of the open dock with the toggle in its capsule and the large toggle, light and dark, in Chromium, from the witness's own fixture.
import { chromium } from "/Users/mkbabb/Programming/glass-ui/node_modules/playwright/index.mjs";
import { build } from "/Users/mkbabb/Programming/glass-ui/node_modules/vite/dist/node/index.js";
import vue from "/Users/mkbabb/Programming/glass-ui/node_modules/@vitejs/plugin-vue/dist/index.mjs";
import tailwindcss from "/Users/mkbabb/Programming/glass-ui/node_modules/@tailwindcss/vite/dist/index.mjs";
const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-1";
const browser = await chromium.launch();
try {
    for (const [name, root] of [["base", `${L}/trees/c1/basesrc`], ["cure", `${L}/trees/c1`], ["wi8", `${L}/trees/c1/wi8`]]) {
        const built = await build({ configFile: false, logLevel: "error", root, plugins: [tailwindcss(), vue()], resolve: { alias: { "@glass": `${root}/src` } }, define: { "process.env.NODE_ENV": '"production"' }, build: { write: false, minify: false, cssCodeSplit: false, lib: { entry: `${root}/tests/components/dark-mode-toggle/theme-turn.fixture.ts`, formats: ["iife"], name: "fixture" } } });
        let js = "", css = ""; for (const o of [built].flat()) for (const f of o.output) f.type === "chunk" ? (js += f.code) : f.fileName.endsWith(".css") && (css += f.source);
        for (const colorScheme of ["light", "dark"]) {
            const ctx = await browser.newContext({ viewport: { width: 520, height: 460 }, deviceScaleFactor: 2, colorScheme });
            try {
                const page = await ctx.newPage(); await page.setContent(`<!doctype html><style>${css}</style>`); await page.addScriptTag({ content: js });
                await page.evaluate(() => window.fixture.mount({ dock: true })); await page.waitForTimeout(900);
                await page.screenshot({ path: `${L}/critic/shot-${name}-${colorScheme}.png` });
            } finally { await ctx.close(); }
        }
    }
} finally { await browser.close(); }
