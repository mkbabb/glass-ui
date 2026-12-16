// fold-probe.mjs: what the demo's pager dock does on a hover and a press, read once.
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { existsSync, readFileSync, statSync } from "node:fs";
import { extname, join, normalize } from "node:path";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const { chromium } = require("playwright");
const ROOT = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-3/builds/demo-cure";
const T = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const server = createServer((req, res) => { let p = normalize(join(ROOT, decodeURIComponent(new URL(req.url, "http://x").pathname))); if (!existsSync(p) || statSync(p).isDirectory()) p = join(ROOT, "index.html"); res.writeHead(200, { "content-type": T[extname(p)] ?? "application/octet-stream" }); res.end(readFileSync(p)); });
await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
const origin = `http://127.0.0.1:${server.address().port}`;
let browser;
try {
    browser = await chromium.launch({ headless: true });
    for (const touch of [true]) {
        const ctx = await browser.newContext({ viewport: touch ? { width: 390, height: 844 } : { width: 1440, height: 900 }, hasTouch: touch, reducedMotion: "reduce" });
        try {
            const p = await ctx.newPage();
            await p.goto(origin + "/containers/popover", { waitUntil: "load" });
            await p.waitForTimeout(900);
            const read = () => p.evaluate(() => {
                const d = document.querySelector('[data-testid="bottom-dock-collapsible"]');
                if (!d) return null;
                const f = (c) => { const e = d.querySelector(`.dock-layer--${c}`); if (!e) return null; const cs = getComputedStyle(e); const r = e.getBoundingClientRect(); return { op: cs.opacity, vis: cs.visibility, disp: cs.display, pe: cs.pointerEvents, box: [r.x, r.y, r.width, r.height].map(Math.round) }; };
                const r = d.getBoundingClientRect();
                return { cls: d.className.slice(0, 120), box: [r.x, r.y, r.width, r.height].map(Math.round), full: f("full"), summary: f("summary"), top: (() => { const s = d.querySelector(".dock-layer--summary"); if (!s) return null; const b = s.getBoundingClientRect(); const e = document.elementFromPoint(b.x + b.width / 2, b.y + b.height / 2); return e ? e.tagName + "." + (e.className?.toString?.() ?? "").slice(0, 60) : null; })() };
            });
            console.log(touch ? "390" : "1440", "rest", JSON.stringify(await read()));
            const s = p.locator('[data-testid="bottom-dock-collapsible"] .dock-layer--summary').first();
            const b = await s.boundingBox();
            console.log("coarse", await p.evaluate(() => matchMedia("(pointer: coarse)").matches), "hover", await p.evaluate(() => matchMedia("(hover: hover)").matches));
            await s.click();
            await p.waitForTimeout(800);
            console.log("390 after click", JSON.stringify(await read()));
            await p.mouse.click(4, 4);
            await p.waitForTimeout(800);
            console.log("390 after click outside", JSON.stringify(await read()));
        } finally { await ctx.close(); }
    }
} finally { if (browser) await browser.close(); server.close(); }
