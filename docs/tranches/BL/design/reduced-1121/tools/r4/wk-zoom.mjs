// r4/wk-zoom.mjs <engine> <out.json> <tree>: the zoom cell's page (vt mount, slim-dist-r4) under Reduce Motion, with one
// of the reduced block's rules taken out through the CSSOM before the zoom, to find the rule a page crash needs. Each
// variant a fresh context: the zoom, 1.5 s, the way back, 1.5 s; whether and where the page crashed. One browser;
// each page, context and the browser closed in finally.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";
const HERE = dirname(fileURLToPath(import.meta.url));
const [engine = "webkit", out, tree = "crit3-cure", motion = "reduce", reader = "none", only = ""] = process.argv.slice(2);
/* reader: none, anims (each frame, every view-transition animation's timing, as the lane probe reads them), sample
   (each frame, the page's own sampler on the window's opacity), or both. */
const pw = createRequire("/Users/mkbabb/Programming/glass-ui/package.json")("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// A crashed page's close can hang in WebKit, so every close is bounded.
const bounded = (p) => Promise.race([p.catch(() => {}), sleep(3000)]);
const V = {
    "as built": "false",
    "without the pair's blend": "st.includes(':not(:only-child)')",
    "without the pictures' fade": "/data-glass-view-transition\\]::view-transition-(old|new)\\(\\*\\)$/.test(st.trim())",
    "without the root's fade": "st.includes('data-glass-view-transition]::view-transition-') && st.includes('(root)')",
    "without the floor": "st.includes('html:not([data-glass-view-transition])')",
    // The pictures' fade with no condition, in place of the two keyed to the mark (the floor still zeroes it for a
    // transition glass did not mark).
    "the pictures' fade unconditioned": "/data-glass-view-transition\\]::view-transition-(old|new)\\(\\*\\)$/.test(st.trim()) && 'swap'",
};
const browser = await pw[engine].launch({ headless: true });
const res = { engine, version: browser.version(), tree, motion, reader, variants: {} };
try {
    for (const [name, pred] of Object.entries(V)) {
        if (only && name !== only) continue;
        const ctx = await browser.newContext({ viewport: { width: 1000, height: 700 }, reducedMotion: motion });
        const r = { crashedAt: null, removed: 0 };
        try {
            await ctx.route(`http://${tree}.test/**`, (rt) => {
                let p = new URL(rt.request().url()).pathname.replace(/^\/slim\/?/, "");
                if (!p || p.endsWith("/")) p += "index.html";
                const f = join(HERE, "../../trees", tree, "slim-dist-r4", p);
                if (!existsSync(f)) return rt.fulfill({ status: 404, body: "" });
                return rt.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": TYPES[extname(f)] ?? "application/octet-stream" } });
            });
            const page = await ctx.newPage();
            let step = "load";
            page.on("crash", () => (r.crashedAt ??= step));
            try {
                await page.goto(`http://${tree}.test/slim/?c=vt`, { timeout: 15000 });
                await page.waitForFunction(() => window.__ready === true, null, { timeout: 20000 });
                r.removed = await Promise.race([page.evaluate((pred) => {
                    const test = new Function("st", `return ${pred};`);
                    let n = 0;
                    const walk = (list) => {
                        for (let i = list.cssRules.length - 1; i >= 0; i--) {
                            const rule = list.cssRules[i];
                            if (rule.cssRules) walk(rule);
                            const hit = rule.selectorText && test(rule.selectorText);
                            if (!hit) continue;
                            const swap = hit === "swap" ? rule.cssText.replace("html[data-glass-view-transition]", "") : null;
                            list.deleteRule(i);
                            if (swap) list.insertRule(swap, i);
                            n++;
                        }
                    };
                    for (const s of document.styleSheets) walk(s);
                    return n;
                }, pred), sleep(3000)]);
                for (const s of ["zoom", "back"]) {
                    step = s;
                    if (reader === "anims" || reader === "both")
                        void page.evaluate(() => new Promise((resolve) => {
                            const t0 = performance.now();
                            const tick = (now) => {
                                for (const a of document.getAnimations()) {
                                    const e = a.effect; const p = e && e.pseudoElement;
                                    if (!p || !p.startsWith("::view-transition")) continue;
                                    e.getTiming(); e.getComputedTiming();
                                }
                                if (now - t0 < 1100) requestAnimationFrame(tick); else resolve();
                            };
                            requestAnimationFrame(tick);
                        })).catch(() => {});
                    if (reader === "sample" || reader === "both")
                        void page.evaluate(() => window.__sample([{ key: "win", sel: "[data-route-window]", props: ["opacity"] }], 1100)).catch(() => {});
                    await sleep(40);
                    await Promise.race([page.evaluate((s) => window.__m[s](), s), sleep(3000)]).catch(() => {});
                    await sleep(1500);
                    if (r.crashedAt) break;
                }
                if (!r.crashedAt) r.after = await Promise.race([page.evaluate(() => document.querySelector("[data-card]") ? "list" : "detail").catch((e) => String(e).slice(0, 80)), sleep(3000)]);
            } finally {
                await bounded(page.close());
            }
        } finally {
            await bounded(ctx.close());
        }
        res.variants[name] = r;
        console.log(name, JSON.stringify(r));
    }
} finally {
    writeFileSync(out, JSON.stringify(res, null, 1));
    await bounded(browser.close());
    process.exit(0);
}
