// fivey13.mjs <port> <log.json> [--engine chromium|webkit] [--takes 3] [--cstep N] [--cells page@ground,...]: MEASURE-13
// part H.1, RU-368 (with RU-369). m12/fivey12.mjs (both readers on ONE frame: the ink reader and the labeller) widened
// from dials on the field to the current words on the five grounds, and nothing else changed in either reader: the
// cells are dock-comp's nav (Reports), dials (5Y, Lin) on the field, flat, grid and daraksha grounds, and the paper
// page on the field and flat grounds; dark, open, at device scale 1 and 2, `--takes` each. `--cstep N` writes the dock's
// current step in dark (`.dark .glass-dock { --dock-control-active-bg: N % of the dock's ink }`, RU-368's dark arm); with
// none the build's own step reads (10 %, the tip: the plant). Chromium is the headless shell with no GPU flags (the
// machine's rule; fivey12 had launched it with ANGLE). Per cell the three-run median of each reader's weakest current
// word, and the weakest over both readers and both scales; RU-368's clause: every current word 4.5 or more.
// fivey12.mjs <port> <log.json> [--engine chromium|webkit] [--takes 3]: MEASURE-12 part H.4, the resume (RU-285 as
// amended M12): 5Y (dials, the warm page, dark, open) read by both readers on ONE frame. The page and state are the
// ones both readers took (dock-comp's dials on the field ground, dark, the dock opened by a hover, the pointer off it):
// one screenshot is taken, and both readers read that same image:
//   the ink reader   m9/ink9.mjs's word reading, restated over the image's own scale: every text run in the dock, its
//                    colour mixed by its opacity through its ancestors over the modal colour of a 2 px ring 1 px
//                    outside its box, against that ring;
//   the labeller     m12/owner12.mjs's q21 label (`wordsOnCurrent`): for each current seat in the dock, its computed
//                    text colour against its fill, the modal colour of its clip box with the pixels within 1.6:1 of
//                    its ink left out.
// The frame is taken at device scale 1 (ink9's) and 2 (the strips'), `--takes` times each, Chromium launched as both
// readers launch it. Printed per frame: 5Y and Lin (and every run under 4.5) by each reader; 5Y is listed if either
// reader reads it under 4.5 on any frame (RU-285 as amended).
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const a = process.argv.slice(2); const [port, logFile] = a;
const engine = a.includes("--engine") ? a[a.indexOf("--engine") + 1] : "chromium";
const TAKES = a.includes("--takes") ? +a[a.indexOf("--takes") + 1] : 3;
const CSTEP = a.includes("--cstep") ? a[a.indexOf("--cstep") + 1] : null;
const CELLS = (a.includes("--cells") ? a[a.indexOf("--cells") + 1] : "nav@field,nav@flat,nav@grid,nav@daraksha,dials@field,dials@flat,dials@grid,dials@daraksha,paper@field,paper@flat").split(",").map((x) => x.split("@"));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const READ = async ({ b64 }) => {
    const bm = await createImageBitmap(new Blob([Uint8Array.from(atob(b64), (c) => c.charCodeAt(0))], { type: "image/png" }));
    const cv = new OffscreenCanvas(bm.width, bm.height); const g = cv.getContext("2d", { willReadFrequently: true }); g.drawImage(bm, 0, 0);
    const img = g.getImageData(0, 0, bm.width, bm.height);
    const sx = bm.width / innerWidth;
    const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
    const L = (q) => 0.2126 * lin(q[0]) + 0.7152 * lin(q[1]) + 0.0722 * lin(q[2]);
    const CR = (u, v) => { const x = L(u), y = L(v); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
    const oc = new OffscreenCanvas(1, 1).getContext("2d", { willReadFrequently: true });
    const rgba = (css) => { oc.clearRect(0, 0, 1, 1); oc.fillStyle = "#000"; oc.fillStyle = css; oc.fillRect(0, 0, 1, 1); const d = oc.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; };
    const px = (x, y) => { const i = (y * img.width + x) * 4; return [img.data[i], img.data[i + 1], img.data[i + 2]]; };
    const modal = (pts) => { const m = new Map(); for (const q of pts) { const k = (q[0] >> 4) * 256 + (q[1] >> 4) * 16 + (q[2] >> 4); const e = m.get(k) || [0, 0, 0, 0]; e[0] += q[0]; e[1] += q[1]; e[2] += q[2]; e[3]++; m.set(k, e); } let best = null; for (const e of m.values()) if (!best || e[3] > best[3]) best = e; return best ? [best[0] / best[3], best[1] / best[3], best[2] / best[3]] : null; };
    // ink9's ring: 2 px wide, 1 px outside the box, in CSS px, taken at the image's scale
    const ringPts = (r, off, wd) => { const o = []; const L0 = Math.floor((r.left - off - wd) * sx), T0 = Math.floor((r.top - off - wd) * sx), R0 = Math.ceil((r.right + off + wd) * sx), B0 = Math.ceil((r.bottom + off + wd) * sx); const iw = Math.round(wd * sx); for (let y = T0; y < B0; y++) for (let x = L0; x < R0; x++) { const inner = x >= L0 + iw && x < R0 - iw && y >= T0 + iw && y < B0 - iw; if (!inner && x >= 0 && y >= 0 && x < img.width && y < img.height) o.push(px(x, y)); } return o; };
    const d = document.querySelector("[data-story-stage] .glass-dock");
    const ink = [];
    const tw = document.createTreeWalker(d, NodeFilter.SHOW_TEXT);
    for (let n = tw.nextNode(); n; n = tw.nextNode()) {
        if (!/[\p{L}\p{N}]/u.test(n.data)) continue;
        const el = n.parentElement; if (!el || !el.checkVisibility({ opacityProperty: true, visibilityProperty: true }) || el.closest(".sr-only")) continue;
        const rg = document.createRange(); rg.selectNodeContents(n); const q = rg.getBoundingClientRect(); if (q.width < 2 || q.height < 2) continue;
        let op = 1; for (let e = el; e && e !== document.body; e = e.parentElement) op *= parseFloat(getComputedStyle(e).opacity);
        const c = rgba(getComputedStyle(el).color); const bg = modal(ringPts(q, 1, 2)); if (!bg) continue;
        const al = c[3] * op; const mix = [0, 1, 2].map((i) => c[i] * al + bg[i] * (1 - al));
        ink.push({ text: n.data.trim().slice(0, 16), cr: +CR(mix, bg).toFixed(3), bg: bg.map(Math.round) });
    }
    const label = [];
    for (const cur of d.querySelectorAll("[aria-current]:not([aria-current=false]), [aria-pressed='true'], [aria-selected='true'], [data-state='on'], [data-state='active']")) {
        if (!cur.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
        const b = cur.getBoundingClientRect(); if (b.width < 8) continue;
        const cs = getComputedStyle(cur), clip = cs.backgroundClip, nn = (k) => parseFloat(cs[k]) || 0; const inC = clip === "content-box", inP = inC || clip === "padding-box";
        const r = { left: b.left + (inP ? nn("borderLeftWidth") : 0) + (inC ? nn("paddingLeft") : 0), right: b.right - (inP ? nn("borderRightWidth") : 0) - (inC ? nn("paddingRight") : 0), top: b.top + (inP ? nn("borderTopWidth") : 0) + (inC ? nn("paddingTop") : 0), bottom: b.bottom - (inP ? nn("borderBottomWidth") : 0) - (inC ? nn("paddingBottom") : 0) };
        const ic = rgba(cs.color).slice(0, 3); const pts = [];
        for (let y = Math.ceil(r.top * sx); y < Math.floor(r.bottom * sx); y++) for (let x = Math.ceil(r.left * sx); x < Math.floor(r.right * sx); x++) { const q = px(x, y); if (CR(q, ic) >= 1.6) pts.push(q); }
        const f = modal(pts);
        label.push({ name: (cur.getAttribute("aria-label") || cur.textContent).trim().slice(0, 16), wordsOnCurrent: f ? +CR(ic, f).toFixed(3) : null, fill: f?.map(Math.round), ink: ic });
    }
    return { sx, ink, label };
};
const b = await pw[engine].launch({ headless: true, ...(engine === "chromium" ? {} : { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` }) });
const out = { engine, cstep: CSTEP, frames: [] };
try {
    for (const [PAGE, GROUND] of CELLS) for (const dpr of [1, 2]) for (let take = 1; take <= TAKES; take++) {
        const c = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: dpr, colorScheme: "dark" });
        try {
            const p = await c.newPage();
            await p.goto(`http://127.0.0.1:${port}/?c=dock-comp&page=${PAGE}&ground=${GROUND}&scheme=dark`);
            await p.waitForFunction(() => window.__animReady === true, null, { timeout: 60000 }).catch(() => {});
            await p.waitForSelector("[data-story-stage] .glass-dock", { timeout: 60000 });
            await p.evaluate(() => document.documentElement.classList.add("dark"));
            if (CSTEP) await p.addStyleTag({ content: `.dark .glass-dock, .glass-dock.dark { --dock-control-active-bg: color-mix(in oklab, var(--dock-fg-on-aurora, var(--foreground)) ${CSTEP}%, transparent) !important; }` });
            await sleep(2500); await p.mouse.move(2, 2); await sleep(400);
            const bx = await p.evaluate(() => { const r = document.querySelector("[data-story-stage] .glass-dock").getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, top: r.y }; });
            await p.mouse.move(bx.x - 6, bx.y); await p.mouse.move(bx.x, bx.y, { steps: 3 }); await sleep(900);
            if (!(await p.evaluate(() => document.querySelector("[data-story-stage] .glass-dock").classList.contains("expanded")))) { await p.mouse.click(bx.x, bx.y); await sleep(900); }
            await p.mouse.move(bx.x, bx.top > 40 ? bx.top - 24 : bx.y + 60, { steps: 2 }); await sleep(450);
            for (let k = 0; k < 30; k++) { if (await p.evaluate(() => { const d = document.querySelector("[data-story-stage] .glass-dock"); return !d.hasAttribute("data-morphing") && d.getAnimations({ subtree: true }).every((x) => x.playState !== "running"); })) break; await sleep(100); }
            const open = await p.evaluate(() => document.querySelector("[data-story-stage] .glass-dock").classList.contains("expanded"));
            const b64 = (await p.screenshot({ type: "png" })).toString("base64");
            const r = await p.evaluate(READ, { b64 });
            const pick = (arr, k, key) => arr.filter((x) => (x.text ?? x.name) === k).map((x) => x[key]);
            const words = r.label.filter((x) => x.wordsOnCurrent != null);
            const rec = { ink: r.ink.filter((x) => /[A-Za-z0-9]/.test(x.text)).map((x) => ({ text: x.text, cr: x.cr })), page: PAGE, ground: GROUND, minInk: Math.min(...r.ink.filter((x) => /[A-Za-z0-9]/.test(x.text)).map((x) => x.cr)), minLabel: words.length ? Math.min(...words.map((x) => x.wordsOnCurrent)) : null, dpr, take, open, fiveY: { ink: pick(r.ink, "5Y", "cr"), label: pick(r.label, "5Y", "wordsOnCurrent") }, lin: { ink: pick(r.ink, "Lin", "cr"), label: pick(r.label, "Lin", "wordsOnCurrent") }, under: r.ink.filter((x) => x.cr < 4.5), label: r.label };
            out.frames.push(rec);
            console.log(`fivey13 ${engine} ${PAGE}@${GROUND} cstep ${CSTEP ?? "build"} dpr ${dpr} take ${take}${open ? "" : " (NOT OPEN)"}: 5Y ink reader ${rec.fiveY.ink.join("/") || "-"}, labeller ${rec.fiveY.label.join("/") || "-"}; Lin ink ${rec.lin.ink.join("/") || "-"}, labeller ${rec.lin.label.join("/") || "-"}; current seats by the labeller ${r.label.map((x) => `${x.name} ${x.wordsOnCurrent}`).join(", ")}; runs under 4.5 by the ink reader ${rec.under.map((x) => `${x.text} ${x.cr}`).join(", ") || "none"}`);
        } finally { await c.close(); }
    }
} finally {
    await b.close();
    const med = (v) => { const x = v.filter((y) => y != null && Number.isFinite(y)).sort((p, q) => p - q); return x.length ? x[(x.length - 1) >> 1] : null; };
    let worst = Infinity;
    out.cells = [];
    for (const [PAGE, GROUND] of CELLS) for (const dpr of [1, 2]) {
        const fr = out.frames.filter((f) => f.page === PAGE && f.ground === GROUND && f.dpr === dpr);
        const mi = med(fr.map((f) => f.label.length ? Math.min(...f.label.filter((x) => x.wordsOnCurrent != null).map((x) => x.wordsOnCurrent)) : null));
        const names = [...new Set(fr.flatMap((f) => f.label.map((x) => x.name)))].join("/");
        const inkCur = med(fr.map((f) => { const cur = new Set(f.label.map((x) => x.name)); const v = (f.ink ?? []).filter((x) => cur.has(x.text)).map((x) => x.cr); return v.length ? Math.min(...v) : null; }));
        const w = Math.min(...[mi, inkCur].filter((x) => x != null));
        worst = Math.min(worst, w);
        out.cells.push({ page: PAGE, ground: GROUND, dpr, current: names, labellerMedian: mi, inkMedian: inkCur, open: fr.every((f) => f.open) });
        console.log(`  ${PAGE}@${GROUND} dpr ${dpr}: the current words (${names}) by the three-run median: labeller ${mi}, ink reader ${inkCur}${fr.every((f) => f.open) ? "" : " (a frame NOT OPEN)"} -> ${w >= 4.5 ? "4.5 or more" : "UNDER 4.5"}`);
    }
    out.worst = worst; out.ok = worst >= 4.5;
    console.log(`cstep ${CSTEP ?? "the build's"} in dark, ${engine}: the weakest current word over the cells, both readers and both scales ${worst} -> ${out.ok ? "every current word 4.5 or more" : "a current word UNDER 4.5"}`);
    writeFileSync(logFile, JSON.stringify(out, null, 1));
}
