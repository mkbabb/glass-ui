// mark10.mjs <port> <tag> [--engine chromium|webkit]: MEASURE-10 part H8 (RU-188, RU-144, RU-143). mark8's read of the
// carried run mark, with the demo rail joined: glass.babb.dev's sidebar (`/foundations`, the sidebar dock, vertical,
// never folding) at 1440 by 900, its second and then its fourth category pressed; and mark8's w-std (Library, then
// Bookmarks). Every animation frame for 900 ms after each press reads the mark's box (.dock-run-mark) along the dock's
// axis. Read per press:
//   - mark8's clause: frames strictly between the mark's first and last positions (a glide has several; a jump has
//     none or one), and the mark ending centred on the pressed seat (1 px);
//   - law 7 (RU-144): the largest move in any 16.7 ms span, interpolated between frames, at most two fifths of the
//     travel, and the leg (last frame within 2 % of its start to first within 2 % of its rest) 167 ms or more;
//   - hard cell 4 (RU-143, RU-188): the last step in the direction of travel and no larger than the median of the three
//     before it, no step against the travel after the mark first comes within 2 % of its rest.
// One browser, a context per cell, closed in finally. Log: logs/m10-mark-<tag>.<engine>.json.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const a = process.argv.slice(2);
const [port, tag] = a;
const engine = a.includes("--engine") ? a[a.indexOf("--engine") + 1] : "chromium";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const med = (v) => { const s = [...v].sort((p, q) => p - q); return s.length ? s[Math.floor((s.length - 1) / 2)] : 0; };
const judge = (fr, seatC) => {
    const pts = fr.filter((f) => f.c != null).map((f) => [f.t, f.c]);
    if (pts.length < 3) return { none: true };
    const x0 = pts[0][1], x1 = pts.at(-1)[1], trav = x1 - x0, at = Math.abs(trav);
    const between = pts.filter((p) => Math.abs(p[1] - x0) > 0.5 && Math.abs(p[1] - x1) > 0.5).length;
    const v = (t) => { if (t <= pts[0][0]) return pts[0][1]; if (t >= pts.at(-1)[0]) return pts.at(-1)[1]; const k = pts.findIndex((p) => p[0] >= t); const [ta, va] = pts[k - 1], [tb, vb] = pts[k]; return va + ((vb - va) * (t - ta)) / (tb - ta); };
    let span = 0; for (const [t] of pts) for (const s of [v(t + 16.7) - v(t), v(t) - v(t - 16.7)]) span = Math.max(span, Math.abs(s));
    const tol = 0.02 * at;
    let kS = 0; for (let k = 0; k < pts.length; k++) { if (Math.abs(pts[k][1] - x0) <= tol) kS = k; else break; }
    let kE = pts.length - 1; for (let k = kS; k < pts.length; k++) if (Math.abs(pts[k][1] - x1) <= tol) { kE = k; break; }
    const leg = pts[kE][0] - pts[kS][0];
    const st = []; for (let k = 1; k < pts.length; k++) { const s = pts[k][1] - pts[k - 1][1]; if (Math.abs(s) >= 0.005) st.push([s, k]); }
    const sg = Math.sign(trav), last = st.at(-1), before = st.slice(-4, -1).map((s) => Math.abs(s[0]));
    const back = st.filter((s) => s[1] >= kE && Math.sign(s[0]) !== sg).map((s) => +s[0].toFixed(3));
    const hc4 = !!last && Math.sign(last[0]) === sg && Math.abs(last[0]) <= med(before) + 1e-9 && back.length === 0;
    return { travel: +trav.toFixed(2), frames: pts.length, between, glide: between >= 2, onSeat: Math.abs(x1 - seatC) <= 1, endOff: +(x1 - seatC).toFixed(2), span: +span.toFixed(2), share: at ? +(span / at).toFixed(3) : null, leg: +leg.toFixed(0), law7: at >= 1 ? span <= 0.4 * at && leg >= 167 : null, last: last ? +last[0].toFixed(3) : null, median3: +med(before).toFixed(3), back, hc4 };
};
const out = { engine, tag, cells: [] };
let browser;
try {
    browser = await pw[engine].launch({ headless: true, ...(engine === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {}) });
    for (const cell of [
        { name: "demo rail", url: "/foundations", dock: "[data-testid=sidebar-dock-collapsible]", seats: ["nth:1", "nth:3"], hover: false },
        { name: "w-std", url: "/?c=dock-wi8&cell=w-std", dock: "[data-testid=w-std]", seats: ["[data-testid=w-std-library]", "[data-testid=w-std-marks]"], hover: true },
    ]) {
        const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: "light" });
        try {
            const page = await ctx.newPage();
            await page.goto(`http://127.0.0.1:${port}${cell.url}`, { waitUntil: "load" });
            await page.waitForSelector(cell.dock, { timeout: 30000 }); await page.evaluate(() => document.fonts.ready);
            await page.mouse.move(900, 5); await sleep(1200);
            if (cell.hover) { const b = await page.locator(cell.dock).boundingBox(); await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 4 }); await sleep(1500); }
            const vert = await page.evaluate((s) => document.querySelector(s).classList.contains("vertical"), cell.dock);
            const presses = [];
            for (const s of cell.seats) {
                const sel = s.startsWith("nth:") ? `${cell.dock} .demo-sidebar-item >> nth=${s.slice(4)}` : s;
                await page.evaluate(([d, vert]) => { window.__mf = []; window.__mon = true; const t0 = performance.now(); const tick = () => { const m = document.querySelector(`${d} .dock-run-mark`); const r = m?.getBoundingClientRect(); window.__mf.push({ t: performance.now() - t0, c: r && r.width > 0 ? +(vert ? r.y + r.height / 2 : r.x + r.width / 2).toFixed(3) : null }); if (window.__mon) requestAnimationFrame(tick); }; requestAnimationFrame(tick); }, [cell.dock, vert]);
                const loc = page.locator(sel).first();
                const label = await loc.getAttribute("aria-label").catch(() => null) ?? await loc.getAttribute("data-testid");
                await loc.click(); await sleep(900);
                const res = await page.evaluate((vert) => { window.__mon = false; return window.__mf; }, vert);
                const sb = await loc.boundingBox();
                const seatC = vert ? sb.y + sb.height / 2 : sb.x + sb.width / 2;
                const j = judge(res, seatC);
                presses.push({ to: label, ...j });
                console.log(`mark ${cell.name} -> ${label}: ${j.none ? "no mark read" : `travel ${j.travel} px over ${j.frames} frames, ${j.between} between (${j.glide ? "glides" : "JUMPS"}), ends ${j.endOff} px off the seat's centre | law 7: largest 16.7 ms move ${j.span} px (${j.share != null ? (100 * j.share).toFixed(1) : "-"} %), leg ${j.leg} ms -> ${j.law7 == null ? "no travel" : j.law7 ? "pass" : "FAIL"} | hard cell 4: last step ${j.last} against the median ${j.median3}, ${j.back.length} back step(s)${j.back.length ? ` (${j.back.join(", ")})` : ""} -> ${j.hc4 ? "pass" : "FAIL"}`}`);
                await sleep(400);
            }
            out.cells.push({ cell: cell.name, vert, presses });
        } finally { await ctx.close(); }
    }
} finally {
    await browser?.close();
}
writeFileSync(new URL(`../../logs/m10-mark-${tag}.${engine}.json`, import.meta.url), JSON.stringify(out, null, 1));
