// probe.mjs <engine> <label> <port> <out.json> <set: main|mix>
// The round-2 critic's cells, read by pixels: one browser for the run, a new context per
// cell, each context and the browser closed in finally.
//   main    the pill on the page, in a Card and vertical; a desktop table's sortable and
//           plain header and the phone cards' labels; a placeholder at rest, hovered,
//           focused and invalid; the error line on the page, a Card and a Popover; the
//           destructive Button's words at rest and hovered on the page and a Card; the
//           Badge. Light on glass's page and on the tinted ground, dark on glass's page.
//           Then the same parts in an open light and dark glass Dialog.
//   mix     a site whose --foreground is a color-mix() (and, in half the cells, whose
//           --destructive is one too): the pill and the destructive Buttons, live and
//           through a scheme turn, read for a crash and for the edge and the words.
import { chromium, webkit } from "playwright";
import { PNG } from "pngjs";
import { writeFileSync } from "node:fs";

const [engine, label, port, out, set] = process.argv.slice(2);
const type = engine === "chromium" ? chromium : webkit;
const lum = ([r, g, b]) => { const f = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const r2 = (n) => Math.round(n * 100) / 100;
const hex = (p) => "#" + p.slice(0, 3).map((c) => c.toString(16).padStart(2, "0")).join("");
const PTR = { "fine-1280": { viewport: { width: 1280, height: 900 } }, "coarse-390": { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true } };

const cells = [];
if (set === "main") {
    for (const p of ["fine-1280", "coarse-390"]) {
        cells.push({ page: "main", theme: "light", p });
        cells.push({ page: "main", theme: "light", p, ground: "#e5dbd1" });
        cells.push({ page: "main", theme: "dark", p });
        cells.push({ page: "dialog", theme: "light", p });
        cells.push({ page: "dialog", theme: "dark", p });
    }
} else if (set === "pop") {
    for (const p of ["fine-1280", "coarse-390"]) {
        for (const ground of [null, "#fdf3ea", "#e5dbd1"]) cells.push({ page: "main", theme: "light", p, ground, pop: true });
        for (const ground of [null, "#27201a"]) cells.push({ page: "main", theme: "dark", p, ground, pop: true });
    }
} else {
    for (const red of [null, "mix"]) for (const theme of ["light", "dark"]) for (const turn of [false, true]) cells.push({ page: "mixsite", theme, p: "fine-1280", fg: "mix", red, turn });
    cells.push({ page: "mixsite", theme: "dark", p: "coarse-390", fg: "mix", red: "mix", turn: false });
}

const url = (c) => {
    const q = new URLSearchParams({ page: c.page });
    if (c.theme === "dark") q.set("theme", "dark");
    if (c.ground) q.set("ground", c.ground);
    if (c.fg) q.set("fg", c.fg);
    if (c.red) q.set("red", c.red);
    if (c.turn) q.set("turn", "1");
    return `http://127.0.0.1:${port}/tests-visual/crit/c2-harness.html?${q}`;
};
async function shot(page, clip) { const png = PNG.sync.read(await page.screenshot({ clip, animations: "disabled", caret: "hide" })); return { w: png.width, h: png.height, d: png.data, sx: png.width / clip.width }; }
const px = (img, x, y) => { x = Math.max(0, Math.min(img.w - 1, Math.round(x))); y = Math.max(0, Math.min(img.h - 1, Math.round(y))); const i = (y * img.w + x) * 4; return [img.d[i], img.d[i + 1], img.d[i + 2]]; };
const box = (page, sel, noScroll) => page.evaluate(([sel, noScroll]) => { const el = document.querySelector(sel); if (!el) return null; if (!noScroll) el.scrollIntoView({ block: "center" }); const b = el.getBoundingClientRect(); return { x: b.x, y: b.y, w: b.width, h: b.height }; }, [sel, noScroll]);

// glyph contrast: the text drawn, then made clear; the highest ratio of a drawn pixel to the
// ground under it. `prep` runs after the scroll and before the first shot (a hover, a focus).
async function glyphs(page, sel, prep, noScroll) {
    if (!(await box(page, sel, noScroll))) return { sel, missing: true };
    if (prep) await prep();
    await page.waitForTimeout(prep ? 700 : 150);
    const b = await page.evaluate((sel) => { const el = document.querySelector(sel); el.setAttribute("data-crit", ""); const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); const inp = el.matches("input") ? el : null; return { x: r.x, y: r.y, w: r.width, h: r.height, color: cs.color, hover: el.matches(":hover"), focusVisible: el.matches(":focus-visible"), placeholder: inp ? getComputedStyle(inp, "::placeholder").color : null, fill: inp ? cs.backgroundColor : null, well: inp ? cs.getPropertyValue("--field-control-well").trim().slice(0, 60) : null }; }, sel);
    const clip = { x: Math.max(0, Math.floor(b.x)), y: Math.max(0, Math.floor(b.y)), width: Math.max(1, Math.ceil(b.w)), height: Math.max(1, Math.ceil(b.h)) };
    const A = await shot(page, clip);
    const tag = await page.addStyleTag({ content: "[data-crit], [data-crit] * { color: transparent !important; -webkit-text-fill-color: transparent !important; transition: none !important; } [data-crit]::placeholder, [data-crit] *::placeholder { color: transparent !important; -webkit-text-fill-color: transparent !important; }" });
    await page.waitForTimeout(80);
    const B = await shot(page, clip);
    await page.evaluate(() => { document.querySelector("[data-crit]")?.removeAttribute("data-crit"); });
    await tag.evaluate((t) => t.remove());
    let best = null, n = 0;
    for (let i = 0; i < A.d.length; i += 4) { const a = [A.d[i], A.d[i + 1], A.d[i + 2]], c = [B.d[i], B.d[i + 1], B.d[i + 2]]; if (Math.abs(a[0] - c[0]) + Math.abs(a[1] - c[1]) + Math.abs(a[2] - c[2]) < 9) continue; n++; const r = ratio(a, c); if (!best || r > best.r) best = { r, a, c }; }
    const meta = { color: b.color, ...(b.placeholder ? { placeholder: b.placeholder, fill: b.fill, well: b.well } : {}), ...(prep ? { hover: b.hover, focusVisible: b.focusVisible } : {}) };
    return best ? { glyphs: n, drawn: r2(best.r), ink: hex(best.a), ground: hex(best.c), ...meta } : { glyphs: 0, ...meta };
}
// the selected pill's edge: the band just inside the pill against the track 1.5 px
// outside it, each side; the lowest side
async function pill(page, scope) {
    const g = await page.evaluate((scope) => { const s = document.querySelector(scope); if (!s) return null; s.scrollIntoView({ block: "center" }); const ind = s.querySelector(".segmented-indicator"), trk = s.querySelector(".segmented-tabs"); if (!ind || !trk) return null; const a = ind.getBoundingClientRect(), b = trk.getBoundingClientRect(); return { ind: { x: a.x, y: a.y, w: a.width, h: a.height }, trk: { x: b.x, y: b.y, w: b.width, h: b.height }, dark: document.documentElement.classList.contains("dark"), shadow: getComputedStyle(ind).boxShadow.slice(0, 160) }; }, scope);
    if (!g) return { missing: true };
    await page.waitForTimeout(120);
    const clip = { x: Math.floor(g.trk.x - 6), y: Math.floor(g.trk.y - 6), width: Math.ceil(g.trk.w + 12), height: Math.ceil(g.trk.h + 12) };
    const img = await shot(page, clip); const s = img.sx;
    const L = (g.ind.x - clip.x) * s, T = (g.ind.y - clip.y) * s, R = L + g.ind.w * s, B = T + g.ind.h * s, mx = (L + R) / 2, my = (T + B) / 2;
    const side = (pts, o) => { const t = px(img, o[0], o[1]); let best = 0; for (const [x, y] of pts) best = Math.max(best, ratio(px(img, x, y), t)); return r2(best); };
    const n = Math.ceil(1.5 * s);
    const sides = [side(Array.from({ length: n }, (_, k) => [L + 0.5 + k, my]), [L - 1.5 * s, my]), side(Array.from({ length: n }, (_, k) => [R - 0.5 - k, my]), [R + 1.5 * s, my]), side(Array.from({ length: n }, (_, k) => [mx, T + 0.5 + k]), [mx, T - 1.5 * s]), side(Array.from({ length: n }, (_, k) => [mx, B - 0.5 - k]), [mx, B + 1.5 * s])];
    return { edgeMin: Math.min(...sides), sides, dark: g.dark, shadow: g.shadow };
}
const hoverOn = (page, sel) => async () => { await page.hover(sel); };
const focusOn = (page, sel) => async () => { await page.focus(sel); };

