// wcag-cells.mjs <engine> <label> <port> <out.json> [set]
// The WCAG colour rows on the lane's harness, read by pixels: one browser for the run, a
// fresh context per cell, each context and the browser closed in finally.
//   G-1  the selected pill's edge against its track, each side (the band just inside the
//        pill against the track 1.5 px outside it), and the fill against the track.
//   text the glyphs of a label, a header cell, a placeholder, an error line, a button's
//        words and a badge's label: two shots, the text drawn and the text made clear; the
//        glyph pixels are where they differ; "drawn" is the highest ratio of a drawn pixel
//        to the ground under it (a fully covered pixel is the ink itself), "p10" is the
//        audit's method (the computed colour composited over each ground pixel, the 10th
//        percentile).
//   G-4  a Select trigger's rim against its fill and the page; G-5 a checkbox's edge.
// engine: chromium, webkit (the build Playwright 1.61.1 resolves). set: all (default) or mix.
import { chromium, webkit } from "playwright";
import { PNG } from "pngjs";
import { writeFileSync } from "node:fs";

const [engine = "chromium", label = "base", port = "5801", out, set = "all"] = process.argv.slice(2);
const type = engine === "chromium" ? chromium : webkit;

const lum = ([r, g, b]) => {
    const f = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
};
const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const r2 = (n) => (n == null ? null : Math.round(n * 100) / 100);
const hex = (p) => "#" + p.slice(0, 3).map((c) => c.toString(16).padStart(2, "0")).join("");

const GROUNDS = {
    light: [
        ["glass", {}],
        ["atlas-paper", { ground: "#fdf3ea", muted: "#6f6056" }],
        ["audit-tint", { ground: "#e5dbd1", muted: "#6f6056" }],
    ],
    dark: [
        ["glass", {}],
        ["atlas-paper", { ground: "#27201a", muted: "#a59d92" }],
    ],
};
const POINTERS = [
    ["fine-1280", { viewport: { width: 1280, height: 900 } }],
    ["fine-390", { viewport: { width: 390, height: 844 } }],
    ["coarse-390", { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }],
];

const cells = [];
if (set === "wedding") {
    // round 3: the wedding admin's own sheet over glass (harness site=wedding)
    for (const theme of ["light", "dark"])
        for (const [pname, popts] of POINTERS.filter(([n]) => n !== "fine-390"))
            for (const which of ["page", "confirm", "editor"])
                cells.push({ theme, ground: `wedding-${which}`, q: { site: "wedding", wedding: which }, pointer: pname, popts, only: "wedding", which });
} else if (set === "atlas") {
    // round 3: atlas's own recolour and elevation over glass (harness site=atlas); light also
    // over its data plate's tint, and an open glass Dialog under the default scrim
    const AG = { light: [["atlas", { site: "atlas" }], ["atlas-data-plate", { site: "atlas", ground: "#e5dbd1" }]], dark: [["atlas", { site: "atlas" }]] };
    const PP = POINTERS.filter(([n]) => n !== "fine-390");
    for (const theme of ["light", "dark"]) {
        for (const [gname, q] of AG[theme]) for (const [pname, popts] of PP) cells.push({ theme, ground: gname, q, pointer: pname, popts });
        for (const [pname, popts] of PP)
            cells.push({ theme, ground: "atlas+dialog-default", q: { site: "atlas", overlay: "dialog", scrim: "default" }, pointer: pname, popts, only: "overlay" });
    }
} else if (set === "mix") {
    for (const theme of ["light", "dark"])
        for (const [pname, popts] of POINTERS.filter(([n]) => n !== "fine-390"))
            for (const turn of [false, true])
                cells.push({ theme, ground: turn ? "site-fg-mix+turn" : "site-fg-mix", q: turn ? { fg: "mix", turn: "1" } : { fg: "mix" }, pointer: pname, popts, only: "g1", turn });
} else {
    for (const theme of ["light", "dark"])
        for (const [gname, q] of GROUNDS[theme])
            for (const [pname, popts] of POINTERS) cells.push({ theme, ground: gname, q, pointer: pname, popts });
    for (const theme of ["light", "dark"])
        for (const [gname, q] of GROUNDS[theme].filter(([n]) => n !== "audit-tint"))
            for (const [pname, popts] of POINTERS.filter(([n]) => n !== "fine-390"))
                for (const overlay of ["dialog", "sheet"])
                    for (const scrim of ["default", "strong"])
                        cells.push({ theme, ground: `${gname}+${overlay}-${scrim}`, q: { ...q, overlay, scrim }, pointer: pname, popts, only: "overlay" });
}

