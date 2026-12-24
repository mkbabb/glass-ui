// clock15.mjs <port> <log.json> [--engine chromium|webkit] [--plant]: the fifteenth pass, H.2 (RU-438 as amended R14-5), the
// successor of s14/edgeclock.mjs: the control clock's fill and edge legs on seats that carry both themselves. An icon seat
// outside a marked run (w-atlas's Table seat, in #persistent) and a tab (gregg's figure dock, w-greggfig), light and dark,
// each made current and then not with no pointer on the seat (the icon seat by `data-active`; the tab by the page's own choice,
// a click from script on it and then on another, since a tab's fill is its `active` prop's); and, printed only, a tab the mouse presses
// (in dark a hovered seat's fill is the current one's, so "no change" is the expected reading there). Per frame after the
// frame has painted: the 1 px inset edge's alpha and the fill's colour. A leg is GREEN when its first to its last changing
// frame span 120 ms within one row; RED when it changes in one frame or not at all. `--plant` takes background-color and
// box-shadow out of both seats' transition lists (s14-lists' form, on both legs, written on the page), which must read RED.
import { writeFileSync } from "node:fs";
import { launch14, sleep } from "../m14/dock14.mjs";
import { rendererOf } from "../m14/blur14.mjs";
const a = process.argv.slice(2); const [port, logf] = a; const engine = a.includes("--engine") ? a[a.indexOf("--engine") + 1] : "chromium", PLANT = a.includes("--plant");
const SAMPLE = ([sel, on, ms, by]) => new Promise((res) => {
    const e = document.querySelector(sel), rows = [], ch = new MessageChannel(); let t0 = null, n = 0, over = false;
    const nums = (v) => (v.match(/-?[\d.]+(?:e-?\d+)?/g) || []).map(Number);
    // the inset layer with no offset and no blur, by its ink: its alpha and its width (a fade from `none` draws both up)
    const edge = (bs) => { let v = "0", top = 0; for (const l of bs === "none" ? [] : bs.split(/,(?![^(]*\))/)) { if (!/inset/.test(l)) continue; const c = /\(([^)]*)\)/.exec(l); const px = l.replace(/[a-z]+\([^)]*\)/g, "").match(/-?[\d.]+(?=px)/g)?.map(Number) ?? []; if (px[0] || px[1] || px[2]) continue; const q = nums(c?.[1] ?? ""); const w = (q.length >= 4 ? q[3] : 1) * (px[3] ?? 0); if (w > top) (top = w), (v = `${(q.length >= 4 ? q[3] : 1).toFixed(4)} at ${px[3].toFixed(3)} px`); } return v; };
    ch.port1.onmessage = (m) => { const cs = getComputedStyle(e); rows.push({ t: +(m.data - t0).toFixed(2), edge: edge(cs.boxShadow), fill: nums(cs.backgroundColor).map((v) => +v.toFixed(4)).join(" ") }); if (!--n && over) res(rows); };
    const tick = (ts) => { t0 ??= ts; n++; ch.port2.postMessage(ts); if (rows.length === 3 && on != null) { if (by) document.querySelector(on ? sel : by).click(); else if (on) e.setAttribute("data-active", ""); else e.removeAttribute("data-active"); on = null; } if (ts - t0 < ms) requestAnimationFrame(tick); else over = true; }; requestAnimationFrame(tick);
});
const span = (rows, k) => { const ch = rows.map((r, i) => (i && r[k] !== rows[i - 1][k] ? i : -1)).filter((i) => i > 0); return ch.length ? { ms: +(rows[ch.at(-1)].t - rows[ch[0] - 1].t).toFixed(1), frames: ch.length, from: rows[0][k], to: rows.at(-1)[k] } : null; };
const b = await launch14(engine); const out = { engine, renderer: rendererOf(b, engine), plant: PLANT, legs: [] }; let reds = 0;
try {
    for (const scheme of ["light", "dark"]) for (const [cell, seat] of [["w-atlas", "icon seat"], ["w-greggfig", "tab"]]) {
        const c = await b.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: scheme });
        try {
            const p = await c.newPage(); await p.goto(`http://127.0.0.1:${port}/?c=dock-wi8&cell=${cell}${scheme === "dark" ? "&scheme=dark" : ""}`); await p.waitForSelector(`[data-testid=${cell}]`, { timeout: 30000 }); await sleep(1500);
            if (PLANT) await p.addStyleTag({ content: "html .glass-dock.glass-dock :is(.dock-icon-button, .dock-tab-button) { transition-property: color, scale !important; }" });
            let sel = "[data-testid=w-atlas-table]"; if (cell === "w-greggfig") { await p.locator("[data-testid=w-greggfig-face]").click(); await sleep(1100); sel = "[data-testid=w-greggfig-Month]"; }
            await p.mouse.move(4, 700); await sleep(500);
            const iv = await p.evaluate(() => new Promise((r) => { const v = []; const f = (t) => { v.push(t); if (v.length > 10) r((v.at(-1) - v[0]) / 10); else requestAnimationFrame(f); }; requestAnimationFrame(f); }));
            const say = (phase, rows, judged) => { for (const k of ["fill", "edge"]) { const s = span(rows, k); const ok = !!s && s.frames > 1 && Math.abs(s.ms - 120) <= iv + 0.6; if (judged && !ok) reds++; out.legs.push({ scheme, seat, phase, leg: k, row: +iv.toFixed(2), span: s, ok, judged, rows }); console.log(`${engine} ${scheme} ${seat} ${phase}: the ${k} ${s ? `${s.ms} ms over ${s.frames} frames (${s.from} -> ${s.to})` : "no change"} -> ${judged ? (ok ? "GREEN" : "RED") : "printed"}`); } };
            for (const on of [true, false]) { say(on ? "made current, no pointer on it" : "no longer current", await p.evaluate(SAMPLE, [sel, on, 420, cell === "w-greggfig" ? "[data-testid=w-greggfig-Week]" : null]), true); await sleep(200); }
            if (cell === "w-greggfig") { const r = await p.locator("[data-testid=w-greggfig-Day]").boundingBox(); await p.mouse.move(r.x + r.width / 2, r.y + r.height / 2); await sleep(500); const P = p.evaluate(SAMPLE, ["[data-testid=w-greggfig-Day]", null, 700]); await sleep(60); await p.mouse.down(); await p.mouse.up(); say("pressed by the mouse, which rests on it", await P, false); }
        } finally { await c.close(); }
    }
} finally { await b.close(); writeFileSync(logf, JSON.stringify(out)); console.log(`${reds} judged legs off the 120 ms clock -> ${reds ? "RED" : "GREEN"}`); }
