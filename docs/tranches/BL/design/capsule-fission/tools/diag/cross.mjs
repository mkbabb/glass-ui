// cross.mjs: the vertical cell's cross extent (width) folded at rest and on the first
// frames of an expand, for the capsule dock and its twin, on rc.5 and the cure.
import { chromium } from "playwright";
import { readFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";
const TREE = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/capsule-fission/trees/c1";
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await chromium.launch({ headless: true });
try {
    for (const tree of ["base", "cure"]) {
        const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
        try {
            await ctx.route("http://page.local/**", async (route) => {
                const u = new URL(route.request().url());
                let p = u.pathname.replace(/^\/page\//, "");
                if (!p || p.endsWith("/")) p += "index.html";
                const f = join(TREE, `cpage-dist-${tree}`, p);
                if (!existsSync(f)) return route.fulfill({ status: 404, body: "" });
                return route.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) });
            });
            const page = await ctx.newPage();
            await page.goto("http://page.local/page/?cell=vert");
            await page.waitForFunction(() => window.__ready === true);
            await sleep(900);
            // The twin first: Enter on its folded face, its width per frame.
            const twin = await page.evaluate(
                () =>
                    new Promise((done) => {
                        const d = document.querySelector('[data-testid="twin"]');
                        const rows = [];
                        d.querySelector(".dock-layer--summary").focus();
                        const tick = () => {
                            const b = d.getBoundingClientRect();
                            rows.push(`${d.hasAttribute("data-morphing") ? "m" : d.classList.contains("expanded") ? "e" : "c"}${b.width.toFixed(1)}`);
                            if (rows.length < 14) requestAnimationFrame(tick);
                            else done(rows.join(" "));
                        };
                        requestAnimationFrame(tick);
                    }),
            );
            console.log(tree + " twin after focus: " + twin);
            await page.evaluate(() => document.querySelector('[data-testid="before"]').focus());
            await sleep(900);
            const out = await page.evaluate(
                () =>
                    new Promise((done) => {
                        const d = document.querySelector('[data-testid="dock"]');
                        const tw = document.querySelector('[data-testid="twin"]');
                        const w = (el) => {
                            const b = el.getBoundingClientRect();
                            return `${b.width.toFixed(1)}x${b.height.toFixed(1)}`;
                        };
                        const rows = [`rest dock ${w(d)} plate ${w(d.querySelector(":scope > .dock-plate"))} twin ${w(tw)}`];
                        window.__dock.expand();
                        let n = 0;
                        const tick = () => {
                            rows.push(`${d.hasAttribute("data-morphing") ? "m" : "-"} dock ${w(d)} plate ${w(d.querySelector(":scope > .dock-plate"))}`);
                            if (++n < 6) requestAnimationFrame(tick);
                            else done(rows);
                        };
                        requestAnimationFrame(tick);
                    }),
            );
            console.log(tree + "\n  " + out.join("\n  "));
        } finally {
            await ctx.close();
        }
    }
} finally {
    await browser.close();
}
