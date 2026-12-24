// cells15.mjs: the fifteenth pass, H.2 (RU-450). cells12.mjs with `--ringw <px>`, the viewport of w-ringd's cell: at 1440 its run
// fits and draws no clip, so the reserve's plant has nothing to cut; at a width where the run scrolls it has.
// cells12.mjs's header follows.
// cells12.mjs <port> <tag> [--engine chromium|webkit] [--only ...]: MEASURE-12 part H.1/H.3. m11/cells11.mjs with these changes
// and nothing else (log: logs/m12-cells-<tag>.<engine>.json):
//   ringd   RU-292: each frame also reads the ring's painted alpha (the box-shadow colour's alpha times the seat's opacity
//           through its ancestors); the clause reads the frames that paint the ring at 0.1 or more, and prints the rest.
//   hasym   RU-291 (M13): read at device scale 2, on ink: the current seat's glyph and word hidden in a twin shot, the
//           ink is where the two shots differ, and its left and right edges are weighted by the coverage of their
//           column (the edge column's strongest difference against the strongest anywhere), so 0.5 px is one device
//           pixel; the room between the fill's edge and the ink at each end, equal within 0.5 px.
//   toolbar RU-259 (M6): the forced-layout clause becomes two: (1) layouts per height step (the trace's Layout events over
//           the 40 steps), judged against the tip's two; (2) the stack clause (a Layout with a stack inside the dock's
//           chunk), with `--q &ctl=1`'s positive control: a resize handler at rest that writes a style on the dock and
//           reads its box, which the stack clause must label as forced.
//   popnb   RU-257: the run's menu, the run's Popover (m12/dock-wi8.vue's w-trigr-h-pop) and the start Select, each
//           opened by a click at 1440 and 390 (the page's vertical dock below the row under 600 px): every other seat of
//           the dock per frame for 700 ms against its box before (bound 0.5 px).
// cells11's header:
// cells11.mjs <port> <tag> [--engine chromium|webkit] [--only conc,glyph,o427,rail,xfout,ringd,hc1,hasym,indic]: MEASURE-11
// part H. m10/cells10.mjs with these changes and nothing else (log: logs/m12-cells-<tag>.<engine>.json):
//   ringd  RU-249: each phase also prints its frames' median and largest gap (ms); the WebKit leg counts where the
//          largest gap is under 25 ms and is printed otherwise ("printed (largest gap ...)").
//   hasym  RU-251: w-ha, each tab chosen in turn, open at 1440: the current seat's fill (the run mark's box where the run
//          is marked, else the seat's border box) against its glyph and word: the room before the glyph and the room
//          after the word, equal within 0.5 px (a position clause). Plant: ha3pitch (m11/plant11.py).
//   indic  RU-207: 11.2.0's first placement in an entering dock face. w-flow folded, opened by a hover: every frame for
//          900 ms, the layer group's indicator (`.dock-layer-tab-indicator`, useSelectionIndicator) in the entering face where its face shows
//          (opacity over 0.1): its first shown width and its left against its own tab's, against its rest, and the frames
//          it moves after it shows (against its tab, since the entering face carries both). GREEN when it shows at its rest (0.5 px) and moves no more (no glide from its 0 px seed). The drawer
//          and the scaled parent forms are not built (no page cell). Plant: ind-flush.
//   gregg  RU-237: w-gregg (gregg's comfortable-density inputs, block 4 px and inline 6 px, on the dock's wrapper), folded
//          and open, read as conc reads its ends; wanted the open ends at 6 px (the inline input), concentric. The tip
//          is the plant's state (the input ignored, ends from the block pad).
//   toolbar RU-194: w-toolbar (a dock fixed at the window's foot) at 390 by 844, folded and open at rest: the window's
//          height stepped 60 px down over 20 frames (3 px a frame, one step per animation frame) and back: per step the
//          plate's bottom edge against the root's (bound 0 px, 0.05 for subpixel noise), both engines; in Chromium a
//          trace of the run (devtools.timeline): every Layout event with a stack (a layout script forced), counted with
//          its top frame's script and position, and those in the dock's own code (a chunk whose name holds "dock" or
//          "Dock") counted apart. The tip carries the at-rest resize sync, RU-194's plant state.
//   writes RU-241 item 90: w-pill opened by a hover, then folded by a press outside: every style write the page makes
//          (CSSStyleDeclaration's setProperty and the property setters the carrier uses, wrapped by an init script)
//          counted from the press to 1 s after, and those whose value equals the value already there counted apart,
//          by property; and the same for 600 ms at rest after (a parked loop writes nothing).
//   films  RU-193: w-films (atlas's figure head row, its lift as ChartFrame.css has it; `--q &lift=expanded` is the plant,
//          the lift keyed on [data-expanded] alone) at 1440 and 390, fine, light: opened by a hover, then closed by a
//          press outside and, opened again, by Escape. Every frame for 1300 ms from each open and each close: the key's
//          and the figure's boxes against their rest, and the dock's seat in the row (the tools box) against its rest
//          width. GREEN when nothing beside the dock moves (0.5 px) and the seat keeps its rest width in every frame.
//   selexit RU-241 item 99: w-trigr-h at 1440, the start Select opened by a click and an item picked: every frame for 500 ms
//          from the pick, the listbox's box; its move in the first exit frame against its last open one (bound 0.5 px).
//   popnb  RU-241 item 198: w-trigr-h at 1440 and 390, the run's menu and then the start Select opened by a click: every
//          other seat of the dock per frame for 700 ms from the click, against its box before (bound 0.5 px).
//   indscale RU-207: w-indscale, a SegmentedTabs mounted (by a button) inside a parent scaled to 0.8 with its second
//          option current: every frame for 600 ms from the mount, the indicator against its selected tab; GREEN when the
//          first frame it shows is at its rest against the tab (0.5 px) and it moves no more (no glide from its seed).
//   insert RU-195 (Chromium): w-rounded folded at rest; a trace (devtools.timeline with invalidation tracking) over an
//          element inserted at the end of the body, then one in the page's stage, two frames each: every style
//          invalidation the trace names, counted where its node is the dock's (a node name with "dock"), and the
//          UpdateLayoutTree events' element counts. GREEN when no invalidation lands under the dock.
//   vpane  RU-228: w-vpane (a vertical dock whose open face holds an 80 px pane centred on its cross axis), opened by a
//          hover and folded by a press outside, at 1440: per frame the pane's cross start (its left) and its block
//          start while it shows (opacity over 0.1); its move in the fold's first frame (bound 0.5 px; a position clause).
// The second resume adds:
//   drawer  RU-207: w-drawer, a SegmentedTabs (second option current) in a drawer (SheetContent from the right) mounted as
//          the drawer opens: every frame for 900 ms from the click, the indicator against its selected tab while it shows
//          (opacity over 0.1, width over 0.5 px); GREEN when its first shown frame is at its rest against the tab (0.5 px)
//          and it moves no more (no glide from its 0 px seed). Plant: ind-flush.
//   arail11 RU-228 and RU-241: w-arail11 (atlas's rail with Dock.css in place) at 1440, opened by a hover on the crest
//          and folded by a press outside, each for 1100 ms: per frame the plate's four edges against the rail's border
//          box (its root), the root's width, and the reads of the root's box the page makes (getBoundingClientRect on
//          the root, counted per animation frame by an init script: the carrier's syncs read it); in Chromium a trace of
//          each phase, the forced layouts (a Layout with a stack) and those in the dock's chunk. `--q &ride=0` takes the
//          ride out; `--q &xlate=1` is the host translate on `--dock-expand-t` (RU-241: the plate's edge against the rail's
//          box through the close, bound 0.5 px).
// cells10's header:
// cells10.mjs <port> <tag> [--engine chromium|webkit] [--only conc,glyph,o427,rail,xfout,ringd,hc1]: MEASURE-10 part H8,
// the static and per-frame cells the tenth adds. dock-wi8 cells at 1440 by 900 fine, light, unless named; one browser, a
// context per cell, closed in finally; WebKit is 2287. Log: logs/m10-cells-<tag>.<engine>.json; a line per reading.
//   conc   RU-139, RU-188: concentric ends. Per cell and posture, the end seat's centre against the plate end's centre:
//          along the axis, (seat centre - plate start) - r at the start and (plate end - seat centre) - r at the end, r the
//          plate's used corner (its computed radius, clamped to half its cross); on the cross axis, the seat centre
//          against the plate's middle. Open: the first and last visible seats of the showing face. Folded: the same over
//          the visible seats (a persistent seat beside the face) and the folded face's ink (its leaves' union). Cells: w-seat, w-vert, w-cockpit, w-blockpad (only the block padding
//          set: its ends follow it), w-ctl (the controls preset), folded and open; the demo rail (`/foundations`, the
//          sidebar dock, which never folds) open. Bound 0.5 px on each end.
//   glyph  RU-133: every icon-only seat's glyph (its svg's box) against the glyph ratio (`--dock-icon-glyph-ratio`: nine
//          tenths, the controls preset's one half) of the seat's inline size, ± 0.5 px; w-seat, w-slides (2.25rem seat, default row), w-vert, w-cockpit, w-ctl.
//   o427   RU-165: w-seat (each page seat pressed in turn), w-trigr's row (each seat pressed in turn, a menu closed by
//          Escape) and w-ha (each tab chosen in turn): every seat's inline size against its first reading, bound 0 px
//          (0.05 for subpixel noise); and each trigger's mark (its chevron) inside its own box.
//   rail   RU-127: w-arail (atlas's rail form) under a pointer that cannot hover (touch, 1024 by 768): it rests open,
//          collapse() folds it, expand() opens it, and 6.5 s later it has not folded on its own.
//   xfout  RU-181: w-xfout (a DockCrossfade outside any dock, reserve="inline"), its key swapped twice: the host's
//          inline size on every frame for 900 ms after each swap against its rest, bound 0.5 px, and the reserve latched
//          at the peak face (min-inline-size equal to the widest face's scroll width).
//   ringd  RU-146: w-ringd (daraksha's form: compact icon seats, the current one `active` with a 1.5 px ring outside it;
//          &inset=1 for daraksha's shipped inset ring): every frame for 900 ms of an open by hover and of a change of the
//          current seat, whether any part of the current seat's ring box (its border box grown by the ring's spread for an
//          outer ring) lies outside the visible rect the seat's own and its ancestors' clips leave (clip-path insets and
//          non-visible overflow, up to the dock root), bound 0.25 px.
//   hc1    RU-145 hard cell 1: w-atlas-preset in the head row at 375 (pass &reserve=live for its plant): every frame for
//          1200 ms of an open by hover and of a fold by the pointer leaving, the title's and the legend's boxes against
//          their rest, bound 0.5 px. Out-of-flow docks are printed "cannot fail on this build".
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const a = process.argv.slice(2);
const [port, tag] = a;
const engine = a.includes("--engine") ? a[a.indexOf("--engine") + 1] : "chromium";
const only = a.includes("--only") ? a[a.indexOf("--only") + 1].split(",") : ["conc", "glyph", "o427", "rail", "xfout", "ringd", "hc1", "hasym", "indic", "gregg", "toolbar", "vpane", "writes", "films", "selexit", "popnb", "indscale", "insert", "drawer", "arail11"];
const extra = a.includes("--q") ? a[a.indexOf("--q") + 1] : "";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const U = (c, x = "") => `http://127.0.0.1:${port}/?c=dock-wi8&cell=${c}${x}${extra}`;
const CTL = extra.includes("ctl=1");
const out = { engine, tag, port, extra };
const log = (s) => console.log(s);
const fx = (v) => +(+v).toFixed(2);

