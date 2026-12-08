// critic-overlay-probe.mjs <engine> <out.json>
// The blur note's claim, read: with both floating radii zeroed, does data-surface="opaque"
// on a menu's, popover's, tooltip's and select's content lay a solid ground and drop the blur?
// One browser, a context per cell, each closed in a finally.
import { readFileSync, writeFileSync, existsSync, statSync } from "node:fs";
import { resolve, extname } from "node:path";
import { createRequire } from "node:module";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");

const [engine, out] = process.argv.slice(2);
const ROOT = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/t17-1130/trees/critic/t17c-out";
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2" };
const HOST = "http://overlay.local";
const results = { engine, at: new Date().toISOString(), cells: {} };

const browser = await pw[engine].launch({ headless: true });
try {
    for (const theme of ["light", "dark"]) {
        for (const opaque of [false, true]) {
            const key = `${theme}·${opaque ? "opaque" : "plain"}`;
            const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: theme });
            try {
                await ctx.route(HOST + "/**", (route) => {
                    const url = new URL(route.request().url());
                    let p = resolve(ROOT, "." + decodeURIComponent(url.pathname));
                    if (!existsSync(p) || statSync(p).isDirectory()) p = resolve(ROOT, "index.html");
                    route.fulfill({ status: 200, body: readFileSync(p), headers: { "content-type": TYPES[extname(p)] ?? "application/octet-stream" } });
                });
                const page = await ctx.newPage();
                const errors = [];
                page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
                await page.goto(`${HOST}/?theme=${theme}&opaque=${opaque ? 1 : 0}&which=${process.env.WHICH ?? "all"}`, { waitUntil: "load" });
                await page.waitForTimeout(1200);
                results.cells[key] = await page.evaluate(() => {
                    const alpha = (c) => {
                        const m = c.match(/rgba?\(([^)]+)\)/);
                        if (m) { const p = m[1].split(/[ ,/]+/).filter(Boolean); return p.length > 3 ? Number(p[3]) : 1; }
                        const s = c.match(/\/\s*([\d.]+%?)\s*\)/);
                        return s ? (s[1].endsWith("%") ? Number(s[1].slice(0, -1)) / 100 : Number(s[1])) : (c === "transparent" ? 0 : 1);
                    };
                    const read = (el) => {
                        const cs = getComputedStyle(el);
                        return { bg: cs.backgroundColor.slice(0, 60), bgAlpha: alpha(cs.backgroundColor), backdrop: cs.backdropFilter || cs.webkitBackdropFilter, surface: el.getAttribute("data-surface") };
                    };
                    const out = {};
                    for (const id of ["p-menu", "p-popover", "p-tooltip", "p-select"]) {
                        const alt = { "p-popover": "[id^=reka-popover-content]", "p-select": "[id^=reka-select-content]" }[id];
                        const el = document.getElementById(id) ?? (alt ? document.querySelector(alt) : null);
                        if (!el) { out[id] = null; continue; }
                        // The plate may be the element or an inner box; read the element and its painted descendants.
                        const painted = [el, ...el.querySelectorAll("*")].map((n) => ({ n, r: read(n) })).filter((x) => x.r.bgAlpha > 0 || (x.r.backdrop && x.r.backdrop !== "none"));
                        out[id] = { self: read(el), painted: painted.slice(0, 3).map((x) => ({ tag: x.n.tagName, cls: String(x.n.className).slice(0, 60), ...x.r })) };
                    }
                    return out;
                });
                if (errors.length) results.cells[key].errors = errors;
            } catch (e) {
                results.cells[key] = { failed: String(e).slice(0, 300) };
            } finally {
                await ctx.close();
            }
        }
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(results, null, 1));
console.log("wrote", out);
