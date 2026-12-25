// edge15m.mjs: MEASURE-15 part M, m15/edge15.mjs with `--w` (dials at 390, which part S left unread). edge15.mjs <port> <log.json> [--engine chromium|webkit] [--dpr 1,2,3] [--half] [--pages dials,paper] [--ground field|flat]: the fifteenth pass,
// H.2 (RU-437, RU-470), the successor of m14/edge14.mjs for the current mark's edge. On dials (the selected segment) and the
// paper dock (its current mark), on the warm field, light and dark, at device scales 1, 2 and 3, the mark is set at 0, a
// quarter, a half and three quarters of a device pixel (a `transform` on the mark alone, over the `translate` it is placed
// by; the place it paints at is read back), and each of its two sides is read:
//   strongest   per device row of the side's straight run, the highest contrast of any device pixel column across the
//               line's width (every column the 1 CSS px line can touch), against the dock 2 px outside; then the 5th percentile
//               over the rows. The same against the hovered neighbour's own fill, on the side that faces it, with the
//               neighbour on that side hovered.
//   fixed       m14's sample: the pixel 0.5 CSS px inside the box, the same percentile, printed beside.
// The verdict (RU-437): GREEN where the strongest column holds 3:1 on every side at every position; `--natural` reads the place glass itself gives the mark. Chromium with the flags
// decides, its frame's blur figure read (over BLUR_MAX it does not judge); WebKit is printed. `--half` is the plant: the
// line at half its ink (`--_dock-edge-step` halved), which must read RED. One browser, a context per page, scheme and scale.
import { writeFileSync } from "node:fs";
import { launch14, sleep, DOCK } from "../m14/dock14.mjs";
import { blurFigure, rendererOf, BLUR_MAX } from "../m15/blur15.mjs";
const a = process.argv.slice(2); const [port, logf] = a; const val = (k, d) => (a.includes(k) ? a[a.indexOf(k) + 1] : d);
const engine = val("--engine", "chromium"), HALF = a.includes("--half");
const MARK = () => {
    const d = document.querySelector("[data-story-stage] .glass-dock"); const vis = (e) => e && e.getBoundingClientRect().width > 4 && e.checkVisibility({ opacityProperty: true });
    const m = d.querySelector(".dock-run-mark"); let cur = vis(m) ? m : null, items = [...d.querySelectorAll(".dock-tab-button, .dock-icon-button, .dock-trigger")].filter(vis), at = items.findIndex((e) => e.matches("[aria-current]:not([aria-current=false])")); if (at < 0) at = items.findIndex((e) => e.matches("[data-active]"));
    if (!cur && at >= 0) cur = items[at];
    if (!cur) { cur = [...d.querySelectorAll(".segmented-indicator")].find(vis); if (!cur) return null; items = [...cur.closest(".segmented-tabs").querySelectorAll(".segmented-tab")].filter(vis); const l = cur.getBoundingClientRect().left; at = items.findIndex((t) => Math.abs(t.getBoundingClientRect().left - l) < 3); }
    cur.setAttribute("data-m15-cur", ""); items[at - 1]?.setAttribute("data-m15-nb", "left"); items[at + 1]?.setAttribute("data-m15-nb", "right");
    const cs = getComputedStyle(cur); return { cur: cur.className.toString().split(" ")[0], name: (items[at]?.textContent || items[at]?.getAttribute("aria-label") || "").trim(), left: items[at - 1]?.textContent.trim() ?? null, right: items[at + 1]?.textContent.trim() ?? null, transform: cs.transform, shadow: cs.boxShadow };
};
const READ = async ({ b64, dpr }) => {
    const bm = await createImageBitmap(new Blob([Uint8Array.from(atob(b64), (c) => c.charCodeAt(0))], { type: "image/png" })); const cv = new OffscreenCanvas(bm.width, bm.height); const g = cv.getContext("2d", { willReadFrequently: true }); g.drawImage(bm, 0, 0); const im = g.getImageData(0, 0, bm.width, bm.height), s = dpr;
    const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }, L = (q) => 0.2126 * lin(q[0]) + 0.7152 * lin(q[1]) + 0.0722 * lin(q[2]), CR = (u, v) => { const x = L(u), y = L(v); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
    const px = (x, y) => { const i = (y * im.width + x) * 4; return [im.data[i], im.data[i + 1], im.data[i + 2]]; };
    const pct = (xs, p) => { const q = [...xs].sort((u, v) => u - v); return q.length ? +q[Math.floor(p * (q.length - 1))].toFixed(3) : null; };
    const cur = document.querySelector("[data-m15-cur]"), r = cur.getBoundingClientRect(), rad = Math.min(parseFloat(getComputedStyle(cur).borderTopLeftRadius) || 0, r.height / 2, r.width / 2);
    const fill = (el) => { const b = el.getBoundingClientRect(), oc = new OffscreenCanvas(1, 1).getContext("2d"); oc.fillStyle = getComputedStyle(el).color; oc.fillRect(0, 0, 1, 1); const ic = [...oc.getImageData(0, 0, 1, 1).data], m = new Map(); for (let y = Math.ceil((b.top + 2) * s); y < (b.bottom - 2) * s; y++) for (let x = Math.ceil((b.left + 2) * s); x < (b.right - 2) * s; x++) { const q = px(x, y); if (CR(q, ic) < 1.6) continue; const k = (q[0] >> 4) * 256 + (q[1] >> 4) * 16 + (q[2] >> 4), e = m.get(k) || [0, 0, 0, 0]; for (let j = 0; j < 3; j++) e[j] += q[j]; e[3]++; m.set(k, e); } let z = null; for (const e of m.values()) if (!z || e[3] > z[3]) z = e; return z ? z.slice(0, 3).map((v) => v / z[3]) : null; };
    const out = {}; const y0 = Math.ceil((r.top + rad + 1) * s), y1 = Math.floor((r.bottom - rad - 1) * s);
    for (const [side, X, o] of [["left", r.left, -1], ["right", r.right, 1]]) {
        const nbEl = document.querySelector(`[data-m15-nb=${side}]`), nf = nbEl?.matches(":hover") || nbEl?.querySelector(":hover") ? fill(nbEl) : null;
        // Chromium snaps the box's layout place and carries the translate's fraction, so the line paints up to half a CSS px from
        // the box it reports: the columns searched run half a px past the line on both sides, and the ground is read 2 px out.
        const c0 = Math.floor((o < 0 ? X - 0.5 : X - 1.5) * s), c1 = Math.ceil((o < 0 ? X + 1.5 : X + 0.5) * s), od = Math.floor((X + o * 2) * s), fo = Math.floor((X + o) * s), fx = Math.floor((X - o * 0.5) * s);
        const st = [], fd = [], sh = [], fh = []; for (let y = y0; y <= y1; y++) { const out1 = px(od, y); let b = 0, bh = 0; for (let x = c0; x < c1; x++) { const q = px(x, y); b = Math.max(b, CR(q, out1)); if (nf) bh = Math.max(bh, CR(q, nf)); } st.push(b); fd.push(CR(px(fx, y), px(fo, y))); if (nf) { sh.push(bh); fh.push(CR(px(fx, y), nf)); } }
        const my = (y0 + y1) >> 1; out[side] = { frac: +(((X * s) % 1 + 1) % 1).toFixed(3), rows: st.length, dock: pct(st, 0.05), dockFixed: pct(fd, 0.05), hover: nf ? pct(sh, 0.05) : null, hoverFixed: nf ? pct(fh, 0.05) : null, columns: Array.from({ length: c1 - c0 }, (_, i) => px(c0 + i, my).join(",")), outside: px(od, my).join(","), hoverFill: nf?.map(Math.round).join(",") ?? null };
    }
    return out;
};
const b = await launch14(engine); const out = { engine, renderer: rendererOf(b, engine), half: HALF, cells: [] }; let worst = null, reds = 0, nojudge = 0;
try {
    for (const page of val("--pages", "dials,paper").split(",")) for (const scheme of ["light", "dark"]) for (const dpr of val("--dpr", "1,2,3").split(",").map(Number)) {
        const c = await b.newContext({ viewport: { width: a.includes("--w") ? +a[a.indexOf("--w") + 1] : 1440, height: 900 }, deviceScaleFactor: dpr, colorScheme: scheme });
        try {
            const p = await c.newPage(); await p.goto(`http://127.0.0.1:${port}/?c=dock-comp&page=${page}&ground=${val("--ground", "field")}${scheme === "dark" ? "&scheme=dark" : ""}`); await p.waitForFunction(() => window.__animReady === true, null, { timeout: 60000 }); await p.waitForSelector(DOCK); await sleep(2000);
            const who = await p.evaluate(MARK); if (!who) { console.log(`${page} ${scheme}: no current mark`); reds++; continue; }
            if (HALF) await p.addStyleTag({ content: `html .glass-dock.glass-dock { --_dock-edge-step: ${scheme === "dark" ? 38 : 36}%; }` });
            const shot = async () => p.evaluate(READ, { b64: (await p.screenshot({ type: "png" })).toString("base64"), dpr });
            await p.mouse.move(2, 2); await sleep(400); let blur = null; try { blur = await blurFigure(p); } catch (e) { blur = { figure: null, error: String(e).slice(0, 80) }; }
            const fig = typeof blur === "number" ? blur : blur?.figure ?? blur?.ratio ?? null;
            for (const q of a.includes("--natural") ? [null] : [0, 0.25, 0.5, 0.75]) {
                await p.mouse.move(2, 2);
                await p.evaluate(([q, s]) => { const e = document.querySelector("[data-m15-cur]"); e.style.removeProperty("transform"); if (q == null) return; const f = (((e.getBoundingClientRect().left * s) % 1) + 1) % 1; e.style.setProperty("transform", `translateX(${(((q - f) % 1) + 1) % 1 / s}px)`, "important"); }, [q, dpr]); await sleep(300);
                const rest = await shot(); const cell = { page, scheme, dpr, q, who, blur: fig, sides: {} };
                for (const side of ["left", "right"]) {
                    const n = p.locator(`[data-m15-nb=${side}]`); let hv = null;
                    if (await n.count()) { const r = await n.first().boundingBox(); await p.mouse.move(r.x + r.width / 2, r.y - 20); await p.mouse.move(r.x + r.width / 2, r.y + r.height / 2, { steps: 3 }); await sleep(450); hv = (await shot())[side]; }
                    cell.sides[side] = { frac: rest[side].frac, dock: rest[side].dock, dockFixed: rest[side].dockFixed, hover: hv?.hover ?? null, hoverFixed: hv?.hoverFixed ?? null, columns: rest[side].columns, outside: rest[side].outside, hoverFill: hv?.hoverFill ?? null };
                    const S = cell.sides[side], low = Math.min(S.dock, S.hover ?? 99); const judged = engine === "chromium" && fig != null && fig <= BLUR_MAX; if (!judged) nojudge++; else if (low < 3) reds++;
                    if (!worst || low < worst.low) worst = { low, page, scheme, dpr, q, side };
                }
                out.cells.push(cell); const f = (S) => `${S.frac}: ${S.dock} (fixed ${S.dockFixed})${S.hover ? `, hover ${S.hover} (${S.hoverFixed})` : ""}`;
                console.log(`${page} ${scheme} x${dpr} at ${q} | ${who.cur} ${who.name} | left ${f(cell.sides.left)} | right ${f(cell.sides.right)} | blur ${fig}`);
            }
        } finally { await c.close(); }
    }
} finally { await b.close(); out.worst = worst; writeFileSync(logf, JSON.stringify(out)); console.log(`lowest strongest column ${JSON.stringify(worst)}; ${reds} sides under 3:1, ${nojudge} not judged -> ${engine !== "chromium" ? "printed" : reds ? "RED" : nojudge ? "NOT JUDGED" : "GREEN"}`); }
