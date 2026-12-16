// rest288.mjs <chromium|webkit> <label=wdist,...> <out.json> [--takes 8] [--only menu,menumid] [--variants as,nosnap]:
// MEASURE-12 part H.4, the resume (RU-288): the cause of WebKit's menu takes that rest one page short of the seat the
// press reached (H.4: 7 of 16, on neither the reached seat nor the current one; six of the seven on the page nearest
// the halt). press12's `menu` and `menumid` scenes, unchanged (the invitation-form page, twelve pages at 390, fine,
// every page seat opening a menu; page 1 current, then page 12, and 60 ms into that glide a press on the whole seat
// nearest the port's middle, or one pitch on), with a timeline per take from the down to 2 s after Escape:
//   every animation frame: the run's offset, its inline `scroll-snap-type` (the composable's snap hold), the deep
//   active element's page (focus through the shadow root), and whether a menu is open;
//   every event at the window, in the capture phase: pointerdown, pointerup, click, focusin, focusout, keydown, and the
//   run's scroll and scrollend, each with the offset and the page it names;
//   on a build planted with diag-carrier, the carrier's log (its aims, halts, writes and seats).
// Variants: `as` the page as built; `nosnap` the run's `scroll-snap-type` held `none` by a page rule with !important
// (the engine's own snap out; the composable's hold and the carrier unchanged). Each take prints where the run
// rests, the halt, the offset after the lift, after Escape and at the end, and the first event after which the
// offset leaves the reached seat's rest. Log <out.json>, with each take's frames and events from the down to 120 ms after
// the up (`win`, `winEvs`).
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { extname, join } from "node:path";
import { createRequire } from "node:module";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const a = process.argv.slice(2); const [eng, labels, outFile] = a;
const TAKES = a.includes("--takes") ? +a[a.indexOf("--takes") + 1] : 8;
const ONLY = a.includes("--only") ? a[a.indexOf("--only") + 1].split(",") : ["menu", "menumid"];
const VARIANTS = a.includes("--variants") ? a[a.indexOf("--variants") + 1].split(",") : ["as", "nosnap"];
const DIST = Object.fromEntries(labels.split(",").map((kv) => kv.split("=")));
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const out = [];
const b = await pw[eng].launch(eng === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {});
try {
    for (const [label, dist] of Object.entries(DIST)) for (const variant of VARIANTS) for (const kind of ONLY) for (const shadow of [false, true]) for (let take = 1; take <= TAKES; take++) {
        const c = await b.newContext({ viewport: { width: 390, height: 844 } });
        try {
            await c.route("http://w.test/**", (r) => { const p = new URL(r.request().url()).pathname.replace(/^\//, "") || "index.html"; const f = join(dist, p); return existsSync(f) ? r.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) }) : r.fulfill({ status: 404, body: "" }); });
            const p = await c.newPage();
            await p.goto(`http://w.test/?n=12&mount=open&compact=0&cur=1&menu=all${shadow ? "&shadow=1" : ""}`);
            await p.waitForFunction(() => !!window.__root?.querySelector(".glass-dock"), null, { timeout: 15000 });
            if (variant === "nosnap") await p.evaluate(() => { const st = document.createElement("style"); st.textContent = ".glass-dock .dock-run { scroll-snap-type: none !important; }"; (window.__root instanceof ShadowRoot ? window.__root : document.head).appendChild(st); });
            await p.evaluate(() => window.__dock?.keepOpen()); await sleep(1400);
            await p.evaluate(() => {
                const run = window.__root.querySelector(".glass-dock .dock-run");
                const deep = () => { let e = document.activeElement; while (e?.shadowRoot?.activeElement) e = e.shadowRoot.activeElement; return e; };
                const pageOf = (e) => { const s = e?.closest?.("[data-page]"); return s ? +s.getAttribute("data-page") : null; };
                const T0 = performance.now(); window.__t0 = T0; window.__tl = []; window.__evs = []; window.__h12 = [];
                const menuOpen = () => !!document.querySelector("[role=menu][data-state=open]") || !!window.__root.querySelector?.("[role=menu][data-state=open]");
                const tick = () => { window.__tl.push({ t: +(performance.now() - T0).toFixed(1), pos: +run.scrollLeft.toFixed(2), snap: run.style.getPropertyValue("scroll-snap-type") || "", act: pageOf(deep()), menu: menuOpen() }); if (window.__tl.length < 900) requestAnimationFrame(tick); };
                requestAnimationFrame(tick);
                const note = (ty, e) => { const path = e.composedPath?.() ?? []; const s = path.find((n) => n instanceof Element && n.hasAttribute("data-page")); window.__evs.push({ t: +(performance.now() - T0).toFixed(1), ty, page: s ? +s.getAttribute("data-page") : null, pos: +run.scrollLeft.toFixed(2), key: e.key }); };
                for (const ty of ["pointerdown", "pointerup", "click", "focusin", "focusout", "keydown"]) addEventListener(ty, (e) => note(ty, e), true);
                run.addEventListener("scroll", (e) => note("scroll", e)); run.addEventListener("scrollend", (e) => note("scrollend", e));
            });
            await p.evaluate(() => window.__setCur(12));
            await sleep(60);
            const tgt = await p.evaluate((mid1) => new Promise((res) => requestAnimationFrame(() => { const run = window.__root.querySelector(".glass-dock .dock-run"); const port = run.getBoundingClientRect(); const mid = port.left + port.width / 2; const seats = [...run.querySelectorAll("[data-page]")].filter((e) => { const r = e.getBoundingClientRect(); return r.left >= port.left - 0.5 && r.right <= port.right + 0.5; }).map((e) => ({ e, r: e.getBoundingClientRect() })); seats.sort((x, y) => Math.abs(x.r.left + x.r.width / 2 - mid) - Math.abs(y.r.left + y.r.width / 2 - mid)); let s = seats[0]; if (!s) return res(null); const nearest = +s.e.getAttribute("data-page"); if (mid1) { const on = [...run.querySelectorAll("[data-page]")].find((e) => +e.getAttribute("data-page") === nearest + 1); const r = on?.getBoundingClientRect(); if (r && r.left >= port.left - 0.5 && r.right <= port.right + 0.5) s = { e: on, r }; } res({ x: s.r.left + s.r.width / 2, y: s.r.top + s.r.height / 2, page: +s.e.getAttribute("data-page"), nearest }); })), kind === "menumid");
            if (!tgt) { out.push({ label, variant, kind, shadow, take, error: "no whole seat" }); continue; }
            await p.mouse.move(tgt.x, tgt.y); await p.mouse.down(); await sleep(300); await p.mouse.up();
            await sleep(700); const tEsc = await p.evaluate(() => +(performance.now() - window.__t0).toFixed(1)); await p.keyboard.press("Escape"); await sleep(2000);
            const r = await p.evaluate((reached) => { const run = window.__root.querySelector(".glass-dock .dock-run"); const port = run.getBoundingClientRect(); const max = run.scrollWidth - run.clientWidth; const restOf = (pg) => { const s = run.querySelector(`[data-page="${pg}"]`); const q = s.getBoundingClientRect(); return +Math.min(Math.max(run.scrollLeft + q.left + q.width / 2 - (port.left + port.width / 2), 0), max).toFixed(2); }; const pitch = (() => { const s1 = run.querySelector('[data-page="1"]').getBoundingClientRect(), s2 = run.querySelector('[data-page="2"]').getBoundingClientRect(); return s2.left - s1.left; })(); return { pos: +run.scrollLeft.toFixed(2), cur: window.__cur(), curRest: restOf(window.__cur()), pitch, rests: Object.fromEntries([...run.querySelectorAll("[data-page]")].map((s) => [s.getAttribute("data-page"), restOf(+s.getAttribute("data-page"))])), tl: window.__tl, evs: window.__evs, h12: window.__h12 ?? [] }; }, tgt.page);
            const down = r.evs.find((e) => e.ty === "pointerdown"); const reached = down?.page ?? null;
            const reachedRest = reached != null ? r.rests[String(reached)] : null;
            const restsOn = reachedRest != null && Math.abs(r.pos - reachedRest) <= 0.5 ? "the reached seat" : Math.abs(r.pos - r.curRest) <= 0.5 ? "the current seat" : `neither (offset ${r.pos}; the page there ${Object.entries(r.rests).find(([, v]) => Math.abs(v - r.pos) <= 0.5)?.[0] ?? "none"})`;
            const up = r.evs.find((e) => e.ty === "pointerup");
            const at = (t) => { let f = null; for (const x of r.tl) if (x.t <= t) f = x; return f; };
            const halt = r.h12.filter((h) => h.k === "halt").map((h) => +(+h.written).toFixed(2));
            // the first event after which the offset stands off the reached seat's rest and never comes back
            let leave = null;
            if (reachedRest != null) { const offFrames = r.tl.filter((x) => x.t > (up?.t ?? 0) && Math.abs(x.pos - reachedRest) > 0.5); if (offFrames.length && Math.abs(r.pos - reachedRest) > 0.5) { const lastOn = [...r.tl].reverse().find((x) => Math.abs(x.pos - reachedRest) <= 0.5); const from = lastOn ? lastOn.t : up?.t ?? 0; leave = { from, before: r.evs.filter((e) => e.t <= from + 20 && e.t >= from - 120).map((e) => `${e.ty}@${e.t}${e.page ? "#" + e.page : ""}`).slice(-6) }; } }
            const focusIns = r.evs.filter((e) => e.ty === "focusin").map((e) => `${e.t}#${e.page}`);
            const scrollAfterEsc = r.evs.filter((e) => e.t > tEsc && (e.ty === "scroll" || e.ty === "scrollend"));
            const rec = { label, variant, kind, shadow, take, target: tgt.page, nearest: tgt.nearest, reached, reachedRest, halt, afterUp: at((up?.t ?? 0) + 650)?.pos, beforeEsc: at(tEsc)?.pos, end: r.pos, restsOn, cur: r.cur, curRest: r.curRest, pitch: r.pitch, focusIns, snapHeldAtEsc: at(tEsc)?.snap, activeAtEsc: at(tEsc)?.act, menuAtEsc: at(tEsc)?.menu, scrollAfterEsc: scrollAfterEsc.length, firstScrollAfterEsc: scrollAfterEsc[0] ?? null, leave, carrier: r.h12.filter((h) => ["aim", "halt", "seat"].includes(h.k)).slice(-8) };
            // the window from the down to 120 ms after the up: each frame's offset, and every event with the offset it saw
            // (the engine's own scroll on the down's focus shows here as scroll events no carrier aim or halt explains)
            if (down && up) { rec.win = r.tl.filter((x) => x.t >= down.t - 20 && x.t <= up.t + 120).map((x) => [x.t, x.pos]); rec.winEvs = r.evs.filter((e) => e.t >= down.t - 20 && e.t <= up.t + 120).map((e) => `${e.t} ${e.ty}${e.page != null ? "#" + e.page : ""} @${e.pos}`); }
            out.push(rec);
            console.log(`${eng} ${label} ${variant} ${kind}${shadow ? " shadow" : ""} #${take}: pressed ${reached ?? "a gap"} (target ${tgt.page}, nearest ${tgt.nearest}); halt ${halt.join(",") || "-"}; offset after the lift ${rec.afterUp}, at Escape ${rec.beforeEsc} (snap "${rec.snapHeldAtEsc}", focus on ${rec.activeAtEsc}, menu ${rec.menuAtEsc}), end ${r.pos} -> ${restsOn}; reached's rest ${reachedRest}; focusin ${focusIns.join(" ") || "none"}; ${scrollAfterEsc.length} scroll events after Escape${leave ? `; left the reached seat's rest at ${leave.from} ms after ${leave.before.join(", ")}` : ""}`);
        } finally { await c.close(); }
    }
} finally { await b.close(); writeFileSync(outFile, JSON.stringify(out, null, 1)); }