const url = (c) => {
    const q = new URLSearchParams(c.q);
    if (c.theme === "dark") q.set("theme", "dark");
    return `http://127.0.0.1:${port}/tests-visual/wcag/wcag-harness.html?${q}`;
};

async function shot(page, clip) {
    const buf = await page.screenshot({ clip, animations: "disabled", caret: "hide" });
    const png = PNG.sync.read(buf);
    return { w: png.width, h: png.height, d: png.data, sx: png.width / clip.width };
}
const px = (img, x, y) => {
    x = Math.max(0, Math.min(img.w - 1, Math.round(x))); y = Math.max(0, Math.min(img.h - 1, Math.round(y)));
    const i = (y * img.w + x) * 4;
    return [img.d[i], img.d[i + 1], img.d[i + 2]];
};

// G-1: the pill's edge on each side and its fill, against the track.
async function readPill(page, scope = "[data-cell=g1]") {
    await page.evaluate((scope) => document.querySelector(`${scope} .segmented-indicator`)?.scrollIntoView({ block: "center" }), scope);
    await page.waitForTimeout(150);
    const g = await page.evaluate((scope) => {
        const ind = document.querySelector(`${scope} .segmented-indicator`);
        const trk = document.querySelector(`${scope} .segmented-tabs`);
        const a = ind.getBoundingClientRect(), b = trk.getBoundingClientRect();
        return { ind: { x: a.x, y: a.y, w: a.width, h: a.height }, trk: { x: b.x, y: b.y, w: b.width, h: b.height },
            fg: getComputedStyle(document.documentElement).getPropertyValue("--foreground").trim(),
            dark: document.documentElement.classList.contains("dark"),
            shadow: getComputedStyle(ind).boxShadow };
    }, scope);
    const pad = 6;
    const clip = { x: Math.floor(g.trk.x - pad), y: Math.floor(g.trk.y - pad), width: Math.ceil(g.trk.w + 2 * pad), height: Math.ceil(g.trk.h + 2 * pad) };
    const img = await shot(page, clip);
    const s = img.sx;
    const L = (g.ind.x - clip.x) * s, T = (g.ind.y - clip.y) * s, R = L + g.ind.w * s, B = T + g.ind.h * s;
    const mx = (L + R) / 2, my = (T + B) / 2;
    // band: the first 1.5 CSS px inside the pill along the side's normal; track: 1.5 CSS px outside.
    const side = (name, pts, out) => {
        const trackPx = px(img, out[0], out[1]);
        let best = null;
        for (const [x, y] of pts) { const p = px(img, x, y); const r = ratio(p, trackPx); if (!best || r > best.r) best = { r, p }; }
        return { side: name, ratio: r2(best.r), edge: hex(best.p), track: hex(trackPx) };
    };
    const n = Math.ceil(1.5 * s);
    const sides = [
        side("left", Array.from({ length: n }, (_, k) => [L + 0.5 + k, my]), [L - 1.5 * s, my]),
        side("right", Array.from({ length: n }, (_, k) => [R - 0.5 - k, my]), [R + 1.5 * s, my]),
        side("top", Array.from({ length: n }, (_, k) => [mx, T + 0.5 + k]), [mx, T - 1.5 * s]),
        side("bottom", Array.from({ length: n }, (_, k) => [mx, B - 0.5 - k]), [mx, B + 1.5 * s]),
    ];
    // the fill: the pill's inside off its label (a quarter in from the left end), against the track
    const fillPx = px(img, L + (R - L) * 0.12, my - (B - T) * 0.3), trackPx = px(img, L - 1.5 * s, my);
    return { edgeMin: Math.min(...sides.map((x) => x.ratio)), sides, fill: r2(ratio(fillPx, trackPx)), fillHex: hex(fillPx), trackHex: hex(trackPx), fg: g.fg, dark: g.dark, shadow: g.shadow.slice(0, 160) };
}

