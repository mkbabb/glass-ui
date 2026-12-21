// hasym14.mjs <port> <tag> [--engine chromium|webkit] [--variant scale|press|bloom]: MEASURE-14 part H.3 (RU-400 as
// amended R13-3's constraint): m13/hasym13.mjs with the three cells the mark's source comment names, each a reading of the
// clause as hasym13 reads it: `scale` w-ha under `--dock-scale: 1.25` on the dock (speedtest re-homes it); `press` the
// current seat held pressed while it is read (Chromium: CDP's forced :active and :hover; WebKit: a real held button on it);
// `bloom` the dock's parent scaling in from 0.92 over 600 ms (a dialog blooming in) as the tab changes, so the mark lands
// while an ancestor is transformed, read once it rests. Chromium carries the flags (m14/gpu.cjs). Log:
// logs/m14/hasym-<tag>-<variant>.<engine>.json. Its header follows.
// hasym13.mjs <port> <tag> [--engine chromium|webkit]: MEASURE-13 part H.1 and H.3, RU-347 as amended M11. w-ha (Home
// Assistant's worded tabs), each tab chosen in turn, open at 1440, the pointer off the dock and its fades settled, at
// device scale 2, both engines.
//   the clause   the fill's box (the run's mark where the run is marked, else the seat's own fill: its box less what
//                its background-clip leaves out) against the seat's content box, the glyph's box start to the word's box
//                end (the word's box is its text's range box): the room before equal to the room after within 0.5 px.
//   the cause    on ONE pair of shots (cells12's twin: A, and B with the glyph hidden; C with the word hidden), the
//                glyph's drawn ink inside its own box (its left and right margins) and the word's ink inside its range
//                box (its left and right side bearings), coverage-weighted, so the ink residual is read as the box
//                residual plus the glyph's left margin less the word's right bearing; what is left over is the layout's.
// Plant: ru291-lf14 (LF-14's seat three pitches wide, its content at its start). Log: logs/m13-hasym-<tag>.<engine>.json.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const a = process.argv.slice(2); const [port, tag] = a;
const VARIANT = a.includes("--variant") ? a[a.indexOf("--variant") + 1] : "none";
const engine = a.includes("--engine") ? a[a.indexOf("--engine") + 1] : "chromium";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const out = { engine, tag, tabs: [] };
const EDGES = async ([a64, b64]) => {
    const img = async (b) => { const bm = await createImageBitmap(new Blob([Uint8Array.from(atob(b), (c) => c.charCodeAt(0))], { type: "image/png" })); const cv = new OffscreenCanvas(bm.width, bm.height); const x = cv.getContext("2d", { willReadFrequently: true }); x.drawImage(bm, 0, 0); return x.getImageData(0, 0, bm.width, bm.height); };
    const IA = await img(a64), IB = await img(b64); const W = IA.width, Hh = IA.height;
    const col = new Array(W).fill(0);
    for (let x = 0; x < W; x++) for (let y = 0; y < Hh; y++) { const i = (y * W + x) * 4; const d = Math.abs(IA.data[i] - IB.data[i]) + Math.abs(IA.data[i + 1] - IB.data[i + 1]) + Math.abs(IA.data[i + 2] - IB.data[i + 2]); if (d > col[x]) col[x] = d; }
    const max = Math.max(...col); if (max < 24) return null;
    const on = (x) => col[x] > 24; const L = col.findIndex((v, x) => on(x)); let R = W - 1; while (R >= 0 && !on(R)) R--;
    return { left: L + (1 - col[L] / max), right: R + col[R] / max };
};
const f2 = (v) => +(+v).toFixed(2);
const b = await pw[engine].launch(engine === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {});
const RENDERER = engine === "chromium" ? (b.__renderer14 || "unread") : "WebKit 2287";
try {
    const c = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, colorScheme: "light" });
    try {
        const p = await c.newPage();
        await p.goto(`http://127.0.0.1:${port}/?c=dock-wi8&cell=w-ha`); await p.waitForSelector("[data-testid=w-ha]", { timeout: 30000 }); await p.evaluate(() => document.fonts.ready);
        if (VARIANT === "scale") await p.addStyleTag({ content: "[data-testid=w-ha] { --dock-scale: 1.25; }" });
        const cdp = engine === "chromium" ? await c.newCDPSession(p) : null; if (cdp) { await cdp.send("DOM.enable"); await cdp.send("CSS.enable"); }
        const force = async (sel, pcs) => { const { root } = await cdp.send("DOM.getDocument", { depth: 0 }); const { nodeId } = await cdp.send("DOM.querySelector", { nodeId: root.nodeId, selector: sel }); if (nodeId) await cdp.send("CSS.forcePseudoState", { nodeId, forcedPseudoClasses: pcs }); };
        await p.mouse.move(4, 890); await sleep(900);
        const ids = await p.evaluate(() => [...document.querySelectorAll("[data-testid^=w-ha-pick-]")].map((x) => x.getAttribute("data-testid").slice(10)));
        for (const id of ids) {
            if (VARIANT === "bloom") await p.evaluate(() => { const d = document.querySelector("[data-testid=w-ha]").parentElement; d.animate([{ scale: "0.92" }, { scale: "1" }], { duration: 600, easing: "ease-out" }); });
            await p.evaluate((i) => document.querySelector(`[data-testid=w-ha-pick-${i}]`).click(), id); await sleep(300);
            const db = await p.locator("[data-testid=w-ha]").boundingBox(); await p.mouse.move(db.x + db.width / 2, db.y + db.height / 2);
            await p.waitForFunction(() => document.querySelector("[data-testid=w-ha]").classList.contains("expanded"), null, { timeout: 8000 }).catch(() => {});
            await sleep(900); await p.mouse.move(4, 890); await sleep(900);
            if (VARIANT === "press") { if (cdp) { await force(`[data-testid=w-ha-${id}]`, ["active", "hover"]); } else { const sb = await p.locator(`[data-testid=w-ha-${id}]`).boundingBox(); await p.mouse.move(sb.x + sb.width / 2, sb.y + sb.height / 2); await p.mouse.down(); } await sleep(300); }
            const dom = await p.evaluate((i) => {
                const s = document.querySelector(`[data-testid=w-ha-${i}]`); if (!s) return null;
                const run = s.closest(".dock-run"); const mark = run?.querySelector(".dock-run-mark");
                const r = s.getBoundingClientRect(); const cs = getComputedStyle(s); const n = (k) => parseFloat(cs[k]) || 0;
                const clip = cs.backgroundClip; const inP = clip === "content-box" || clip === "padding-box", inC = clip === "content-box";
                const own = [r.left + (inP ? n("borderLeftWidth") : 0) + (inC ? n("paddingLeft") : 0), r.right - (inP ? n("borderRightWidth") : 0) - (inC ? n("paddingRight") : 0)];
                const mr = mark?.getBoundingClientRect(); const marked = !!(mark && run.hasAttribute("data-marked") && mr.width > 0.5);
                const glyph = s.querySelector(":scope > svg:not([data-ha-chev]), :scope > img, :scope > .glyph, :scope > [data-dock-glyph]");
                const g = glyph?.getBoundingClientRect();
                let text = null; for (const t of s.querySelectorAll("*")) for (const k of t.childNodes) if (k.nodeType === 3 && k.data.trim()) { text = k; break; }
                if (!text) for (const k of s.childNodes) if (k.nodeType === 3 && k.data.trim()) text = k;
                let w = null; if (text) { const rg = document.createRange(); rg.selectNodeContents(text); const rr = rg.getBoundingClientRect(); w = [rr.left, rr.right]; }
                return { fill: marked ? [mr.left, mr.right] : own, fillFrom: marked ? "the run's mark" : `the seat's own fill (${clip})`, glyph: g ? [g.left, g.right] : null, word: w, seat: [r.left, r.right], y: [r.top, r.bottom] };
            }, id);
            if (!dom || !dom.glyph || !dom.word) { out.tabs.push({ tab: id, dom, missing: true }); console.log(`hasym13 ${engine} ${id}: no glyph or word read`); continue; }
            const content = [Math.min(dom.glyph[0], dom.word[0]), Math.max(dom.glyph[1], dom.word[1])];
            const boxDiff = (content[0] - dom.fill[0]) - (dom.fill[1] - content[1]);
            // the shots: a clip around the seat and its fill at scale 2
            const lo = Math.min(dom.fill[0], dom.seat[0]), hi = Math.max(dom.fill[1], dom.seat[1]);
            const clip = { x: Math.floor(lo) - 4, y: Math.floor(dom.y[0]), width: Math.ceil(hi - lo) + 8, height: Math.ceil(dom.y[1] - dom.y[0]) };
            const shot = async () => (await p.screenshot({ clip })).toString("base64");
            const hide = (what, on) => p.evaluate(([i, what, on]) => { const s = document.querySelector(`[data-testid=w-ha-${i}]`); const glyph = s.querySelector(":scope > svg:not([data-ha-chev]), :scope > img, :scope > .glyph, :scope > [data-dock-glyph]"); let el = null; if (what === "glyph") el = glyph; else { for (const t of s.querySelectorAll("*")) if ([...t.childNodes].some((k) => k.nodeType === 3 && k.data.trim())) { el = t; break; } } if (!el) return false; el.style.visibility = on ? "hidden" : ""; return true; }, [id, what, on]);
            const A = await shot();
            await hide("glyph", true); await sleep(120); const B = await shot(); await hide("glyph", false);
            await hide("word", true); await sleep(120); const C = await shot(); await hide("word", false);
            const toCss = (v) => clip.x + v / 2;
            const gi = await p.evaluate(EDGES, [A, B]), wi = await p.evaluate(EDGES, [A, C]);
            const rec = { tab: id, fillFrom: dom.fillFrom, fill: dom.fill.map(f2), glyph: dom.glyph.map(f2), word: dom.word.map(f2), boxBefore: f2(content[0] - dom.fill[0]), boxAfter: f2(dom.fill[1] - content[1]), boxDiff: f2(boxDiff), ok: Math.abs(boxDiff) <= 0.5 };
            if (gi && wi) {
                const gL = toCss(gi.left), gR = toCss(gi.right), wL = toCss(wi.left), wR = toCss(wi.right);
                const inkL = Math.min(gL, wL), inkR = Math.max(gR, wR);
                rec.glyphMargin = [f2(gL - dom.glyph[0]), f2(dom.glyph[1] - gR)];
                rec.wordBearing = [f2(wL - dom.word[0]), f2(dom.word[1] - wR)];
                rec.inkDiff = f2((inkL - dom.fill[0]) - (dom.fill[1] - inkR));
                // ink residual = box residual + (the glyph's left margin) - (the word's right bearing); the rest is the layout's
                rec.explained = f2(boxDiff + rec.glyphMargin[0] - rec.wordBearing[1]);
                rec.layoutShare = f2(rec.inkDiff - rec.explained);
            }
            rec.variant = VARIANT; out.tabs.push(rec);
            if (VARIANT === "press") { if (cdp) await force(`[data-testid=w-ha-${id}]`, []); else { await p.mouse.move(4, 890); await p.mouse.up(); } await sleep(300); }
            console.log(`hasym13 ${engine} ${id}: fill (${dom.fillFrom}) ${rec.fill.join("..")}; content box ${f2(content[0])}..${f2(content[1])} (glyph ${rec.glyph.join("..")}, word ${rec.word.join("..")}); room ${rec.boxBefore} before, ${rec.boxAfter} after: ${rec.boxDiff} px apart (bound 0.5) -> ${rec.ok ? "pass" : "FAIL"}${rec.inkDiff != null ? `; on ink ${rec.inkDiff} px apart: the glyph's drawn margins ${rec.glyphMargin.join("/")}, the word's bearings ${rec.wordBearing.join("/")}, which give ${rec.explained}; the layout's share ${rec.layoutShare}` : ""}`);
        }
    } finally { await c.close(); }
} finally { await b.close(); out.renderer = RENDERER; out.variant = VARIANT; writeFileSync(new URL(`../../logs/m14/hasym-${tag}-${VARIANT}.${engine}.json`, import.meta.url), JSON.stringify(out, null, 1)); }
