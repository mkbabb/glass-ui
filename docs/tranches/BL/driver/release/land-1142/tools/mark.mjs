// mark.mjs <tree>...: where a site's mark in a spectrum thumb's ::after stands under a finger,
// one Chromium: its computed place in the thumb, and the thumb's box.
import { createRequire } from "node:module";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
const trees = process.argv.slice(2);
const browser = await createRequire(`${trees[0]}/`)("playwright").chromium.launch();
try {
    for (const tree of trees) {
        const req = createRequire(`${tree}/`), load = async (n) => import(pathToFileURL(req.resolve(n)).href);
        const res = await (await load("vite")).build({ root: tree, configFile: false, logLevel: "error", plugins: [(await load("@tailwindcss/vite")).default(), (await load("@vitejs/plugin-vue")).default()], resolve: { alias: { "@glass": join(tree, "src") } }, define: { "process.env.NODE_ENV": '"production"' }, build: { write: false, minify: false, cssCodeSplit: false, lib: { entry: join(tree, "tests/components/ui/slider/mouse-target.fixture.ts"), formats: ["iife"], name: "fixture" }, rollupOptions: { output: { inlineDynamicImports: true } } } });
        let js = "", css = "";
        for (const o of [res].flat()) for (const f of o.output) f.type === "chunk" ? (js += f.code) : f.fileName.endsWith(".css") && (css += f.source);
        for (const touch of [false, true]) {
            const ctx = await browser.newContext({ viewport: { width: 390, height: 900 }, hasTouch: touch, isMobile: touch });
            try {
                const page = await ctx.newPage();
                await page.setContent(`<!doctype html><meta name="viewport" content="width=device-width"><style>${css}</style><body></body>`);
                await page.addScriptTag({ content: js });
                await page.evaluate(() => window.fixture.mount(false));
                await page.waitForTimeout(200);
                console.log(tree.split("/").pop(), touch ? "touch" : "mouse", JSON.stringify(await page.evaluate(() => { const c = getComputedStyle(document.querySelector("#marked .slider-thumb"), "::after"); return { content: c.content, left: c.left, top: c.top, right: c.right, bottom: c.bottom, width: c.width, height: c.height, translate: c.translate }; })));
            } finally { await ctx.close(); }
        }
    }
} finally { await browser.close(); }
