// inv11.mjs <chromium|webkit> <label=dist-dir,...> <out.json> [--only scale,rmrun,tab,press,shadowpress,corner,open5,rmfade,pressglide,pressmenu,rmvar]
// (the second resume adds pressglide's cause read, pressmenu (RU-239's press-glide variant) and rmvar (RU-240's variants);
// each is described above its function)
// MEASURE-11 part H4 and H5: the cells RULINGS-10 puts on the invitation-form page (m11/wpage, 11.2.2's landing page,
// built by m11/wbuild11.sh over a tree's src: `tip` the tenth tip, `v1122` v11.2.2), served from disk through the
// context's routes as m11/ends11.mjs serves it. One browser per run, a new context per cell, each closed in a finally;
// WebKit is 2287. Every per-frame reading is a requestAnimationFrame series with its times, and each prints its median
// and largest gap (RU-196). The cells:
//   scale        H5, RU-192 as amended: a capsule dock mounted folded (`mount=closed`), its first unfold (a hover at 1440
//                fine; a tap at 390 coarse): per frame the dock plate's and the capsule plate's computed `scale`, the
//                capsule plate's width and opacity, and the root's `--dock-expanded-px`. A `scale` of 0 on an axis is
//                the fault RU-192 names.
//   rmrun        H4, RU-238: Reduce Motion, 390 coarse, six pages open with page 1 current, `aria-current` moved three
//                pages on (__setCur(4)), on the page and in a shadow root: the run's offset per frame, its leg (first
//                to last change) and every step's direction. Plant state on the tip: the offset seated in one frame.
//   tab          H4/H5, RU-239: the run scrolled off its tab stop (to its far end), then Tab from the button before the
//                dock into the run; and the run scrolled to its start, Shift+Tab into it from the capsule's toggle, at 390 (six pages) and 1440 (twelve in 640 px): the offset per
//                frame from the key; whether the first frame after the key already shows the destination (the engine
//                painted its own focus scroll before the carrier could answer it), and the leg.
//   press        H4, RU-239 (the critic's press cells): twelve pages at 390 with a fine pointer, page and shadow root,
//                full motion and reduced: a seat two to the right of the current one pressed (button down 300 ms, up):
//                its box from down to up (bound 0.5 px) and whether it is then current.
//   shadowpress  H4, RU-195: in an open shadow root and on the page, the dock opened by a hover at 1440, a press on a
//                page seat: the dock still open 800 ms later (a press inside folds nothing).
//   corner       H4, RU-241: twelve pages, 1440 fine and 390 coarse, each shape CORNER_FORMS names (default pill), with
//                and without a capsule, open, the run scrolled to its middle and to its
//                end, folded by collapse() and opened by expand(): per frame the plate's two leading corners (the used
//                radius: the computed one clamped to half the plate's box), the largest one-frame change; then the reopened run's offset against its current seat's rest
//                (centred or flush, as ends.mjs reads it), bound 0.5 px.
//   open5        H5, RU-239: run-centre-1121's open-5 (390 coarse, full motion, the fifth page current, mounted folded,
//                opened by a tap), two runs: the first seat's left against the run's port per frame (the offset with
//                its fraction, since the carrier writes the offset whole and carries the fraction on the seats'
//                translate) and any step against the travel in the open's last frames.
//   pressglide   H4, RU-211's pointer-press variant (B1): twelve pages at 390, fine, `aria-current` moved from page 1 to
//                page 12 (a glide the page began), and 60 ms into it a mouse button pressed on the whole seat nearest the
//                port's middle, held 300 ms and lifted: the run's offset per frame from the page's move; where the glide
//                stood at the press, whether it moved while the button was down (B1 holds it), and which page is
//                current after the lift (the pressed one is chosen).
//   rmfade       H5, RU-200 and RU-240: Reduce Motion, 1440 fine, six pages, mounted folded, opened by a hover and
//                folded by a press outside, ten takes: per frame the faces' opacity (summary, full) and the plate's
//                box and opacity (and any second plate copy), the fold's fade length per face, and the frames on which
//                the plate's outline changes.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { extname, join } from "node:path";
import { chromium, webkit } from "playwright";
const [, , engineName, labels, out, ...rest] = process.argv;
const only = rest.includes("--only") ? rest[rest.indexOf("--only") + 1].split(",") : ["scale", "rmrun", "tab", "press", "shadowpress", "corner", "open5", "rmfade"];
const DIST = Object.fromEntries(labels.split(",").map((kv) => kv.split("=")));
const engine = engineName === "webkit" ? webkit : chromium;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const gaps = (ts) => { const g = ts.slice(1).map((t, i) => t - ts[i]).sort((a, b) => a - b); return g.length ? { med: +g[g.length >> 1].toFixed(1), max: +g.at(-1).toFixed(1) } : { med: null, max: null }; };
const results = [];
const say = (s) => { console.log(s); };

