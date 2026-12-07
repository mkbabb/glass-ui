// vert.mjs: the vertical cell's expand frames on the cure: T, the two plates' spans, and
// the capsule region's own span and clip.
import { chromium } from "playwright";
import { readFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";
const TREE = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/capsule-fission/trees/c1";
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await chromium.launch({ headless: true });
try {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    try {
        await ctx.route("http://page.local/**", async (route) => {
            const u = new URL(route.request().url());
            let p = u.pathname.replace(/^\/page\//, "");
            if (!p || p.endsWith("/")) p += "index.html";
            const f = join(TREE, "cpage-dist-cure", p);
            if (!existsSync(f)) return route.fulfill({ status: 404, body: "" });
            return route.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) });
        });
        const page = await ctx.newPage();
        await page.goto("http://page.local/page/?cell=" + (process.argv[2] ?? "vert"));
        await page.waitForFunction(() => window.__ready === true);
        await sleep(900);
        const frames = await page.evaluate(
            () =>
                new Promise((done) => {
                    const d = document.querySelector('[data-testid="dock"]');
                    const out = [];
                    const read = () => {
                        const cs = getComputedStyle(d);
                        const p = d.querySelector(":scope > .dock-plate").getBoundingClientRect();
                        const c = d.querySelector(".dock-capsule-plate").getBoundingClientRect();
                        const rg = d.querySelector(".dock-capsule").getBoundingClientRect();
                        const cp = getComputedStyle(d.querySelector(".dock-capsule-plate"));
                        out.push([d.hasAttribute("data-morphing") ? "m" : "-", (+cs.getPropertyValue("--dock-morph-t")).toFixed(3), "rest", cs.getPropertyValue("--dock-cap-rest"), "cross", cs.getPropertyValue("--dock-plate-cross-px"), "rd", cs.getPropertyValue("--radius-dock"), "s", cs.getPropertyValue("--dock-size-scale"), "cpScale", cp.scale, "rootH", d.getBoundingClientRect().height.toFixed(1), "off", d.offsetHeight, `main ${p.top.toFixed(1)}-${p.bottom.toFixed(1)} w${p.width.toFixed(1)}`, `cap ${c.top.toFixed(1)}-${c.bottom.toFixed(1)} w${c.width.toFixed(1)}`, `rg ${rg.top.toFixed(1)}-${rg.bottom.toFixed(1)}`].join(" "));
                    };
                    window.__dock.expand();
                    const t0 = performance.now();
                    const tick = () => { read(); if (performance.now() - t0 < 900) requestAnimationFrame(tick); else done(out); };
                    requestAnimationFrame(tick);
                }),
        );
        console.log(frames.slice(0, 6).join("\n"));
    } finally {
        await ctx.close();
    }
} finally {
    await browser.close();
}