// in-page: the dock's plate, its posture, the visible seats of the showing face, the folded face's ink
const DOCK = (sel) => {
    const d = document.querySelector(sel);
    const plate = d.querySelector(":scope > .dock-plate");
    const P = plate.getBoundingClientRect();
    const vert = d.classList.contains("vertical") || d.getAttribute("aria-orientation") === "vertical";
    const rad = Math.min(parseFloat(getComputedStyle(plate).borderTopLeftRadius) || 0, Math.min(P.width, P.height) / 2);
    const eop = (e) => { let o = 1; for (let n = e; n && n !== document.documentElement; n = n.parentElement) { const cs = getComputedStyle(n); if (cs.display !== "contents") o *= +cs.opacity; if (cs.visibility === "hidden") return 0; } return o; };
    const open = d.classList.contains("expanded") || !d.classList.contains("collapsed");
    const vis = (e) => { const r = e.getBoundingClientRect(); return r.width > 0.5 && r.height > 0.5 && eop(e) > 0.5 && r.right > P.left && r.left < P.right && r.bottom > P.top && r.top < P.bottom; };
    const seats = [...d.querySelectorAll("[data-glass-dock-seat]")].filter(vis).map((e) => { const r = e.getBoundingClientRect(); return { id: e.getAttribute("data-testid") || e.getAttribute("aria-label") || e.className.split(" ")[0], x: r.left, y: r.top, w: r.width, h: r.height, cx: r.left + r.width / 2, cy: r.top + r.height / 2 }; });
    const sum = d.querySelector(".dock-layer--summary");
    let ink = null;
    if (sum && vis(sum)) {
        const leaves = [...sum.querySelectorAll("*")].filter((e) => (e.children.length === 0 || e instanceof SVGSVGElement) && !(e.parentElement?.closest("svg")) && vis(e));
        if (leaves.length) { const rs = leaves.map((e) => e.getBoundingClientRect()); const l = Math.min(...rs.map((r) => r.left)), t = Math.min(...rs.map((r) => r.top)), r = Math.max(...rs.map((r) => r.right)), b = Math.max(...rs.map((r) => r.bottom)); ink = { x: l, y: t, w: r - l, h: b - t, cx: (l + r) / 2, cy: (t + b) / 2 }; }
    }
    const cs = getComputedStyle(d);
    return { open: d.classList.contains("expanded"), folded: d.classList.contains("collapsed"), vert, P: { x: P.left, y: P.top, w: P.width, h: P.height }, rad, seats, ink, padB: cs.paddingBlockStart, padI: cs.paddingInlineStart, tokB: cs.getPropertyValue("--dock-padding-block").trim(), tokI: cs.getPropertyValue("--dock-padding-inline").trim() };
};
const ends = (s, posture) => {
    const { P, rad, vert } = s;
    const A = vert ? "cy" : "cx", C = vert ? "cx" : "cy";
    const p0 = vert ? P.y : P.x, p1 = vert ? P.y + P.h : P.x + P.w, mid = vert ? P.x + P.w / 2 : P.y + P.h / 2;
    let first, last;
    const ss = [...s.seats, ...(posture === "folded" && s.ink ? [{ ...s.ink, id: "face" }] : [])].sort((u, v) => u[A] - v[A]);
    if (!ss.length) return null; first = ss[0]; last = ss.at(-1);
    const start = first[A] - p0 - rad, end = p1 - last[A] - rad;
    return { start: fx(start), end: fx(end), crossStart: fx(first[C] - mid), crossEnd: fx(last[C] - mid), rad: fx(rad), plate: `${fx(P.w)}x${fx(P.h)}`, first: first.id ?? "ink", last: last.id ?? "ink", ok: Math.abs(start) <= 0.5 && Math.abs(end) <= 0.5 };
};
let browser;
try {
    browser = await pw[engine].launch({ headless: true, ...(engine === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {}) });
    const ctx = async (o = {}) => { const c = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: "light", ...o }); return [c, await c.newPage()]; };
    const openByHover = async (p, sel) => {
        const b = await p.locator(sel).boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
        await p.waitForFunction((s) => document.querySelector(s).classList.contains("expanded"), sel, { timeout: 8000 }).catch(() => {});
        await p.waitForFunction((s) => !document.querySelector(s).hasAttribute("data-morphing"), sel, { timeout: 4000 }).catch(() => {});
        await sleep(700);
    };
    const load = async (p, url, sel) => { await p.goto(url); await p.waitForSelector(sel, { timeout: 30000 }); await p.evaluate(() => document.fonts.ready); await p.mouse.move(4, 890); await sleep(900); };

    if (only.includes("conc")) {
        out.conc = [];
        for (const id of ["w-seat", "w-vert", "w-cockpit", "w-blockpad", "w-ctl"]) {
            const [c, p] = await ctx();
            try {
                const sel = `[data-testid=${id}]`;
                await load(p, U(id), sel);
                const f = await p.evaluate(DOCK, sel);
                await openByHover(p, sel);
                const o = await p.evaluate(DOCK, sel);
                for (const [posture, s] of [["folded", f], ["open", o]]) {
                    const e = ends(s, posture);
                    out.conc.push({ cell: id, posture, read: s.folded ? "folded" : s.open ? "open" : "rest", pad: `block ${s.padB} inline ${s.padI}`, ...e });
                    log(`conc ${id} ${posture}${(posture === "folded") !== s.folded ? ` (read ${s.folded ? "folded" : "open"})` : ""}: ${e ? `start ${e.start} end ${e.end} (cross ${e.crossStart}/${e.crossEnd}), r ${e.rad}, plate ${e.plate}, ${e.first} .. ${e.last}, padding block ${s.padB} inline ${s.padI} -> ${e.ok ? "pass" : "FAIL"}` : "no seat read"}`);
                }
            } finally { await c.close(); }
        }
        // the demo rail (glass.babb.dev's sidebar, collapse false)
        const [c, p] = await ctx();
        try {
            const sel = "[data-testid=sidebar-dock-collapsible]";
            await p.goto(`http://127.0.0.1:${port}/foundations`); await p.waitForSelector(sel, { timeout: 30000 }); await p.evaluate(() => document.fonts.ready); await p.mouse.move(900, 450); await sleep(1200);
            const s = await p.evaluate(DOCK, sel);
            const e = ends(s, "open");
            out.conc.push({ cell: "demo rail", posture: "open", pad: `block ${s.padB} inline ${s.padI}`, ...e });
            log(`conc demo-rail open: ${e ? `start ${e.start} end ${e.end} (cross ${e.crossStart}/${e.crossEnd}), r ${e.rad}, plate ${e.plate}, ${e.first} .. ${e.last}, padding block ${s.padB} inline ${s.padI} -> ${e.ok ? "pass" : "FAIL"}` : "no seat read"}`);
        } catch (err) { log(`conc demo-rail: not read (${String(err).slice(0, 120)})`); } finally { await c.close(); }
    }

    if (only.includes("glyph")) {
        out.glyph = [];
        for (const id of ["w-seat", "w-slides", "w-vert", "w-cockpit", "w-ctl"]) {
            const [c, p] = await ctx();
            try {
                const sel = `[data-testid=${id}]`;
                await load(p, U(id), sel); await openByHover(p, sel);
                const rows = await p.evaluate((sel) => {
                    const d = document.querySelector(sel);
                    const probe = document.createElement("div"); probe.style.cssText = "position:absolute;inline-size:var(--dock-control-size);block-size:0;visibility:hidden"; d.appendChild(probe);
                    const cs = probe.getBoundingClientRect().width; probe.remove();
                    return [...d.querySelectorAll("[data-glass-dock-seat]")].filter((s) => { const r = s.getBoundingClientRect(); return r.width > 0 && s.querySelectorAll("svg").length === 1 && !s.querySelector(".dock-word") && s.textContent.trim() === ""; }).map((s) => {
                        const r = s.getBoundingClientRect(), g = s.querySelector("svg").getBoundingClientRect();
                        return { seat: s.getAttribute("aria-label"), seatW: +r.width.toFixed(2), glyph: +g.width.toFixed(2), controlSize: +cs.toFixed(2), ratio: getComputedStyle(s).getPropertyValue("--dock-icon-glyph-ratio").trim(), tokGlyph: getComputedStyle(s).getPropertyValue("--dock-icon-glyph").trim().slice(0, 40) };
                    });
                }, sel);
                for (const r of rows) { r.want = +((parseFloat(r.ratio) || 0.9) * r.seatW).toFixed(2); r.off = +(r.glyph - r.want).toFixed(2); r.ok = Math.abs(r.off) <= 0.5; }
                out.glyph.push({ cell: id, rows });
                const worst = rows.reduce((m, r) => (Math.abs(r.off) > Math.abs(m.off) ? r : m), rows[0] ?? { off: 0 });
                log(`glyph ${id}: ${rows.length} icon seats, seat ${rows[0]?.seatW} (--dock-control-size ${rows[0]?.controlSize}), glyph ${rows[0]?.glyph} against ${rows[0]?.ratio} of it, ${rows[0]?.want}; worst ${worst?.seat} ${worst?.off} px -> ${rows.every((r) => r.ok) ? "pass" : "FAIL"}`);
            } finally { await c.close(); }
        }
    }

    if (only.includes("o427")) {
        out.o427 = [];
        const widths = (sel) => document.querySelectorAll(sel).length && [...document.querySelector(sel).querySelectorAll("[data-glass-dock-seat]")].filter((s) => s.getBoundingClientRect().width > 0).map((s) => [s.getAttribute("data-testid") || s.getAttribute("aria-label"), +s.getBoundingClientRect().width.toFixed(2)]);
        const marks = (sel) => [...document.querySelector(sel).querySelectorAll(".dock-trigger, [data-glass-dock-seat]")].map((s) => { const ch = s.querySelector(".dock-select-trigger__chevron, [data-ha-chev], svg[class*=chevron]"); if (!ch) return null; const r = s.getBoundingClientRect(), m = ch.getBoundingClientRect(); return { seat: s.getAttribute("data-testid") || s.getAttribute("aria-label"), past: +Math.max(r.left - m.left, m.right - r.right, r.top - m.top, m.bottom - r.bottom, 0).toFixed(2) }; }).filter(Boolean);
        const judge = (name, reads, mk) => {
            const base = Object.fromEntries(reads[0].w);
            let worst = 0, at = "";
            for (const r of reads) for (const [k, w] of r.w) { const dlt = Math.abs(w - (base[k] ?? w)); if (dlt > worst) (worst = dlt), (at = `${k} after ${r.chosen}`); }
            const mOut = (mk ?? []).filter((m) => m.past > 0.5);
            out.o427.push({ cell: name, reads, worst: +worst.toFixed(2), at, marks: mk });
            log(`o427 ${name}: largest width change ${worst.toFixed(2)} px (${at || "none"}) over ${reads.length} choices${mk ? `; marks past their seat ${mOut.length} of ${mk.length}${mOut[0] ? ` (${mOut[0].seat} ${mOut[0].past})` : ""}` : ""} -> ${worst <= 0.05 && !mOut.length ? "pass" : "FAIL"}`);
        };
        { // w-seat
            const [c, p] = await ctx();
            try {
                const sel = "[data-testid=w-seat]"; await load(p, U("w-seat"), sel); await openByHover(p, sel);
                const ids = await p.evaluate(() => [...document.querySelectorAll("[data-testid=w-seat] [aria-current], [data-testid=w-seat] [data-testid^=w-seat-]")].map((e) => e.getAttribute("data-testid")).filter((x) => x && !/home|settings/.test(x)));
                const reads = [{ chosen: "rest", w: await p.evaluate(widths, sel) }];
                for (const id of [...new Set(ids)]) { await p.locator(`[data-testid=${id}]`).click(); await sleep(800); reads.push({ chosen: id, w: await p.evaluate(widths, sel) }); }
                judge("w-seat", reads);
            } finally { await c.close(); }
        }
        { // w-trigr's row
            const [c, p] = await ctx();
            try {
                const sel = "[data-testid=w-trigr-h]"; await load(p, U("w-trigr"), sel); await sleep(400);
                const reads = [{ chosen: "rest", w: await p.evaluate(widths, sel) }];
                const n = (await p.evaluate(widths, sel)).length;
                for (let i = 0; i < n; i++) {
                    const b = await p.evaluate(([sel, i]) => { const s = [...document.querySelector(sel).querySelectorAll("[data-glass-dock-seat]")].filter((s) => s.getBoundingClientRect().width > 0)[i]; const r = s.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2, s.getAttribute("data-testid") || s.getAttribute("aria-label")]; }, [sel, i]);
                    await p.mouse.click(b[0], b[1]); await sleep(500); await p.keyboard.press("Escape"); await sleep(600); await p.mouse.move(4, 890); await sleep(300);
                    reads.push({ chosen: b[2], w: await p.evaluate(widths, sel) });
                }
                judge("w-trigr", reads, await p.evaluate(marks, sel));
            } finally { await c.close(); }
        }
        for (const chev of ["", "&chev=ha"]) { // the HA form
            const [c, p] = await ctx();
            try {
                const sel = "[data-testid=w-ha]"; await load(p, U("w-ha", chev), sel); await openByHover(p, sel);
                const reads = [];
                for (const id of ["home", "rooms", "energy", "media", "home"]) { await p.evaluate((id) => document.querySelector(`[data-testid=w-ha-pick-${id}]`).click(), id); await sleep(900); reads.push({ chosen: id, w: await p.evaluate(widths, sel) }); }
                judge(`w-ha${chev}`, reads, await p.evaluate(marks, sel));
            } finally { await c.close(); }
        }
    }

    if (only.includes("rail")) {
        const [c, p] = await ctx({ viewport: { width: 1024, height: 768 }, hasTouch: true, isMobile: true });
        try {
            const sel = "[data-testid=w-arail]";
            await p.goto(U("w-arail")); await p.waitForSelector(sel); await p.evaluate(() => document.fonts.ready); await sleep(1200);
            const post = () => p.evaluate((sel) => { const d = document.querySelector(sel); const r = d.querySelector(":scope > .dock-plate").getBoundingClientRect(); return { posture: d.classList.contains("expanded") ? "open" : d.classList.contains("collapsed") ? "folded" : "rest", plate: `${r.width.toFixed(1)}x${r.height.toFixed(1)}` }; }, sel);
            const hoverNone = await p.evaluate(() => matchMedia("(hover: none)").matches);
            const steps = [["rest", await post()]];
            await p.locator("[data-testid=w-arail-collapse]").tap(); await sleep(1000); steps.push(["collapse()", await post()]);
            await p.locator("[data-testid=w-arail-expand]").tap(); await sleep(1000); steps.push(["expand()", await post()]);
            await sleep(6500); steps.push(["6.5 s later", await post()]);
            const want = ["open", "folded", "open", "open"];
            const ok = steps.every(([, s], i) => s.posture === want[i]);
            out.rail = { hoverNone, steps, want, ok };
            log(`rail w-arail (hover: none ${hoverNone}): ${steps.map(([k, s]) => `${k} ${s.posture} ${s.plate}`).join(" | ")}; want ${want.join(", ")} -> ${ok ? "pass" : "FAIL"}`);
        } finally { await c.close(); }
    }

    if (only.includes("xfout")) {
        const [c, p] = await ctx();
        try {
            const sel = "[data-testid=w-xfout-host]"; await load(p, U("w-xfout"), sel);
            const rest = await p.evaluate(() => { const h = document.querySelector("[data-testid=w-xfout-host]").getBoundingClientRect(), x = document.querySelector("[data-testid=w-xfout]"); const faces = [...document.querySelectorAll(".wi8-xfout-face")].map((f) => f.scrollWidth); return { host: +h.width.toFixed(2), min: getComputedStyle(x).minInlineSize, faces }; });
            const swaps = [];
            for (const id of ["long", "short"]) {
                const fr = await p.evaluate((id) => new Promise((res) => { const h = document.querySelector("[data-testid=w-xfout-host]"), rows = [], t0 = performance.now(); const tick = () => { rows.push(+h.getBoundingClientRect().width.toFixed(2)); if (performance.now() - t0 < 900) requestAnimationFrame(tick); else res(rows); }; document.querySelector(`[data-testid=w-xfout-${id}]`).click(); requestAnimationFrame(tick); }), id);
                const min = await p.evaluate(() => getComputedStyle(document.querySelector("[data-testid=w-xfout]")).minInlineSize);
                swaps.push({ to: id, frames: fr.length, lo: Math.min(...fr), hi: Math.max(...fr), min });
            }
            const worst = Math.max(...swaps.map((s) => Math.max(Math.abs(s.hi - rest.host), Math.abs(s.lo - rest.host))));
            out.xfout = { rest, swaps, worst, ok: worst <= 0.5 };
            log(`xfout: rest host ${rest.host} px, reserve ${rest.min} (faces ${rest.faces.join(", ")}); ${swaps.map((s) => `to ${s.to}: host ${s.lo}..${s.hi} over ${s.frames} frames, reserve ${s.min}`).join(" | ")}; largest change ${worst.toFixed(2)} px -> ${worst <= 0.5 ? "pass" : "FAIL"}`);
        } finally { await c.close(); }
    }

    if (only.includes("ringd")) {
        out.ringd = [];
        const RING = () => new Promise((res) => {
            const d = document.querySelector("[data-testid=w-ringd]"), rows = [], t0 = performance.now();
            const tick = () => {
                const s = d.querySelector(".dock-icon-button[data-active]");
                if (s) {
                    const cs = getComputedStyle(s), sh = cs.boxShadow;
                    const m = sh.match(/(-?[\d.]+)px\s+(-?[\d.]+)px\s+(-?[\d.]+)px\s+(-?[\d.]+)px(\s+inset)?|inset.*?(-?[\d.]+)px\s+(-?[\d.]+)px\s+(-?[\d.]+)px\s+(-?[\d.]+)px/);
                    const inset = /inset/.test(sh), spread = m ? Math.abs(parseFloat(m[4] ?? m[9] ?? 0)) : 0;
                    const r = s.getBoundingClientRect();
                    const ring = inset ? { l: r.left, t: r.top, r: r.right, b: r.bottom } : { l: r.left - spread, t: r.top - spread, r: r.right + spread, b: r.bottom + spread };
                    let vis = { l: -1e9, t: -1e9, r: 1e9, b: 1e9 }, by = "";
                    for (let n = s; n && n !== d.parentElement; n = n.parentElement) {
                        const ncs = getComputedStyle(n), nb = n.getBoundingClientRect();
                        const cp = ncs.clipPath;
                        if (cp && cp.startsWith("inset(")) {
                            const v = cp.match(/inset\(([^)]*?)(?: round [^)]*)?\)/)[1].trim().split(/\s+/).map(parseFloat);
                            const [it, ir, ib, il] = [v[0], v[1] ?? v[0], v[2] ?? v[0], v[3] ?? v[1] ?? v[0]];
                            const c = { l: nb.left + il, t: nb.top + it, r: nb.right - ir, b: nb.bottom - ib };
                            if (c.l > vis.l) (vis.l = c.l), (by = n.className.split(" ")[0]); if (c.t > vis.t) (vis.t = c.t), (by = n.className.split(" ")[0]); if (c.r < vis.r) (vis.r = c.r), (by = n.className.split(" ")[0]); if (c.b < vis.b) (vis.b = c.b), (by = n.className.split(" ")[0]);
                        }
                        if (n !== s && (ncs.overflowX !== "visible" || ncs.overflowY !== "visible")) {
                            if (ncs.overflowX !== "visible") { if (nb.left > vis.l) (vis.l = nb.left), (by = n.className.split(" ")[0]); if (nb.right < vis.r) (vis.r = nb.right), (by = n.className.split(" ")[0]); }
                            if (ncs.overflowY !== "visible") { if (nb.top > vis.t) (vis.t = nb.top), (by = n.className.split(" ")[0]); if (nb.bottom < vis.b) (vis.b = nb.bottom), (by = n.className.split(" ")[0]); }
                        }
                    }
                    const cut = Math.max(vis.l - ring.l, ring.r - vis.r, vis.t - ring.t, ring.b - vis.b, 0);
                    const seatCut = Math.max(vis.l - r.left, r.right - vis.r, vis.t - r.top, r.bottom - vis.b, 0);
                    let eopS = 1; for (let n = s; n && n !== document.documentElement; n = n.parentElement) eopS *= +getComputedStyle(n).opacity;
                    const ca = (() => { const m2 = sh.match(/rgba?\(([^)]*)\)/) || sh.match(/color\(srgb ([^)]*)\)/); if (!m2) return 1; const parts = m2[1].split(/[ ,/]+/).filter(Boolean); return parts.length >= 4 ? parseFloat(parts[3]) : 1; })();
                    rows.push({ t: +(performance.now() - t0).toFixed(1), seat: s.getAttribute("aria-label"), shadow: sh.slice(0, 50), spread, inset, cut: +cut.toFixed(2), seatCut: +seatCut.toFixed(2), by, op: +getComputedStyle(s).opacity, alpha: +(ca * eopS).toFixed(3), morph: d.hasAttribute("data-morphing") });
                }
                if (performance.now() - t0 < 900) requestAnimationFrame(tick); else res(rows);
            };
            requestAnimationFrame(tick);
        });
        const [c, p] = await ctx(a.includes("--ringw") ? { viewport: { width: +a[a.indexOf("--ringw") + 1], height: 900 } } : {});
        try {
            const sel = "[data-testid=w-ringd]"; await load(p, U("w-ringd"), sel);
            const b = await p.locator(sel).boundingBox();
            const openP = p.evaluate(RING); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); const open = await openP;
            await sleep(600);
            const chP = p.evaluate(RING); await p.evaluate(() => document.querySelector("[data-testid=w-ringd-3]").click()); const change = await chP;
            for (const [k, fr] of [["open", open], ["current changes", change]]) {
                // the ring is judged where its seat shows whole; a frame whose seat is itself cut (the lane still
                // revealing it) is counted apart
                const faint = fr.filter((f) => f.spread > 0 && f.cut > 0.25 && f.seatCut <= 0.25 && f.alpha < 0.1).length;
                const bad = fr.filter((f) => f.spread > 0 && f.cut > 0.25 && f.seatCut <= 0.25 && f.alpha >= 0.1), hidden = fr.filter((f) => f.seatCut > 0.25), shadows = [...new Set(fr.map((f) => f.shadow))];
                const gaps = fr.slice(1).map((f, i) => f.t - fr[i].t).sort((x, y) => x - y);
                const gMed = gaps.length ? +gaps[gaps.length >> 1].toFixed(1) : null, gMax = gaps.length ? +gaps.at(-1).toFixed(1) : null;
                const counts = engine !== "webkit" || (gMax !== null && gMax < 25);
                out.ringd.push({ phase: k, frames: fr.length, gapMedian: gMed, gapLargest: gMax, counts, cut: bad.length, seatCut: hidden.length, worst: Math.max(0, ...bad.map((f) => f.cut)), first: bad[0] ?? null, shadows });
                log(`ringd ${k}: ${fr.length} frames with a current seat (${[...new Set(fr.map((f) => f.seat))].join(", ")}), gaps median ${gMed} largest ${gMax} ms, shadows ${shadows.join(" / ")}; the seat itself cut on ${hidden.length}; the ring cut on a whole seat where it paints at 0.1 or more on ${bad.length} (and under 0.1 on ${faint}, printed)${bad[0] ? ` (first t ${bad[0].t} by ${bad[0].by}, ${bad[0].cut} px at alpha ${bad[0].alpha}; worst ${Math.max(...bad.map((f) => f.cut))} px)` : ""} -> ${bad.length ? "FAIL" : counts ? "pass" : `printed (largest gap ${gMax} ms)`}`);
            }
        } finally { await c.close(); }
    }

    if (only.includes("hc1")) {
        const [c, p] = await ctx({ viewport: { width: 375, height: 800 } });
        try {
            const sel = "[data-testid=w-atlas-preset]"; await load(p, U("w-atlas-preset"), sel);
            const FR = (ms) => new Promise((res) => { const q = (s) => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return [r.left, r.top, r.width, r.height]; }; const rows = [], t0 = performance.now(); const tick = () => { rows.push({ t: performance.now() - t0, title: q("[data-testid=w-atlas-preset-title]"), legend: q("[data-testid=w-atlas-preset-legend]"), body: q("[data-testid=w-atlas-preset-body]") }); if (performance.now() - t0 < ms) requestAnimationFrame(tick); else res(rows); }; requestAnimationFrame(tick); });
            const b = await p.locator(sel).boundingBox();
            const oP = p.evaluate(FR, 1200); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); const open = await oP;
            await sleep(500);
            const fP = p.evaluate(FR, 1200); await p.mouse.move(4, 790); const fold = await fP;
            const res = [];
            for (const [k, fr] of [["open", open], ["fold", fold]]) {
                let worst = 0, what = "";
                for (const f of fr) for (const key of ["title", "legend", "body"]) { const r0 = fr[0][key], r1 = f[key]; if (!r0 || !r1) continue; const dl = Math.max(...r1.map((v, i) => Math.abs(v - r0[i]))); if (dl > worst) (worst = dl), (what = `${key} at ${f.t.toFixed(0)} ms`); }
                res.push({ phase: k, frames: fr.length, worst: +worst.toFixed(2), what });
            }
            out.hc1 = { res, ok: res.every((r) => r.worst <= 0.5) };
            log(`hc1 w-atlas-preset head row${extra ? ` (${extra})` : ""}: ${res.map((r) => `${r.phase} ${r.frames} frames, largest move ${r.worst} px${r.what ? ` (${r.what})` : ""}`).join(" | ")} -> ${out.hc1.ok ? "pass" : "FAIL"}; out-of-flow docks: cannot fail on this build`);
        } finally { await c.close(); }
    }

    if (only.includes("hasym")) {
        // RU-291 (M13): on ink at device scale 2, coverage-weighted
        out.hasym = [];
        const [c, p] = await ctx({ deviceScaleFactor: 2 });
        try {
            const sel = "[data-testid=w-ha]"; await load(p, U("w-ha"), sel);
            const ids = await p.evaluate(() => [...document.querySelectorAll("[data-testid^=w-ha-pick-]")].map((b) => b.getAttribute("data-testid").slice(10)));
            for (const id of ids) {
                await p.evaluate((i) => document.querySelector(`[data-testid=w-ha-pick-${i}]`).click(), id);
                await sleep(300); await openByHover(p, sel);
                const box = await p.evaluate((i) => {
                    const d = document.querySelector("[data-testid=w-ha]"); const s = d.querySelector(`[data-testid=w-ha-${i}]`); if (!s) return null;
                    const run = s.closest(".dock-run"); const mark = run?.hasAttribute("data-marked") ? run.querySelector(".dock-run-mark") : null;
                    const F = (mark && mark.getBoundingClientRect().width > 0.5 ? mark : s).getBoundingClientRect();
                    return { fill: mark ? "mark" : "seat", l: F.left, r: F.right, t: F.top, b: F.bottom };
                }, id);
                if (!box) { out.hasym.push({ tab: id, missing: true, ok: false }); continue; }
                // the pointer off the dock before the two shots (a hover fill that changes between them is not ink); the dock
                // stays open through its linger
                await p.mouse.move(4, 890); await sleep(900);
                const clip = { x: Math.floor(box.l) - 2, y: Math.floor(box.t), width: Math.ceil(box.r - box.l) + 4, height: Math.ceil(box.b - box.t) };
                const A = (await p.screenshot({ clip })).toString("base64");
                await p.evaluate((i) => { const s = document.querySelector(`[data-testid=w-ha-${i}]`); for (const e of s.querySelectorAll(":scope > svg:not([data-ha-chev]), .dock-word")) e.style.visibility = "hidden"; }, id);
                await sleep(120);
                const B = (await p.screenshot({ clip })).toString("base64");
                await p.evaluate((i) => { const s = document.querySelector(`[data-testid=w-ha-${i}]`); for (const e of s.querySelectorAll(":scope > svg:not([data-ha-chev]), .dock-word")) e.style.visibility = ""; }, id);
                const ink = await p.evaluate(async ([a64, b64]) => {
                    const img = async (b) => { const bm = await createImageBitmap(new Blob([Uint8Array.from(atob(b), (c) => c.charCodeAt(0))], { type: "image/png" })); const cv = new OffscreenCanvas(bm.width, bm.height); const x = cv.getContext("2d", { willReadFrequently: true }); x.drawImage(bm, 0, 0); return x.getImageData(0, 0, bm.width, bm.height); };
                    const IA = await img(a64), IB = await img(b64); const W = IA.width, Hh = IA.height;
                    const col = new Array(W).fill(0);
                    for (let x = 0; x < W; x++) for (let y = 0; y < Hh; y++) { const i = (y * W + x) * 4; const dlt = Math.abs(IA.data[i] - IB.data[i]) + Math.abs(IA.data[i + 1] - IB.data[i + 1]) + Math.abs(IA.data[i + 2] - IB.data[i + 2]); if (dlt > col[x]) col[x] = dlt; }
                    const max = Math.max(...col); if (max < 24) return null;
                    const on = (x) => col[x] > 24;
                    let L = col.findIndex((v, x) => on(x)); let R = W - 1; while (R >= 0 && !on(R)) R--;
                    // coverage-weighted: the edge column counts by its strongest difference against the strongest anywhere
                    const left = L + (1 - col[L] / max), right = R + col[R] / max;
                    return { left, right, w: W };
                }, [A, B]);
                if (!ink) { out.hasym.push({ tab: id, fill: box.fill, noInk: true, ok: false }); log(`hasym w-ha ${id}: no ink read`); continue; }
                // device px within the clip -> CSS px
                const inkL = clip.x + ink.left / 2, inkR = clip.x + ink.right / 2;
                const before = +(inkL - box.l).toFixed(2), after = +(box.r - inkR).toFixed(2);
                const ok = Math.abs(before - after) <= 0.5;
                out.hasym.push({ tab: id, fill: box.fill, fillW: +(box.r - box.l).toFixed(2), before, after, ok });
                log(`hasym w-ha ${id} (ink, device scale 2): ${box.fill} ${(box.r - box.l).toFixed(2)} px, room before the ink ${before}, after it ${after} -> ${ok ? "pass" : "FAIL"}`);
                await p.mouse.move(4, 890); await sleep(400);
            }
        } finally { await c.close(); }
    }

    if (only.includes("indic")) {
        const [c, p] = await ctx();
        try {
            const sel = "[data-testid=w-flow]"; await load(p, U("w-flow"), sel);
            const FR = () => new Promise((res) => {
                const d = document.querySelector("[data-testid=w-flow]"), rows = [], t0 = performance.now();
                const eop = (e) => { let o = 1; for (let n = e; n && n !== document.documentElement; n = n.parentElement) o *= +getComputedStyle(n).opacity; return o; };
                const tick = () => {
                    const ind = d.querySelector(".dock-layer-tab-indicator, .segmented-indicator");
                    if (ind) { const r = ind.getBoundingClientRect(), tab = ind.parentElement?.querySelector("[aria-selected=true], [data-state=active], .is-active")?.getBoundingClientRect(); rows.push({ t: +(performance.now() - t0).toFixed(1), x: +r.left.toFixed(2), w: +r.width.toFixed(2), op: +eop(ind).toFixed(3), tabX: tab ? +tab.left.toFixed(2) : null, tabW: tab ? +tab.width.toFixed(2) : null, tr: getComputedStyle(ind).transition.slice(0, 60) }); }
                    if (performance.now() - t0 < 900) requestAnimationFrame(tick); else res(rows);
                };
                requestAnimationFrame(tick);
            });
            const b = await p.locator(sel).boundingBox();
            const fP = p.evaluate(FR); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); const fr = await fP;
            const shown = fr.filter((f) => f.op > 0.1);
            const rest = fr.at(-1);
            const first = shown[0];
            const rel = (f) => (f.tabX === null ? f.x : f.x - f.tabX); // against its own tab: the face carrying it is not the indicator's glide
            const moves = shown.filter((f) => Math.abs(f.w - rest.w) > 0.5 || Math.abs(rel(f) - rel(rest)) > 0.5);
            const ok = !!first && moves.length === 0;
            out.indic = { frames: fr.length, shown: shown.length, first, rest, moving: moves.length, firstMove: moves[0] ?? null, ok };
            log(`indic w-flow unfold: ${fr.length} frames, the indicator shows on ${shown.length}; first shown ${first ? `x ${first.x} w ${first.w}` : "-"}, rest x ${rest?.x} w ${rest?.w}; ${moves.length} shown frames off the rest${moves[0] ? ` (first t ${moves[0].t}: x ${moves[0].x} w ${moves[0].w})` : ""} -> ${ok ? "pass" : "FAIL"}; the drawer and scaled-parent forms: not built`);
        } finally { await c.close(); }
    }

    if (only.includes("gregg")) {
        out.gregg = [];
        const [c, p] = await ctx();
        try {
            const sel = "[data-testid=w-gregg]";
            await load(p, U("w-gregg"), sel);
            const f = await p.evaluate(DOCK, sel);
            await openByHover(p, sel);
            const o = await p.evaluate(DOCK, sel);
            for (const [posture, st] of [["folded", f], ["open", o]]) {
                const e = ends(st, posture);
                const pad = parseFloat(st.padI);
                const ok = posture === "open" ? !!e && e.ok && Math.abs(pad - 6) <= 0.5 : !!e && e.ok;
                out.gregg.push({ posture, pad: `block ${st.padB} inline ${st.padI}`, ...e, ok });
                log(`gregg ${posture}: ${e ? `start ${e.start} end ${e.end}, r ${e.rad}, plate ${e.plate}, padding block ${st.padB} inline ${st.padI}` : "no seat read"} -> ${ok ? "pass" : "FAIL"}${posture === "open" ? " (wanted inline 6 px)" : ""}`);
            }
        } finally { await c.close(); }
    }

    if (only.includes("toolbar")) {
        out.toolbar = [];
        for (const posture of ["folded", "open"]) {
            const [c, p] = await ctx({ viewport: { width: 390, height: 844 } });
            try {
                const sel = "[data-testid=w-toolbar]";
                await load(p, U("w-toolbar"), sel);
                if (posture === "open") { await openByHover(p, sel); }
                if (CTL) await p.evaluate(() => addEventListener("resize", function h12Control() { const d = document.querySelector("[data-testid=w-toolbar]"); if (!d) return; d.style.marginBottom = (Math.random() * 0.5).toFixed(4) + "px"; void d.getBoundingClientRect().width; }));
                const tracing = engine === "chromium";
                if (tracing) await browser.startTracing(p, { categories: ["devtools.timeline", "disabled-by-default-devtools.timeline", "disabled-by-default-devtools.timeline.stack"] });
                const reads = [];
                const one = async (h) => { await p.setViewportSize({ width: 390, height: h }); const r = await p.evaluate((s) => new Promise((res) => requestAnimationFrame(() => { const d = document.querySelector(s); const pl = d.querySelector(":scope > .dock-plate"); const a = pl.getBoundingClientRect(), b = d.getBoundingClientRect(); res({ plateB: +a.bottom.toFixed(2), rootB: +b.bottom.toFixed(2), open: d.classList.contains("expanded") }); })), sel); reads.push({ h, ...r, off: +Math.abs(r.plateB - r.rootB).toFixed(2) }); };
                for (let k = 1; k <= 20; k++) await one(844 - 3 * k);
                for (let k = 19; k >= 0; k--) await one(844 - 3 * k);
                let forced = null;
                if (tracing) {
                    const buf = await browser.stopTracing();
                    const ev = JSON.parse(buf.toString()).traceEvents ?? [];
                    const lay = ev.filter((e) => e.name === "Layout" && e.args?.beginData?.stackTrace?.length);
                    const top = lay.map((e) => { const f = e.args.beginData.stackTrace[0]; return `${(f.url || "").split("/").pop()}:${f.lineNumber}:${f.columnNumber} ${f.functionName || ""}`; });
                    const dock = lay.filter((e) => e.args.beginData.stackTrace.some((f) => /dock/i.test((f.url || "").split("/").pop())));
                    const ctl = lay.filter((e) => e.args.beginData.stackTrace.some((f) => /h12Control/.test(f.functionName || "")));
                    forced = { layouts: ev.filter((e) => e.name === "Layout").length, perStep: +(ev.filter((e) => e.name === "Layout").length / 40).toFixed(2), all: lay.length, inDock: dock.length, control: ctl.length, tops: [...new Set(top)].slice(0, 8) };
                }
                const worst = Math.max(...reads.map((r) => r.off));
                const ok = worst <= 0.05 && (!forced || (forced.inDock === 0 && forced.perStep <= 2.5 && (!CTL || forced.control > 0)));
                out.toolbar.push({ posture, steps: reads.length, worst, forced, ok, stayed: reads.every((r) => r.open === (posture === "open")) });
                log(`toolbar ${posture}: ${reads.length} height steps, the plate's bottom off the root's by at most ${worst} px; ${forced ? `${forced.layouts} layouts traced, ${forced.all} with a stack (forced), ${forced.inDock} with a frame in the dock's chunk (${forced.tops.join(" | ")})` : "forced layouts: Chromium's (not traced in this engine)"} -> ${ok ? "pass" : "FAIL"}`);
            } finally { await c.close(); }
        }
    }

    if (only.includes("vpane")) {
        const [c, p] = await ctx();
        try {
            const sel = "[data-testid=w-vpane]";
            await load(p, U("w-vpane"), sel);
            await openByHover(p, sel);
            const FR = () => new Promise((res) => { const pane = document.querySelector("[data-testid=w-vpane-pane]"); const d = document.querySelector("[data-testid=w-vpane]"); const rows = [], t0 = performance.now(); const eop = (e) => { let o = 1; for (let n = e; n && n !== document.documentElement; n = n.parentElement) o *= +getComputedStyle(n).opacity; return o; }; const tick = () => { const r = pane.getBoundingClientRect(); rows.push({ t: +(performance.now() - t0).toFixed(1), x: +r.left.toFixed(2), y: +r.top.toFixed(2), op: +eop(pane).toFixed(3), morph: d.hasAttribute("data-morphing") }); if (performance.now() - t0 < 900) requestAnimationFrame(tick); else res(rows); }; requestAnimationFrame(tick); });
            const fP = p.evaluate(FR); await sleep(30); await p.mouse.click(4, 890); const fr = await fP; // a press outside folds it at once
            const i0 = fr.findIndex((r) => r.morph);
            const a = fr[Math.max(0, i0 - 1)], b = fr[i0] ?? a, b2 = fr[i0 + 1] ?? b;
            const first = i0 >= 0 ? +Math.abs(b2.x - a.x).toFixed(2) : null;
            const shown = fr.filter((r) => r.op > 0.1);
            const drift = shown.length ? +(Math.max(...shown.map((r) => r.x)) - Math.min(...shown.map((r) => r.x))).toFixed(2) : null;
            const ok = first !== null && first <= 0.5;
            out.vpane = { frames: fr.length, morphAt: i0, firstMove: first, crossDriftWhileShown: drift, ok };
            log(`vpane w-vpane fold: the pane's cross start moves ${first} px in the fold's first frame (bound 0.5); across the frames it shows it spans ${drift} px -> ${ok ? "pass" : "FAIL"}`);
        } finally { await c.close(); }
    }
    if (only.includes("writes")) {
        const c = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: "light" });
        await c.addInitScript(() => {
            const W = (window.__w = { on: false, all: 0, same: 0, by: {} });
            const note = (decl, n, v) => { if (!W.on) return; W.all++; let old = ""; try { old = decl.getPropertyValue(n); } catch {} if (String(old).trim() === String(v ?? "").trim()) { W.same++; W.by[n] = (W.by[n] || 0) + 1; } };
            const P = CSSStyleDeclaration.prototype;
            const sp = P.setProperty;
            P.setProperty = function (n, v, pr) { note(this, n, v); return sp.call(this, n, v, pr); };
            const kebab = (k) => k.replace(/[A-Z]/g, (m) => "-" + m.toLowerCase());
            for (const k of ["translate", "opacity", "clipPath", "inset", "insetInlineStart", "left", "top", "width", "height", "scale", "transform", "borderRadius", "marginBlockEnd", "visibility"]) {
                let o = P, d = null; while (o && !(d = Object.getOwnPropertyDescriptor(o, k))) o = Object.getPrototypeOf(o);
                if (!d || !d.set) continue;
                Object.defineProperty(o, k, { configurable: true, enumerable: d.enumerable, get: d.get, set(v) { note(this, kebab(k), v); d.set.call(this, v); } });
            }
        });
        const p = await c.newPage();
        try {
            const sel = "[data-testid=w-pill]";
            await load(p, U("w-pill"), sel);
            await openByHover(p, sel);
            const run = async (fn, ms) => { await p.evaluate(() => { Object.assign(window.__w, { on: true, all: 0, same: 0, by: {} }); }); await fn(); await sleep(ms); return p.evaluate(() => { window.__w.on = false; return { all: window.__w.all, same: window.__w.same, by: window.__w.by }; }); };
            const fold = await run(() => p.mouse.click(4, 890), 1000);
            const rest = await run(async () => {}, 600);
            out.writes = { fold, rest };
            log(`writes w-pill fold: ${fold.all} style writes in the fold's first second, ${fold.same} of them the value already there (${JSON.stringify(fold.by)}); at rest after it ${rest.all} writes, ${rest.same} unchanged`);
        } finally { await c.close(); }
    }
    if (only.includes("films")) {
        out.films = [];
        for (const w of [1440, 390]) {
            const [c, p] = await ctx({ viewport: { width: w, height: 900 } });
            try {
                const sel = "[data-testid=w-films]";
                await load(p, U("w-films"), sel);
                const FR = () => new Promise((res) => { const q = (s) => { const r = document.querySelector(s).getBoundingClientRect(); return [r.left, r.top, r.width, r.height]; }; const rows = [], t0 = performance.now(); const tick = () => { rows.push({ t: performance.now() - t0, key: q("[data-testid=w-films-key]"), fig: q("[data-testid=w-films-figure]"), tools: q(".m11-films__tools"), lifted: getComputedStyle(document.querySelector("[data-testid=w-films-seat]")).position === "absolute", morph: document.querySelector("[data-testid=w-films]").getAttribute("data-morphing") }); if (performance.now() - t0 < 1300) requestAnimationFrame(tick); else res(rows); }; requestAnimationFrame(tick); });
                const rest = await p.evaluate(() => { const q = (s) => { const r = document.querySelector(s).getBoundingClientRect(); return [r.left, r.top, r.width, r.height]; }; return { key: q("[data-testid=w-films-key]"), fig: q("[data-testid=w-films-figure]"), tools: q(".m11-films__tools") }; });
                const judge = (phase, fr) => { let mv = 0, what = "", seat = 0; const moved = []; for (const f of fr) { let fm = 0; for (const k of ["key", "fig"]) { const d = Math.max(...f[k].map((v, i) => Math.abs(v - rest[k][i]))); fm = Math.max(fm, d); if (d > mv) (mv = d), (what = `${k} at ${f.t.toFixed(0)} ms`); } if (fm > 0.5) moved.push(f.t); seat = Math.max(seat, Math.abs(f.tools[2] - rest.tools[2])); } return { phase, frames: fr.length, move: +mv.toFixed(2), what: what + (moved.length ? `, ${moved.length} frames moved, ${moved[0].toFixed(0)} to ${moved.at(-1).toFixed(0)} ms` : ""), seat: +seat.toFixed(2), liftedFrames: fr.filter((f) => f.lifted).length }; };
                const bx = await p.locator(sel).boundingBox();
                const phases = [];
                let fP = p.evaluate(FR); await p.mouse.move(bx.x + bx.width / 2, bx.y + bx.height / 2); phases.push(judge("open (hover)", await fP));
                fP = p.evaluate(FR); await p.mouse.click(4, 890); phases.push(judge("close (press outside)", await fP));
                await sleep(400);
                fP = p.evaluate(FR); await p.mouse.move(bx.x + bx.width / 2, bx.y + bx.height / 2); phases.push(judge("open again", await fP));
                fP = p.evaluate(FR); await p.keyboard.press("Escape"); phases.push(judge("close (Escape)", await fP));
                const ok = phases.every((r) => r.move <= 0.5 && r.seat <= 0.5);
                out.films.push({ w, phases, ok });
                log(`films ${w}${extra ? ` (${extra})` : ""}: ${phases.map((r) => `${r.phase} ${r.frames} frames, beside the dock ${r.move} px${r.what ? ` (${r.what})` : ""}, the seat ${r.seat} px off its rest width, lifted on ${r.liftedFrames}`).join(" | ")} -> ${ok ? "pass" : "FAIL"}`);
            } finally { await c.close(); }
        }
    }
    if (only.includes("selexit")) {
        const [c, p] = await ctx();
        try {
            const sel = "[data-testid=w-trigr-h]"; await load(p, U("w-trigr"), sel);
            await p.click("[data-testid=w-trigr-h-start]"); await sleep(600);
            const lb = await p.evaluate(() => { const l = document.querySelector("[role=listbox]"); if (!l) return null; const r = l.getBoundingClientRect(); return [r.left, r.top, r.width, r.height]; });
            const FR = () => new Promise((res) => { const rows = [], t0 = performance.now(); const tick = () => { const l = document.querySelector("[role=listbox]"); const r = l?.getBoundingClientRect(); rows.push({ t: +(performance.now() - t0).toFixed(1), box: r ? [r.left, r.top, r.width, r.height].map((v) => +v.toFixed(2)) : null, op: l ? +getComputedStyle(l).opacity : null }); if (performance.now() - t0 < 500) requestAnimationFrame(tick); else res(rows); }; requestAnimationFrame(tick); });
            const items = await p.locator("[role=option]").all();
            const fP = p.evaluate(FR); await (items[1] ?? items[0]).click(); const fr = await fP;
            const shown = fr.filter((f) => f.box);
            const first = shown[0];
            const hop = lb && first ? +Math.max(...first.box.map((v, i) => Math.abs(v - lb[i]))).toFixed(2) : null;
            const worst = lb ? +Math.max(0, ...shown.map((f) => Math.max(...f.box.map((v, i) => Math.abs(v - lb[i]))))).toFixed(2) : null;
            out.selexit = { open: lb, frames: fr.length, exitFrames: shown.length, firstExitHop: hop, worst, ok: hop !== null && hop <= 0.5 };
            log(`selexit w-trigr-h start Select: the list's box in its first exit frame ${hop} px off its open box, at most ${worst} px over ${shown.length} exit frames -> ${out.selexit.ok ? "pass" : "FAIL"}`);
        } finally { await c.close(); }
    }

    if (only.includes("popnb")) {
        out.popnb = [];
        for (const w of [1440, 390]) for (const opener of ["w-trigr-h-run", "w-trigr-h-pop", "w-trigr-h-start"]) {
            const [c, p] = await ctx({ viewport: { width: w, height: 900 } });
            try {
                const sel = "[data-testid=w-trigr-h]"; await load(p, U("w-trigr"), sel);
                const before = await p.evaluate((o) => [...document.querySelectorAll("[data-testid=w-trigr-h] [data-glass-dock-seat]")].filter((e) => e.getAttribute("data-testid") !== o).map((e) => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.width]; }), opener);
                const FR = (o) => new Promise((res) => { const rows = [], t0 = performance.now(); const tick = () => { rows.push([...document.querySelectorAll("[data-testid=w-trigr-h] [data-glass-dock-seat]")].filter((e) => e.getAttribute("data-testid") !== o).map((e) => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.width]; })); if (performance.now() - t0 < 700) requestAnimationFrame(tick); else res(rows); }; requestAnimationFrame(tick); });
                const fP = p.evaluate(FR, opener); await p.click(`[data-testid=${opener}]`); const fr = await fP;
                let mv = 0; for (const row of fr) row.forEach((b, i) => { if (before[i]) mv = Math.max(mv, ...b.map((v, k) => Math.abs(v - before[i][k]))); });
                out.popnb.push({ w, opener, seats: before.length, move: +mv.toFixed(2), ok: mv <= 0.5 });
                log(`popnb ${w} ${opener}: the dock's ${before.length} other seats move at most ${mv.toFixed(2)} px over ${fr.length} frames -> ${mv <= 0.5 ? "pass" : "FAIL"}`);
            } catch (err) { out.popnb.push({ w, opener, error: String(err).slice(0, 200) }); log(`popnb ${w} ${opener}: not read (${String(err).slice(0, 160)})`); } finally { await c.close(); }
        }
    }
    if (only.includes("indscale")) {
        const [c, p] = await ctx();
        try {
            await load(p, U("w-indscale"), "[data-testid=w-indscale]");
            const FR = () => new Promise((res) => { const rows = [], t0 = performance.now(); const tick = () => { const ind = document.querySelector("[data-testid=w-indscale] .segmented-indicator"); const tab = document.querySelector("[data-testid=w-indscale] .segmented-tab[data-active]"); if (ind && tab) { const a = ind.getBoundingClientRect(), b = tab.getBoundingClientRect(); let op = 1; for (let n = ind; n; n = n.parentElement) op *= +getComputedStyle(n).opacity; rows.push({ t: +(performance.now() - t0).toFixed(1), dx: +(a.left - b.left).toFixed(2), dw: +(a.width - b.width).toFixed(2), w: +a.width.toFixed(2), op: +op.toFixed(3) }); } if (performance.now() - t0 < 600) requestAnimationFrame(tick); else res(rows); }; requestAnimationFrame(tick); });
            const fP = p.evaluate(FR); await p.click("[data-testid=w-indscale-toggle]"); const fr = await fP;
            const shown = fr.filter((f) => f.op > 0.1 && f.w > 0.5); const rest = fr.at(-1);
            const moves = shown.filter((f) => Math.abs(f.dx - rest.dx) > 0.5 || Math.abs(f.dw - rest.dw) > 0.5);
            out.indscale = { frames: fr.length, shown: shown.length, first: shown[0] ?? null, rest, moving: moves.length, ok: !!shown[0] && moves.length === 0 };
            log(`indscale w-indscale: the indicator shows on ${shown.length} frames, first ${shown[0] ? `dx ${shown[0].dx} dw ${shown[0].dw}` : "-"}, rest dx ${rest?.dx} dw ${rest?.dw}; ${moves.length} shown frames off its rest -> ${out.indscale.ok ? "pass" : "FAIL"}`);
        } finally { await c.close(); }
    }
    if (only.includes("drawer")) {
        const [c, p] = await ctx();
        try {
            await load(p, U("w-drawer"), "[data-testid=w-drawer-open]");
            const FR = () => new Promise((res) => { const rows = [], t0 = performance.now(); const tick = () => { const seg = document.querySelector("[data-testid=w-drawer-seg]"); const ind = seg?.querySelector(".segmented-indicator"); const tab = seg?.querySelector(".segmented-tab[data-active]"); if (ind && tab) { const a2 = ind.getBoundingClientRect(), b2 = tab.getBoundingClientRect(); let op = 1; for (let n = ind; n; n = n.parentElement) op *= +getComputedStyle(n).opacity; rows.push({ t: +(performance.now() - t0).toFixed(1), dx: +(a2.left - b2.left).toFixed(2), dw: +(a2.width - b2.width).toFixed(2), w: +a2.width.toFixed(2), x: +a2.left.toFixed(2), op: +op.toFixed(3) }); } else rows.push({ t: +(performance.now() - t0).toFixed(1), none: true }); if (performance.now() - t0 < 900) requestAnimationFrame(tick); else res(rows); }; requestAnimationFrame(tick); });
            const fP = p.evaluate(FR); await p.click("[data-testid=w-drawer-open]"); const fr = await fP;
            const live = fr.filter((f) => !f.none);
            const shown = live.filter((f) => f.op > 0.1 && f.w > 0.5); const rest = live.at(-1);
            const moves = shown.filter((f) => Math.abs(f.dx - rest.dx) > 0.5 || Math.abs(f.dw - rest.dw) > 0.5);
            const ts = fr.map((f) => f.t); const gg = ts.slice(1).map((t, i) => t - ts[i]).sort((x, y) => x - y);
            out.drawer = { frames: fr.length, gaps: { med: gg[gg.length >> 1], max: gg.at(-1) }, mountedAt: live[0]?.t ?? null, shown: shown.length, first: shown[0] ?? null, rest, moving: moves.length, firstMove: moves[0] ?? null, ok: !!shown[0] && moves.length === 0 };
            log(`drawer w-drawer: the strip mounts at ${live[0]?.t ?? "-"} ms; the indicator shows on ${shown.length} frames, first ${shown[0] ? `dx ${shown[0].dx} dw ${shown[0].dw} (w ${shown[0].w})` : "-"}, rest dx ${rest?.dx} dw ${rest?.dw}; ${moves.length} shown frames off its rest${moves[0] ? ` (first t ${moves[0].t}: dx ${moves[0].dx} dw ${moves[0].dw})` : ""} (gaps ${out.drawer.gaps.med}/${out.drawer.gaps.max?.toFixed?.(1)}) -> ${out.drawer.ok ? "pass" : "FAIL"}`);
        } finally { await c.close(); }
    }
    if (only.includes("arail11")) {
        const c = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: "light" });
        await c.addInitScript(() => {
            const B = Element.prototype.getBoundingClientRect; window.__bcr0 = B; window.__rr = { frame: 0, reads: {} };
            Element.prototype.getBoundingClientRect = function () { if (this.matches?.("[data-testid=w-arail11]")) { const k = window.__rr.frame; window.__rr.reads[k] = (window.__rr.reads[k] || 0) + 1; } return B.call(this); };
            const tick = () => { window.__rr.frame++; requestAnimationFrame(tick); }; requestAnimationFrame(tick);
        });
        const p = await c.newPage();
        try {
            const sel = "[data-testid=w-arail11]";
            await load(p, U("w-arail11"), sel);
            const FR = () => new Promise((res) => { const d = document.querySelector("[data-testid=w-arail11]"); const B = window.__bcr0; const rows = [], t0 = performance.now(); const f0 = window.__rr.frame; const tick = () => { const fr = window.__rr.frame; const reads = window.__rr.reads[fr - 1] || 0; const r = B.call(d), pl = B.call(d.querySelector(":scope > .dock-plate")); const cs = getComputedStyle(d); rows.push({ t: +(performance.now() - t0).toFixed(1), reads, rl: +r.left.toFixed(2), rr: +r.right.toFixed(2), rt: +r.top.toFixed(2), rb: +r.bottom.toFixed(2), w: +r.width.toFixed(2), dl: +(pl.left - r.left).toFixed(2), dr: +(pl.right - r.right).toFixed(2), dt: +(pl.top - r.top).toFixed(2), db: +(pl.bottom - r.bottom).toFixed(2), et: cs.getPropertyValue("--dock-expand-t").trim(), tr: cs.translate, morph: d.hasAttribute("data-morphing"), open: d.classList.contains("expanded") }); if (performance.now() - t0 < 1100) requestAnimationFrame(tick); else res({ rows, frames: window.__rr.frame - f0 }); }; requestAnimationFrame(tick); });
            const tracing = engine === "chromium";
            const phase = async (name, act) => {
                if (tracing) await browser.startTracing(p, { categories: ["devtools.timeline", "disabled-by-default-devtools.timeline", "disabled-by-default-devtools.timeline.stack"] });
                const fP = p.evaluate(FR); await sleep(20); await act(); const { rows } = await fP;
                let forced = null;
                if (tracing) { const ev = JSON.parse((await browser.stopTracing()).toString()).traceEvents ?? []; const lay = ev.filter((e) => e.name === "Layout" && e.args?.beginData?.stackTrace?.length); const dk = lay.filter((e) => e.args.beginData.stackTrace.some((f) => /dock/i.test((f.url || "").split("/").pop()))); forced = { layouts: ev.filter((e) => e.name === "Layout").length, forced: lay.length, inDock: dk.length, tops: [...new Set(dk.map((e) => { const f = e.args.beginData.stackTrace[0]; return `${(f.url || "").split("/").pop()}:${f.lineNumber} ${f.functionName || ""}`; }))].slice(0, 6) }; }
                const mv = rows.filter((r) => r.morph);
                const worst = (k) => Math.max(0, ...rows.map((r) => Math.abs(r[k])));
                const restA = rows[0], restZ = rows.at(-1);
                // the clause is the cross axis (the rail's inline edges, which atlas's ride and the host translate move);
                // on the block axis the plate's travel between the two boxes is the morph itself, printed apart
                const off = Math.max(...["dl", "dr"].map((k) => Math.max(0, ...rows.map((r) => Math.abs(r[k] - restZ[k])))));
                const at = rows.reduce((m, r) => { const v = Math.max(...["dl", "dr"].map((k) => Math.abs(r[k] - restZ[k]))); return v > m.v ? { v, r } : m; }, { v: -1, r: null }).r;
                const blockTravel = Math.max(...["dt", "db"].map((k) => Math.max(0, ...rows.map((r) => Math.abs(r[k] - restZ[k])))));
                // the plate's own inline edges on screen (the root's edge plus the plate's offset), largest one-frame step
                let plateStep = 0, stepAt = null; for (let i = 1; i < rows.length; i++) for (const [e, d] of [["rl", "dl"], ["rr", "dr"]]) { const v = Math.abs(rows[i][e] + rows[i][d] - rows[i - 1][e] - rows[i - 1][d]); if (v > plateStep) (plateStep = v), (stepAt = rows[i].t); }
                const readsPer = mv.map((r) => r.reads);
                const ts = rows.map((r) => r.t); const gg = ts.slice(1).map((t, i) => t - ts[i]).sort((x, y) => x - y);
                return { phase: name, frames: rows.length, morphFrames: mv.length, gaps: { med: +gg[gg.length >> 1].toFixed(1), max: +gg.at(-1).toFixed(1) }, widths: [rows[0].w, ...new Set(mv.map((r) => r.w))].slice(0, 5).concat([restZ.w]), restStart: { dl: restA.dl, dr: restA.dr, dt: restA.dt, db: restA.db }, restEnd: { dl: restZ.dl, dr: restZ.dr, dt: restZ.dt, db: restZ.db }, worstEdge: { l: worst("dl"), r: worst("dr"), t: worst("dt"), b: worst("db") }, offRest: +off.toFixed(2), worstAt: at ? { t: at.t, dl: at.dl, dr: at.dr, dt: at.dt, db: at.db, w: at.w, et: at.et, tr: at.tr } : null, blockTravel: +blockTravel.toFixed(2), plateStep: +plateStep.toFixed(2), plateStepAt: stepAt, rootReads: { total: readsPer.reduce((x, y) => x + y, 0), maxInFrame: Math.max(0, ...readsPer), framesWithRead: readsPer.filter((x) => x > 0).length }, forced };
            };
            const cr = await p.locator("[data-testid=w-arail11-crest]").boundingBox();
            const ph = [];
            ph.push(await phase("open (hover on the crest)", () => p.mouse.move(cr.x + cr.width / 2, cr.y + cr.height / 2)));
            await sleep(500);
            ph.push(await phase("close (press outside)", () => p.mouse.click(1000, 600)));
            const ok = ph.every((r) => r.offRest <= 0.5);
            out.arail11 = { extra, phases: ph, ok };
            for (const r of ph) log(`arail11${extra ? ` (${extra})` : ""} ${r.phase}: ${r.frames} frames (${r.morphFrames} morphing, gaps ${r.gaps.med}/${r.gaps.max}); root width ${JSON.stringify(r.widths)}; plate edges against the rail's box at rest ${JSON.stringify(r.restEnd)}, the inline edges' worst off that rest through the phase ${r.offRest} px${r.worstAt ? ` (t ${r.worstAt.t}: l ${r.worstAt.dl} r ${r.worstAt.dr} t ${r.worstAt.dt} b ${r.worstAt.db}, width ${r.worstAt.w}, expand-t ${r.worstAt.et}, translate ${r.worstAt.tr})` : ""}; the plate's inline edges' largest one-frame step on screen ${r.plateStep} px (t ${r.plateStepAt}); the block axis's travel (the morph) ${r.blockTravel} px; root box read ${r.rootReads.total} times on ${r.rootReads.framesWithRead} of ${r.morphFrames} morph frames (at most ${r.rootReads.maxInFrame} in one)${r.forced ? `; ${r.forced.layouts} layouts, ${r.forced.forced} forced, ${r.forced.inDock} in the dock's chunk (${r.forced.tops.join(" | ")})` : "; forced layouts: Chromium's"}`);
            log(`arail11${extra ? ` (${extra})` : ""} -> ${ok ? "pass" : "FAIL"} (the plate's inline edges against the rail's box, bound 0.5 px off their rest)`);
        } finally { await c.close(); }
    }
    if (only.includes("insert") && engine === "chromium") {
        out.insert = [];
        for (const where of ["body", "[data-testid=wi8-stage]"]) {
            const [c, p] = await ctx();
            try {
                const sel = "[data-testid=w-rounded]"; await load(p, U("w-rounded"), sel); await sleep(600);
                await browser.startTracing(p, { categories: ["devtools.timeline", "disabled-by-default-devtools.timeline", "disabled-by-default-devtools.timeline.invalidationTracking"] });
                await p.evaluate((w) => new Promise((ok) => { const n = document.createElement("div"); n.textContent = "inserted"; (document.querySelector(w) ?? document.body).appendChild(n); requestAnimationFrame(() => requestAnimationFrame(ok)); }), where);
                const ev = JSON.parse((await browser.stopTracing()).toString()).traceEvents ?? [];
                const inv = ev.filter((e) => /Invalidation/.test(e.name) && e.args?.data?.nodeName);
                const dockInv = inv.filter((e) => /dock/i.test(e.args.data.nodeName));
                const ult = ev.filter((e) => e.name === "UpdateLayoutTree" && e.args?.elementCount != null);
                const r = { where, invalidations: inv.length, underDock: dockInv.length, names: [...new Set(dockInv.map((e) => `${e.name.replace("InvalidationTracking", "")}: ${e.args.data.reason ?? ""} ${e.args.data.nodeName.slice(0, 40)}`))].slice(0, 6), elements: ult.map((e) => e.args.elementCount), ok: dockInv.length === 0 };
                out.insert.push(r);
                log(`insert w-rounded, an element appended to ${where}: ${inv.length} style invalidations traced, ${dockInv.length} on the dock's nodes${dockInv.length ? ` (${r.names.join(" | ")})` : ""}; UpdateLayoutTree element counts ${JSON.stringify(r.elements.slice(0, 8))} -> ${r.ok ? "pass" : "FAIL"}`);
            } finally { await c.close(); }
        }
    }
} finally {
    if (browser) await browser.close();
}
writeFileSync(new URL(`../../logs/m12-cells-${tag}.${engine}.json`, import.meta.url), JSON.stringify(out, null, 1));
