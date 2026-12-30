// pixels.mjs <engine> <treeA> <treeB> <out.json>: what each tree paints at rest, compared pixel
// by pixel, light and dark, at 1440 and 390 under a mouse and at 390 under a finger. The pages:
// the built demo's Slider, Select and DataTable pages and its forms section (dist-demo), and
// the three witnesses' own pages, which hold every shape of each part, and a Select in each type class. A is read twice, so a
// page that does not repeat itself shows as `noise`. Each picture is the window's, never the
// whole page's: for a whole page Chromium drops the finger and lays the page out for a mouse. One browser, a context a cell.
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { readFileSync, existsSync, statSync, writeFileSync } from "node:fs";
import { extname, join } from "node:path";
import { pathToFileURL } from "node:url";
const [engine, A, B, out] = process.argv.slice(2);
const req = createRequire(`${B}/`);
const { PNG } = req("pngjs");
const pw = req("playwright");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".json": "application/json", ".png": "image/png", ".webp": "image/webp" };
const serve = (tree) => new Promise((done) => {
    const root = join(tree, "dist-demo");
    const s = createServer((q, r) => {
        let f = join(root, decodeURIComponent(new URL(q.url, "http://x").pathname));
        if (!existsSync(f) || statSync(f).isDirectory()) f = join(root, "index.html");
        r.writeHead(200, { "content-type": TYPES[extname(f)] ?? "application/octet-stream" }).end(readFileSync(f));
    }).listen(0, "localhost", () => done(s));
});
const load = async (tree, name) => import(pathToFileURL(createRequire(`${tree}/`).resolve(name)).href);
async function fixture(tree, entry) {
    const { build } = await load(tree, "vite");
    const tailwind = (await load(tree, "@tailwindcss/vite")).default;
    const vue = (await load(tree, "@vitejs/plugin-vue")).default;
    const res = await build({ root: tree, configFile: false, logLevel: "silent", plugins: [tailwind(), vue()], resolve: { alias: { "@glass": join(tree, "src") } }, define: { "process.env.NODE_ENV": '"production"' },
        build: { write: false, minify: false, cssCodeSplit: false, lib: { entry: join(tree, entry), formats: ["iife"], name: "fixture" }, rollupOptions: { output: { inlineDynamicImports: true } } } });
    let js = "", css = "";
    for (const o of [res].flat()) for (const f of o.output) f.type === "chunk" ? (js += f.code) : f.fileName.endsWith(".css") && (css += f.source);
    return { js, css };
}
const NAMES = [...new Set([...readFileSync(join(B, ".published-roster"), "utf8").matchAll(/^(?:utility |theme --)((?:text|leading)-(?!shadow|sm$|xs$)\S+)/gm)].map((l) => l[1])), "text-xl", "text-2xl", "text-5xl", "leading-relaxed", "leading-loose", "leading-8"];
const TALL = { "select heights": 2400, "select types": 4200 };
const FIX = { "select types": ["tests/components/select/enlarged-text.fixture.ts", (d) => [d, NAMES]], "slider shapes": ["tests/components/ui/slider/mouse-target.fixture.ts", (d) => [d]], "select heights": ["tests/components/select/enlarged-text.fixture.ts", (d) => [d]], "table in a box": ["tests/components/ui/data-table/key-row.fixture.ts", (d) => ["box", false, d]], "cards in a page": ["tests/components/ui/data-table/key-row.fixture.ts", (d) => ["page", true, d]] };
const ONLY = process.env.PAGES?.split(",");
const PAGES = ["/forms/slider", "/forms/select", "/data/data-table", "/forms", ...Object.keys(FIX)].filter((p) => !ONLY || ONLY.includes(p));
const servers = [], built = {};
let browser;
const rows = [];
try {
    for (const t of [A, B]) { servers.push(await serve(t)); built[t] = {}; for (const [k, [e]] of Object.entries(FIX)) built[t][k] = await fixture(t, e); }
    const url = { [A]: `http://localhost:${servers[0].address().port}`, [B]: `http://localhost:${servers[1].address().port}` };
    browser = await pw[engine].launch();
    const shot = async (tree, page0, scheme, width, touch) => {
        const ctx = await browser.newContext({ colorScheme: scheme, viewport: { width, height: page0.startsWith("/") ? 900 : (TALL[page0] ?? 1700) }, hasTouch: touch, isMobile: touch, reducedMotion: "reduce" });
        try {
            const page = await ctx.newPage();
            page.setDefaultTimeout(20_000);
            if (page0.startsWith("/")) { await page.goto(url[tree] + page0, { waitUntil: "load" }); }
            else {
                await page.setContent(`<!doctype html><html><head><meta name="viewport" content="width=device-width"><style>${built[tree][page0].css}</style></head><body></body></html>`);
                await page.addScriptTag({ content: built[tree][page0].js });
                await page.evaluate((a) => window.fixture.mount(...a), FIX[page0][1](scheme === "dark"));
            }
            await page.evaluate(() => document.fonts.ready);
            await page.waitForTimeout(page0.startsWith("/") ? 1500 : 300);
            return PNG.sync.read(await page.screenshot({ animations: "disabled" }));
        } finally { await ctx.close(); }
    };
    // Distinct colours in A's picture: a blank page has one or two.
    const inks = (a) => { const c = new Set(); for (let i = 0; i < a.data.length; i += 4) c.add((a.data[i] << 16) | (a.data[i + 1] << 8) | a.data[i + 2]); return c.size; };
    const diff = (a, b) => {
        if (a.width !== b.width || a.height !== b.height) return { size: `${a.width}x${a.height} ${b.width}x${b.height}` };
        let n = 0, most = 0, box = [1e9, 1e9, -1, -1];
        for (let i = 0; i < a.data.length; i += 4) {
            const d = Math.max(...[0, 1, 2].map((k) => Math.abs(a.data[i + k] - b.data[i + k])));
            if (d) { n++; most = Math.max(most, d); const x = (i / 4) % a.width, y = Math.floor(i / 4 / a.width); box = [Math.min(box[0], x), Math.min(box[1], y), Math.max(box[2], x), Math.max(box[3], y)]; }
        }
        return n ? { px: n, most, box } : { px: 0 };
    };
    for (const p of PAGES) for (const scheme of ["light", "dark"]) for (const [width, touch] of [[1440, false], [390, false], [390, true]]) {
        const a = await shot(A, p, scheme, width, touch), a2 = await shot(A, p, scheme, width, touch), b = await shot(B, p, scheme, width, touch);
        if (process.env.KEEP) for (const [n, x] of [['a', a], ['b', b]]) writeFileSync(`${process.env.KEEP}-${n}-${scheme}-${width}${touch ? 't' : ''}.png`, PNG.sync.write(x));
        const row = { page: p, scheme, width, touch, size: `${a.width}x${a.height}`, inks: inks(a), noise: diff(a, a2), head: diff(a, b) };
        rows.push(row); console.log(JSON.stringify(row));
    }
} finally {
    await browser?.close();
    for (const s of servers) s.close();
    writeFileSync(out, JSON.stringify(rows, null, 1));
}
const bad = rows.filter((r) => r.head.px !== 0);
console.log(`${rows.length} cells, ${bad.length} differ, ${rows.filter((r) => r.noise.px !== 0).length} noisy`);