async function ctxFor(browser, dist, o) {
    const coarse = !!o.coarse;
    const context = await browser.newContext({
        viewport: { width: o.w, height: o.w <= 440 ? 844 : 1000 }, deviceScaleFactor: 2,
        colorScheme: "light", reducedMotion: o.rm ? "reduce" : "no-preference",
        ...(coarse ? { hasTouch: true, ...(engineName === "chromium" ? { isMobile: true } : {}) } : {}),
    });
    await context.route("http://w.test/**", (route) => {
        const path = new URL(route.request().url()).pathname.replace(/^\//, "") || "index.html";
        const file = join(dist, path);
        if (!existsSync(file)) return route.fulfill({ status: 404, body: "" });
        return route.fulfill({ status: 200, contentType: TYPES[extname(file)] ?? "application/octet-stream", body: readFileSync(file) });
    });
    return context;
}
async function open(context, q) {
    const page = await context.newPage();
    await page.goto(`http://w.test/index.html?${q}`);
    await page.waitForFunction(() => window.__ready === true, null, { timeout: 15000 });
    await page.mouse.move(2, 2).catch(() => {});
    await sleep(600);
    return page;
}
// a requestAnimationFrame series of fn() for ms, started in the page; resolves to [{t, ...}]
const SERIES = ([src, ms]) => new Promise((res) => {
    const fn = new Function(`return (${src})`)();
    const rows = [], t0 = performance.now();
    const tick = () => { rows.push({ t: +(performance.now() - t0).toFixed(1), ...fn() }); if (performance.now() - t0 < ms) requestAnimationFrame(tick); else res(rows); };
    requestAnimationFrame(tick);
});
const series = (page, fn, ms) => page.evaluate(SERIES, [fn.toString(), ms]);
const R = () => window.__root.querySelector(".glass-dock");
const RUN = () => window.__root.querySelector(".glass-dock .dock-run.is-active") ?? window.__root.querySelector(".glass-dock .dock-run");
async function dockBox(page) { return page.evaluate(() => { const r = window.__root.querySelector(".glass-dock").getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }); }

async function cellScale(b, label, dist) {
    for (const o of [{ w: 1440 }, { w: 390, coarse: true }]) {
        const c = await ctxFor(b, dist, o);
        try {
            const p = await open(c, `n=6&mount=closed&compact=0&cur=1`);
            const at = await dockBox(p);
            const sP = series(p, () => { const d = window.__root.querySelector(".glass-dock"); const pl = d.querySelector(":scope > .dock-plate:not(.dock-capsule-plate)"); const cp = d.querySelector(".dock-capsule-plate"); const cs = cp ? getComputedStyle(cp) : null; const r = cp?.getBoundingClientRect(); return { open: d.classList.contains("expanded"), morph: d.hasAttribute("data-morphing"), plate: pl ? getComputedStyle(pl).scale : null, cap: cs ? cs.scale : null, capW: r ? +r.width.toFixed(2) : null, capOp: cs ? +cs.opacity : null, exp: getComputedStyle(d).getPropertyValue("--dock-expanded-px").trim() }; }, 1100);
            await sleep(40);
            if (o.coarse) await p.touchscreen.tap(at.x, at.y); else await p.mouse.move(at.x, at.y);
            const rows = await sP;
            const zero = rows.filter((r) => /(^|\s)0(\s|$)/.test(String(r.plate)) || /(^|\s)0(\s|$)/.test(String(r.cap)));
            const plates = [...new Set(rows.map((r) => r.plate))], caps = [...new Set(rows.map((r) => r.cap))];
            const g = gaps(rows.map((r) => r.t));
            const rec = { cell: "scale", label, ...o, frames: rows.length, gaps: g, plateScales: plates.slice(0, 8), capScales: caps.slice(0, 8), zeroFrames: zero.length, firstZero: zero[0] ?? null, capW: [...new Set(rows.map((r) => r.capW))].slice(0, 6), exp: [...new Set(rows.map((r) => r.exp))].slice(0, 4), opened: rows.some((r) => r.open) };
            results.push(rec);
            say(`scale ${label} ${o.w}${o.coarse ? " coarse" : ""}: ${rows.length} frames (gaps ${g.med}/${g.max}), opened ${rec.opened}; plate scale ${JSON.stringify(rec.plateScales)}; capsule scale ${JSON.stringify(rec.capScales)}, width ${JSON.stringify(rec.capW)}; --dock-expanded-px ${JSON.stringify(rec.exp)}; a 0 scale on ${zero.length} frames`);
        } finally { await c.close(); }
    }
}

async function cellRmrun(b, label, dist) {
    for (const shadow of [false, true]) {
        const c = await ctxFor(b, dist, { w: 390, coarse: true, rm: true });
        try {
            const p = await open(c, `n=6&mount=open&compact=0&cur=1${shadow ? "&shadow=1" : ""}`);
            await p.evaluate(() => window.__dock?.keepOpen()); await sleep(500);
            const sP = series(p, () => { const r = window.__root.querySelector(".glass-dock .dock-run"); return { pos: r ? +r.scrollLeft.toFixed(2) : null, s0: r ? +(r.children[0]?.getBoundingClientRect().left - r.getBoundingClientRect().left).toFixed(2) : null }; }, 700);
            await sleep(40); await p.evaluate(() => window.__setCur(4));
            const rows = await sP;
            const ch = rows.filter((r, i) => i > 0 && Math.abs(r.s0 - rows[i - 1].s0) > 0.01);
            const dir = Math.sign(rows.at(-1).s0 - rows[0].s0);
            const back = ch.filter((r) => { const i = rows.indexOf(r); return Math.sign(r.s0 - rows[i - 1].s0) !== dir; });
            const leg = ch.length ? +(ch.at(-1).t - rows[rows.indexOf(ch[0]) - 1].t).toFixed(1) : 0;
            const g = gaps(rows.map((r) => r.t));
            results.push({ cell: "rmrun", label, shadow, frames: rows.length, gaps: g, moves: ch.length, leg, from: rows[0].s0, to: rows.at(-1).s0, back: back.length });
            say(`rmrun ${label}${shadow ? " shadow" : ""}: the first seat ${rows[0].s0} -> ${rows.at(-1).s0} px over ${ch.length} frame(s), leg ${leg} ms (gaps ${g.med}/${g.max}); steps against the travel ${back.length} -> ${ch.length <= 1 ? "one frame (RED by RU-238)" : leg >= 100 && leg <= 150 + 2 * g.max ? "eases" : "printed"}`);
        } finally { await c.close(); }
    }
}

async function cellTab(b, label, dist) {
    for (const o of [{ w: 390, n: 6, q: "" }, { w: 1440, n: 12, q: "&cap=640" }]) {
        const c = await ctxFor(b, dist, { w: o.w });
        try {
            const p = await open(c, `n=${o.n}&mount=open&compact=0&cur=1${o.q}`);
            await p.evaluate(() => window.__dock?.keepOpen()); await sleep(400);
            // WebKit moves focus to links only with Option held (macOS's "Press Tab to highlight each item" is off), and the
            // page's seats are links, so WebKit's keys carry Alt
            for (const [k, keys] of (engineName === "webkit" ? [["Alt+Tab", ["Alt+Tab"]], ["Alt+Shift+Tab", ["Alt+Shift+Tab"]]] : [["Tab", ["Tab"]], ["Shift+Tab", ["Shift+Tab"]]])) {
                if (k === "Tab" || k === "Alt+Tab") {
                    await p.evaluate(() => { const r = window.__root.querySelector(".glass-dock .dock-run"); r.scrollLeft = r.scrollWidth; });
                    await sleep(900);
                    await p.evaluate(() => window.__root.querySelector("[data-testid=before]")?.focus());
                    // Tab until focus is in the run; the step into it is the one read
                    for (let i = 0; i < 4; i++) { const inRun = await p.evaluate(() => { const a = (window.__root.activeElement ?? document.activeElement); return !!a?.closest?.(".dock-run"); }); if (inRun) break; const nextIn = await p.evaluate(() => { const a = (window.__root.activeElement ?? document.activeElement); const all = [...window.__root.querySelectorAll("a,button")].filter((e) => e.tabIndex >= 0); const j = all.indexOf(a); return !!all[j + 1]?.closest?.(".dock-run"); }); if (nextIn) break; await p.keyboard.press(engineName === "webkit" ? "Alt+Tab" : "Tab"); await sleep(150); }
                } else {
                    // Shift+Tab into the run from the seat after it (the capsule's toggle), the run scrolled to its start
                    await p.evaluate(() => { const r = window.__root.querySelector(".glass-dock .dock-run"); r.scrollLeft = 0; window.__root.querySelector("[data-testid=theme]")?.focus(); });
                    await sleep(900);
                }
                const before = await p.evaluate(() => window.__root.querySelector(".glass-dock .dock-run").scrollLeft);
                const sP = series(p, () => { const r = window.__root.querySelector(".glass-dock .dock-run"); const a = window.__root.activeElement ?? document.activeElement; return { pos: +r.scrollLeft.toFixed(2), s0: +(r.children[0].getBoundingClientRect().left - r.getBoundingClientRect().left).toFixed(2), focus: a?.getAttribute?.("data-page") ?? a?.getAttribute?.("data-testid") ?? a?.tagName }; }, 700);
                await sleep(30); await p.keyboard.press(keys[0]);
                const rows = await sP;
                const keyAt = rows.findIndex((r) => r.focus !== rows[0].focus);
                const fin = rows.at(-1);
                const moved = rows.filter((r, i) => i > 0 && Math.abs(r.s0 - rows[i - 1].s0) > 0.01);
                const firstAfter = keyAt >= 0 ? rows[keyAt] : null;
                const oneFrame = moved.length === 1;
                const g = gaps(rows.map((r) => r.t));
                results.push({ cell: "tab", label, w: o.w, key: k, before, focus: fin.focus, frames: rows.length, gaps: g, moves: moved.length, firstAfterKey: firstAfter, end: fin.s0, start: rows[0].s0, oneFrame });
                say(`tab ${label} ${o.w} ${k}: focus ${rows[0].focus} -> ${fin.focus}; the first seat ${rows[0].s0} -> ${fin.s0} px over ${moved.length} frame(s) (gaps ${g.med}/${g.max}); the first frame with the new focus ${firstAfter ? `at ${firstAfter.s0} px` : "-"} -> ${moved.length === 0 ? "no move" : oneFrame ? "one frame (the engine's own scroll)" : "glides"}`);
            }
        } finally { await c.close(); }
    }
}

async function cellPress(b, label, dist) {
    for (const shadow of [false, true]) for (const rm of [false, true]) {
        const c = await ctxFor(b, dist, { w: 390, rm });
        try {
            const p = await open(c, `n=12&mount=open&compact=0&cur=3${shadow ? "&shadow=1" : ""}`);
            await p.evaluate(() => window.__dock?.keepOpen()); await sleep(1500);
            // the seat pressed: the whole seat in the port farthest from the current one (the critic's
            // cells press a seat the port shows; a press on a cut seat's hidden part lands on the plate)
            const tgt = await p.evaluate(() => { const run = window.__root.querySelector(".glass-dock .dock-run"); const port = run.getBoundingClientRect(); const seats = [...run.querySelectorAll("[data-page]")]; const cur = seats.findIndex((e) => e.matches("[aria-current]:not([aria-current=false])")); const whole = seats.filter((e, i) => i !== cur && e.getBoundingClientRect().left >= port.left - 0.5 && e.getBoundingClientRect().right <= port.right + 0.5).sort((a, b) => Math.abs(seats.indexOf(b) - cur) - Math.abs(seats.indexOf(a) - cur)); const s = whole[0]; if (!s) return null; const r = s.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, page: +s.getAttribute("data-page") }; });
            if (!tgt) { say(`press ${label}: no whole seat beside the current one in the port`); continue; }
            await p.mouse.move(tgt.x, tgt.y); await sleep(200);
            const box = () => p.evaluate((k) => window.__root.querySelector(`.glass-dock .dock-run [data-page="${k}"]`).getBoundingClientRect().left, tgt.page);
            await p.mouse.down(); const d0 = await box(); await sleep(300); const d1 = await box(); await p.mouse.up(); const u = await box();
            await sleep(1200);
            const cur = await p.evaluate(() => window.__cur());
            const mv = Math.max(Math.abs(d1 - d0), Math.abs(u - d0));
            results.push({ cell: "press", label, shadow, rm, page: tgt.page, down: +d0.toFixed(2), held: +d1.toFixed(2), up: +u.toFixed(2), moved: +mv.toFixed(2), chosen: cur === tgt.page });
            say(`press ${label}${shadow ? " shadow" : ""}${rm ? " rm" : ""}: page ${tgt.page} at ${d0.toFixed(2)} down, ${d1.toFixed(2)} held, ${u.toFixed(2)} up (moves ${mv.toFixed(2)} px), current now ${cur} -> ${mv <= 0.5 && cur === tgt.page ? "pass" : "FAIL"}`);
        } finally { await c.close(); }
    }
}