// Text: glyph pixels by two shots (drawn and clear).
async function readText(page, sel, opts = {}) {
    // scroll first and let a floating plate follow its trigger before the box is read
    // (a floating plate cannot be scrolled into view itself: its anchor is, and it follows)
    const found = await page.evaluate(([sel, anchor]) => { const el = document.querySelector(sel); (anchor ? document.querySelector(anchor) : el)?.scrollIntoView({ block: "center" }); return !!el; }, [sel, opts.anchor]);
    if (found) await page.waitForTimeout(250);
    const info = await page.evaluate(([sel, opts]) => {
        const el = document.querySelector(sel);
        if (!el) return null;
        el.setAttribute("data-wcag-target", "");
        const cs = getComputedStyle(el);
        // the computed ink as sRGB, through a canvas (handles oklab(), color() and color-mix())
        const cv = document.createElement("canvas"); cv.width = cv.height = 1;
        const cx = cv.getContext("2d"); cx.clearRect(0, 0, 1, 1); cx.fillStyle = "#000"; cx.fillStyle = cs.color; cx.fillRect(0, 0, 1, 1);
        const [r, g, b, a] = cx.getImageData(0, 0, 1, 1).data;
        const box = el.getBoundingClientRect();
        return { x: box.x, y: box.y, w: box.width, h: box.height, color: cs.color, rgba: [r, g, b, a / 255], text: (el.textContent || el.getAttribute("placeholder") || "").trim().slice(0, 40) };
    }, [sel, opts]);
    if (!info) return { sel, missing: true };
    const sheet = await page.addStyleTag({ content: "[data-wcag-target], [data-wcag-target] * { transition: none !important; caret-color: transparent !important; }" });
    if (opts.hover) await page.mouse.move(info.x + info.w - 6, info.y + info.h / 2);
    if (opts.focus) await page.focus(sel);
    await page.waitForTimeout(opts.hover || opts.focus ? 450 : 60);
    const vp = page.viewportSize();
    const x0 = Math.max(0, Math.floor(info.x)), y0 = Math.max(0, Math.floor(info.y));
    const clip = { x: x0, y: y0, width: Math.max(1, Math.min(vp.width, Math.ceil(info.x + info.w)) - x0), height: Math.max(1, Math.min(vp.height, Math.ceil(info.y + info.h)) - y0) };
    const A = await shot(page, clip);
    const hide = await page.addStyleTag({ content: opts.placeholder
        ? "[data-wcag-target]::placeholder { color: transparent !important; }"
        : "[data-wcag-target], [data-wcag-target] * { color: transparent !important; -webkit-text-fill-color: transparent !important; }" });
    await page.waitForTimeout(60);
    const Bi = await shot(page, clip);
    await page.evaluate(([a, b]) => { a.remove(); b.remove(); document.querySelector("[data-wcag-target]")?.removeAttribute("data-wcag-target"); }, [hide, sheet]);
    if (opts.focus) await page.evaluate(() => document.activeElement?.blur());
    const rs = [], comp = [];
    let best = null;
    const [ir, ig, ib, ia] = info.rgba;
    for (let i = 0; i < A.d.length; i += 4) {
        const a = [A.d[i], A.d[i + 1], A.d[i + 2]], b = [Bi.d[i], Bi.d[i + 1], Bi.d[i + 2]];
        if (Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]) < 9) continue;
        const r = ratio(a, b); rs.push(r);
        if (!best || r > best.r) best = { r, a, b };
        if (!opts.placeholder) comp.push(ratio([ir * ia + b[0] * (1 - ia), ig * ia + b[1] * (1 - ia), ib * ia + b[2] * (1 - ia)], b));
    }
    if (!rs.length) return { sel, text: info.text, glyphs: 0 };
    comp.sort((x, y) => x - y);
    return { sel, text: info.text, glyphs: rs.length, drawn: r2(best.r), ink: hex(best.a), ground: hex(best.b),
        p10: comp.length ? r2(comp[Math.floor(comp.length * 0.1)]) : null, computed: opts.placeholder ? null : info.color };
}

