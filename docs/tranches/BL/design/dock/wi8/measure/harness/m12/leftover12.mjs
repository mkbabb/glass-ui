// leftover12.mjs <chromium|webkit> <label=wdist,...> <out.json>: MEASURE-12 part H.3 (RU-281's pointer cell, M18's box).
// On the invitation-form page (m12/build12.sh's wpage) at 390 and 430 px, a fine pointer (the dock opens on hover; six
// pages, 44 px seats, two capsule seats), mounted folded: the pointer opens the dock over its glass, and at rest the
// cell reads the root's box, the plates' boxes and the leftover between them (form (i): the root's edge to the glass's).
// Then, in the leftover's middle at the glass's centre line:
//   hit    what `elementFromPoint` gives there (the page, not the dock);
//   hold   the pointer moved from the glass into the leftover and left there 7.5 s: the dock's root logs its leave and the
//          dock folds after its wait (no hold);
//   press  the dock opened again, the pointer pressed in the leftover: the press is outside the dock, which folds within
//          one second (a press outside), and no seat is chosen.
// Where the root is the glass (the tip, v11.2.2) there is no leftover outside the glass, and the cell prints so.
// One browser per run, a context per cell, closed in finally; WebKit 2287.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { extname, join } from "node:path";
import { createRequire } from "node:module";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const [, , eng, labels, out] = process.argv;
const DIST = Object.fromEntries(labels.split(",").map((kv) => kv.split("=")));
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const res = [];
const b = await pw[eng].launch(eng === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {});
try {
    for (const [label, dist] of Object.entries(DIST)) for (const width of [390, 430]) {
        const c = await b.newContext({ viewport: { width, height: 844 } });
        try {
            await c.route("http://w.test/**", (r) => { const p = new URL(r.request().url()).pathname.replace(/^\//, "") || "index.html"; const f = join(dist, p); return existsSync(f) ? r.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) }) : r.fulfill({ status: 404, body: "" }); });
            const p = await c.newPage();
            await p.goto("http://w.test/?n=6&mount=closed&compact=0&capn=2&cur=3"); await p.mouse.move(2, 2); await sleep(1200);
            const box = () => p.evaluate(() => { const root = document.querySelector(".glass-dock"); const r = root.getBoundingClientRect(); const pl = root.querySelector(":scope > .dock-plate").getBoundingClientRect(); const cp = root.querySelector(".dock-capsule-plate"); const cr = cp ? cp.getBoundingClientRect() : null; const gR = cr && cr.width > 0.5 ? cr.right : pl.right; return { open: root.classList.contains("expanded"), root: [r.left, r.right].map((v) => +v.toFixed(2)), glass: [pl.left, gR].map((v) => +v.toFixed(2)), y: pl.top + pl.height / 2, cur: document.querySelector('.dock-run [aria-current="true"]')?.getAttribute("data-page") }; });
            const openIt = async () => { const f = await box(); await p.mouse.move((f.glass[0] + f.glass[1]) / 2, f.y); await p.waitForFunction(() => document.querySelector(".glass-dock").classList.contains("expanded"), null, { timeout: 5000 }).catch(() => {}); await sleep(900); return box(); };
            const o = await openIt();
            const L = o.glass[0] - o.root[0], R = o.root[1] - o.glass[1];
            const rec = { label, width, eng, open: o.open, root: o.root, glass: o.glass, leftover: [+L.toFixed(2), +R.toFixed(2)] };
            if (!o.open) rec.note = "did not open";
            else if (L < 1) rec.note = "no leftover outside the glass (the root is the glass)";
            else {
                const x = o.root[0] + L / 2;
                rec.hit = await p.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y); const root = document.querySelector(".glass-dock"); return e ? (root.contains(e) ? "dock " + (e.className?.toString().split(" ")[0] || e.tagName) : "page " + e.tagName.toLowerCase() + (e.className ? "." + e.className.toString().split(" ")[0] : "")) : null; }, [x, o.y]);
                await p.evaluate(() => { window.__h12log = []; const root = document.querySelector(".glass-dock"); for (const t of ["mouseenter", "mouseleave", "pointerenter", "pointerleave"]) root.addEventListener(t, () => window.__h12log.push([t, performance.now()])); });
                await p.mouse.move(x, o.y, { steps: 6 });
                const t0 = Date.now(); let foldedAt = null;
                while (Date.now() - t0 < 7500) { if (!(await box()).open) { foldedAt = Date.now() - t0; break; } await sleep(100); }
                rec.hold = { boundary: await p.evaluate(() => window.__h12log.map((e) => e[0])), foldedAfterMs: foldedAt, held: foldedAt === null };
                await p.mouse.move(2, 2); await sleep(500);
                const o2 = await openIt();
                const curBefore = o2.cur;
                await p.mouse.move(x, o2.y); await p.mouse.down(); await p.mouse.up();
                const t1 = Date.now(); let folded2 = null;
                while (Date.now() - t1 < 1500) { if (!(await box()).open) { folded2 = Date.now() - t1; break; } await sleep(50); }
                rec.press = { foldedAfterMs: folded2, chose: (await box()).cur !== curBefore };
                rec.pass = /^page/.test(rec.hit ?? "") && !rec.hold.held && folded2 !== null && !rec.press.chose && Math.abs(L - R) <= 0.5;
            }
            res.push(rec); console.log(JSON.stringify(rec));
        } finally { await c.close(); }
    }
} finally { await b.close(); }
writeFileSync(out, JSON.stringify(res, null, 1));