async function cellShadowpress(b, label, dist) {
    for (const shadow of [false, true]) {
        const c = await ctxFor(b, dist, { w: 1440 });
        try {
            const p = await open(c, `n=6&mount=closed&compact=0&cur=1${shadow ? "&shadow=1" : ""}`);
            const at = await dockBox(p);
            await p.mouse.move(at.x, at.y); await sleep(1200);
            const opened = await p.evaluate(() => window.__root.querySelector(".glass-dock").classList.contains("expanded"));
            const s = await p.evaluate(() => { const e = window.__root.querySelector('.glass-dock .dock-run [data-page="3"]'); const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
            await p.mouse.move(s.x, s.y); await sleep(150); await p.mouse.down(); await sleep(80); await p.mouse.up();
            await sleep(800);
            const still = await p.evaluate(() => window.__root.querySelector(".glass-dock").classList.contains("expanded"));
            const cur = await p.evaluate(() => window.__cur());
            results.push({ cell: "shadowpress", label, shadow, opened, still, cur });
            say(`shadowpress ${label} ${shadow ? "shadow root" : "page"}: opened ${opened}; a press on page 3 -> open 800 ms later ${still}, current ${cur} -> ${opened && still ? "pass" : "FAIL"}`);
        } finally { await c.close(); }
    }
}

async function cellCorner(b, label, dist) {
    const forms = (process.env.CORNER_FORMS ?? "pill").split(",").flatMap((f) => [[f, ""], [f, "&toggle=run"]]);
    for (const [shape, nocap] of forms) for (const o of [{ w: 1440 }, { w: 390, coarse: true }]) for (const where of ["middle", "end"]) {
        const c = await ctxFor(b, dist, o);
        try {
            const p = await open(c, `n=12&mount=open&compact=0&cur=6&cap=640&shape=${shape}${nocap}`);
            await p.evaluate(() => window.__dock?.keepOpen()); await sleep(1400);
            await p.evaluate((w) => { const r = window.__root.querySelector(".glass-dock .dock-run"); r.scrollLeft = w === "end" ? r.scrollWidth : (r.scrollWidth - r.clientWidth) / 2; }, where);
            await sleep(900);
            // the used corner: the computed radius clamped to half the plate's box (a larger radius paints the same)
            const CR = () => { const d = window.__root.querySelector(".glass-dock"); const pl = d.querySelector(":scope > .dock-plate:not(.dock-capsule-plate)"); const cs = getComputedStyle(pl); const r = pl.getBoundingClientRect(); const half = Math.min(r.width, r.height) / 2; const u = (v) => Math.min(parseFloat(v) || 0, half); return { ss: +u(cs.borderStartStartRadius).toFixed(2), es: +u(cs.borderEndStartRadius).toFixed(2), se: +u(cs.borderStartEndRadius).toFixed(2), w: +r.width.toFixed(2), morph: d.hasAttribute("data-morphing") }; };
            const fP = series(p, CR, 1100); await sleep(30); await p.evaluate(() => window.__dock.collapse()); const fold = await fP;
            await sleep(300);
            const oP = series(p, CR, 1100); await sleep(30); await p.evaluate(() => window.__dock.expand()); const op = await oP;
            await sleep(600);
            const reopen = await p.evaluate(() => { const r = window.__root.querySelector(".glass-dock .dock-run"); const seats = [...r.children].filter((e) => !e.classList.contains("dock-run-mark")); const cur = seats.findIndex((s) => s.matches("[aria-current]:not([aria-current=false])")); const port = r.getBoundingClientRect(); const b = seats[cur].getBoundingClientRect(); const max = r.scrollWidth - r.clientWidth; const off = b.left + b.width / 2 - (port.left + port.width / 2); const want = Math.min(Math.max(r.scrollLeft + off, 0), max); return { pos: +r.scrollLeft.toFixed(2), want: +want.toFixed(2), max }; });
            const step = (fr) => { let m = 0, at = null; for (let i = 1; i < fr.length; i++) for (const k of ["ss", "es"]) { const d = Math.abs(fr[i][k] - fr[i - 1][k]); if (d > m) (m = d), (at = { t: fr[i].t, k, from: fr[i - 1][k], to: fr[i][k] }); } return { m: +m.toFixed(2), at }; };
            const sf = step(fold), so = step(op), g = gaps(fold.map((r) => r.t));
            const rec = { cell: "corner", label, shape, capsule: !nocap, ...o, where, gaps: g, foldStep: sf, openStep: so, reopen, reopenOff: +Math.abs(reopen.pos - reopen.want).toFixed(2) };
            results.push(rec);
            say(`corner ${label} ${shape}${nocap ? " no capsule" : ""} ${o.w} scrolled to its ${where}: the leading corner's largest one-frame change ${sf.m} px on the fold${sf.at ? ` (t ${sf.at.t}, ${sf.at.from} -> ${sf.at.to})` : ""}, ${so.m} px on the open (gaps ${g.med}/${g.max}); reopened at ${reopen.pos} of ${reopen.max}, its rest ${reopen.want} -> ${rec.reopenOff <= 0.5 ? "rests" : `off by ${rec.reopenOff}`}`);
        } finally { await c.close(); }
    }
}

async function cellOpen5(b, label, dist) {
    for (let run = 1; run <= 2; run++) {
        const c = await ctxFor(b, dist, { w: 390, coarse: true });
        try {
            const p = await open(c, `n=6&mount=closed&compact=0&cur=5`);
            const at = await dockBox(p);
            const sP = series(p, () => { const d = window.__root.querySelector(".glass-dock"); const r = d.querySelector(".dock-run"); const s = r?.children[0]; return { s0: r && s ? +(s.getBoundingClientRect().left - r.getBoundingClientRect().left).toFixed(3) : null, pos: r ? r.scrollLeft : null, morph: d.hasAttribute("data-morphing") }; }, 1200);
            await sleep(30); await p.touchscreen.tap(at.x, at.y);
            const rows = (await sP).filter((r) => r.s0 !== null);
            const dir = Math.sign(rows.at(-1).s0 - rows[0].s0);
            const back = []; for (let i = 1; i < rows.length; i++) { const d = rows[i].s0 - rows[i - 1].s0; if (Math.abs(d) > 0.01 && Math.sign(d) !== dir) back.push({ t: rows[i].t, d: +d.toFixed(3), morph: rows[i].morph }); }
            const g = gaps(rows.map((r) => r.t));
            results.push({ cell: "open5", label, run, frames: rows.length, gaps: g, from: rows[0].s0, to: rows.at(-1).s0, back });
            say(`open5 ${label} run ${run}: the first seat ${rows[0].s0} -> ${rows.at(-1).s0} px (gaps ${g.med}/${g.max}); steps against the travel: ${back.length ? back.map((x) => `${x.d} px at ${x.t} ms${x.morph ? "" : " (after the morph)"}`).join(", ") : "none"} -> ${back.length ? "FAIL" : "pass"}`);
        } finally { await c.close(); }
    }
}

async function cellRmfade(b, label, dist) {
    for (let take = 1; take <= 10; take++) {
        const c = await ctxFor(b, dist, { w: 1440, rm: true });
        try {
            const p = await open(c, `n=6&mount=closed&compact=0&cur=1`);
            const at = await dockBox(p);
            await p.mouse.move(at.x, at.y); await sleep(1300);
            const FR = () => { const d = window.__root.querySelector(".glass-dock"); const eop = (e) => { let o = 1; for (let n = e; n && n !== d.parentElement; n = n.parentElement) o *= +getComputedStyle(n).opacity; return o; }; const sum = d.querySelector(".dock-layer--summary"), full = d.querySelector(".dock-layer--full"); const plates = [...d.querySelectorAll(".dock-plate:not(.dock-capsule-plate)")]; const pr = plates.map((pl) => { const r = pl.getBoundingClientRect(); return [+r.left.toFixed(1), +r.width.toFixed(1), +(+getComputedStyle(pl).opacity).toFixed(3)]; }); return { sum: sum ? +eop(sum).toFixed(3) : null, full: full ? +eop(full).toFixed(3) : null, plates: pr, folded: d.classList.contains("collapsed") }; };
            const sP = series(p, FR, 900); await sleep(30); await p.mouse.click(4, 4); const rows = await sP;
            const len = (k) => { const v = rows.map((r) => r[k]); const a = v.findIndex((x, i) => i > 0 && Math.abs(x - v[0]) > 0.005); const z = v.length - 1 - [...v].reverse().findIndex((x, i, arr) => i < arr.length - 1 && Math.abs(x - arr[i + 1]) > 0.005); return a < 0 ? 0 : +(rows[z].t - rows[a - 1].t).toFixed(1); };
            const outline = []; for (let i = 1; i < rows.length; i++) { const a = rows[i - 1].plates[0], z = rows[i].plates[0]; if (a && z && (Math.abs(a[0] - z[0]) > 0.5 || Math.abs(a[1] - z[1]) > 0.5)) outline.push({ t: rows[i].t, from: a, to: z, n: rows[i].plates.length }); }
            const g = gaps(rows.map((r) => r.t));
            const rec = { cell: "rmfade", label, take, frames: rows.length, gaps: g, sumFade: len("sum"), fullFade: len("full"), outlineSteps: outline.length, outline: outline.slice(0, 3), plateCopies: Math.max(...rows.map((r) => r.plates.length)) };
            results.push(rec);
            say(`rmfade ${label} take ${take}: summary fade ${rec.sumFade} ms, full ${rec.fullFade} ms (gaps ${g.med}/${g.max}); the plate's outline changes on ${outline.length} frame(s)${outline[0] ? ` (first at ${outline[0].t} ms: width ${outline[0].from[1]} -> ${outline[0].to[1]})` : ""}; plates painted at most ${rec.plateCopies}`);
        } finally { await c.close(); }
    }
}

async function cellPressglide(b, label, dist) {
    for (const shadow of [false, true]) {
        const c = await ctxFor(b, dist, { w: 390 });
        try {
            const p = await open(c, `n=12&mount=open&compact=0&cur=1${shadow ? "&shadow=1" : ""}`);
            await p.evaluate(() => window.__dock?.keepOpen()); await sleep(1400);
            // the second resume (RU-211, read for cause): every pointerdown, pointerup and click the window sees in its
            // capture phase, with the seat its composed path holds (data-page) and the current page then, and whether
            // the click reached the window's bubble phase (a handler on the way that stops it leaves no bubble row)
            await p.evaluate(() => {
                const seatOf = (e) => { const el = e.composedPath().find((n) => n instanceof Element && n.hasAttribute("data-page")); return el ? +el.getAttribute("data-page") : null; };
                const top = (e) => { const n = e.composedPath()[0]; return n instanceof Element ? `${n.tagName.toLowerCase()}${n.className && typeof n.className === "string" ? "." + n.className.split(" ")[0] : ""}` : String(n?.nodeName); };
                window.__pg = [];
                for (const ty of ["pointerdown", "pointerup", "click"]) {
                    addEventListener(ty, (e) => window.__pg.push({ t: +performance.now().toFixed(1), ty, phase: "capture", seat: seatOf(e), top: top(e), cur: window.__cur() }), true);
                    addEventListener(ty, (e) => window.__pg.push({ t: +performance.now().toFixed(1), ty, phase: "bubble", seat: seatOf(e), prevented: e.defaultPrevented, cur: window.__cur() }), false);
                }
            });
            const sP = series(p, () => { const r = window.__root.querySelector(".glass-dock .dock-run"); const s0 = r.children[0]; return { s0: +(s0.getBoundingClientRect().left - r.getBoundingClientRect().left).toFixed(2), down: window.__down === true }; }, 1600);
            await sleep(20);
            await p.evaluate(() => { window.__down = false; window.__setCur(12); });
            await sleep(60);
            const tgt = await p.evaluate(() => { const run = window.__root.querySelector(".glass-dock .dock-run"); const port = run.getBoundingClientRect(); const mid = port.left + port.width / 2; const seats = [...run.querySelectorAll("[data-page]")].filter((e) => { const r = e.getBoundingClientRect(); return r.left >= port.left - 0.5 && r.right <= port.right + 0.5; }); seats.sort((a, b2) => Math.abs(a.getBoundingClientRect().left + a.getBoundingClientRect().width / 2 - mid) - Math.abs(b2.getBoundingClientRect().left + b2.getBoundingClientRect().width / 2 - mid)); const s = seats[0]; if (!s) return null; const r = s.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, page: +s.getAttribute("data-page"), t: +performance.now().toFixed(1) }; });
            if (!tgt) { say(`pressglide ${label}: no whole seat in the port`); continue; }
            // what lies under the pointer, read in the same task as the press's dispatch is not possible from here; read
            // right before the down and right before the up (the seat there and the target seat's box against the point)
            // the seat under the pointer and, for a named page, that seat's box (viewport px)
            const under = (pt, pg) => p.evaluate(([x, y, pg]) => { const r = window.__root; const e = (r.elementFromPoint ? r : document).elementFromPoint(x, y); const s = e?.closest?.("[data-page]"); const tb = r.querySelector(`[data-page="${pg}"]`)?.getBoundingClientRect(); const db = s?.getBoundingClientRect(); return { t: +performance.now().toFixed(1), seat: s ? +s.getAttribute("data-page") : null, seatLeft: db ? +db.left.toFixed(2) : null, el: e ? e.tagName.toLowerCase() + (typeof e.className === "string" && e.className ? "." + e.className.split(" ")[0] : "") : null, pageLeft: tb ? +tb.left.toFixed(2) : null }; }, [pt.x, pt.y, pg]);
            await p.mouse.move(tgt.x, tgt.y);
            const atDown = await under(tgt, tgt.page);
            await p.evaluate(() => (window.__down = true)); await p.mouse.down(); await sleep(300);
            const atUp = await under(tgt, atDown.seat);
            await p.evaluate(() => (window.__down = false)); await p.mouse.up();
            const rows = await sP; await sleep(900);
            const cur = await p.evaluate(() => window.__cur());
            const ev = await p.evaluate(() => window.__pg);
            const held = rows.filter((r) => r.down); const heldMove = held.length ? +(Math.max(...held.map((r) => r.s0)) - Math.min(...held.map((r) => r.s0))).toFixed(2) : null;
            const g = gaps(rows.map((r) => r.t));
            const cause = { read: tgt.t, atDown, atUp, events: ev };
            // restated on the cause read: the seat pressed is the one under the pointer at the down (the box read 60 ms
            // in is a moment earlier, and the glide moves on before the down), and it must not move under the button
            const pressedMove = atDown.seat !== null && atUp.pageLeft !== null ? +Math.abs(atUp.pageLeft - atDown.seatLeft).toFixed(2) : null;
            const okHeld = pressedMove !== null && pressedMove <= 0.5, okChosen = cur === atDown.seat;
            results.push({ cell: "pressglide", label, shadow, page: tgt.page, downSeat: atDown.seat, upSeat: atUp.seat, pressedMove, heldFrames: held.length, heldMove, chosen: okChosen, cur, ok: okHeld && okChosen, gaps: g, cause });
            say(`pressglide ${label}${shadow ? " shadow" : ""}: the page's glide to page 12; page ${tgt.page} read nearest the port's middle 60 ms in, page ${atDown.seat} under the pointer at the down, page ${atUp.seat} at the up; the pressed seat moved ${pressedMove} px under the button (the first seat ${heldMove} px over ${held.length} frames); current after the lift ${cur} -> ${okHeld ? "held" : "not held"}, ${okChosen ? "chosen" : "not chosen"} (gaps ${g.med}/${g.max})`);
            say(`   cause: the seat's box read at ${tgt.t} ms; under the pointer at the down ${JSON.stringify(atDown)}, at the up ${JSON.stringify(atUp)}`);
            say(`   events: ${ev.map((e) => `${e.ty}/${e.phase}@${e.t} seat ${e.seat}${e.top ? ` ${e.top}` : ""}${e.prevented ? " prevented" : ""} cur ${e.cur}`).join(" | ")}`);
        } finally { await c.close(); }
    }
}

// RU-239's press-glide variant: twelve pages at 390, fine, every page seat a seat whose click opens a menu (`menu=all`)
// and moves no `aria-current`; the page moves the current page from 1 to 12 (a glide the page began) and 60 ms into it a
// mouse button is pressed on the whole seat nearest the port's middle, held 300 ms and lifted; the menu is closed by
// Escape 700 ms later. Wanted: the run rests on its current seat's rest (page 12's: centred, or flush at an end) within
// 0.5 px, read 1.5 s after the lift. Plant: the settle to the nearest seat (11.2.2's), read on v11.2.2's build.
async function cellPressmenu(b, label, dist) {
    for (const shadow of [false, true]) {
        const c = await ctxFor(b, dist, { w: 390 });
        try {
            const p = await open(c, `n=12&mount=open&compact=0&cur=1&menu=all${shadow ? "&shadow=1" : ""}`);
            await p.evaluate(() => window.__dock?.keepOpen()); await sleep(1400);
            const sP = series(p, () => { const r = window.__root.querySelector(".glass-dock .dock-run"); const s0 = r.querySelector("[data-page]"); return { s0: +(s0.getBoundingClientRect().left - r.getBoundingClientRect().left).toFixed(2), down: window.__down === true }; }, 2600);
            await sleep(20);
            await p.evaluate(() => { window.__down = false; window.__setCur(12); });
            await sleep(60);
            const tgt = await p.evaluate(() => { const run = window.__root.querySelector(".glass-dock .dock-run"); const port = run.getBoundingClientRect(); const mid = port.left + port.width / 2; const seats = [...run.querySelectorAll("[data-page]")].filter((e) => { const r = e.getBoundingClientRect(); return r.left >= port.left - 0.5 && r.right <= port.right + 0.5; }); seats.sort((a, b2) => Math.abs(a.getBoundingClientRect().left + a.getBoundingClientRect().width / 2 - mid) - Math.abs(b2.getBoundingClientRect().left + b2.getBoundingClientRect().width / 2 - mid)); const s = seats[0]; if (!s) return null; const r = s.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, page: +s.getAttribute("data-page") }; });
            if (!tgt) { say(`pressmenu ${label}: no whole seat in the port`); continue; }
            const MENU = () => { const m = document.querySelector("[role=menu]"); const s = window.__root.querySelector("[data-menu-seat][aria-expanded=true]"); return m || s ? `open (${s ? "page " + s.getAttribute("data-page") : "no seat"})` : "closed"; };
            // the cause of a menu that does not open: each pointerdown/pointerup/click at the window (capture and bubble),
            // its seat, whether a handler cancelled it, and the seat's menu state after it
            await p.evaluate(() => { const seatOf = (e) => e.composedPath().find((n) => n instanceof Element && n.hasAttribute("data-page")); window.__pm = []; for (const ty of ["pointerdown", "pointerup", "click"]) { addEventListener(ty, (e) => { const s = seatOf(e); window.__pm.push(`${ty}/cap seat ${s?.getAttribute("data-page") ?? "-"} ${s?.getAttribute("data-state") ?? ""}`); }, true); addEventListener(ty, (e) => { const s = seatOf(e); window.__pm.push(`${ty}/bub seat ${s?.getAttribute("data-page") ?? "-"}${e.defaultPrevented ? " prevented" : ""} state ${s?.getAttribute("data-state") ?? ""} expanded ${s?.getAttribute("aria-expanded") ?? ""}`); }, false); } });
            await p.mouse.move(tgt.x, tgt.y); await p.evaluate(() => (window.__down = true)); await p.mouse.down(); await sleep(150);
            const menuHeld = await p.evaluate(MENU); await sleep(150);
            await p.evaluate(() => (window.__down = false)); await p.mouse.up();
            await sleep(700);
            const menuOpen = `${menuHeld} while held, ${await p.evaluate(MENU)} after the lift`;
            await p.keyboard.press("Escape");
            const rows = await sP; await sleep(800);
            const rest = await p.evaluate(() => { const r = window.__root.querySelector(".glass-dock .dock-run"); const seats = [...r.querySelectorAll("[data-page]")]; const cur = seats.find((s) => s.matches("[aria-current]:not([aria-current=false])")); const port = r.getBoundingClientRect(); const b = cur.getBoundingClientRect(); const max = r.scrollWidth - r.clientWidth; const off = b.left + b.width / 2 - (port.left + port.width / 2); const want = Math.min(Math.max(r.scrollLeft + off, 0), max); const near = seats.map((s) => { const q = s.getBoundingClientRect(); return { pg: +s.getAttribute("data-page"), d: Math.abs(q.left + q.width / 2 - (port.left + port.width / 2)) }; }).sort((a, b2) => a.d - b2.d)[0]; return { pos: +r.scrollLeft.toFixed(2), want: +want.toFixed(2), max, cur: +cur.getAttribute("data-page"), middle: near.pg }; });
            const off = +Math.abs(rest.pos - rest.want).toFixed(2);
            const held = rows.filter((r) => r.down); const heldMove = held.length ? +(Math.max(...held.map((r) => r.s0)) - Math.min(...held.map((r) => r.s0))).toFixed(2) : null;
            const g = gaps(rows.map((r) => r.t));
            const pm = await p.evaluate(() => window.__pm);
            results.push({ cell: "pressmenu", label, shadow, pressed: tgt.page, menuOpen, events: pm, heldFrames: held.length, heldMove, rest, off, ok: off <= 0.5, gaps: g });
            say(`pressmenu ${label}${shadow ? " shadow" : ""}: the page's glide to page 12, a menu seat (page ${tgt.page}) pressed 60 ms in and lifted (its menu ${menuOpen}); while held the run moved ${heldMove} px over ${held.length} frames; at rest the offset ${rest.pos} against page ${rest.cur}'s rest ${rest.want} (of ${rest.max}; page ${rest.middle} nearest the middle) -> ${off <= 0.5 ? "rests on its current seat" : `off by ${off} px`} (gaps ${g.med}/${g.max})`);
            say(`   events: ${pm.join(" | ")}`);
        } finally { await c.close(); }
    }
}