// G-4: the trigger's rim against its fill and the page; G-5: the checkbox's edge against the page.
async function readEdges(page) {
    const g = await page.evaluate(() => {
        const t = document.querySelector("[data-cell=g4g5] [data-probe=select]");
        const c = document.querySelector("[data-cell=g4g5] [data-probe=checkbox]");
        t.scrollIntoView({ block: "center" });
        const face = c.querySelector(".control-bit__face, [data-slot=checkbox-face]") || c;
        const a = t.getBoundingClientRect(), b = face.getBoundingClientRect();
        return { t: { x: a.x, y: a.y, w: a.width, h: a.height }, c: { x: b.x, y: b.y, w: b.width, h: b.height }, cls: face.className, tag: face.tagName };
    });
    const pad = 4;
    const clipT = { x: Math.floor(g.t.x - pad), y: Math.floor(g.t.y - pad), width: Math.ceil(g.t.w + 2 * pad), height: Math.ceil(g.t.h + 2 * pad) };
    const it = await shot(page, clipT);
    const s = it.sx, mx = (g.t.x - clipT.x + g.t.w * 0.5) * s, T = (g.t.y - clipT.y) * s;
    const page_ = px(it, mx, T - 2.5 * s), fill = px(it, mx, T + 6 * s);
    let rim = null;
    for (let k = 0; k < Math.ceil(1.5 * s); k++) { const p = px(it, mx, T + 0.5 + k); const r = ratio(p, page_); if (!rim || r > rim.r) rim = { r, p }; }
    const clipC = { x: Math.floor(g.c.x - pad), y: Math.floor(g.c.y - pad), width: Math.ceil(g.c.w + 2 * pad), height: Math.ceil(g.c.h + 2 * pad) };
    const ic = await shot(page, clipC);
    const sc = ic.sx, cmy = (g.c.y - clipC.y + g.c.h / 2) * sc, CL = (g.c.x - clipC.x) * sc;
    const cpage = px(ic, CL - 2 * sc, cmy);
    let cb = null;
    for (let k = 0; k < Math.ceil(2 * sc); k++) { const p = px(ic, CL + 0.5 + k, cmy); const r = ratio(p, cpage); if (!cb || r > cb.r) cb = { r, p }; }
    return { selectRimVsPage: r2(rim.r), selectRimVsFill: r2(ratio(rim.p, fill)), rim: hex(rim.p), fill: hex(fill), page: hex(page_),
        checkboxEdgeVsPage: r2(cb.r), checkboxEdge: hex(cb.p), checkboxFace: `${g.tag}.${String(g.cls).slice(0, 60)}` };
}

// A Button's 1 px edge (its border), its plate just inside it and the ground just outside
// it, by pixels, on its left side at mid-height and at the top's middle; and the computed
// border colour, plate and red on the element.
async function readButtonEdge(page, sel) {
    const g = await page.evaluate((sel) => {
        const el = document.querySelector(sel);
        if (!el) return null;
        el.scrollIntoView({ block: "center" });
        const a = el.getBoundingClientRect(), cs = getComputedStyle(el);
        return { x: a.x, y: a.y, w: a.width, h: a.height, border: cs.borderTopColor, background: cs.backgroundColor, color: cs.color,
            destructive: cs.getPropertyValue("--destructive").trim(), fill: cs.getPropertyValue("--glass-capsule-fill").trim().slice(0, 120) };
    }, sel);
    if (!g) return { sel, missing: true };
    await page.waitForTimeout(150);
    const pad = 6;
    const clip = { x: Math.floor(g.x - pad), y: Math.floor(g.y - pad), width: Math.ceil(g.w + 2 * pad), height: Math.ceil(g.h + 2 * pad) };
    const img = await shot(page, clip);
    const s = img.sx, L = (g.x - clip.x) * s, T = (g.y - clip.y) * s, my = (g.y - clip.y + g.h / 2) * s, mx = (g.x - clip.x + g.w / 2) * s;
    const side = (name, band, inside, outside) => {
        const plate = px(img, ...inside), out = px(img, ...outside);
        let e = null;
        for (const pt of band) { const p = px(img, ...pt); const r = ratio(p, plate); if (!e || r > e.r) e = { r, p }; }
        return { side: name, edge: hex(e.p), plate: hex(plate), outside: hex(out), edgeVsPlate: r2(e.r), edgeVsOutside: r2(ratio(e.p, out)) };
    };
    const n = Math.ceil(1 * s);
    return { sel, border: g.border, background: g.background, color: g.color, destructive: g.destructive, fill: g.fill,
        sides: [
            side("left", Array.from({ length: n }, (_, k) => [L + 0.5 + k, my]), [L + 5 * s, my], [L - 2 * s, my]),
            side("top", Array.from({ length: n }, (_, k) => [mx, T + 0.5 + k]), [mx, T + 5 * s], [mx, T - 2 * s]),
        ] };
}

