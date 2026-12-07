// trace.mjs <out.json> [cell] [runs]: Chromium devtools.timeline trace of a dock's mount on the
// stack's page and the cure's; counts Layout and UpdateLayoutTree events, and those a script
// forced (a JS stack in beginData), each forced one named by its top frame. One browser; a
// context per run, closed in a finally.
import { chromium } from "playwright";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";
const [out, cell = "layers3", runsArg = "3"] = process.argv.slice(2);
const TREE = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112/trees/c1";
const DISTS = { stack: join(TREE, "cpage-dist-stack"), cure: join(TREE, "cpage-dist") };
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const browser = await chromium.launch({ headless: true });
const res = { version: browser.version(), cell, trees: {} };
try {
    for (const tree of ["stack", "cure"]) {
        res.trees[tree] = [];
        for (let i = 0; i < +runsArg; i++) {
            const ctx = await browser.newContext({ viewport: { width: 1000, height: 800 } });
            try {
                await ctx.route("http://page.local/**", async (route) => {
                    const u = new URL(route.request().url());
                    if (u.pathname === "/late.ttf") {
                        await new Promise((r) => setTimeout(r, 600));
                        return route.fulfill({ status: 200, contentType: "font/ttf", body: readFileSync("/System/Library/Fonts/Supplemental/Courier New.ttf") });
                    }
                    let p = u.pathname.replace(/^\/page\//, "");
                    if (!p || p.endsWith("/")) p += "index.html";
                    const f = join(DISTS[tree], p);
                    if (!existsSync(f)) return route.fulfill({ status: 404, body: "" });
                    return route.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) });
                });
                const page = await ctx.newPage();
                await browser.startTracing(page, { categories: ["devtools.timeline", "disabled-by-default-devtools.timeline.stack"] });
                await page.goto(`http://page.local/page/?cell=${cell}`);
                await page.waitForFunction(() => window.__ready === true);
                await page.waitForTimeout(1500);
                const buf = await browser.stopTracing();
                const ev = JSON.parse(buf.toString()).traceEvents;
                const forced = [];
                let layouts = 0, styles = 0;
                for (const e of ev) {
                    if (e.name !== "Layout" && e.name !== "UpdateLayoutTree") continue;
                    if (e.ph !== "X" && e.ph !== "B") continue;
                    if (e.name === "Layout") layouts++; else styles++;
                    const st = e.args?.beginData?.stackTrace ?? e.args?.data?.stackTrace;
                    if (st?.length) forced.push(`${e.name} ${(e.dur / 1000).toFixed(2)}ms ${st[0].functionName || "(anon)"}`);
                }
                res.trees[tree].push({ layouts, styles, forced });
            } finally { await ctx.close(); }
        }
    }
} finally { await browser.close(); }
writeFileSync(out, JSON.stringify(res, null, 2));
for (const [t, runs] of Object.entries(res.trees)) for (const r of runs) console.log(t, "layouts", r.layouts, "styles", r.styles, "forced", r.forced.length, JSON.stringify(r.forced));
