// runmark13.mjs <chromium|webkit> <dist> <label> <log.json>: MEASURE-13 part H.2, RU-325 as amended M15: `runmark-fold`
// on the invitation-form page (m12/wpage, served from <dist> by a route, owner12w's form): mounted folded
// (`n=6&mount=closed&compact=0&cur=3`), opened by a hover, by a press on the face and by keyboard (Tab into the dock),
// and once folded by a press outside, the current page moved to 5 while folded (`window.__setCur`), and opened again by
// a hover; at 390 and 1440, light. Read after the open's settle (1,100 and 2,500 ms): whether `.dock-run-mark` is drawn,
// and its box against the current seat's plate (the box its own fill paints: the content box where its background is clipped to it, as a tab's is; each edge within 0.5 px is the witness). <label> names the build (the tip, or
// v11.2.2's `.m11-1122` for the hypothesis that 11.2.2 drew the mark after a folded mount). One browser, a context per
// take, closed in finally.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { extname, join } from "node:path";
import { createRequire } from "node:module";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const [eng, dist, label, logFile] = process.argv.slice(2);
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".woff2": "font/woff2" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const out = { eng, dist, label, takes: [] };
const b = await pw[eng].launch(eng === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {});
const READ = () => { const R = window.__root; const run = R.querySelector(".dock-run"); const mark = R.querySelector(".dock-run-mark"); const cur = R.querySelector(".dock-run [aria-current]:not([aria-current=false])"); const box = (e) => { if (!e) return null; const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom].map((v) => +v.toFixed(2)); }; const plate = (e) => { if (!e) return null; const r = e.getBoundingClientRect(), cs = getComputedStyle(e), n = (k) => parseFloat(cs[k]) || 0, inC = cs.backgroundClip === "content-box", inP = inC || cs.backgroundClip === "padding-box"; return [r.left + (inP ? n("borderLeftWidth") : 0) + (inC ? n("paddingLeft") : 0), r.top + (inP ? n("borderTopWidth") : 0) + (inC ? n("paddingTop") : 0), r.right - (inP ? n("borderRightWidth") : 0) - (inC ? n("paddingRight") : 0), r.bottom - (inP ? n("borderBottomWidth") : 0) - (inC ? n("paddingBottom") : 0)].map((v) => +v.toFixed(2)); }; const d = R.querySelector(".glass-dock"); const mb = box(mark), cb = plate(cur); return { open: d.classList.contains("expanded"), mark: !!mark, markBox: mb, markOp: mark ? +getComputedStyle(mark).opacity : null, cur: cur?.textContent?.trim().slice(0, 16) ?? null, curBox: cb, off: mb && cb ? +Math.max(...mb.map((v, i) => Math.abs(v - cb[i]))).toFixed(2) : null, marked: run?.hasAttribute("data-marked") ?? null }; };
try {
    for (const w of [390, 1440]) for (const way of ["hover", "press", "keyboard", "moved"]) {
        const c = await b.newContext({ viewport: { width: w, height: 844 } });
        await c.route("http://w.test/**", (r) => { const p = new URL(r.request().url()).pathname.replace(/^\//, "") || "index.html"; const f = join(dist, p); if (!existsSync(f)) return r.fulfill({ status: 404, body: "" }); return r.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) }); });
        try {
            const p = await c.newPage();
            await p.goto("http://w.test/?n=6&mount=closed&compact=0&cur=3");
            await p.waitForFunction(() => !!window.__root?.querySelector(".glass-dock"), null, { timeout: 15000 });
            await p.mouse.move(2, 2); await sleep(1200);
            const face = await p.evaluate(() => { const r = window.__root.querySelector(".glass-dock").getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
            const hoverOpen = async () => { await p.mouse.move(face.x - 30, face.y - 60); await p.mouse.move(face.x, face.y, { steps: 4 }); };
            if (way === "hover" || way === "moved") await hoverOpen();
            if (way === "press") await p.mouse.click(face.x, face.y);
            if (way === "keyboard") { for (let i = 0; i < 12; i++) { await p.keyboard.press("Tab"); if (await p.evaluate(() => { let a = document.activeElement; while (a?.shadowRoot?.activeElement) a = a.shadowRoot.activeElement; return !!a?.closest?.(".glass-dock"); })) break; } }
            const take = { w, way, reads: [] };
            if (way === "moved") {
                await sleep(1500); take.reads.push({ at: "first open", ...(await p.evaluate(READ)) });
                await p.mouse.click(4, 4); await sleep(1500);
                take.foldedBeforeMove = !(await p.evaluate(() => window.__root.querySelector(".glass-dock").classList.contains("expanded")));
                take.setCur = await p.evaluate(() => (typeof window.__setCur === "function" ? (window.__setCur(5), true) : false));
                await sleep(400); await hoverOpen();
            }
            await sleep(1100); take.reads.push({ at: "+1100", ...(await p.evaluate(READ)) });
            await sleep(1400); take.reads.push({ at: "+2500", ...(await p.evaluate(READ)) });
            out.takes.push(take);
            const last = take.reads.at(-1);
            console.log(`${label} ${eng} ${w} ${way}: open ${last.open}, mark ${last.mark ? `drawn (opacity ${last.markOp}, ${last.off} px off ${last.cur})` : `none (current ${last.cur})`}${way === "moved" ? `; folded before the move ${take.foldedBeforeMove}, moved ${take.setCur}` : ""}`);
        } finally { await c.close(); }
    }
} finally { await b.close(); writeFileSync(logFile, JSON.stringify(out, null, 1)); }