// RU-240's variants of the plate's reduced cross-fade (the base cell is rmfade): Reduce Motion, 1440 fine, six pages,
// mounted folded, opened by a hover, folded by a press outside, two takes each:
//   shadow   a `box-shadow` in the dock's own `style` with `!important` (11.2.1 row 09): per frame every element of the dock
//            that paints that shadow, and the root's computed value; wanted the page's value on the root in every frame,
//            and no second element painting it
//   filter   Home's own `filter`: per frame Home's computed filter (every copy); wanted the page's value
//   ring     an inset ring the page gives `.dock-plate` (row 12): per frame each plate's computed box-shadow and opacity;
//            wanted no frame where the ring returns at full strength after fading (never back in one frame)
//   anim     Home running a page animation (6 px translate, 700 ms each way): per frame Home's computed translate (each
//            copy); wanted no one-frame change over the animation's own largest step (about 0.25 px a frame) by 1 px
//   shoff    the shadow (as `shadow`) turned off by the page 60 ms into the fold: wanted no frame after that paints it
async function cellRmvar(b, label, dist) {
    const forms = (process.env.RMVAR ?? "shadow,filter,ring,anim,shoff").split(",");
    for (const form of forms) for (let take = 1; take <= 2; take++) {
        const c = await ctxFor(b, dist, { w: 1440, rm: true });
        try {
            const qs = { shadow: "&vshadow=1", filter: "&vfilter=1", ring: "&vring=1", anim: "&vanim=1", shoff: "&vshadow=1" }[form];
            const p = await open(c, `n=6&mount=closed&compact=0&cur=1${qs}`);
            const at = await dockBox(p);
            await p.mouse.move(at.x, at.y); await sleep(1300);
            const FR = () => { const d = window.__root.querySelector(".glass-dock"); const all = [d, ...d.querySelectorAll("*")]; const sh = all.filter((e) => /0px 6px 18px/.test(getComputedStyle(e).boxShadow)).map((e) => e === d ? "root" : (e.className && typeof e.className === "string" ? e.className.split(" ")[0] : e.tagName.toLowerCase())); const homes = [...window.__root.querySelectorAll("[data-testid=home]")]; const plates = [...d.querySelectorAll(".dock-plate:not(.dock-capsule-plate)")].map((pl) => { const cs = getComputedStyle(pl); const r = pl.getBoundingClientRect(); return { bs: cs.boxShadow.slice(0, 60), op: +(+cs.opacity).toFixed(3), w: +r.width.toFixed(1) }; }); return { root: getComputedStyle(d).boxShadow.slice(0, 60), sh, homes: homes.map((h) => ({ f: getComputedStyle(h).filter, tr: getComputedStyle(h).translate })), plates, folded: d.classList.contains("collapsed") }; };
            const sP = series(p, FR, 900); await sleep(30);
            await p.mouse.click(4, 4);
            if (form === "shoff") { await sleep(60); await p.evaluate(() => window.__shadowOff()); }
            const rows = await sP;
            const g = gaps(rows.map((r) => r.t));
            let rec = { cell: "rmvar", label, form, take, frames: rows.length, gaps: g, homesMax: Math.max(...rows.map((r) => r.homes.length)), platesMax: Math.max(...rows.map((r) => r.plates.length)) };
            if (form === "shadow") {
                const rootVals = [...new Set(rows.map((r) => r.root))]; const extra = rows.filter((r) => r.sh.some((x) => x !== "root"));
                rec = { ...rec, rootVals, framesWithAnotherPainter: extra.length, painters: [...new Set(rows.flatMap((r) => r.sh))], ok: rootVals.length === 1 && /0px 6px 18px/.test(rootVals[0]) && extra.length === 0 };
            } else if (form === "filter") {
                const vals = [...new Set(rows.flatMap((r) => r.homes.map((h) => h.f)))];
                rec = { ...rec, filters: vals, ok: vals.length === 1 && /saturate/.test(vals[0]) };
            } else if (form === "ring") {
                const first = rows.map((r) => r.plates[0]).filter(Boolean); let back = 0, steps = [];
                for (let i = 1; i < first.length; i++) { const a = first[i - 1], z = first[i]; if (a.bs !== z.bs || Math.abs(a.op - z.op) > 0.2) steps.push({ t: rows[i].t, from: `${a.bs} @${a.op}`, to: `${z.bs} @${z.op}` }); if (z.op - a.op > 0.5) back++; }
                rec = { ...rec, ringVals: [...new Set(first.map((x) => x.bs))], opacities: [...new Set(first.map((x) => x.op))].slice(0, 12), steps: steps.slice(0, 6), backInOneFrame: back, ok: back === 0 };
            } else if (form === "anim") {
                const ty = (h) => { const v = String(h?.tr ?? "0px").split(" "); return parseFloat(v[1] ?? v[0]) || 0; }; let worst = 0, at = null;
                for (let i = 1; i < rows.length; i++) { const a = rows[i - 1].homes, z = rows[i].homes; if (!a.length || !z.length) continue; const d = Math.abs(ty(z[0]) - ty(a[0])); if (d > worst) (worst = d), (at = { t: rows[i].t, from: a[0].tr, to: z[0].tr, copies: z.length }); }
                rec = { ...rec, worstStep: +worst.toFixed(2), at, ok: worst <= 1.25 };
            } else if (form === "shoff") {
                const offAt = rows.findIndex((r, i) => i > 0 && r.root !== rows[0].root); const after = offAt < 0 ? [] : rows.slice(offAt).filter((r) => r.sh.length > 0);
                rec = { ...rec, offAt: offAt < 0 ? null : rows[offAt].t, framesPaintingAfter: after.length, ok: offAt >= 0 && after.length === 0 };
            }
            results.push(rec);
            say(`rmvar ${label} ${form} take ${take}: ${JSON.stringify(Object.fromEntries(Object.entries(rec).filter(([k]) => !["cell", "label", "form", "take"].includes(k))))} -> ${rec.ok ? "pass" : "FAIL"}`);
        } finally { await c.close(); }
    }
}

const CELLS = { scale: cellScale, rmrun: cellRmrun, tab: cellTab, press: cellPress, shadowpress: cellShadowpress, corner: cellCorner, open5: cellOpen5, rmfade: cellRmfade, pressglide: cellPressglide, pressmenu: cellPressmenu, rmvar: cellRmvar };
const browser = await engine.launch(engineName === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {});
try {
    for (const [label, dist] of Object.entries(DIST)) for (const k of only) {
        try { await CELLS[k](browser, label, dist); }
        catch (e) { results.push({ cell: k, label, error: String(e).slice(0, 300) }); say(`${k} ${label}: ERROR ${String(e).slice(0, 160)}`); }
        writeFileSync(out, JSON.stringify({ engine: engineName, results }, null, 1));
    }
} finally {
    await browser.close().catch(() => {});
}
writeFileSync(out, JSON.stringify({ engine: engineName, results }, null, 1));
process.exit(0);
