// corner12m.mjs: MEASURE-12 part M. m12/corner12.mjs with one clause added, VEHICLES §1.5 (ORCH-LINES-11 item 8's
// landing): "The corner gates ... judge each shape by the token §1.2 names, through the token's computed value." The
// dock's shape is its `shape-<name>` class; the token is resolved in px by a probe's computed border radius inside the
// dock: rounded `--radius-card`; card `var(--dock-card-radius, var(--radius-dock-card))`; pill `min(--radius-dock, half
// the plate's cross)` (RU-213 with the bound restored). The want is the token, cut as CSS cuts it (half the plate's
// width and height); the tip's used corner passes within 0.5 px. Printed as `token <shape> <name> <px> want <w> used <u>
// ok|FAIL`; the sentence's class and outline are printed beside as before. Log logs/m12-corner-<tag>.<engine>.json.
// corner12.mjs: MEASURE-12 part H.3 (RU-272 as amended M2). m10/corner10.mjs with corner10's two new cells and nothing
// else: w-twoline (a dock mounted open that never folds, its face two lines; m12/dock-wi8.vue) and w-transport under a
// coarse pointer (R-2's rest-open dock, whose open face is not read until its first fold on the current build).
// corner10's header:
// corner10.mjs <build-port> <dev-port> <tag> [--engine chromium|webkit] [--dump]: MEASURE-10 part H6 (RU-126). RU-126's
// sentence computed from the boxes, in place of corner9's open-equals-folded test:
//   One row's cross is the block size of the tallest box in the showing face whose own corner is half its block size (a
//   seat, a tab, an input bar: content that is itself a capsule), plus twice the block padding. With no such box
//   showing, it is the token row, with the default layer height (2.5rem x --dock-scale) standing in where the host's is
//   not a length. The corner is half of it, in px.
// Per cell, at the open rest (the pointer on the dock where it folds, `data-morphing` gone):
//   - the capsule boxes: every box in the showing face (opacity through the root over 0.1, visible, not the dock's own
//     structure: plate, run, layer, region and face wrappers) whose four used corners are each at least half its block
//     size less 0.5 px. The tallest names the row; the box is printed.
//   - the block padding (`--dock-padding-block`), the host's `--dock-layer-height` (a length or not) and the default row,
//     each resolved by a probe in the dock;
//   - the sentence's cross and corner; the class: one row (the plate's cross within 1 px of the sentence's: a capsule of
//     its painted cross), taller than one row, or shorter;
//   - the tip's used corner and half the plate's cross;
//   - the outline clause: every unit (a leaf: an svg's shapes, a word, a field; or a box that paints) by its own rounded box (cut by its ancestors' overflow clips up to the plate) against the
//     plate's rounded box, the largest overshoot in px (bound 0.5), at the tip's corner and at the sentence's.
// Cells: on the build, dock-wi8's w-tallrow, w-tall, w-xf at each of its four faces, w-cockpit (the cockpit preset) and
// w-speedtest (speedtest's strip, `--dock-layer-height: auto`), 1440 by 900 fine; on the dev server (the release
// harness is not in the demo build), `release-10-1-5.spec.ts:336`'s input layer (390 by 844, touch, the field focused)
// and `:849`'s cockpit seats (390 by 400 at 2x, mid-scroll as the test scrolls it to S8). One browser, a context per
// cell, closed in finally. WebKit is 2287, as tests-visual/webkit-2287.config.ts launches it. Output: logs/m12-corner-<tag>.<engine>.json; one line per cell on stdout.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const a = process.argv.slice(2);
const [bport, dport, tag] = a;
const engine = a.includes("--engine") ? a[a.indexOf("--engine") + 1] : "chromium";
const dump = a.includes("--dump");
const only = a.includes("--only") ? a[a.indexOf("--only") + 1].split(",") : null;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const W = (c, extra = "") => `http://127.0.0.1:${bport}/?c=dock-wi8&cell=${c}${extra}`;
const H15 = (q) => `http://127.0.0.1:${dport}/tests-visual/release-10-1-5/harness.html?${q}`;
const FINE = { viewport: { width: 1440, height: 900 } };
const COARSE = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true };
const kinds849 = ["tab:Home", ...Array(6).fill("icon"), "tab:Settings", "tab:Library", "icon", "icon", "tab:Profile"];
const CELLS = [
    { name: "w-tallrow", url: W("w-tallrow"), ctx: FINE, sel: "[data-testid=w-tallrow]", open: "hover", want: "32 (a capsule of 64)" },
    { name: "w-tall", url: W("w-tall"), ctx: FINE, sel: "[data-testid=w-tall]", open: "hover", want: "the one-row corner" },
    ...["assets", "layers", "type", "media"].map((f) => ({ name: `w-xf:${f}`, url: W("w-xf"), ctx: FINE, sel: "[data-testid=w-xf]", face: f, want: "28, the token row" })),
    { name: "w-cockpit", url: W("w-cockpit"), ctx: FINE, sel: "[data-testid=w-cockpit]", open: "hover", want: "the cockpit plate's one-row corner" },
    { name: "w-speedtest", url: W("w-speedtest"), ctx: FINE, sel: "[data-testid=w-speedtest]", want: "the default row, a px corner (not 0)" },
    { name: "w-twoline", url: W("w-twoline"), ctx: FINE, sel: "[data-testid=w-twoline]", want: "the one-row corner (a face of two lines)" },
    { name: "w-transport-coarse", url: W("w-transport"), ctx: COARSE, sel: "[data-testid=w-transport]", want: "its open face's corner by the sentence" },
    { name: ":336 input layer", url: H15("scene=layers&layer=input"), ctx: COARSE, sel: ".glass-dock", focus: 'input[aria-label="Colour"]', harness: true, want: "35 (a capsule of 70)" },
    { name: ":849 cockpit S8", url: H15(`scene=seats&maxw=360&kinds=${encodeURIComponent(kinds849.join(","))}&preset=cockpit`), ctx: { viewport: { width: 390, height: 400 }, deviceScaleFactor: 2 }, sel: ".glass-dock", harness: true, scrollTo: "S8", want: "half one row's cross; :849's own cause is the run's clip (H2)" },
];
const READ = ({ sel, dump }) => {
    const root = document.querySelector(sel);
    if (!root) return { error: "no dock" };
    const plate = root.querySelector(":scope > .dock-plate") ?? root;
    const vert = /\bvertical\b/.test(root.className);
    const pr = plate.getBoundingClientRect();
    const probe = (css) => { const s = document.createElement("span"); s.style.cssText = `position:absolute;visibility:hidden;inline-size:1px;${css}`; root.appendChild(s); const h = s.getBoundingClientRect().height; s.remove(); return h; };
    const padBlock = probe("block-size:var(--dock-padding-block)");
    const lh0 = probe("block-size:var(--dock-layer-height)"), lh1 = probe("block-size:calc(var(--dock-layer-height) + 1px)");
    const rawLH = getComputedStyle(root).getPropertyValue("--dock-layer-height").trim();
    const lhIsLength = Math.abs(lh1 - lh0 - 1) < 0.01;
    const defRow = probe("block-size:calc(2.5rem * var(--dock-scale, 1))");
    const STRUCT = /\b(dock-plate|dock-run|dock-layer[\w-]*|dock-region[\w-]*|dock-persistent[\w-]*|dock-face[\w-]*|dock-crossfade[\w-]*|dock-body[\w-]*|dock-lane[\w-]*)\b/;
    const op = (e) => { let o = 1; for (let x = e; x && x !== root.parentElement; x = x.parentElement) { const cs = getComputedStyle(x); if (cs.visibility === "hidden" || cs.display === "none") return 0; o *= parseFloat(cs.opacity); } return o; };
    const radii = (e, r) => { // the four used corners, each [horizontal, vertical], CSS's scale-down applied
        const cs = getComputedStyle(e);
        const one = (v) => { const [x, y = x] = v.split(/\s+/); const p = (s, L) => (s.endsWith("%") ? (parseFloat(s) / 100) * L : parseFloat(s) || 0); return [p(x, r.width), p(y, r.height)]; };
        const c = [cs.borderTopLeftRadius, cs.borderTopRightRadius, cs.borderBottomRightRadius, cs.borderBottomLeftRadius].map(one);
        const f = Math.min(1, r.width / Math.max(1e-9, c[0][0] + c[1][0]), r.width / Math.max(1e-9, c[3][0] + c[2][0]), r.height / Math.max(1e-9, c[0][1] + c[3][1]), r.height / Math.max(1e-9, c[1][1] + c[2][1]));
        return c.map(([x, y]) => [x * f, y * f]);
    };
    const clipBox = (e) => { // the box cut by every ancestor's overflow clip up to the plate's parent
        let r = e.getBoundingClientRect(); let b = { l: r.left, t: r.top, r: r.right, b: r.bottom };
        for (let x = e.parentElement; x && x !== root.parentElement; x = x.parentElement) {
            const cs = getComputedStyle(x);
            if (cs.overflowX !== "visible" || cs.overflowY !== "visible" || (cs.clipPath && cs.clipPath !== "none")) {
                const q = x.getBoundingClientRect();
                if (cs.overflowX !== "visible") { b.l = Math.max(b.l, q.left); b.r = Math.min(b.r, q.right); }
                if (cs.overflowY !== "visible") { b.t = Math.max(b.t, q.top); b.b = Math.min(b.b, q.bottom); }
            }
        }
        return b;
    };
    const boxes = [];
    for (const e of root.querySelectorAll("*")) {
        if (e === plate || plate.contains(e)) continue;
        const r = e.getBoundingClientRect();
        if (r.width < 0.5 || r.height < 0.5) continue;
        const o = op(e);
        if (o <= 0.1) continue;
        const cls = String(e.className?.baseVal ?? e.className ?? "");
        const struct = STRUCT.test(cls) || e.hasAttribute("data-dock-region") || e.hasAttribute("data-dock-layer");
        const block = vert ? r.width : r.height;
        const rr = radii(e, r);
        const capsule = !struct && rr.every(([x, y]) => Math.min(x, y) >= block / 2 - 0.5);
        const kids = [...e.children].filter((k) => { const q = k.getBoundingClientRect(); return q.width >= 0.5 && q.height >= 0.5; }).length;
        const paints = (() => { const cs = getComputedStyle(e); return cs.backgroundColor !== "rgba(0, 0, 0, 0)" || parseFloat(cs.borderTopWidth) > 0 || cs.boxShadow !== "none"; })();
        // a unit is ink: a leaf (an svg's shapes, not its box; a word; a field) or a box that paints a fill, border or shadow
        const unit = !struct && ((kids === 0 && !(e instanceof SVGSVGElement)) || paints);
        boxes.push({ tag: e.tagName.toLowerCase(), cls: cls.split(/\s+/).slice(0, 3).join("."), testid: e.getAttribute("data-testid") ?? e.getAttribute("data-witness") ?? undefined, block: +block.toFixed(2), rad: rr.map(([x, y]) => +Math.min(x, y).toFixed(2)), capsule, struct, unit, op: +o.toFixed(2), box: [r.left, r.top, r.right, r.bottom].map((v) => +v.toFixed(2)), clip: Object.values(clipBox(e)).map((v) => +v.toFixed(2)), rr });
    }
    const caps = boxes.filter((b) => b.capsule);
    const tallest = caps.reduce((m, b) => (!m || b.block > m.block ? b : m), null);
    const row = tallest ? tallest.block : lhIsLength ? lh0 : defRow;
    const cross = row + 2 * padBlock;
    const pc = getComputedStyle(plate);
    const prad = Math.max(...[pc.borderTopLeftRadius, pc.borderTopRightRadius, pc.borderBottomRightRadius, pc.borderBottomLeftRadius].map((v) => parseFloat(v)).filter(Number.isFinite));
    const plateCross = vert ? pr.width : pr.height;
    const tipUsed = Math.min(prad, pr.width / 2, pr.height / 2);
    // The outline: the largest distance a unit's own rounded shape, cut by its clip box, lies outside the plate's rounded box.
    const sd = (x, y, b, R) => { // signed distance to a rounded box with one corner R (negative inside)
        const cR = Math.max(0, Math.min(R, (b.r - b.l) / 2, (b.b - b.t) / 2));
        for (const [cx, cy, sx, sy] of [[b.l + cR, b.t + cR, -1, -1], [b.r - cR, b.t + cR, 1, -1], [b.r - cR, b.b - cR, 1, 1], [b.l + cR, b.b - cR, -1, 1]])
            if (cR > 0 && (x - cx) * sx > 0 && (y - cy) * sy > 0) return Math.hypot(x - cx, y - cy) - cR;
        const dx = Math.max(b.l - x, x - b.r), dy = Math.max(b.t - y, y - b.b);
        return dx > 0 || dy > 0 ? Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) : Math.max(dx, dy);
    };
    const pts = (b) => { // the unit's own rounded boundary, cut by its clip box
        const out = [], [x0, y0, x1, y1] = b.box, [cl, ct, cr, cb] = b.clip, n = 12;
        const [tl, tr, br, bl] = b.rr.map(([x, y]) => Math.min(x, y));
        for (const [cx, cy, a0, r] of [[x1 - br, y1 - br, 0, br], [x0 + bl, y1 - bl, 90, bl], [x0 + tl, y0 + tl, 180, tl], [x1 - tr, y0 + tr, 270, tr]])
            for (let k = 0; k <= n; k++) { const t = ((a0 + (90 * k) / n) * Math.PI) / 180; out.push([cx + r * Math.cos(t), cy + r * Math.sin(t)]); }
        for (let k = 1; k < 8; k++) { const fx = x0 + ((x1 - x0) * k) / 8, fy = y0 + ((y1 - y0) * k) / 8; out.push([fx, y0], [fx, y1], [x0, fy], [x1, fy]); }
        return out.filter(([x, y]) => x >= cl - 0.01 && x <= cr + 0.01 && y >= ct - 0.01 && y <= cb + 0.01);
    };
    const pb = { l: pr.left, t: pr.top, r: pr.right, b: pr.bottom };
    const outline = (R) => { let over = 0, at = null; for (const b of boxes) if (b.unit) for (const [x, y] of pts(b)) { const o = sd(x, y, pb, R); if (o > over) { over = o; at = `${b.tag}.${b.cls}${b.testid ? "[" + b.testid + "]" : ""}`; } } return { over: +over.toFixed(2), at }; };
    const sentence = cross / 2;
    const res = {
        posture: root.classList.contains("expanded") ? "open" : root.classList.contains("collapsed") ? "folded" : "rest",
        morphing: root.hasAttribute("data-morphing"), vertical: vert,
        plate: [+pr.width.toFixed(2), +pr.height.toFixed(2)], plateCross: +plateCross.toFixed(2),
        padBlock: +padBlock.toFixed(2), layerHeight: { raw: rawLH, length: lhIsLength, px: +lh0.toFixed(2) }, defaultRow: +defRow.toFixed(2),
        row: tallest ? { from: "capsule box", box: `${tallest.tag}.${tallest.cls}${tallest.testid ? "[" + tallest.testid + "]" : ""}`, block: tallest.block } : { from: lhIsLength ? "token row (host's layer height)" : "token row (the default, the host's is not a length)", block: +row.toFixed(2) },
        cross: +cross.toFixed(2), corner: +sentence.toFixed(2), cornerUsed: +Math.min(sentence, pr.width / 2, pr.height / 2).toFixed(2),
        class: Math.abs(plateCross - cross) <= 1 ? "one row" : plateCross > cross ? "taller than one row" : "shorter than one row",
        tip: { computed: pc.borderTopLeftRadius, used: +tipUsed.toFixed(2), halfCross: +(plateCross / 2).toFixed(2) },
        outlineTip: outline(prad), outlineSentence: outline(sentence),
        capsules: caps.map((b) => `${b.tag}.${b.cls}${b.testid ? "[" + b.testid + "]" : ""} ${b.block}`).slice(0, 12),
    };
    const shape = (String(root.className).match(/\bshape-(rounded|pill|card)\b/) || [])[1] ?? "none";
    const rad = (css) => { const s = document.createElement("span"); s.style.cssText = `position:absolute;visibility:hidden;inline-size:400px;block-size:400px;border-top-left-radius:${css}`; root.appendChild(s); const v = parseFloat(getComputedStyle(s).borderTopLeftRadius); s.remove(); return v; };
    const tokName = { rounded: "--radius-card", card: "var(--dock-card-radius, var(--radius-dock-card))", pill: "min(--radius-dock, cross / 2)" }[shape] ?? "?";
    let tokPx = NaN;
    if (shape === "rounded") tokPx = rad("var(--radius-card)");
    else if (shape === "card") tokPx = rad("var(--dock-card-radius, var(--radius-dock-card))");
    else if (shape === "pill") tokPx = Math.min(rad("var(--radius-dock)"), plateCross / 2);
    const tokWant = Math.min(tokPx, pr.width / 2, pr.height / 2);
    res.token = { shape, name: tokName, px: +tokPx.toFixed(2), want: +tokWant.toFixed(2), used: +tipUsed.toFixed(2), ok: Number.isFinite(tokWant) && Math.abs(tipUsed - tokWant) <= 0.5 };
    if (dump) res.boxes = boxes.map(({ rr, ...b }) => b);
    return res;
};
let browser;
const out = { engine, tag, bport, dport, cells: [] };
try {
    browser = await pw[engine].launch({ headless: true, ...(engine === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {}) });
    for (const c of CELLS) {
        if (only && !only.includes(c.name)) continue;
        const ctx = await browser.newContext(c.ctx);
        const page = await ctx.newPage();
        const row = { name: c.name, want: c.want };
        try {
            await page.goto(c.url);
            await page.waitForSelector(c.sel, { timeout: 15000 });
            if (c.harness) await page.waitForFunction(() => window.__ready, null, { timeout: 15000 });
            await page.evaluate(() => document.fonts.ready);
            await sleep(700);
            if (c.face) { await page.click(`[data-testid=w-xf-${c.face}]`); await page.mouse.move(5, 5); await sleep(900); }
            if (c.focus) { await page.locator(c.focus).focus(); await sleep(400); }
            if (c.scrollTo) {
                await page.evaluate((t) => { const run = document.querySelector(".dock-run.is-active"); run.style.scrollSnapType = "none"; const s = document.querySelector(`[data-witness="${t}"]`); const r = run.getBoundingClientRect(), b = s.getBoundingClientRect(); run.scrollLeft += b.left + b.width / 2 - r.right; }, c.scrollTo);
                await sleep(300);
                const b = await page.locator(`[data-witness="${c.scrollTo}"]`).boundingBox(), r = await page.locator(".dock-run.is-active").boundingBox();
                await page.mouse.move(Math.min(b.x + 6, r.x + r.width - 6), b.y + b.height / 2);
                await sleep(450);
            }
            if (c.open === "hover") {
                const b = await page.locator(c.sel).boundingBox();
                await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
                await page.waitForFunction((s) => { const d = document.querySelector(s); return d.classList.contains("expanded") && !d.hasAttribute("data-morphing"); }, c.sel, { timeout: 8000 }).catch(() => {});
                await sleep(900);
            }
            Object.assign(row, await page.evaluate(READ, { sel: c.sel, dump }));
        } catch (e) {
            row.error = String(e).slice(0, 200);
        } finally {
            await ctx.close();
        }
        out.cells.push(row);
        const r = row;
        console.log(r.error ? `${c.name}: ERROR ${r.error}` : `${c.name} [${r.posture}${r.morphing ? ", morphing" : ""}] plate ${r.plate.join("x")} | row ${r.row.block} from ${r.row.from}${r.row.box ? " " + r.row.box : ""} + 2 x ${r.padBlock} = cross ${r.cross} -> corner ${r.corner} px (used ${r.cornerUsed}) | ${r.class} | tip ${r.tip.computed} used ${r.tip.used}, half its cross ${r.tip.halfCross} | outline at the tip's ${r.outlineTip.over}${r.outlineTip.over > 0.5 ? " FAIL " + r.outlineTip.at : ""}, at the sentence's ${r.outlineSentence.over}${r.outlineSentence.over > 0.5 ? " FAIL " + r.outlineSentence.at : ""} | want ${c.want} | token ${r.token.shape} ${r.token.name} ${r.token.px} want ${r.token.want} used ${r.token.used} ${r.token.ok ? "ok" : "FAIL"}`);
    }
} finally {
    if (browser) await browser.close();
}
writeFileSync(new URL(`../../logs/m12-corner-${tag}.${engine}.json`, import.meta.url), JSON.stringify(out, null, 1));
