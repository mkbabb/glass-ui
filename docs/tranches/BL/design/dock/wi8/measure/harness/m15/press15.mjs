// press15.mjs <chromium|webkit> <label> <wdist-dir> <out.json> [--cells rm,glide] [--takes 10] [--plant]: the fifteenth
// pass, H.2 and H.3 (RU-444, RU-450), the successor of m11/inv11.mjs's `press` and `pressglide`. The invitation-form page,
// twelve pages at 390, fine. The pressed seat is the one the pointerdown's own path holds, and its place is read inside
// the page: in the pointerdown event, on every painted frame while the button is down, and in the pointerup event at the
// window's capture phase, before the release chooses anything. RED if its centre moves over 0.5 px while the button is down
// (the press itself widens a seat by 0.18 px, 0.09 a side, which is no move).
//   rm     Reduce Motion and full motion, on the page and in a shadow root, page 3 current: the whole seat farthest from it is
//          pressed 300 ms. The run's glide after the choice is kept as rows for cont15.py on its clock (the seats' lefts).
//   glide  the page moves the current page from 1 to 12, and 60 ms into that glide the page nearest the port's middle is pressed
//          (its place read in the frame before the down and led by its own speed), held 300 ms and lifted: ten takes that meet a
//          page; one that lands between two pages is void, printed and taken again (every other one in a shadow root); each must be chosen and hold within 0.5 px.
// `--plant` (RU-444): the run starts its glide to the pressed page on the down (3 px a frame from the event, written on the run; the page choosing on the down doesn't move it, because a held press holds the run).
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { extname, join } from "node:path";
import { launch14, sleep } from "../m14/dock14.mjs";
import { rendererOf } from "../m14/blur14.mjs";
const a = process.argv.slice(2); const [eng, label, dist, outFile] = a; const opt = (n, d) => (a.includes(n) ? a[a.indexOf(n) + 1] : d);
const PLANT = a.includes("--plant"), takes = +opt("--takes", 10), cells = opt("--cells", "rm,glide").split(",");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const b = await launch14(eng); const out = { engine: eng, label, renderer: rendererOf(b, eng), plant: PLANT, takes: [], records: [] };
async function one(cell, take, shadow, rm) {
    const c = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, reducedMotion: rm ? "reduce" : "no-preference" });
    await c.route("http://w.test/**", (r) => { const p = new URL(r.request().url()).pathname.replace(/^\//, "") || "index.html"; const f = join(dist, p); return existsSync(f) ? r.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) }) : r.fulfill({ status: 404, body: "" }); });
    try {
        const p = await c.newPage(); await p.goto(`http://w.test/index.html?n=12&mount=open&compact=0&cur=${cell === "rm" ? 3 : 1}${shadow ? "&shadow=1" : ""}`);
        await p.waitForFunction(() => window.__ready === true, null, { timeout: 15000 }); await p.mouse.move(2, 2); await sleep(500); await p.evaluate(() => window.__dock?.keepOpen()); await sleep(1400);
        const at = await p.evaluate((rm) => {
            const run = window.__root.querySelector(".glass-dock .dock-run"), port = run.getBoundingClientRect(), all = [...run.querySelectorAll("[data-page]")], cur = all.findIndex((e) => e.matches("[aria-current]:not([aria-current=false])"));
            if (!rm) return { x: port.left + port.width / 2, y: port.top + port.height / 2 };
            const w = all.filter((e, i) => { const r = e.getBoundingClientRect(); return i !== cur && r.left >= port.left - 0.5 && r.right <= port.right + 0.5; }).sort((x, y) => Math.abs(all.indexOf(y) - cur) - Math.abs(all.indexOf(x) - cur)); const r = w[0].getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
        }, cell === "rm");
        await p.evaluate((plant) => {
            const run = () => window.__root.querySelector(".glass-dock .dock-run"); const S = (window.__p15 = { down: null, up: null, seat: null, held: [], rows: [], on: true });
            const left = () => { const q = S.el.getBoundingClientRect(); S.w = [Math.min(S.w?.[0] ?? 1e9, q.width), Math.max(S.w?.[1] ?? 0, q.width)]; return +(q.left + q.width / 2).toFixed(3); };
            addEventListener("pointerdown", (e) => { S.el = e.composedPath().find((n) => n instanceof Element && n.hasAttribute("data-page")); if (!S.el) return; S.seat = +S.el.getAttribute("data-page"); S.down = left(); S.isDown = true; if (plant) { let x = 0; const step = () => { if (!S.isDown || x > 60) return; run().style.transform = `translateX(${-(x += 3)}px)`; requestAnimationFrame(step); }; requestAnimationFrame(step); } }, true);
            addEventListener("pointerup", () => { if (S.el) S.up = left(); S.isDown = false; }, true);
            const ch = new MessageChannel(); let t0 = null;
            ch.port1.onmessage = (m) => { t0 ??= m.data; if (S.isDown && S.el) S.held.push(left()); const r = run().getBoundingClientRect(); const els = {}; for (const e of run().querySelectorAll("[data-page]")) { const q = e.getBoundingClientRect(); if (q.right > r.left && q.left < r.right) els[`page ${e.getAttribute("data-page")}`] = [q.left, q.top, q.right, q.bottom, 1]; } S.rows.push({ t: +(m.data - t0).toFixed(2), src: "frame", down: !!S.isDown, els }); };
            const tick = (ts) => { ch.port2.postMessage(ts); if (S.on) requestAnimationFrame(tick); }; requestAnimationFrame(tick);
        }, PLANT);
        if (cell === "glide") { await p.mouse.move(at.x, at.y); await sleep(200); await p.evaluate(() => window.__setCur(12)); await sleep(45);
            const q = await p.evaluate(() => new Promise((res) => { const run = window.__root.querySelector(".glass-dock .dock-run"), port = run.getBoundingClientRect(), mid = port.left + port.width / 2, read = () => [...run.querySelectorAll("[data-page]")].map((e) => { const r = e.getBoundingClientRect(); return r.left + r.width / 2; });
                requestAnimationFrame((t0) => { const a = read(); requestAnimationFrame((t1) => { const b = read(), v = (b[5] - a[5]) / (t1 - t0); res({ c: b, v, mid }); }); }); }));
            const x = q.c.map((v) => v + q.v * 10).sort((u, v) => Math.abs(u - q.mid) - Math.abs(v - q.mid))[0]; await p.mouse.move(x, at.y); } else { await p.mouse.move(at.x, at.y); await sleep(250); }
        await p.mouse.down(); await sleep(300); await p.mouse.up(); await sleep(900);
        const r = await p.evaluate(() => { const S = window.__p15; S.on = false; return { seat: S.seat, down: S.down, up: S.up, w: S.w, held: S.held, rows: S.rows, cur: window.__cur() }; });
        if (r.seat == null) { console.log(`press15 ${eng} ${label} ${cell} take ${take}: void, the press fell between two pages; taken again`); out.void = (out.void ?? 0) + 1; return null; }
        const moved = r.down == null ? null : +Math.max(Math.abs((r.up ?? r.down) - r.down), ...r.held.map((v) => Math.abs(v - r.down))).toFixed(2); const chosen = r.cur === r.seat, ok = moved != null && moved <= 0.5 && chosen;
        out.takes.push({ cell, take, shadow, rm, seat: r.seat, down: r.down, up: r.up, w: r.w, frames: r.held.length, held: r.held, moved, cur: r.cur, chosen, ok });
        const first = r.rows.findIndex((x) => x.down), lift = r.rows.findIndex((x, i) => i > first && !x.down && first >= 0); if (lift > 0) out.records.push({ cell: `press ${cell}`, row: shadow ? "shadow root" : "page", phase: "the glide after the choice", w: 390, how: "press", take, reduced: rm, rows: r.rows.slice(Math.max(0, lift - 1)) });
        console.log(`press15 ${eng} ${label}${PLANT ? " plant" : ""} ${cell}${rm ? " reduced" : ""}${shadow ? " shadow" : ""} take ${take}: page ${r.seat} at ${r.down} at the down, ${r.up} at the up, ${r.held.length} frames held, moved ${moved} px; current ${r.cur} -> ${ok ? "GREEN" : moved > 0.5 ? "RED, it moves under the button" : "RED, not chosen"}`);
        return ok;
    } finally { await c.close(); }
}
let red = 0;
try {
    if (cells.includes("rm")) for (const rm of [true, false]) for (const sh of [false, true]) for (let k = 1; k <= Math.max(1, Math.round(takes / 4)); k++) if (!(await one("rm", k, sh, rm))) red++;
    if (cells.includes("glide")) for (let k = 1; k <= takes; k++) { let r = null; for (let n = 0; r === null && n < 5; n++) r = await one("glide", k, k % 2 === 0, false); if (!r) red++; }
} finally { await b.close(); writeFileSync(outFile, JSON.stringify(out)); console.log(`${eng} ${label}: ${out.takes.length} takes, ${red} RED`); }