const results = [];
const browser = await type.launch({ headless: true });
try {
    for (const c of cells) {
        const name = `${c.page} ${c.theme} ${c.p}${c.ground ? " ground " + c.ground : ""}${c.fg ? " fg-mix" : ""}${c.red ? " red-mix" : ""}${c.turn ? " turn" : ""}`;
        const ctx = await browser.newContext({ ...PTR[c.p], deviceScaleFactor: 2, colorScheme: c.theme });
        let crashed = false;
        try {
            const page = await ctx.newPage();
            page.on("crash", () => { crashed = true; });
            await page.goto(url(c), { waitUntil: "load", timeout: 20000 });
            await page.waitForFunction(() => window.__ready === true, null, { timeout: 10000 });
            await page.evaluate(() => document.fonts.ready);
            await page.waitForTimeout(c.turn ? 2400 : 1500);
            const fine = c.p.startsWith("fine");
            const rec = { cell: name, engine, label };
            if (c.pop) {
                await page.evaluate(() => { const t = [...document.querySelectorAll("button")].find((x) => x.textContent.trim() === "Filters"); t?.scrollIntoView({ block: "start" }); });
                await page.waitForTimeout(700);
                rec.popRect = await page.evaluate(() => { const e = document.querySelector("[data-probe=err-popover] .labeled-field-error"); if (!e) return null; const r = e.getBoundingClientRect(); return [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)]; });
                rec["err-popover"] = await glyphs(page, "[data-probe=err-popover] .labeled-field-error", null, true);
                rec["err-card"] = await glyphs(page, "[data-probe=err-card] .labeled-field-error");
                rec["err-page"] = await glyphs(page, "[data-probe=err-page] .labeled-field-error");
            } else if (c.page === "main") {
                rec.pillPage = await pill(page, "[data-probe=pill-page]");
                rec.pillCard = await pill(page, "[data-probe=pill-card]");
                rec.pillVertical = await pill(page, "[data-probe=pill-vertical]");
                rec.headSort = await glyphs(page, "[data-probe=table] .data-table-sort");
                rec.headPlain = await glyphs(page, "[data-probe=table] thead th:nth-child(2)");
                rec.cardLabel = await glyphs(page, "[data-probe=cards] .data-table-card-label");
                rec.phRest = await glyphs(page, "[data-probe=ph-rest] input, input[data-probe=ph-rest]");
                if (fine) rec.phHover = await glyphs(page, "[data-probe=ph-hover] input, input[data-probe=ph-hover]", hoverOn(page, "[data-probe=ph-hover] input, input[data-probe=ph-hover]"));
                rec.phFocus = await glyphs(page, "[data-probe=ph-focus] input, input[data-probe=ph-focus]", focusOn(page, "[data-probe=ph-focus] input, input[data-probe=ph-focus]"));
                await page.evaluate(() => document.activeElement?.blur());
                rec.phInvalid = await glyphs(page, "[data-probe=ph-invalid] input, input[data-probe=ph-invalid]");
                for (const w of ["page", "card", "popover"]) rec[`err-${w}`] = await glyphs(page, `[data-probe=err-${w}] .labeled-field-error`);
                for (const w of ["page", "card"]) {
                    for (const e of ["primary", "secondary", "quiet"]) rec[`${w}-${e}`] = await glyphs(page, `[data-probe=${w}-btn-${e}]`);
                    if (fine) for (const e of ["primary", "secondary"]) { rec[`${w}-${e}-hover`] = await glyphs(page, `[data-probe=${w}-btn-${e}]`, hoverOn(page, `[data-probe=${w}-btn-${e}]`)); await page.mouse.move(2, 2); }
                }
                rec.badge = await glyphs(page, "[data-probe=page-badge]");
            } else if (c.page === "dialog") {
                rec.pillDialog = await pill(page, "[data-probe=pill-dialog]");
                rec.errDialog = await glyphs(page, "[data-probe=err-dialog] .labeled-field-error");
                rec.phDialog = await glyphs(page, "[data-probe=ph-dialog] input, input[data-probe=ph-dialog]");
                for (const e of ["primary", "secondary", "quiet"]) rec[`dialog-${e}`] = await glyphs(page, `[data-probe=dialog-btn-${e}]`);
                if (fine) for (const e of ["primary", "secondary"]) { rec[`dialog-${e}-hover`] = await glyphs(page, `[data-probe=dialog-btn-${e}]`, hoverOn(page, `[data-probe=dialog-btn-${e}]`)); await page.mouse.move(2, 2); }
            } else {
                rec.scheme = await page.evaluate(() => (document.documentElement.classList.contains("dark") ? "dark" : "light"));
                rec.pillPage = await pill(page, "[data-probe=pill-page]");
                rec.pillCard = await pill(page, "[data-probe=pill-card]");
                for (const e of ["primary", "secondary", "quiet"]) rec[`page-${e}`] = await glyphs(page, `[data-probe=page-btn-${e}]`);
                rec.cardSecondary = await glyphs(page, "[data-probe=card-btn-secondary]");
                rec.errPage = await glyphs(page, "[data-probe=err-page] .labeled-field-error");
                // the rest readings are kept if the hover below crashes the page
                rec.crashed = crashed;
                results.push(rec);
                console.log(`rest ${name} ${JSON.stringify(rec).slice(0, 400)}`);
                if (fine) {
                    rec.hoverTried = true;
                    rec.secondaryHover = await glyphs(page, "[data-probe=page-btn-secondary]", hoverOn(page, "[data-probe=page-btn-secondary]"));
                    await page.mouse.move(2, 2);
                }
                rec.crashed = crashed;
                console.log(`alive ${name} hover read`);
                continue;
            }
            rec.crashed = crashed;
            results.push(rec);
            console.log(`alive ${name} ${JSON.stringify(rec).slice(0, 400)}`);
        } catch (e) {
            const kept = results.find((r) => r.cell === name);
            if (kept) Object.assign(kept, { crashed, crashedAtHover: true, error: String(e).slice(0, 300) });
            else results.push({ cell: name, engine, label, crashed, error: String(e).slice(0, 300) });
            console.log(`${crashed ? "CRASH" : "ERROR"} ${name}: ${String(e).slice(0, 200)}`);
        } finally {
            await ctx.close().catch(() => {});
        }
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify({ engine, label, version: browser.version?.() ?? null, results }, null, 1));
