// q31strip11.mjs <chromium|webkit> <label=dist-dir,...> <out-dir>: MEASURE-11 part H6, the frames for question 31's strips
// (RU-224 as amended) and question 33's pair (ORCH-LINES-10 item 13), shot by the measure seat on the merged build
// (`build=`) beside v11.2.2's (`v1122=`); this seat builds the tool. On the invitation-form page (m11/wpage, coarse
// pointer, glass's 44 px seats, `compact=0`), each frame a page screenshot clipped to the dock and its capsule with 12 px
// around (no window capture):
//   q31  at 360, 390 and 430 and 440, light and dark, open, page 1, page 3 and the last page current: (a) the build,
//        44 px seats; (b) the build, 48 px seats (`seat=48`); (c) v11.2.2's published form. Each frame's label gives the
//        whole pages that show, the plate beside the end pages and the slivers the port cuts.
//   q33  at 390, light and dark, folded, page 3 current: (A) Home in #persistent, as built; (B) `home=out`, the current
//        page alone.
// Writes <out>/<set>.<label>.<engine>.<k>.png and <out>/q31.<engine>.json (one record per frame: file, label, scheme,
// posture). One browser per run, a context per cell, closed in a finally; WebKit is 2287.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { extname, join } from "node:path";
import { chromium, webkit } from "playwright";
const [, , engineName, labels, out] = process.argv;
const DIST = Object.fromEntries(labels.split(",").map((kv) => kv.split("=")));
const engine = engineName === "webkit" ? webkit : chromium;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
mkdirSync(out, { recursive: true });
const recs = [];
let k = 0;
async function frame(b, label, dist, { w, scheme, q, set, text }) {
    const c = await b.newContext({ viewport: { width: w, height: 844 }, deviceScaleFactor: 2, colorScheme: scheme, hasTouch: true, ...(engineName === "chromium" ? { isMobile: true } : {}) });
    try {
        await c.route("http://w.test/**", (route) => { const path = new URL(route.request().url()).pathname.replace(/^\//, "") || "index.html"; const file = join(dist, path); if (!existsSync(file)) return route.fulfill({ status: 404, body: "" }); return route.fulfill({ status: 200, contentType: TYPES[extname(file)] ?? "application/octet-stream", body: readFileSync(file) }); });
        const p = await c.newPage();
        await p.goto(`http://w.test/index.html?${q}${scheme === "dark" ? "&scheme=dark" : ""}`);
        await p.waitForFunction(() => window.__ready === true, null, { timeout: 15000 });
        if (/mount=open/.test(q)) await p.evaluate(() => window.__dock?.keepOpen());
        await sleep(1400);
        const g = await p.evaluate(() => {
            const d = window.__root.querySelector(".glass-dock"); const run = d.querySelector(".dock-run");
            const boxes = [d, ...d.querySelectorAll(".dock-plate")].map((e) => e.getBoundingClientRect()).filter((r) => r.width > 1);
            const l = Math.min(...boxes.map((r) => r.left)), t = Math.min(...boxes.map((r) => r.top)), r = Math.max(...boxes.map((x) => x.right)), bt = Math.max(...boxes.map((x) => x.bottom));
            let whole = 0, cut = []; if (run && d.classList.contains("expanded")) { const port = run.getBoundingClientRect(); for (const s of [...run.children].filter((e) => !e.classList.contains("dock-run-mark"))) { const b = s.getBoundingClientRect(); const sh = Math.max(0, Math.min(b.right, port.right) - Math.max(b.left, port.left)); if (sh >= b.width - 0.5) whole++; else if (sh > 0.5) cut.push(+sh.toFixed(1)); } }
            return { clip: { x: Math.max(0, l - 12), y: Math.max(0, t - 12), width: Math.min(innerWidth, r + 12) - Math.max(0, l - 12), height: bt - t + 24 }, whole, cut, posture: d.classList.contains("collapsed") ? "folded" : "open" };
        });
        const file = join(out, `${set}.${label}.${engineName}.${k++}.png`);
        await p.screenshot({ path: file, clip: g.clip });
        recs.push({ set, label, file, scheme, posture: g.posture, w, q, whole: g.whole, cut: g.cut, text: `${text}; ${g.posture === "open" ? `${g.whole} whole page${g.whole === 1 ? "" : "s"}${g.cut.length ? `, slivers of ${g.cut.join(" and ")} px` : ""}` : "folded"}; ${scheme}` });
    } finally { await c.close(); }
}
const b = await engine.launch(engineName === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {});
try {
    for (const [label, dist] of Object.entries(DIST)) {
        const forms = label === "v1122" ? [["c", "", "11.2.2 as published"]] : [["a", "", "44 px pages"], ["b", "&seat=48", "48 px pages"]];
        for (const [form, extra, name] of forms) for (const w of [360, 390, 430, 440]) for (const scheme of ["light", "dark"]) for (const cur of [1, 3, 6])
            await frame(b, label, dist, { w, scheme, set: "q31", q: `n=6&mount=open&compact=0&cur=${cur}${extra}`, text: `(${form}) ${name} at ${w} px, page ${cur} current` });
        if (label !== "v1122") for (const [opt, extra, name] of [["A", "", "Home kept in the folded dock (as built)"], ["B", "&home=out", "the current page alone"]]) for (const scheme of ["light", "dark"])
            await frame(b, label, dist, { w: 390, scheme, set: "q33", q: `n=6&mount=closed&compact=0&cur=3${extra}`, text: `(${opt}) ${name}, at 390 px, page 3 current` });
        writeFileSync(join(out, `q31.${engineName}.json`), JSON.stringify(recs, null, 1));
    }
} finally { await b.close(); }
writeFileSync(join(out, `q31.${engineName}.json`), JSON.stringify(recs, null, 1));
console.log(`q31strip11: ${recs.length} frames`);
