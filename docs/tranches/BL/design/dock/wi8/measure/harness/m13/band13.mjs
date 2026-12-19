// band13.mjs <chromium|webkit> <dist> <label> <log.json>: MEASURE-13 part H.3 and H.1, RU-352 as amended R8, C5 and
// M16: the cast of a capsule dock on the invitation-form page (m12/wpage from <dist>, served by a route), open at rest,
// page 1 current, two capsule seats; 320, 360, 390, 430 and 440 under a coarse pointer, and 1440 fine (where nothing
// sheds: the neck), light and dark, with and without a host cast (`box-shadow` on `.glass-dock`, the invitation's
// form, set unlayered). Read per frame:
//   casts    the outer layers of the computed box-shadow on the root, the dock's plate and the capsule's plate (a layer
//            not inset, not transparent): the count RU-357 and the band gate read across the three (one per plate, the
//            root none);
//   band     along the dock's middle row, at each end, from the glass's outer edge outward to the root's edge plus 16
//            px: each pixel against the page's own pixel in the same column 40 px above the root (no cast reaches it);
//            the clause: every pixel beyond the cast's reach of the glass (its 12 px blur and 2 px) within 1.02:1;
//   neck     at 1440, the median colour of the gap between the two plates on the middle row (printed per build; the
//            label compares it with the tip's, the pair cast 11.3.0 and 11.3.1 ship, the dock unchanged in 11.3.1).
// BAND_Q (env) appends to the page's query: `&shadow=1` mounts the dock in Home Assistant's open shadow root (RU-357's
// shadow-root host composition, the resumed seat).
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { extname, join } from "node:path";
import { createRequire } from "node:module";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const [eng, dist, label, logFile] = process.argv.slice(2);
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".woff2": "font/woff2" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const HOST = ".glass-dock { box-shadow: 0 6px 18px rgba(0, 0, 0, 0.18); }";
const out = { eng, dist, label, cells: [] };
const READ = async ({ b64 }) => {
    const bm = await createImageBitmap(new Blob([Uint8Array.from(atob(b64), (c) => c.charCodeAt(0))], { type: "image/png" }));
    const cv = new OffscreenCanvas(bm.width, bm.height); const g = cv.getContext("2d", { willReadFrequently: true }); g.drawImage(bm, 0, 0);
    const img = g.getImageData(0, 0, bm.width, bm.height); const sx = bm.width / innerWidth;
    const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
    const L = (q) => 0.2126 * lin(q[0]) + 0.7152 * lin(q[1]) + 0.0722 * lin(q[2]);
    const CR = (u, v) => { const x = L(u), y = L(v); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
    const px = (x, y) => { x = Math.max(0, Math.min(img.width - 1, Math.floor(x * sx))); y = Math.max(0, Math.min(img.height - 1, Math.floor(y * sx))); const i = (y * img.width + x) * 4; return [img.data[i], img.data[i + 1], img.data[i + 2]]; };
    const R = window.__root; const d = R.querySelector(".glass-dock"); const plate = d.querySelector(":scope > .dock-plate"); const cap = d.querySelector(".dock-capsule-plate");
    const outer = (el) => { if (!el) return null; const s = getComputedStyle(el).boxShadow; if (!s || s === "none") return 0; const layers = s.split(/,(?![^()]*\))/).map((x) => x.trim()); return layers.filter((l) => !/\binset\b/.test(l) && !/rgba\([^)]*,\s*0\)|transparent|\/ 0\)/.test(l) && !/^0px 0px 0px 0px/.test(l.replace(/^(rgba?\([^)]*\)|color\([^)]*\)|oklab\([^)]*\)|#[0-9a-f]+)\s*/i, ""))).length; };
    const rb = d.getBoundingClientRect(); const rects = [plate, cap].filter((e) => e && getComputedStyle(e).visibility !== "hidden" && +getComputedStyle(e).opacity > 0.01).map((e) => e.getBoundingClientRect());
    const gL = Math.min(...rects.map((r) => r.left)), gR = Math.max(...rects.map((r) => r.right)); const ym = rb.top + rb.height / 2, ya = Math.max(2, rb.top - 40);
    const reach = 14;
    const side = (from, to, dir) => { let worst = 1, at = null; for (let x = from; dir > 0 ? x <= to : x >= to; x += dir * (1 / sx)) { const c = CR(px(x, ym), px(x, ya)); if (c > worst) { worst = c; at = +(x - from).toFixed(1); } } return { worst: +worst.toFixed(3), at }; };
    const left = side(gL - reach, Math.max(0, rb.left - 16), -1), right = side(gR + reach, Math.min(innerWidth - 1, rb.right + 16), 1);
    let neck = null;
    if (plate && cap && rects.length === 2) { const pr = plate.getBoundingClientRect(), cr = cap.getBoundingClientRect(); const a = Math.min(pr.right, cr.right), b = Math.max(pr.left, cr.left); const x0 = pr.right < cr.left ? pr.right : cr.right, x1 = pr.right < cr.left ? cr.left : pr.left; if (x1 - x0 > 0.5) { const pts = []; for (let x = x0 + 0.5; x < x1 - 0.25; x += 1 / sx) pts.push(px(x, ym)); const med = [0, 1, 2].map((i) => pts.map((q) => q[i]).sort((u, v) => u - v)[pts.length >> 1]); neck = { gap: +(x1 - x0).toFixed(2), med }; } void a; void b; }
    return { root: [rb.left, rb.right].map((v) => +v.toFixed(2)), glass: [+gL.toFixed(2), +gR.toFixed(2)], leftover: [+(gL - rb.left).toFixed(2), +(rb.right - gR).toFixed(2)], casts: { root: outer(d), plate: outer(plate), capsule: outer(cap) }, left, right, neck };
};
const b = await pw[eng].launch(eng === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {});
try {
    for (const [w, coarse] of [[320, true], [360, true], [390, true], [430, true], [440, true], [1440, false]]) for (const scheme of ["light", "dark"]) for (const host of [false, true]) {
        const c = await b.newContext({ viewport: { width: w, height: 844 }, deviceScaleFactor: 2, colorScheme: scheme, ...(coarse ? { hasTouch: true, ...(eng === "chromium" ? { isMobile: true } : {}) } : {}) });
        if (host) await c.addInitScript((css) => addEventListener("DOMContentLoaded", () => { const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st); }), HOST);
        await c.route("http://w.test/**", (r) => { const p = new URL(r.request().url()).pathname.replace(/^\//, "") || "index.html"; const f = join(dist, p); if (!existsSync(f)) return r.fulfill({ status: 404, body: "" }); return r.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) }); });
        try {
            const p = await c.newPage();
            await p.goto(`http://w.test/?n=6&mount=open&compact=0&cur=1${scheme === "dark" ? "&scheme=dark" : ""}${process.env.BAND_Q ?? ""}`);
            await p.waitForFunction(() => !!window.__root?.querySelector(".glass-dock"), null, { timeout: 15000 });
            if (scheme === "dark") await p.evaluate(() => document.documentElement.classList.add("dark"));
            await sleep(1800);
            const r = await p.evaluate(READ, { b64: (await p.screenshot({ type: "png" })).toString("base64") });
            const cell = { w, scheme, host, ...r }; out.cells.push(cell);
            const band = Math.max(r.left.worst, r.right.worst);
            console.log(`${label} ${eng} ${w} ${scheme}${host ? " host-cast" : ""}: casts root ${r.casts.root} plate ${r.casts.plate} capsule ${r.casts.capsule}; leftover ${r.leftover.join("/")}; beyond the reach ${band} (${band <= 1.02 ? "within 1.02" : "OVER 1.02"})${r.neck ? `; neck ${r.neck.gap} px, median ${r.neck.med}` : ""}`);
        } finally { await c.close(); }
    }
} finally { await b.close(); writeFileSync(logFile, JSON.stringify(out, null, 1)); }
