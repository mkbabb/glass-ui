// press13.mjs: MEASURE-13 part H.3, RU-345 as amended M4: m12/press12.mjs with `--dpr <n>` (the context's device scale,
// default 1) and the halt's record widened (`loop`, the offset the loop held with its fraction before the halt, beside
// `written` and `shown`), read on a build planted with diag13-halt (m13/plant13.py). Nothing else changes.
// press12.mjs <chromium|webkit> <label=wdist,...> <out.json> [--takes 8] [--only glide,menu,menumid]: MEASURE-12 part H.1/H.3/H.4
// (RU-287, RU-288). The invitation-form page, twelve pages at 390, fine, page and shadow root; the page moves the
// current page from 1 to 12 and the cell presses during that glide:
//   glide    RU-287's restated pointer-press variant (hard cell 5, B1): 60 ms into the glide, in one animation frame the
//            page reads the whole seat nearest the port's middle and its centre, and the pointer goes down there at once
//            (the down's point is the pressed seat's centre in the frame the down is dispatched); held 300 ms, lifted.
//            Per take: the seat the pointerdown's composed path holds (a take whose down lands in a gap is printed apart,
//            RU-288 judges the gap), that seat's left edge at the down and at the up (bound 0.5 px), whether it is chosen;
//            and, on a build planted with diag-carrier, the carrier's halt (the offset written, with its fraction, and the
//            offset the run shows after the write) for RU-287's cause read.
//   menu     RU-288's press-glide variant (`menu=all`: every page seat opens a menu and moves no `aria-current`), pressed
//            on the whole seat nearest the port's middle; per take the events at the window with the seat each
//            composed path holds (page and shadow root alike), the seat under the pointer at the down, the run's offset
//            under the held button (bound 0.5 px), and after the lift and Escape where the run rests: on the seat the
//            press reached or on the current seat, never a third.
//   menumid  RU-288's off-middle scene: the same, pressed on the whole seat one pitch off the port's middle toward the
//            glide's end, so the seat reached and the nearest seat differ and ru239-settle can bite.
// One browser per run, a context per take, closed in finally; WebKit 2287.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { extname, join } from "node:path";
import { createRequire } from "node:module";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const a = process.argv.slice(2); const [eng, labels, outFile] = a;
const TAKES = a.includes("--takes") ? +a[a.indexOf("--takes") + 1] : 8;
const ONLY = a.includes("--only") ? a[a.indexOf("--only") + 1].split(",") : ["glide", "menu", "menumid"];
const DIST = Object.fromEntries(labels.split(",").map((kv) => kv.split("=")));
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const DPR = process.argv.includes("--dpr") ? +process.argv[process.argv.indexOf("--dpr") + 1] : 1;
const out = [];
const b = await pw[eng].launch(eng === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {});
try {
    for (const [label, dist] of Object.entries(DIST)) for (const kind of ONLY) for (const shadow of [false, true]) for (let take = 1; take <= TAKES; take++) {
        const c = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: DPR });
        try {
            await c.route("http://w.test/**", (r) => { const p = new URL(r.request().url()).pathname.replace(/^\//, "") || "index.html"; const f = join(dist, p); return existsSync(f) ? r.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) }) : r.fulfill({ status: 404, body: "" }); });
            const p = await c.newPage();
            await p.goto(`http://w.test/?n=12&mount=open&compact=0&cur=1${kind !== "glide" ? "&menu=all" : ""}${shadow ? "&shadow=1" : ""}`);
            await p.waitForFunction(() => !!window.__root?.querySelector(".glass-dock"), null, { timeout: 15000 });
            await p.evaluate(() => window.__dock?.keepOpen()); await sleep(1400);
            await p.evaluate(() => {
                const seatOf = (e) => { const el = e.composedPath().find((n) => n instanceof Element && n.hasAttribute("data-page")); return el ? +el.getAttribute("data-page") : null; };
                window.__ev = []; window.__h12 = [];
                for (const ty of ["pointerdown", "pointerup", "click"]) addEventListener(ty, (e) => { const s = e.composedPath().find((n) => n instanceof Element && n.hasAttribute("data-page")); if (ty === "pointerdown") window.__downPage = s ? s.getAttribute("data-page") : null; const ds = window.__downPage ? window.__root.querySelector(`[data-page="${window.__downPage}"]`) : null; window.__ev.push({ t: +performance.now().toFixed(1), ty, seat: seatOf(e), left: s ? +s.getBoundingClientRect().left.toFixed(2) : null, downLeft: ds ? +ds.getBoundingClientRect().left.toFixed(2) : null, top: (e.composedPath()[0]?.className ?? "").toString().split(" ")[0] || e.composedPath()[0]?.nodeName, cur: window.__cur() }); }, true);
            });
            const runPos = () => p.evaluate(() => +window.__root.querySelector(".glass-dock .dock-run").scrollLeft.toFixed(2));
            await p.evaluate(() => window.__setCur(12));
            await sleep(60);
            // in one frame: the target seat's centre (the nearest whole seat to the port's middle, or one pitch on for menumid)
            const tgt = await p.evaluate((mid1) => new Promise((res) => requestAnimationFrame(() => { const run = window.__root.querySelector(".glass-dock .dock-run"); const port = run.getBoundingClientRect(); const mid = port.left + port.width / 2; const seats = [...run.querySelectorAll("[data-page]")].filter((e) => { const r = e.getBoundingClientRect(); return r.left >= port.left - 0.5 && r.right <= port.right + 0.5; }).map((e) => ({ e, r: e.getBoundingClientRect() })); seats.sort((x, y) => Math.abs(x.r.left + x.r.width / 2 - mid) - Math.abs(y.r.left + y.r.width / 2 - mid)); let s = seats[0]; if (mid1 && s) { const after = seats.filter((x) => x.r.left > s.r.left).sort((x, y) => x.r.left - y.r.left)[0]; if (after) s = after; } if (!s) return res(null); res({ x: s.r.left + s.r.width / 2, y: s.r.top + s.r.height / 2, page: +s.e.getAttribute("data-page"), nearest: +seats[0].e.getAttribute("data-page"), t: +performance.now().toFixed(1) }); })), kind === "menumid");
            if (!tgt) { out.push({ label, kind, shadow, take, error: "no whole seat" }); continue; }
            await p.mouse.move(tgt.x, tgt.y); await p.mouse.down();
            const pos0 = await runPos(); await sleep(300); const pos1 = await runPos();
            await p.mouse.up(); await sleep(kind === "glide" ? 900 : 700);
            if (kind !== "glide") { await p.keyboard.press("Escape"); await sleep(1500); }
            const ev = await p.evaluate(() => window.__ev);
            const h12 = await p.evaluate(() => (window.__h12 ?? []).filter((e) => e.k === "halt"));
            const rest = await p.evaluate((reached) => { const r = window.__root.querySelector(".glass-dock .dock-run"); const port = r.getBoundingClientRect(); const max = r.scrollWidth - r.clientWidth; const restOf = (pg) => { const s = r.querySelector(`[data-page="${pg}"]`); if (!s) return null; const q = s.getBoundingClientRect(); return +Math.min(Math.max(r.scrollLeft + q.left + q.width / 2 - (port.left + port.width / 2), 0), max).toFixed(2); }; const cur = window.__cur(); return { pos: +r.scrollLeft.toFixed(2), cur, curRest: restOf(cur), reachedRest: reached ? restOf(reached) : null, max }; }, null);
            const down = ev.find((e) => e.ty === "pointerdown"), up = ev.find((e) => e.ty === "pointerup");
            if (down?.seat != null) { const rr = await p.evaluate((pg) => { const r = window.__root.querySelector(".glass-dock .dock-run"); const port = r.getBoundingClientRect(); const s = r.querySelector(`[data-page="${pg}"]`); const q = s.getBoundingClientRect(); return +Math.min(Math.max(r.scrollLeft + q.left + q.width / 2 - (port.left + port.width / 2), 0), r.scrollWidth - r.clientWidth).toFixed(2); }, down.seat); rest.reachedRest = rr; }
            const rec = { label, kind, shadow, take, target: tgt.page, nearest: tgt.nearest, downSeat: down?.seat ?? null, downTop: down?.top, upSeat: up?.seat ?? null, held: +Math.abs(pos1 - pos0).toFixed(2), rest, halt: h12.map((h) => ({ loop: h.loop == null ? null : +h.loop.toFixed(3), written: +h.written.toFixed(3), shown: h.shown, dpr: DPR })) };
            if (kind === "glide") {
                rec.onSeat = rec.downSeat !== null;
                rec.pressedMove = rec.onSeat && down?.left != null && up?.downLeft != null ? +Math.abs(up.downLeft - down.left).toFixed(2) : null;
                rec.chosen = rec.onSeat && rest.cur === rec.downSeat;
                rec.pass = rec.onSeat ? rec.pressedMove !== null && rec.pressedMove <= 0.5 && rec.chosen : null;
            } else {
                rec.restsOn = rest.reachedRest != null && Math.abs(rest.pos - rest.reachedRest) <= 0.5 ? "the reached seat" : rest.curRest != null && Math.abs(rest.pos - rest.curRest) <= 0.5 ? "the current seat" : `neither (offset ${rest.pos}; current's rest ${rest.curRest}, reached's ${rest.reachedRest})`;
                rec.pass = rec.held <= 0.5 && !rec.restsOn.startsWith("neither");
            }
            rec.events = ev.map((e) => `${e.ty}@${e.t} seat ${e.seat} ${e.top} cur ${e.cur}`);
            out.push(rec);
            console.log(`${eng} ${label} ${kind}${shadow ? " shadow" : ""} #${take}: target ${tgt.page} (nearest ${tgt.nearest}), down on ${rec.downSeat ?? "a gap (" + rec.downTop + ")"}, up on ${rec.upSeat}; run held ${rec.held} px${kind === "glide" ? `; pressed seat moved ${rec.pressedMove} px, chosen ${rec.chosen}` : `; rests at ${rest.pos} on ${rec.restsOn}`}${rec.halt.length ? `; halt written ${rec.halt.map((h) => h.written + "/shown " + h.shown).join(", ")}` : ""} -> ${rec.pass === null ? "printed (a gap)" : rec.pass ? "pass" : "FAIL"}`);
        } finally { await c.close(); }
    }
} finally { await b.close(); }
writeFileSync(outFile, JSON.stringify(out, null, 1));
