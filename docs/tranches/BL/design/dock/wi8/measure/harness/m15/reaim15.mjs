// reaim15.mjs: the fifteenth pass, H.2 (RU-476). m14/reaim14.mjs without its +90 ms take, which reads the travel and not the
// leg (the seat has moved on from the place read a frame before): it is printed so in the record and leaves the list.
// reaim14.mjs's header follows.
// reaim14.mjs <chromium|webkit> <wdist-dir> <out.json>: MEASURE-14 part H.3 (RU-407: RU-348's re-aim leg in a browser,
// verify-13 refutation 9). The invitation-form page with two capsule seats, 1440 fine: the folded dock opened by a press
// on its face (a press's flip sets the capsule's race mark, RU-348), then the pointer moved onto a capsule seat (more than
// REAIM_PX, 6 px, from where the flip found it) and that seat pressed at +d ms after the open (d 90, 160, 240): the
// press must reach the seat and act (its click lands on it). Per take: the race mark at the press, the pointer's
// distance from the flip point, what is under the pointer, and whether the seat's click landed. A control take presses
// the capsule seat without moving first (the pointer at the flip point): the race keeps the press off the seat there.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { extname, join } from "node:path";
import { launch14, sleep } from "../m14/dock14.mjs";
import { rendererOf } from "../m14/blur14.mjs";
const [eng, dist, outFile] = process.argv.slice(2);
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const b = await launch14(eng); const out = { engine: eng, renderer: rendererOf(b, eng), takes: [] };
try {
    for (const moved of [true, false]) for (const d of [160, 240]) {
        const c = await b.newContext({ viewport: { width: 1440, height: 900 } });
        await c.route("http://w.test/**", (r) => { const p = new URL(r.request().url()).pathname.replace(/^\//, "") || "index.html"; const f = join(dist, p); return existsSync(f) ? r.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) }) : r.fulfill({ status: 404, body: "" }); });
        try {
            const p = await c.newPage(); await p.goto("http://w.test/?n=6&mount=closed&compact=0&cur=1&capn=2");
            await p.waitForFunction(() => !!window.__root?.querySelector(".glass-dock"), null, { timeout: 15000 }); await sleep(800);
            await p.mouse.move(8, 120); await sleep(300);
            const face = await p.evaluate(() => { const r = window.__root.querySelector(".glass-dock .dock-layer--summary, .glass-dock").getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
            await p.evaluate(() => { window.__capClicks = []; window.__root.addEventListener("click", (e) => { const s = e.composedPath().find((n) => n instanceof Element && n.closest?.(".dock-capsule") && n.matches?.("button, [role=button], a")); if (s) window.__capClicks.push(s.getAttribute("aria-label") || s.textContent.trim().slice(0, 20)); }, true); });
            await p.mouse.move(face.x, face.y); await p.mouse.down(); await p.mouse.up();
            const t0 = Date.now();
            // the capsule seat's centre once the capsule is laid out (it comes in as the dock opens)
            let cap = null; for (let k = 0; k < 20 && !cap; k++) { cap = await p.evaluate(() => { const s = window.__root.querySelector(".glass-dock .dock-capsule button, .glass-dock .dock-capsule [role=button]"); if (!s) return null; const r = s.getBoundingClientRect(); return r.width > 4 ? { x: r.left + r.width / 2, y: r.top + r.height / 2, name: s.getAttribute("aria-label") || s.textContent.trim().slice(0, 20) } : null; }); if (!cap) await sleep(10); }
            if (!cap) { out.takes.push({ moved, d, error: "no capsule seat" }); console.log(`reaim15 ${eng} ${moved ? "moved" : "control"} +${d}: no capsule seat`); continue; }
            const wait = d - (Date.now() - t0); if (wait > 0) await sleep(wait);
            // the capsule seat's centre again in the frame before the move (the seats travel while the dock opens)
            if (moved) cap = await p.evaluate(() => new Promise((res) => requestAnimationFrame(() => { const s = window.__root.querySelector(".glass-dock .dock-capsule button, .glass-dock .dock-capsule [role=button]"); const r = s.getBoundingClientRect(); res({ x: r.left + r.width / 2, y: r.top + r.height / 2, name: s.getAttribute("aria-label") || s.textContent.trim().slice(0, 20) }); })));
            const target = moved ? cap : face;
            if (moved) await p.mouse.move(cap.x, cap.y, { steps: 1 });
            const at = await p.evaluate(([x, y]) => { const d = window.__root.querySelector(".glass-dock"); const u = (window.__root.elementFromPoint ? window.__root : document).elementFromPoint(x, y); return { race: d.hasAttribute("data-press-race"), morph: d.hasAttribute("data-morphing"), under: u ? (u.getAttribute("aria-label") || String(u.className).slice(0, 40)) : null }; }, [target.x, target.y]);
            await p.mouse.down(); await p.mouse.up(); await sleep(500);
            const clicks = await p.evaluate(() => window.__capClicks);
            const dist0 = Math.hypot(target.x - face.x, target.y - face.y);
            const rec = { moved, d, seat: cap.name, distFromFlip: +dist0.toFixed(1), ...at, capsuleClicks: clicks, acts: clicks.length > 0 };
            out.takes.push(rec);
            console.log(`reaim15 ${eng} ${moved ? `moved ${dist0.toFixed(1)} px onto ${cap.name}` : "control: pressed where the flip found the pointer"} at +${d} ms: race ${at.race}, morphing ${at.morph}, under ${at.under}; capsule clicks ${JSON.stringify(clicks)} -> ${moved ? (rec.acts ? "the press acts" : "RED: the press did not act") : (rec.acts ? "a click reached the capsule" : "no capsule click (the race holds it)")}`);
        } finally { await c.close(); }
    }
} finally { await b.close(); writeFileSync(outFile, JSON.stringify(out, null, 1)); }