// The destructive Button's words in its glass emphases, at rest, and hovered where the
// pointer hovers (the hover is fenced behind (hover: hover)).
async function readButtons(page, scope, hover) {
    const out = {
        buttonPrimary: await readText(page, `${scope} [data-probe=btn-primary]`),
        buttonSecondary: await readText(page, `${scope} [data-probe=btn-secondary]`),
    };
    if (hover) {
        out.buttonPrimaryHover = await readText(page, `${scope} [data-probe=btn-primary]`, { hover: true });
        await page.mouse.move(2, 2);
        out.buttonSecondaryHover = await readText(page, `${scope} [data-probe=btn-secondary]`, { hover: true });
        await page.mouse.move(2, 2);
    }
    if (scope === "[data-probe=overlay]") {
        out.buttonQuiet = await readText(page, `${scope} [data-probe=btn-quiet]`);
        out.badge = await readText(page, `${scope} [data-probe=badge]`);
    }
    return out;
}

const results = [];
const browser = await type.launch({ headless: true });
try {
    for (const c of cells) {
        const name = `${c.theme} ${c.ground} ${c.pointer}`;
        const ctx = await browser.newContext({ ...c.popts, deviceScaleFactor: 2, reducedMotion: "no-preference", colorScheme: c.theme });
        let crashed = false;
        try {
            const page = await ctx.newPage();
            page.on("crash", () => { crashed = true; });
            await page.goto(url(c), { waitUntil: "load", timeout: 20000 });
            await page.waitForFunction(() => window.__ready === true, null, { timeout: 10000 });
            await page.evaluate(() => document.fonts.ready);
            await page.waitForTimeout(c.turn ? 2200 : 900);
            const env = await page.evaluate(() => ({ coarse: matchMedia("(pointer: coarse)").matches, hover: matchMedia("(hover: hover)").matches, dark: document.documentElement.classList.contains("dark") }));
            const rec = { cell: name, ...env };
            if (c.only === "wedding") {
                const o = "[data-probe=overlay]";
                if (c.which === "page") {
                    rec.pill = await readPill(page, "[data-cell=w-tabs]");
                    rec.number = await readText(page, "[data-cell=w-number] [data-probe=number]", { placeholder: true });
                } else if (c.which === "editor") {
                    await page.waitForTimeout(600);
                    rec.pill = await readPill(page, o);
                } else {
                    await page.waitForTimeout(600);
                    rec.title = await readText(page, `${o} h2`);
                    rec.error = await readText(page, `${o} .wedding-error`);
                    rec.words = await readText(page, `${o} [data-probe=remove]`);
                    rec.edge = await readButtonEdge(page, `${o} [data-probe=remove]`);
                    if (env.hover) {
                        rec.wordsHover = await readText(page, `${o} [data-probe=remove]`, { hover: true });
                        await page.mouse.move(2, 2);
                    }
                }
                rec.crashed = crashed;
                results.push(rec);
                const t = (x) => (x && !x.missing ? `${x.drawn ?? "-"}` : "-");
                const e = rec.edge?.sides?.[0];
                console.log(`alive ${name} coarse=${env.coarse} |` +
                    (rec.pill ? ` pill ${rec.pill.edgeMin} (${rec.pill.sides.map((x) => x.edge).join(" ")} on ${rec.pill.trackHex})` : "") +
                    (rec.number ? ` number ${t(rec.number)}` : "") +
                    (rec.error ? ` title ${t(rec.title)} error ${t(rec.error)} on ${rec.error.ground} words ${t(rec.words)}${rec.wordsHover ? ` hov ${t(rec.wordsHover)}` : ""} edge ${e?.edge} plate ${e?.plate} out ${e?.outside} red ${rec.edge.destructive}` : ""));
                continue;
            }
            if (c.only === "overlay") {
                await page.waitForTimeout(600);
                const o = "[data-probe=overlay]";
                rec.g6 = { errorOverlay: await readText(page, `${o} .labeled-field-error`),
                    titleOverlay: await readText(page, `${o} h2`),
                    commandOverlay: await readText(page, `${o} .command__input`, { placeholder: true }),
                    ...(await readButtons(page, o, env.hover)) };
                rec.g1 = await readPill(page, o);
                rec.crashed = crashed;
                results.push(rec);
                const t = (x) => (x && !x.missing ? `${x.drawn ?? "-"}` : "-");
                console.log(`alive ${name} coarse=${env.coarse} | G6 overlay ${rec.g6.errorOverlay.drawn} on ${rec.g6.errorOverlay.ground} | title ${rec.g6.titleOverlay.drawn ?? "-"} | cmd ${rec.g6.commandOverlay.drawn ?? "-"} | btn ${t(rec.g6.buttonPrimary)}/${t(rec.g6.buttonSecondary)} hover ${t(rec.g6.buttonPrimaryHover)}/${t(rec.g6.buttonSecondaryHover)} quiet ${t(rec.g6.buttonQuiet)} | G1 ${rec.g1.edgeMin}`);
                continue;
            }
            rec.g1 = await readPill(page);
            if (c.only === "g1") rec.g1Card = await readPill(page, "[data-cell=g1-card]");
            if (!c.only) {
                rec.g1Card = await readPill(page, "[data-cell=g1-card]");
                const errorPopover = await readText(page, "[data-probe=popover] .labeled-field-error", { anchor: "[data-cell=g6-popover]" });
                rec.g2 = {
                    cardLabel: await readText(page, "[data-cell=g2-cards] .data-table-card-label"),
                    cardTitle: await readText(page, "[data-cell=g2-cards] .data-table-card-title"),
                    header: await readText(page, "[data-cell=g2-table] .data-table-header-row th"),
                };
                rec.g3 = {
                    rest: await readText(page, "[data-cell=g3] [data-probe=input-rest]", { placeholder: true }),
                    hover: await readText(page, "[data-cell=g3] [data-probe=input-hover]", { placeholder: true, hover: true }),
                    focus: await readText(page, "[data-cell=g3] [data-probe=input-focus]", { placeholder: true, focus: true }),
                    textarea: await readText(page, "[data-cell=g3] [data-probe=textarea]", { placeholder: true }),
                    command: await readText(page, "[data-cell=g3] .command__input", { placeholder: true }),
                };
                rec.g6 = {
                    errorPage: await readText(page, "[data-cell=g6-page] .labeled-field-error"),
                    errorCard: await readText(page, "[data-cell=g6-card] .labeled-field-error"),
                    errorPopover,
                    buttonQuiet: await readText(page, "[data-cell=g6-page] [data-probe=btn-quiet]"),
                    buttonText: await readText(page, "[data-cell=g6-page] [data-probe=btn-text]"),
                    badge: await readText(page, "[data-cell=g6-page] [data-probe=badge]"),
                    page: await readButtons(page, "[data-cell=g6-page]", env.hover),
                    card: await readButtons(page, "[data-cell=g6-card]", env.hover),
                };
                rec.g45 = await readEdges(page);
            }
            rec.crashed = crashed;
            results.push(rec);
            const t = (x) => (x && !x.missing ? `${x.drawn}` : "-");
            const b = (x) => (x ? `${t(x.buttonPrimary)}/${t(x.buttonSecondary)}${x.buttonPrimaryHover ? ` hov ${t(x.buttonPrimaryHover)}/${t(x.buttonSecondaryHover)}` : ""}` : "-");
            console.log(`alive ${name} coarse=${env.coarse} | G1 edge ${rec.g1.edgeMin} card ${rec.g1Card?.edgeMin ?? "-"} fill ${rec.g1.fill}` +
                (rec.g2 ? ` | G2 label ${t(rec.g2.cardLabel)} header ${t(rec.g2.header)} | G3 ${t(rec.g3.rest)}/${t(rec.g3.hover)}/${t(rec.g3.focus)} ta ${t(rec.g3.textarea)} cmd ${t(rec.g3.command)}` +
                ` | G6 page ${t(rec.g6.errorPage)} card ${t(rec.g6.errorCard)} pop ${t(rec.g6.errorPopover)} quiet ${t(rec.g6.buttonQuiet)} text ${t(rec.g6.buttonText)} badge ${t(rec.g6.badge)} btn-page ${b(rec.g6.page)} btn-card ${b(rec.g6.card)}` +
                ` | G4 ${rec.g45.selectRimVsPage}/${rec.g45.selectRimVsFill} G5 ${rec.g45.checkboxEdgeVsPage}` : ""));
        } catch (e) {
            results.push({ cell: name, crashed, error: String(e).slice(0, 300) });
            console.log(`${crashed ? "CRASH" : "ERROR"} ${name}: ${String(e).slice(0, 200)}`);
        } finally {
            await ctx.close().catch(() => {});
        }
    }
} finally {
    await browser.close();
}
if (out) writeFileSync(out, JSON.stringify({ engine, label, version: browser.version?.() ?? null, results }, null, 1));
