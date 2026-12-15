// second12.mjs <chromium|webkit> <label=wdist,...> <out.json>: MEASURE-12 part H.2/H.3 (RU-297, RU-222). The cell that logs
// each frame's writes of the run's offset by their source: an init script wraps the run's scrollLeft setter and files
// each write under the function that made it (the second writer of m12/plant12.py's ru297-second, `__h12SecondWriter`,
// or the carrier), per animation frame. Twelve pages at 390, fine; the page moves the current page from 1 to 12 and the
// run glides. RED where a frame holds writes from two sources. One browser, a context per label, closed in finally.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { extname, join } from "node:path";
import { createRequire } from "node:module";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const [, , eng, labels, outFile] = process.argv;
const DIST = Object.fromEntries(labels.split(",").map((kv) => kv.split("=")));
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const out = [];
const b = await pw[eng].launch(eng === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {});
try {
    for (const [label, dist] of Object.entries(DIST)) {
        const c = await b.newContext({ viewport: { width: 390, height: 844 } });
        try {
            await c.addInitScript(() => {
                window.__w = []; window.__frame = 0;
                const tick = () => { window.__frame++; requestAnimationFrame(tick); }; requestAnimationFrame(tick);
                const d = Object.getOwnPropertyDescriptor(Element.prototype, "scrollLeft");
                Object.defineProperty(Element.prototype, "scrollLeft", { configurable: true, get() { return d.get.call(this); }, set(v) { if (this.classList?.contains("dock-run")) window.__w.push({ f: window.__frame, src: /__h12SecondWriter/.test(new Error().stack ?? "") ? "second" : "carrier" }); d.set.call(this, v); } });
            });
            await c.route("http://w.test/**", (r) => { const p = new URL(r.request().url()).pathname.replace(/^\//, "") || "index.html"; const f = join(dist, p); return existsSync(f) ? r.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) }) : r.fulfill({ status: 404, body: "" }); });
            const p = await c.newPage();
            await p.goto("http://w.test/?n=12&mount=open&compact=0&cur=1");
            await p.waitForFunction(() => !!window.__root?.querySelector(".glass-dock"), null, { timeout: 15000 });
            await p.evaluate(() => window.__dock?.keepOpen()); await sleep(1200);
            await p.evaluate(() => { window.__w = []; window.__setCur(12); }); await sleep(1500);
            const w = await p.evaluate(() => window.__w);
            const per = {}; for (const x of w) (per[x.f] ??= new Set()).add(x.src);
            const both = Object.values(per).filter((s) => s.size > 1).length;
            // the bundle renames the second writer's function, so a frame with two or more writes of the offset is read too
            const counts = {}; for (const x of w) counts[x.f] = (counts[x.f] ?? 0) + 1;
            const multi = Object.values(counts).filter((n) => n > 1).length;
            out.push({ label, eng, writes: w.length, frames: Object.keys(per).length, framesWithTwoWriters: both, framesWithTwoWrites: multi, second: w.filter((x) => x.src === "second").length });
            console.log(`${eng} ${label} second: ${w.length} offset writes over ${Object.keys(per).length} frames, ${w.filter((x) => x.src === "second").length} by the second writer; frames with two writers by name ${both}, frames with two or more writes ${multi} -> ${both || multi ? "RED" : "one writer"}`);
        } finally { await c.close(); }
    }
} finally { await b.close(); }
writeFileSync(outFile, JSON.stringify(out, null, 1));
