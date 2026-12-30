// scroll.mjs <engine> <treeA> <treeB>: how far a box fitted to a Slider scrolls in each tree, and
// every box in the built demo whose scroll range differs between the two, every route, at 1440 and
// 390 under a mouse; ROUTE names one, read TIMES times. One browser, a context a cell.
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { existsSync, readFileSync, statSync } from "node:fs";
import { extname, join } from "node:path";
import { pathToFileURL } from "node:url";
const [engine, A, B] = process.argv.slice(2);
const ENTRY = new URL("scroll.fixture.ts", import.meta.url).pathname;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".json": "application/json", ".png": "image/png", ".webp": "image/webp" };
const servers = [];
const serve = (tree) => new Promise((done) => {
    const root = join(tree, "dist-demo");
    const s = createServer((q, r) => {
        let f = join(root, decodeURIComponent(new URL(q.url, "http://x").pathname));
        if (!existsSync(f) || statSync(f).isDirectory()) f = join(root, "index.html");
        r.writeHead(200, { "content-type": TYPES[extname(f)] ?? "application/octet-stream" }).end(readFileSync(f));
    }).listen(0, "localhost", () => { servers.push(s); done(`http://localhost:${s.address().port}`); });
});
const browser = await createRequire(`${B}/`)("playwright")[engine].launch();
try {
    for (const tree of [A, B]) {
        const req = createRequire(`${tree}/`), load = async (n) => import(pathToFileURL(req.resolve(n)).href);
        const { build } = await load("vite");
        const res = await build({ root: tree, configFile: false, logLevel: "silent", plugins: [(await load("@tailwindcss/vite")).default(), (await load("@vitejs/plugin-vue")).default()], resolve: { dedupe: ["vue", "reka-ui"], alias: { "@glass": join(tree, "src"), vue: req.resolve("vue/dist/vue.runtime.esm-bundler.js") } }, define: { "process.env.NODE_ENV": '"production"' }, build: { write: false, minify: false, cssCodeSplit: false, lib: { entry: ENTRY, formats: ["iife"], name: "fixture" }, rollupOptions: { output: { inlineDynamicImports: true } } } });
        let js = "", css = "";
        for (const o of [res].flat()) for (const f of o.output) f.type === "chunk" ? (js += f.code) : f.fileName.endsWith(".css") && (css += f.source);
        const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
        try {
            const page = await ctx.newPage();
            await page.setContent(`<!doctype html><style>${css}</style><body></body>`);
            await page.addScriptTag({ content: js });
            await page.evaluate(() => window.fixture.mount());
            await page.waitForTimeout(300);
            console.log(`${engine} ${tree.split("/").pop()} box: [scrolls down, across; slider's long side]`, JSON.stringify(await page.evaluate(() => Object.fromEntries([...document.querySelectorAll(".box")].map((b) => { const s = b.querySelector(".glass-slider").getBoundingClientRect(); return [b.id, [b.scrollHeight - b.clientHeight, b.scrollWidth - b.clientWidth, Math.max(s.width, s.height)]]; })))));
        } finally { await ctx.close(); }
    }
    if (!process.env.BOXES_ONLY) {
        const url = [await serve(A), await serve(B)];
        const read = async (base, path, width) => {
            const ctx = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
            try {
                const page = await ctx.newPage();
                await page.goto(base + path, { waitUntil: "load" });
                await page.waitForTimeout(1000);
                return await page.evaluate(() => [
                    [...new Set([...document.querySelectorAll('a[href^="/"]')].map((a) => a.getAttribute("href").split(/[?#]/)[0]))],
                    document.querySelectorAll(".glass-slider").length,
                    [...document.querySelectorAll("*")].filter((e) => /auto|scroll/.test(getComputedStyle(e).overflowY + getComputedStyle(e).overflowX) || e === document.documentElement).map((e) => `${e.tagName}.${String(e.className?.baseVal ?? e.className).slice(0, 60)} ${e.scrollHeight - e.clientHeight},${e.scrollWidth - e.clientWidth}`),
                ]);
            } finally { await ctx.close(); }
        };
        const paths = new Set(process.env.ROUTE ? Array(+(process.env.TIMES ?? 1)).fill(process.env.ROUTE).map((p, i) => `${p}?${i}`) : ["/"]); let sliders = 0, boxes = 0, differ = 0;
        for (const p of paths) for (const width of [1440, 390]) {
            const [a, b] = [await read(url[0], p, width), await read(url[1], p, width)];
            if (!process.env.ROUTE) a[0].forEach((l) => paths.add(l)); sliders += b[1]; boxes += b[2].length;
            if (a[2].join("|") !== b[2].join("|")) { differ++; console.log(`${p} ${width}\n  A ${a[2].filter((x) => !b[2].includes(x)).join(" ; ")}\n  B ${b[2].filter((x) => !a[2].includes(x)).join(" ; ")}`); }
        }
        console.log(`${engine} demo: ${paths.size} routes at 1440 and 390, ${sliders} sliders and ${boxes} scrolling boxes read, ${differ} pages differ`);
    }
} finally { await browser.close(); servers.forEach((s) => s.close()); }
