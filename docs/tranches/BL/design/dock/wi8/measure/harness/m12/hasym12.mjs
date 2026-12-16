// hasym12.mjs <port> <tag> [--engine chromium|webkit]: MEASURE-12 part H.4, the resume (RU-291 as amended M13): the
// 10 px of ink right of the word that cells12's `hasym` reads on every tab, read for cause. w-ha (Home Assistant's
// worded tabs, the current one a DockTrigger with a menu), each tab chosen in turn, open at 1440, the pointer off the
// dock and its fades settled, at device scale 2. Per tab, from the DOM:
//   the current seat's border box, padding, gap and every child (tag, class, box, visibility), its ::before and
//   ::after (content, box from their computed size), the run's mark box (`.dock-run-mark`) and the run's offset;
// and from two shots (cells12's twin: the glyph and word hidden in the second) the ink's left and right edges
// (coverage-weighted), and the same ink measured against three fills: the mark's box (cells12's), the seat's border
// box, and the seat's content box. Then a third shot with every child of the seat hidden but the glyph and the word
// (whatever else paints inside the seat shows in the twin's difference as ink), a fourth with the mark hidden, and a
// fifth with the glyph and the word hidden but a DockTrigger's own chevron (`.dock-select-trigger__chevron`) left, the
// clause read on the glyph and the word alone
// (the mark's own paint inside the crop). The cause is whichever box the 10 px follows. Log:
// logs/m12-hasym-<tag>.<engine>.json.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const a = process.argv.slice(2); const [port, tag] = a;
const engine = a.includes("--engine") ? a[a.indexOf("--engine") + 1] : "chromium";
const extra = a.includes("--q") ? a[a.indexOf("--q") + 1] : "";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const out = { engine, tag, tabs: [] };
const INK = async ([a64, b64]) => {
    const img = async (b) => { const bm = await createImageBitmap(new Blob([Uint8Array.from(atob(b), (c) => c.charCodeAt(0))], { type: "image/png" })); const cv = new OffscreenCanvas(bm.width, bm.height); const x = cv.getContext("2d", { willReadFrequently: true }); x.drawImage(bm, 0, 0); return x.getImageData(0, 0, bm.width, bm.height); };
    const IA = await img(a64), IB = await img(b64); const W = IA.width, Hh = IA.height;
    const col = new Array(W).fill(0);
    for (let x = 0; x < W; x++) for (let y = 0; y < Hh; y++) { const i = (y * W + x) * 4; const d = Math.abs(IA.data[i] - IB.data[i]) + Math.abs(IA.data[i + 1] - IB.data[i + 1]) + Math.abs(IA.data[i + 2] - IB.data[i + 2]); if (d > col[x]) col[x] = d; }
    const max = Math.max(...col); if (max < 24) return null;
    const on = (x) => col[x] > 24;
    const L = col.findIndex((v, x) => on(x)); let R = W - 1; while (R >= 0 && !on(R)) R--;
    // the runs of ink columns, so a second ink (a mark beside the word) shows as its own run
    const runs = []; let s = null; for (let x = 0; x <= W; x++) { if (x < W && on(x)) { if (s === null) s = x; } else if (s !== null) { runs.push([s, x - 1]); s = null; } }
    return { left: L + (1 - col[L] / max), right: R + col[R] / max, w: W, runs };
};
const b = await pw[engine].launch(engine === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {});
try {
    const c = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, colorScheme: "light" });
    try {
        const p = await c.newPage();
        await p.goto(`http://127.0.0.1:${port}/?c=dock-wi8&cell=w-ha${extra}`); await p.waitForSelector("[data-testid=w-ha]", { timeout: 30000 }); await p.evaluate(() => document.fonts.ready);
        await p.mouse.move(4, 890); await sleep(900);
        const ids = await p.evaluate(() => [...document.querySelectorAll("[data-testid^=w-ha-pick-]")].map((x) => x.getAttribute("data-testid").slice(10)));
        for (const id of ids) {
            await p.evaluate((i) => document.querySelector(`[data-testid=w-ha-pick-${i}]`).click(), id); await sleep(300);
            const db = await p.locator("[data-testid=w-ha]").boundingBox(); await p.mouse.move(db.x + db.width / 2, db.y + db.height / 2);
            await p.waitForFunction(() => document.querySelector("[data-testid=w-ha]").classList.contains("expanded"), null, { timeout: 8000 }).catch(() => {});
            await sleep(900); await p.mouse.move(4, 890); await sleep(900);
            const dom = await p.evaluate((i) => {
                const s = document.querySelector(`[data-testid=w-ha-${i}]`); if (!s) return null;
                const R = (e) => { const r = e.getBoundingClientRect(); return [+r.left.toFixed(2), +r.right.toFixed(2), +r.width.toFixed(2)]; };
                const cs = getComputedStyle(s);
                const run = s.closest(".dock-run"); const mark = run?.querySelector(".dock-run-mark");
                const pseudo = (k) => { const q = getComputedStyle(s, k); return { content: q.content, w: q.width, display: q.display, position: q.position, bg: q.backgroundColor, img: q.backgroundImage.slice(0, 40) }; };
                return {
                    tag: s.tagName, cls: s.className, box: R(s), pad: [cs.paddingLeft, cs.paddingRight], gap: cs.columnGap, justify: cs.justifyContent, display: cs.display, bg: cs.backgroundColor,
                    children: [...s.childNodes].filter((n) => n.nodeType === 1 || (n.nodeType === 3 && n.data.trim())).map((n) => n.nodeType === 3 ? { text: JSON.stringify(n.data) } : { tag: n.tagName, cls: (n.getAttribute("class") ?? "").slice(0, 60), box: R(n), vis: getComputedStyle(n).visibility, op: getComputedStyle(n).opacity }),
                    before: pseudo("::before"), after: pseudo("::after"),
                    mark: mark ? { box: R(mark), marked: run.hasAttribute("data-marked"), bg: getComputedStyle(mark).backgroundColor, tf: getComputedStyle(mark).transform, tr: getComputedStyle(mark).translate } : null,
                    runScroll: run ? run.scrollLeft : null,
                };
            }, id);
            if (!dom) { out.tabs.push({ tab: id, missing: true }); continue; }
            const fill = dom.mark && dom.mark.marked && dom.mark.box[2] > 0.5 ? dom.mark.box : dom.box;
            const lo = Math.min(fill[0], dom.box[0]), hi = Math.max(fill[1], dom.box[1]);
            const sb = await p.locator(`[data-testid=w-ha-${id}]`).boundingBox();
            const clip = { x: Math.floor(lo) - 4, y: Math.floor(sb.y), width: Math.ceil(hi - lo) + 8, height: Math.ceil(sb.height) };
            const shot = async () => (await p.screenshot({ clip })).toString("base64");
            const hide = (sel, on) => p.evaluate(([i, sel, on]) => { const s = document.querySelector(`[data-testid=w-ha-${i}]`); const run = s.closest(".dock-run"); const els = sel === "mark" ? [run?.querySelector(".dock-run-mark")].filter(Boolean) : sel === "glyphword" ? [...s.querySelectorAll(":scope > svg:not([data-ha-chev]), .dock-word")] : sel === "glyphwordonly" ? [...s.querySelectorAll(":scope > svg:not([data-ha-chev]):not(.dock-select-trigger__chevron), .dock-word")] : [...s.children].filter((e) => !(e.matches("svg:not([data-ha-chev])") || e.classList.contains("dock-word"))); for (const e of els) e.style.visibility = on ? "hidden" : ""; }, [id, sel, on]);
            const A = await shot();
            await hide("glyphword", true); await sleep(120); const B = await shot(); await hide("glyphword", false);
            await hide("glyphwordonly", true); await sleep(120); const B2 = await shot(); await hide("glyphwordonly", false);
            await hide("others", true); await sleep(120); const C = await shot(); await hide("others", false);
            await hide("mark", true); await sleep(120); const D = await shot(); await hide("mark", false);
            await sleep(60);
            const ink = await p.evaluate(INK, [A, B]);          // glyph and word
            const inkOnly = await p.evaluate(INK, [A, B2]);   // the glyph and the word alone (the trigger's own chevron left in both)
            const others = await p.evaluate(INK, [A, C]);       // everything in the seat but the glyph and the word
            const markInk = await p.evaluate(INK, [A, D]);      // the mark's own paint
            const toCss = (v) => +(clip.x + v / 2).toFixed(2);
            const rec = { tab: id, dom, clip };
            if (ink) {
                const iL = toCss(ink.left), iR = toCss(ink.right);
                rec.ink = { left: iL, right: iR, runs: ink.runs.map(([x0, x1]) => [toCss(x0), toCss(x1 + 1)]) };
                const vs = (box) => ({ before: +(iL - box[0]).toFixed(2), after: +(box[1] - iR).toFixed(2), diff: +((iL - box[0]) - (box[1] - iR)).toFixed(2) });
                const cs = await p.evaluate((i) => { const s = document.querySelector(`[data-testid=w-ha-${i}]`); const r = s.getBoundingClientRect(); const q = getComputedStyle(s); return [r.left + parseFloat(q.paddingLeft) + parseFloat(q.borderLeftWidth), r.right - parseFloat(q.paddingRight) - parseFloat(q.borderRightWidth)]; }, id);
                rec.against = { mark: dom.mark ? vs(dom.mark.box) : null, seat: vs(dom.box), content: vs(cs) };
            }
            if (inkOnly && dom.mark) { const iL = toCss(inkOnly.left), iR = toCss(inkOnly.right); const F = dom.mark.marked && dom.mark.box[2] > 0.5 ? dom.mark.box : dom.box; rec.glyphWordOnly = { left: iL, right: iR, before: +(iL - F[0]).toFixed(2), after: +(F[1] - iR).toFixed(2), diff: +((iL - F[0]) - (F[1] - iR)).toFixed(2), ok: Math.abs((iL - F[0]) - (F[1] - iR)) <= 0.5 }; }
            rec.othersInk = others ? { left: toCss(others.left), right: toCss(others.right), runs: others.runs.map(([x0, x1]) => [toCss(x0), toCss(x1 + 1)]) } : null;
            rec.markInk = markInk ? { left: toCss(markInk.left), right: toCss(markInk.right) } : null;
            out.tabs.push(rec);
            console.log(`hasym12 ${engine} ${id}: seat ${dom.tag} ${dom.box[0]}..${dom.box[1]} (${dom.box[2]}) pad ${dom.pad.join("/")} gap ${dom.gap} ${dom.justify}; mark ${dom.mark ? `${dom.mark.box[0]}..${dom.mark.box[1]} (${dom.mark.box[2]})${dom.mark.marked ? "" : " unmarked"}` : "none"}; children ${dom.children.map((k) => k.text ?? `${k.tag}.${(k.cls || "").split(" ")[0]} ${k.box[0]}..${k.box[1]}${k.vis !== "visible" ? " " + k.vis : ""}`).join(", ")}; ::after ${dom.after.content} ${dom.after.w}; glyph+word ink ${rec.ink ? `${rec.ink.left}..${rec.ink.right} runs ${JSON.stringify(rec.ink.runs)}` : "none"}; against the mark ${JSON.stringify(rec.against?.mark)}, the seat ${JSON.stringify(rec.against?.seat)}, its content box ${JSON.stringify(rec.against?.content)}; other ink in the seat ${rec.othersInk ? JSON.stringify(rec.othersInk.runs) : "none"}; the mark's own paint ${rec.markInk ? `${rec.markInk.left}..${rec.markInk.right}` : "none"}; the glyph and word alone (the trigger's chevron not counted) ${rec.glyphWordOnly ? `before ${rec.glyphWordOnly.before} after ${rec.glyphWordOnly.after} -> ${rec.glyphWordOnly.ok ? "pass" : "FAIL"} (${rec.glyphWordOnly.diff})` : "-"}`);
        }
    } finally { await c.close(); }
} finally { await b.close(); writeFileSync(new URL(`../../logs/m12-hasym-${tag}.${engine}.json`, import.meta.url), JSON.stringify(out, null, 1)); }
