// edge14.mjs <port> <log.json> [--engine chromium|webkit] [--light 72] [--dark 76] [--cstep 5]: MEASURE-14 part H.2
// (RU-419): s13/edge.mjs with the dark current step written (`--cstep N`: in dark the dock's current fill N % of its
// ink, as RU-382's step), so G-15's dark leg reads the current seat's edge against the dock and against a hovered
// neighbour at that step; Chromium carries the flags (m14/gpu.cjs). With the plant s13-edge (the edge taken off) the
// current seat and its hovered neighbour stand apart by fill alone, which at 5 % in dark is the hover's own fill. Its
// header follows.
// s13/edge.mjs (m13/edge13.mjs on the default headless shell, no GPU flags; the share rule it injects names no property of the build, so the build's own edge is read) <port> <log.json> [--engine chromium|webkit] [--light 40,44,...] [--dark 48,...]: MEASURE-13 part H.3 (and
// H.1's judge), RU-353 as amended R6 and M17, RU-369: the current seat's 1 px edge read on proto13's build (the edge
// on its own selector, its ink the dock's ink at `--_h13-edge-share`), on the five grounds: nav on the warm field, the
// grid page, daraksha's ground and the flat page, and the paper dock (dials with atlas's paper rule). One browser, a
// context per ground and scheme (device scale 2, 1440 by 900), closed in finally. Per share (set on the dock by an
// injected rule, read after the box-shadow's own transition has landed):
//   the statistic   M17's: the 5th percentile, over the straight runs of the current element's perimeter (its
//                   corner arcs left out), of the contrast between the edge's pixel (0.5 CSS px inside the box) and the
//                   pixel 1 CSS px outside it; read at rest (the pointer off the dock: the dock behind it) and with
//                   the neighbour hovered, where the side facing the neighbour is paired with the neighbour's own fill
//                   (its box's modal colour, its ink left out), the hover the owner tells the current page from;
//   the current     the run's mark when one shows, else the `aria-current` seat, else the dock's selected segment.
// Printed per ground: the edge against the dock, against the hovered neighbour, and against its own fill. The share
// chosen (RU-353 R6): the lowest share at which both 5th percentiles read 3:1 on all five grounds in light, Chromium
// deciding, and 11.3.1's 0.72 if none lower does; in dark the perimeter rung, 0.48, unless it reads under 3:1 on a
// ground (RU-369), then the lowest share that does.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const a = process.argv.slice(2); const [port, logFile] = a;
const val = (k, d) => (a.includes(k) ? a[a.indexOf(k) + 1] : d);
const engine = val("--engine", "chromium");
const CSTEP = val("--cstep", null);
const LIGHT = val("--light", "40,44,48,52,56,60,64,68,72,76,80").split(",").map(Number);
const DARK = val("--dark", "40,44,48,52,56,60,64,72").split(",").map(Number);
// the five grounds (nav on four, the paper dock), and the dials on the field: a selected segment in a live dock, whose
// edge reads lower than nav's mark in dark (owner13's q23, 2.59:1 at 52 %), so the share is read on it too
const GROUNDS = [["nav", "field"], ["nav", "grid"], ["nav", "daraksha"], ["nav", "flat"], ["paper", "field"], ["dials", "field"]].filter((g) => !a.includes("--grounds") || val("--grounds").split(",").includes(g.join(":")));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const DOCK = "[data-story-stage] .glass-dock";
// mark the current element and a neighbour (the seat beside it, or the segment beside the selected one)
const MARK = () => {
    const d = document.querySelector("[data-story-stage] .glass-dock"); if (!d) return null;
    for (const e of d.querySelectorAll("[data-h13-cur], [data-h13-nb]")) { e.removeAttribute("data-h13-cur"); e.removeAttribute("data-h13-nb"); }
    const vis = (e) => e && e.getBoundingClientRect().width > 4 && getComputedStyle(e).display !== "none" && e.checkVisibility({ opacityProperty: true });
    const seats = [...d.querySelectorAll(".dock-tab-button, .dock-icon-button, .dock-trigger")].filter(vis);
    const mark = d.querySelector(".dock-run-mark");
    let cur = vis(mark) ? mark : null, curSeat = seats.find((e) => e.matches("[aria-current]:not([aria-current=false])"));
    if (!cur) cur = curSeat ?? null;
    let nb = null;
    if (cur && curSeat) { const i = seats.indexOf(curSeat); nb = seats[i - 1] ?? seats[i + 1] ?? null; }
    if (!cur) {
        const ind = [...d.querySelectorAll(".segmented-indicator")].find(vis);
        if (ind) { cur = ind; const tabs = [...ind.closest(".segmented-tabs").querySelectorAll(".segmented-tab")].filter(vis); const r = ind.getBoundingClientRect(); const sel = tabs.findIndex((t) => Math.abs(t.getBoundingClientRect().left - r.left) < 3); nb = tabs[sel - 1] ?? tabs[sel + 1] ?? null; }
    }
    if (!cur) return null;
    cur.setAttribute("data-h13-cur", ""); nb?.setAttribute("data-h13-nb", "");
    const cs = getComputedStyle(cur);
    return { cur: cur.className.toString().split(" ")[0], name: (curSeat?.getAttribute("aria-label") || curSeat?.textContent || cur.textContent || "").trim().slice(0, 16), nb: (nb?.getAttribute("aria-label") || nb?.textContent || "").trim().slice(0, 16), shadow: cs.boxShadow, radius: cs.borderTopLeftRadius };
};
const READ = async ({ b64 }) => {
    const bm = await createImageBitmap(new Blob([Uint8Array.from(atob(b64), (c) => c.charCodeAt(0))], { type: "image/png" }));
    const cv = new OffscreenCanvas(bm.width, bm.height); const g = cv.getContext("2d", { willReadFrequently: true }); g.drawImage(bm, 0, 0);
    const img = g.getImageData(0, 0, bm.width, bm.height); const sx = bm.width / innerWidth;
    const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
    const L = (q) => 0.2126 * lin(q[0]) + 0.7152 * lin(q[1]) + 0.0722 * lin(q[2]);
    const CR = (u, v) => { const x = L(u), y = L(v); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
    const px = (x, y) => { x = Math.floor(x * sx); y = Math.floor(y * sx); const i = (y * img.width + x) * 4; return [img.data[i], img.data[i + 1], img.data[i + 2]]; };
    const pdev = (x, y) => { const i = (y * img.width + x) * 4; return [img.data[i], img.data[i + 1], img.data[i + 2]]; };
    const modal = (pts) => { const m = new Map(); for (const q of pts) { const k = (q[0] >> 4) * 256 + (q[1] >> 4) * 16 + (q[2] >> 4); const e = m.get(k) || [0, 0, 0, 0]; e[0] += q[0]; e[1] += q[1]; e[2] += q[2]; e[3]++; m.set(k, e); } let best = null; for (const e of m.values()) if (!best || e[3] > best[3]) best = e; return best ? [best[0] / best[3], best[1] / best[3], best[2] / best[3]] : null; };
    const pct = (xs, p) => { const s = [...xs].sort((u, v) => u - v); return s.length ? +s[Math.min(s.length - 1, Math.floor(p * (s.length - 1)))].toFixed(3) : null; };
    const cur = document.querySelector("[data-h13-cur]"), nb = document.querySelector("[data-h13-nb]");
    const r = cur.getBoundingClientRect(); const rad = Math.min(parseFloat(getComputedStyle(cur).borderTopLeftRadius) || 0, r.width / 2, r.height / 2);
    const ink = (el) => { const oc = new OffscreenCanvas(1, 1).getContext("2d"); oc.fillStyle = getComputedStyle(el).color; oc.fillRect(0, 0, 1, 1); return [...oc.getImageData(0, 0, 1, 1).data].slice(0, 3); };
    const fillOf = (el) => { const b = el.getBoundingClientRect(); const ic = ink(el); const pts = []; for (let y = Math.ceil((b.top + 2) * sx); y < Math.floor((b.bottom - 2) * sx); y++) for (let x = Math.ceil((b.left + 2) * sx); x < Math.floor((b.right - 2) * sx); x++) { const q = pdev(x, y); if (CR(q, ic) >= 1.6) pts.push(q); } return modal(pts); };
    // the perimeter's straight runs, 1 CSS px steps along each side at device resolution
    const pairs = []; const step = 1 / sx; const inset = 0.5, out = 1.0;
    const side = (name, x0, y0, x1, y1, ox, oy) => { const n = Math.max(0, Math.floor(Math.hypot(x1 - x0, y1 - y0) / step)); for (let k = 0; k <= n; k++) { const t = n ? k / n : 0; const x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t; pairs.push({ side: name, e: px(x - ox * inset, y - oy * inset), o: px(x + ox * out, y + oy * out) }); } };
    const m = rad + 1;
    // each run lies on the box's own edge; the edge's pixel is `inset` inside it, the outside pixel `out` beyond it
    side("top", r.left + m, r.top, r.right - m, r.top, 0, -1);
    side("bottom", r.left + m, r.bottom, r.right - m, r.bottom, 0, 1);
    side("left", r.left, r.top + m, r.left, r.bottom - m, -1, 0);
    side("right", r.right, r.top + m, r.right, r.bottom - m, 1, 0);
    const vsDock = pairs.map((q) => CR(q.e, q.o));
    const own = fillOf(cur);
    let vsHover = null, facing = null, nbFill = null;
    if (nb) {
        const b = nb.getBoundingClientRect(); facing = b.left >= r.right - 1 ? "right" : b.right <= r.left + 1 ? "left" : null;
        nbFill = fillOf(nb);
        if (facing && nbFill) vsHover = pairs.filter((q) => q.side === facing).map((q) => CR(q.e, nbFill));
    }
    const edgeCol = modal(pairs.map((q) => q.e));
    return { n: pairs.length, radius: +rad.toFixed(2), vsDock5: pct(vsDock, 0.05), vsDockMed: pct(vsDock, 0.5), vsHover5: vsHover ? pct(vsHover, 0.05) : null, facing, edge: edgeCol?.map(Math.round), own: own?.map(Math.round), nbFill: nbFill?.map(Math.round), edgeVsOwn: own && edgeCol ? +CR(edgeCol, own).toFixed(3) : null };
};
const out = { engine, cstep: CSTEP, started: new Date().toISOString(), cells: [] };
let b;
try {
    b = await pw[engine].launch({ headless: true, ...(engine === "chromium" ? {} : { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` }) });
    for (const scheme of val("--schemes", "light,dark").split(",")) for (const [page, ground] of GROUNDS) {
        const c = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, colorScheme: scheme });
        try {
            const p = await c.newPage();
            await p.goto(`http://127.0.0.1:${port}/?c=dock-comp&page=${page}&ground=${ground}${scheme === "dark" ? "&scheme=dark" : ""}`);
            await p.waitForFunction(() => window.__animReady === true, null, { timeout: 60000 }).catch(() => {});
            await p.waitForSelector(DOCK, { timeout: 60000 });
            if (scheme === "dark") await p.evaluate(() => document.documentElement.classList.add("dark"));
            await sleep(2200); await p.mouse.move(2, 2); await sleep(400);
            const who = await p.evaluate(MARK);
            if (!who) { out.cells.push({ scheme, page, ground, error: "no current element" }); continue; }
            const cell = { scheme, page, ground, who, shares: [] };
            const nbBox = await p.evaluate(() => { const e = document.querySelector("[data-h13-nb]"); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
            if (CSTEP) await p.addStyleTag({ content: `.dark .glass-dock, .glass-dock.dark { --dock-control-active-bg: color-mix(in oklab, var(--dock-fg-on-aurora, var(--foreground)) ${CSTEP}%, transparent) !important; }` });
            for (const share of scheme === "light" ? LIGHT : DARK) {
                await p.evaluate((s) => { let st = document.getElementById("h13-share"); if (!st) { st = document.createElement("style"); st.id = "h13-share"; document.head.appendChild(st); } st.textContent = `html .glass-dock.glass-dock { --_h13-edge-share: ${s}%; }`; }, share);
                await p.mouse.move(2, 2); await sleep(450);
                const rest = await p.evaluate(READ, { b64: (await p.screenshot({ type: "png" })).toString("base64") });
                let hov = null;
                if (nbBox) { await p.mouse.move(nbBox.x, nbBox.y - 30); await p.mouse.move(nbBox.x, nbBox.y, { steps: 3 }); await sleep(500); hov = await p.evaluate(READ, { b64: (await p.screenshot({ type: "png" })).toString("base64") }); }
                cell.shares.push({ share, rest, hover: hov });
            }
            out.cells.push(cell);
            console.log(scheme, page, ground, who.cur, who.name, "| radius", who.radius, "|", cell.shares.map((s) => `${s.share}%: dock ${s.rest.vsDock5} hover ${s.hover?.vsHover5 ?? "-"} own ${s.rest.edgeVsOwn}`).join("; "));
        } finally { await c.close(); }
    }
} finally {
    if (b) await b.close();
    // the choice, Chromium's rule on this engine's reading
    const ok = (scheme, share) => out.cells.filter((c) => c.scheme === scheme && c.shares).length === GROUNDS.length && out.cells.filter((c) => c.scheme === scheme && c.shares).every((c) => { const s = c.shares.find((x) => x.share === share); return s && s.rest.vsDock5 >= 3 && (s.hover?.vsHover5 ?? 3) >= 3; });
    const lightOk = LIGHT.filter((s) => ok("light", s)); const darkOk = DARK.filter((s) => ok("dark", s));
    out.choice = { light: lightOk.length ? (Math.min(...lightOk) < 72 ? Math.min(...lightOk) : 72) : 72, lightReads3: lightOk, dark: ok("dark", 48) ? 48 : (darkOk.length ? Math.min(...darkOk) : null), darkReads3: darkOk };
    writeFileSync(logFile, JSON.stringify(out, null, 1));
    console.log("choice", JSON.stringify(out.choice));
}
