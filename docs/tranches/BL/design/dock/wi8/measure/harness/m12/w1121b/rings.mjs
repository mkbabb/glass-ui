// MEASURE-12 part H.2/H.3, the resume (RU-262, RU-313): a copy of the 11.2.1 lane probe named below, its tree path
// taken from W12_TREE (the current build's tree .m10-tip, each page built there per state by m12/w1121b.sh) and WebKit
// launched as 2287. Nothing else changed.
// Copied for the 11.2.1 landing's third part from the rings lane; pages are this seat's scratch
// tree's builds (rw-dist-<tree>): base (63f2dc716) and head. VW sets the viewport's width.
// probe.mjs <engine> <out.json> <trees> <cells> [scheme] [forced]: the rings lane's witness reads.
// The page is tools/w, built into each tree's w-dist (tools/build.sh) and served from it by a route
// on a fake host, so no server runs. One browser per run; each cell a fresh context per tree; every
// page, context and the browser closed in finally. forced=1 emulates forced colours (Chromium only).
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const TREES = process.env.W12_TREE;
const [engine = "chromium", outPath, treeArg = "base,head", cellArg = "rings", scheme = "light", forced = "0"] = process.argv.slice(2);
const req = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = req("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const DESK = { width: Number(process.env.VW ?? 1440), height: 1100 };

function route(ctx, tree) {
    const dist = join(TREES, `rw-dist-${tree}`);
    return ctx.route(`http://${tree}.test/**`, (rt) => {
        let p = new URL(rt.request().url()).pathname.replace(/^\/w\/?/, "");
        if (!p || p.endsWith("/")) p += "index.html";
        const f = join(dist, p);
        if (!existsSync(f)) return rt.fulfill({ status: 404, body: "" });
        return rt.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": TYPES[extname(f)] ?? "application/octet-stream" } });
    });
}

async function load(page, tree, qs) {
    await page.goto(`http://${tree}.test/w/?${qs}${scheme === "dark" ? "&scheme=dark" : ""}`, { timeout: 20000 });
    await page.waitForFunction(() => window.__ready === true || window.__error, null, { timeout: 20000 });
    const err = await page.evaluate(() => window.__error);
    if (err) throw new Error(err);
    // INJECT: a stylesheet tried on a build without rebuilding it (sizing a cure).
    if (process.env.INJECT) await page.addStyleTag({ content: process.env.INJECT });
}

/* Focus `sel` by keyboard: a key first, then focus, so the engines take it as keyboard focus;
   Tab from the element before it if that does not match :focus-visible. */
async function keyFocus(page, sel) {
    await page.keyboard.press("Shift");
    let ok = await page.evaluate((s) => {
        const el = document.querySelector(s);
        if (!el) return "missing";
        el.focus();
        return document.activeElement === el && el.matches(":focus-visible") ? "fv" : document.activeElement === el ? "focus" : "no";
    }, sel);
    if (ok === "fv" || ok === "missing") return ok;
    const tab = engine === "webkit" ? "Alt+Tab" : "Tab";
    await page.evaluate(() => document.activeElement?.blur?.());
    for (let i = 0; i < 60; i++) {
        await page.keyboard.press(tab);
        const m = await page.evaluate((s) => document.activeElement?.matches(s) && document.activeElement.matches(":focus-visible"), sel);
        if (m) return "tab";
    }
    return "no";
}

/* The ring: on/off screenshots of the ring element's neighbourhood, compared pixel for pixel
   along the ring's centreline (outline: offset + width/2 from the border edge; a box-shadow
   ring: spread/2). Each sample is the larger ratio of a 3x3 device-pixel patch, so a sample on
   a pixel seam still lands on the ring. Edge samples skip the corners; arc samples follow the
   ring element's own radius; `sq` is the ratio at the square corner (a ring that follows the
   radius leaves it unchanged). */
async function ring(page, focusSel, ringSel, settle = 450) {
    const geo = await page.evaluate((rs) => {
        const el = document.querySelector(rs);
        if (!el) return null;
        // At a narrow viewport the cell's atoms lie past its edge; bring each into view.
        el.scrollIntoView({ block: "center", inline: "center" });
        const r = el.getBoundingClientRect();
        const cs = getComputedStyle(el);
        return {
            x: r.x, y: r.y, w: r.width, h: r.height,
            os: cs.outlineStyle, ow: parseFloat(cs.outlineWidth) || 0, oo: parseFloat(cs.outlineOffset) || 0, oc: cs.outlineColor,
            bs: cs.boxShadow, rad: parseFloat(cs.borderTopLeftRadius) || 0,
        };
    }, ringSel);
    if (!geo) return { found: false };
    const fv = await page.evaluate((fs) => document.activeElement?.matches(fs) && document.activeElement.matches(":focus-visible"), focusSel);
    const pad = 14;
    const clip = { x: Math.max(0, geo.x - pad), y: Math.max(0, geo.y - pad), width: geo.w + 2 * pad, height: geo.h + 2 * pad };
    await sleep(settle);
    const on = await page.screenshot({ clip });
    await page.evaluate(() => document.activeElement?.blur?.());
    await sleep(settle);
    const off = await page.screenshot({ clip });
    const off2 = await page.evaluate((rs) => {
        const cs = getComputedStyle(document.querySelector(rs));
        return { os: cs.outlineStyle, oc: cs.outlineColor, bs: cs.boxShadow };
    }, ringSel);
    let d = 2;
    let kind = "none";
    if (geo.os !== "none" && geo.ow > 0) {
        kind = "outline";
        d = geo.oo + geo.ow / 2;
    } else if (geo.bs && geo.bs !== "none") {
        const m = [...geo.bs.matchAll(/(?:rgba?|oklab|oklch|color)\([^)]*\)\s+(-?[\d.]+)px\s+(-?[\d.]+)px\s+(-?[\d.]+)px\s+(-?[\d.]+)px(?!\s*inset)/g)];
        const sp = m.map((x) => parseFloat(x[4])).filter((s) => s > 0);
        if (sp.length) {
            kind = "shadow";
            d = sp[0] / 2;
        }
    }
    const res = await page.evaluate(
        async ([a, b, cw, ch, bx, by, bw, bh, d, rad]) => {
            const load = (s) =>
                new Promise((res) => {
                    const im = new Image();
                    im.onload = () => {
                        const cv = document.createElement("canvas");
                        cv.width = im.width;
                        cv.height = im.height;
                        const g = cv.getContext("2d");
                        g.drawImage(im, 0, 0);
                        res(g.getImageData(0, 0, im.width, im.height));
                    };
                    im.src = "data:image/png;base64," + s;
                });
            const A = await load(a), B = await load(b);
            const sx = A.width / cw, sy = A.height / ch;
            const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
            const L = (D, i) => 0.2126 * lin(D[i]) + 0.7152 * lin(D[i + 1]) + 0.0722 * lin(D[i + 2]);
            const at = (px, py) => {
                let best = 1;
                const cx = Math.round(px * sx), cy = Math.round(py * sy);
                for (let dy = -1; dy <= 1; dy++)
                    for (let dx = -1; dx <= 1; dx++) {
                        const X = cx + dx, Y = cy + dy;
                        if (X < 0 || Y < 0 || X >= A.width || Y >= A.height) continue;
                        const i = (Y * A.width + X) * 4;
                        const la = L(A.data, i), lb = L(B.data, i);
                        best = Math.max(best, (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05));
                    }
                return best;
            };
            const r = Math.min(rad, bw / 2, bh / 2);
            const R = Math.max(0, r + d);
            const edge = [];
            const L0 = bx - d, R0 = bx + bw + d, T0 = by - d, B0 = by + bh + d;
            for (let x = bx + r + 2; x <= bx + bw - r - 2; x += 1) { edge.push(at(x, T0)); edge.push(at(x, B0)); }
            for (let y = by + r + 2; y <= by + bh - r - 2; y += 1) { edge.push(at(L0, y)); edge.push(at(R0, y)); }
            const arc = [];
            const corners = [[bx + r, by + r, Math.PI], [bx + bw - r, by + r, 1.5 * Math.PI], [bx + bw - r, by + bh - r, 0], [bx + r, by + bh - r, 0.5 * Math.PI]];
            for (const [cx, cy, a0] of corners) for (let k = 1; k < 9; k++) { const t = a0 + (k / 9) * (Math.PI / 2); arc.push(at(cx + R * Math.cos(t), cy + R * Math.sin(t))); }
            const sq = r > d + 2 ? Math.max(at(L0, T0), at(R0, T0), at(R0, B0), at(L0, B0)) : null;
            let all = 1;
            for (let i = 0; i < A.data.length; i += 4) { const la = L(A.data, i), lb = L(B.data, i); all = Math.max(all, (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05)); }
            const q = (arr, p) => { if (!arr.length) return null; const s = [...arr].sort((m, n) => m - n); return +s[Math.min(s.length - 1, Math.floor(p * s.length))].toFixed(2); };
            return { edgeMin: q(edge, 0), edgeP5: q(edge, 0.05), edgeMed: q(edge, 0.5), arcMin: q(arc, 0), arcMed: q(arc, 0.5), sq: sq && +sq.toFixed(2), all: +all.toFixed(2), n: edge.length };
        },
        [on.toString("base64"), off.toString("base64"), clip.width, clip.height, geo.x - clip.x, geo.y - clip.y, geo.w, geo.h, d, geo.rad],
    );
    return { found: true, fv, kind, d, rad: geo.rad, os: geo.os, ow: geo.ow, oo: geo.oo, oc: geo.oc, bs: geo.bs.slice(0, 140), off: off2, ...res };
}


/* Words off painted pixels: the element's box with its words, then with every glyph in it
   transparent; the ratio per pixel of the two, read at its 99.5th percentile (a glyph's
   stem, not its antialiased edge), and the ground as the median of the bare box. */
async function words(page, sel, hide = null) {
    const box = await page.evaluate((s) => {
        const el = document.querySelector(s);
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return { x: r.x, y: r.y, width: r.width, height: r.height, text: el.textContent.trim().slice(0, 40), color: getComputedStyle(el).color };
    }, sel);
    if (!box || box.width < 1) return { found: false };
    const clip = { x: box.x, y: box.y, width: box.width, height: box.height };
    const on = await page.screenshot({ clip });
    await page.evaluate(([s, h]) => {
        const st = document.createElement("style");
        st.id = "__bare";
        st.textContent = h ?? `${s}, ${s} * { color: transparent !important; -webkit-text-fill-color: transparent !important; text-shadow: none !important; }`;
        document.head.append(st);
    }, [sel, hide]);
    await sleep(80);
    const off = await page.screenshot({ clip });
    await page.evaluate(() => document.getElementById("__bare")?.remove());
    const res = await page.evaluate(
        async ([a, b]) => {
            const load = (src) =>
                new Promise((res) => {
                    const im = new Image();
                    im.onload = () => {
                        const cv = document.createElement("canvas");
                        cv.width = im.width;
                        cv.height = im.height;
                        const g = cv.getContext("2d");
                        g.drawImage(im, 0, 0);
                        res(g.getImageData(0, 0, im.width, im.height));
                    };
                    im.src = "data:image/png;base64," + src;
                });
            const A = await load(a), B = await load(b);
            const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
            const L = (D, i) => 0.2126 * lin(D[i]) + 0.7152 * lin(D[i + 1]) + 0.0722 * lin(D[i + 2]);
            const ratios = [], grounds = [];
            for (let i = 0; i < A.data.length; i += 4) {
                const la = L(A.data, i), lb = L(B.data, i);
                ratios.push((Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05));
                grounds.push([lb, B.data[i], B.data[i + 1], B.data[i + 2]]);
            }
            ratios.sort((m, n) => m - n);
            grounds.sort((m, n) => m[0] - n[0]);
            const g = grounds[grounds.length >> 1];
            const q = (p) => +ratios[Math.min(ratios.length - 1, Math.floor(p * ratios.length))].toFixed(2);
            return { ink: q(0.995), max: q(1), ground: `rgb(${g[1]} ${g[2]} ${g[3]})` };
        },
        [on.toString("base64"), off.toString("base64")],
    );
    return { found: true, text: box.text, color: box.color, ...res };
}


/* Two same-size boxes compared pixel for pixel: the largest contrast between them and the
   mean oklab distance (x100), so "the disabled one looks different" is a number. */
async function differ(page, selA, selB) {
    const shot = async (sel) => {
        const r = await page.locator(sel).first().boundingBox();
        return [r, await page.screenshot({ clip: { x: r.x - 3, y: r.y - 3, width: r.width + 6, height: r.height + 6 } })];
    };
    const [ra, a] = await shot(selA);
    const [rb, b] = await shot(selB);
    if (Math.abs(ra.width - rb.width) > 0.5 || Math.abs(ra.height - rb.height) > 0.5) return { error: "size" };
    return page.evaluate(
        async ([a, b]) => {
            const load = (src) =>
                new Promise((res) => {
                    const im = new Image();
                    im.onload = () => {
                        const cv = document.createElement("canvas");
                        cv.width = im.width;
                        cv.height = im.height;
                        const g = cv.getContext("2d");
                        g.drawImage(im, 0, 0);
                        res(g.getImageData(0, 0, im.width, im.height));
                    };
                    im.src = "data:image/png;base64," + src;
                });
            const A = await load(a), B = await load(b);
            const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
            const lab = (D, i) => {
                const r = lin(D[i]), g = lin(D[i + 1]), b = lin(D[i + 2]);
                const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
                const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
                const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
                return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
            };
            const Y = (D, i) => 0.2126 * lin(D[i]) + 0.7152 * lin(D[i + 1]) + 0.0722 * lin(D[i + 2]);
            let max = 1, sum = 0, n = 0, moved = 0;
            for (let i = 0; i < Math.min(A.data.length, B.data.length); i += 4) {
                const la = Y(A.data, i), lb = Y(B.data, i);
                max = Math.max(max, (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05));
                const p = lab(A.data, i), q = lab(B.data, i);
                const d = Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) * 100;
                sum += d;
                n++;
                if (d > 2) moved++;
            }
            return { maxRatio: +max.toFixed(2), meanDE: +(sum / n).toFixed(2), movedPct: +((100 * moved) / n).toFixed(1) };
        },
        [a.toString("base64"), b.toString("base64")],
    );
}


/* A plate's paint at a patch beside its label (the inline-start pad, mid-height): the
   median of a 6x6 CSS px patch, as linear luminance and oklab. */
async function plate(page, sel, dx = 8) {
    const r = await page.locator(sel).first().boundingBox();
    const clip = { x: r.x + dx, y: r.y + r.height / 2 - 3, width: 6, height: 6 };
    const png = await page.screenshot({ clip });
    return page.evaluate(async (b64) => {
        const im = new Image();
        await new Promise((res) => { im.onload = res; im.src = "data:image/png;base64," + b64; });
        const cv = document.createElement("canvas");
        cv.width = im.width; cv.height = im.height;
        const g = cv.getContext("2d");
        g.drawImage(im, 0, 0);
        const D = g.getImageData(0, 0, im.width, im.height).data;
        const px = [];
        for (let i = 0; i < D.length; i += 4) px.push([D[i], D[i + 1], D[i + 2]]);
        px.sort((a, b) => a[0] + a[1] + a[2] - (b[0] + b[1] + b[2]));
        return px[px.length >> 1];
    }, png.toString("base64"));
}
function stepOf(a, b) {
    const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
    const Y = (c) => 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]);
    const lab = (c) => {
        const [r, g, b] = c.map(lin);
        const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
        const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
        const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
        return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
    };
    const [p, q] = [lab(a), lab(b)];
    const ya = Y(a), yb = Y(b);
    return { ratio: +((Math.max(ya, yb) + 0.05) / (Math.min(ya, yb) + 0.05)).toFixed(3), dE: +(Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) * 100).toFixed(2) };
}

const ATOMS = [
    ["button", "#a-btn", "#a-btn"],
    ["quiet", "#a-quiet", "#a-quiet"],
    ["chip", "#a-chip", "#a-chip"],
    ["switch", "#a-switch", "#a-switch .control-bit__face"],
    ["checkbox", "#a-check", "#a-check .control-bit__face"],
    ["radio", "#a-radio [role=radio]", "#a-radio [role=radio] .control-bit__face"],
    ["input", "#a-input", "#a-input"],
    ["select", "#a-select", "#a-select"],
    ["slider", "#a-slider [role=slider]", "#a-slider .slider-track"],
    ["range", "#a-range [role=slider]", "#a-range [role=slider]"],
    ["spectrum", "#a-spectrum [role=slider]", "#a-spectrum [role=slider]"],
    ["sortable", "#a-sortable .sortable-handle", "#a-sortable .sortable-handle"],
    ["timeline", "#a-timeline .tl__mark", "#a-timeline .tl__mark"],
    ["tablesort", "#a-table .data-table-sort", "#a-table .data-table-sort"],
    ["tabs", "#a-tabs .segmented-tab[tabindex='0']", "#a-tabs .segmented-tab[tabindex='0']"],
    ["tabsu", "#a-tabsu .segmented-tab[tabindex='0']", "#a-tabsu .segmented-tab[tabindex='0']"],
    ["toggle", "#a-toggle [tabindex='0']", "#a-toggle [tabindex='0']"],
    ["fading", "#a-fading", "#a-fading"],
    ["darkmode", "#a-dark button", "#a-dark button"],
    ["disclosure", "#a-coll button", "#a-coll button"],
    ["pager", "#a-pager button[tabindex='0'], #a-pager button", "#a-pager button[tabindex='0'], #a-pager button"],
];

const CELLS = {

    /* Row 146's palette ring: the input row's ring inside a CommandDialog, read on and off
       (the ring's ink hidden) over the row. */
    async palette(ctxFor, tree) {
        const ctx = await ctxFor({ viewport: DESK });
        const page = await ctx.newPage();
        try {
            await load(page, tree, "c=palette");
            await page.mouse.move(2, 2);
            await page.keyboard.press("Shift");
            await page.evaluate(() => document.querySelector("#p-input")?.focus());
            await sleep(500);
            const state = await page.evaluate(() => {
                const w = document.querySelector(".command__input-wrapper");
                const a = w ? getComputedStyle(w, "::after") : null;
                return { register: w?.dataset.register, fv: document.querySelector("#p-input")?.matches(":focus-visible"), after: a ? `${a.outlineStyle} ${a.outlineWidth} ${a.outlineColor}` : null };
            });
            const ring = await words(page, ".command__input-wrapper", ".command__input-wrapper::after { outline-color: transparent !important; }");
            return { ...state, ring };
        } finally {
            await ctx.close();
        }
    },

    /* Row 145's marks, read off solid pixels: the median of a 2x2 patch at each visible
       dot's centre against a patch on the track or fill 7 px past it (the dot is 6 px). */
    async marks(ctxFor, tree) {
        const ctx = await ctxFor({ viewport: DESK, deviceScaleFactor: 2 });
        const page = await ctx.newPage();
        try {
            await load(page, tree, "c=inks&g=page");
            await page.mouse.move(2, 2);
            await sleep(400);
            const dots = await page.evaluate(() => [...document.querySelectorAll("#s-marks .glass-value-mark")].map((m) => {
                const r = m.getBoundingClientRect();
                return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
            }));
            const patch = async (x, y) => {
                const png = await page.screenshot({ clip: { x: x - 1, y: y - 1, width: 2, height: 2 } });
                return page.evaluate(async (b64) => {
                    const im = new Image();
                    await new Promise((res) => { im.onload = res; im.src = "data:image/png;base64," + b64; });
                    const cv = document.createElement("canvas"); cv.width = im.width; cv.height = im.height;
                    const g = cv.getContext("2d"); g.drawImage(im, 0, 0);
                    const D = g.getImageData(0, 0, im.width, im.height).data;
                    const px = []; for (let i = 0; i < D.length; i += 4) px.push([D[i], D[i + 1], D[i + 2]]);
                    px.sort((a, b) => a[0] + a[1] + a[2] - (b[0] + b[1] + b[2]));
                    return px[px.length >> 1];
                }, png.toString("base64"));
            };
            const thumb = await page.locator("#s-marks [role=slider]").boundingBox();
            const out = [];
            for (const d of dots) {
                if (d.x > thumb.x - 4 && d.x < thumb.x + thumb.width + 4) { out.push({ under: "thumb" }); continue; }
                const a = await patch(d.x, d.y), b = await patch(d.x + 7, d.y);
                out.push({ dot: a.join(" "), ground: b.join(" "), ...stepOf(a, b) });
            }
            return out;
        } finally {
            await ctx.close();
        }
    },

    /* Row 64 (d): the selected SegmentedTabs pill against its track (a patch on the pill
       inside the selected tab, a patch on the track inside the other tab). */
    async tabpill(ctxFor, tree) {
        const out = {};
        for (const g of ["page", "card", "tint", "sheet"]) {
            const ctx = await ctxFor({ viewport: DESK });
            const page = await ctx.newPage();
            try {
                await load(page, tree, `c=atoms&g=${g}`);
                await page.mouse.move(2, 2);
                await sleep(300);
                const pill = await plate(page, "#a-tabs .segmented-tab[tabindex='0']", 6);
                const track = await plate(page, "#a-tabs .segmented-tab[tabindex='-1']", 6);
                out[g] = { pill: pill.join(" "), track: track.join(" "), ...stepOf(pill, track) };
            } finally {
                await ctx.close();
            }
        }
        return out;
    },

    /* Row 210's forced-colours half: the Slider's ring after a keyboard focus and two
       arrow presses, under forced colours (run with forced=1). */
    async slidefc(ctxFor, tree) {
        const ctx = await ctxFor({ viewport: DESK });
        const page = await ctx.newPage();
        try {
            await load(page, tree, "c=atoms&g=page");
            await page.mouse.move(2, 2);
            const out = {};
            for (const [name, sel] of [["slider", "#a-slider [role=slider]"], ["range", "#a-range [role=slider]"]]) {
                out[name] = { how: await keyFocus(page, sel) };
                await page.keyboard.press("ArrowRight");
                await page.keyboard.press("ArrowRight");
                await sleep(450);
                Object.assign(out[name], await page.evaluate(() => {
                    const el = document.activeElement;
                    const cs = getComputedStyle(el);
                    const track = el.closest(".glass-slider")?.querySelector(".slider-track");
                    const ts = track ? getComputedStyle(track) : null;
                    return { fv: el.matches(":focus-visible"), value: el.getAttribute("aria-valuenow"), thumb: `${cs.outlineStyle} ${cs.outlineWidth} ${cs.outlineColor}`, track: ts ? `${ts.outlineStyle} ${ts.outlineWidth} ${ts.outlineColor}` : null };
                }));
                const box = await page.locator(sel.split(" ")[0]).boundingBox();
                await page.screenshot({ path: join(dirname(fileURLToPath(import.meta.url)), "..", "readings", "png", `${tree}-${engine}-${scheme}-fc-${name}-arrows.png`), clip: { x: box.x - 12, y: box.y - 12, width: box.width + 24, height: box.height + 24 } });
                await page.evaluate(() => document.activeElement?.blur?.());
            }
            return out;
        } finally {
            await ctx.close();
        }
    },

    /* Row 236: the ring's ink after a keyboard focus, sampled each frame for 200 ms. A
       tween shows alphas between 0 and 1; a cut shows the end value on the first frame. */
    async tween(ctxFor, tree) {
        const ctx = await ctxFor({ viewport: DESK });
        const page = await ctx.newPage();
        try {
            await load(page, tree, "c=atoms&g=page");
            await page.mouse.move(2, 2);
            const out = {};
            for (const [name, sel] of [["button", "#a-btn"], ["quiet", "#a-quiet"], ["chip", "#a-chip"], ["select", "#a-select"], ["toggle", "#a-toggle [role=radio], #a-toggle button"], ["tablesort", "#a-table .data-table-sort"], ["pager", "#a-pager button"], ["disclosure", "#a-coll button"]]) {
                await page.evaluate(() => document.activeElement?.blur?.());
                await sleep(250);
                await page.keyboard.press("Shift");
                out[name] = await page.evaluate(async (s) => {
                    const el = document.querySelector(s);
                    if (!el) return null;
                    el.focus();
                    const seq = [];
                    const t0 = performance.now();
                    while (performance.now() - t0 < 200) {
                        const c = getComputedStyle(el).outlineColor;
                        const m = c.match(/\/\s*([\d.]+)\)|rgba\([^)]*,\s*([\d.]+)\)/);
                        seq.push(m ? +(m[1] ?? m[2]) : 1);
                        await new Promise((r) => requestAnimationFrame(r));
                    }
                    return { fv: el.matches(":focus-visible"), alphas: seq.map((a) => +a.toFixed(2)).join(" "), rest: getComputedStyle(el).outlineStyle };
                }, sel);
            }
            return out;
        } finally {
            await ctx.close();
        }
    },

    /* Row 235: under forced colours, a disabled Button's ink against a live one's. */
    async disabled(ctxFor, tree) {
        const ctx = await ctxFor({ viewport: DESK, deviceScaleFactor: 2 });
        const page = await ctx.newPage();
        try {
            await load(page, tree, "c=inks&g=page");
            await page.mouse.move(2, 2);
            await sleep(400);
            return await page.evaluate(() => {
                const read = (id) => { const cs = getComputedStyle(document.getElementById(id)); return `${cs.color} edge ${cs.borderTopColor}`; };
                const probe = document.createElement("span");
                probe.style.color = "GrayText";
                document.body.append(probe);
                const gray = getComputedStyle(probe).color;
                probe.style.color = "CanvasText";
                const text = getComputedStyle(probe).color;
                probe.remove();
                return { GrayText: gray, CanvasText: text, disabled: read("d-secondary"), destructive: read("d-destructive"), ariaLink: read("d-aria"), live: read("x-quiet") };
            });
        } finally {
            await ctx.close();
        }
    },

    /* Row 145: the Badge's three sizes, the disabled and destructive Buttons' words,
       LabeledField's description and the Slider's marks (each off its painted ground). */
    async inks(ctxFor, tree) {
        const out = {};
        for (const g of ["page", "card"]) {
            const ctx = await ctxFor({ viewport: DESK, deviceScaleFactor: 2 });
            const page = await ctx.newPage();
            try {
                await load(page, tree, `c=inks&g=${g}`);
                await page.mouse.move(2, 2);
                await sleep(500);
                const row = {};
                for (const s of ["sm", "md", "lg"])
                    row["badge-" + s] = await page.evaluate((s) => {
                        const el = document.getElementById("g-" + s);
                        const r = el.getBoundingClientRect();
                        const cs = getComputedStyle(el);
                        return `${r.width.toFixed(1)}x${r.height.toFixed(1)} type ${cs.fontSize} pad ${cs.paddingTop}/${cs.paddingLeft}`;
                    }, s);
                for (const id of ["d-primary", "d-secondary", "d-destructive", "x-quiet", "x-text"]) row[id] = (await words(page, "#" + id)).ink;
                row.description = (await words(page, "#f-field .labeled-field-description, .labeled-field-description")).ink;
                row.marks = (await words(page, "#s-marks", "#s-marks .glass-value-mark { opacity: 0 !important; }")).ink;
                out[g] = row;
            } finally {
                await ctx.close();
            }
        }
        return out;
    },

    /* Rows 147 and N1: rest, hover and press under reduced motion, on a fine pointer and
       a coarse one (Chromium's mobile emulation; no hover applies). Row 144: the quiet
       toggle pressed against not, and the sort header at rest against hovered. */
    async press(ctxFor, tree) {
        const out = {};
        const pointers = engine === "chromium" ? ["fine", "coarse"] : ["fine"];
        for (const g of ["page", "card"]) for (const ptr of pointers) {
            const ctx = await ctxFor({ viewport: DESK, reducedMotion: "reduce", ...(ptr === "coarse" ? { isMobile: true, hasTouch: true } : {}) });
            const page = await ctx.newPage();
            try {
                await load(page, tree, `c=press&g=${g}`);
                await page.mouse.move(2, 2);
                await sleep(400);
                const row = {};
                for (const id of ["#b-primary", "#b-secondary"]) {
                    const rest = await plate(page, id);
                    const r = await page.locator(id).boundingBox();
                    await page.mouse.move(r.x + 8, r.y + r.height / 2);
                    await sleep(450);
                    const hover = await plate(page, id);
                    await page.mouse.down();
                    await sleep(450);
                    const press = await plate(page, id);
                    await page.mouse.up();
                    await page.mouse.move(2, 2);
                    await sleep(450);
                    row[id.slice(3)] = { rest: rest.join(" "), hover: hover.join(" "), press: press.join(" "), restHover: stepOf(rest, hover), restPress: stepOf(rest, press), hoverPress: stepOf(hover, press) };
                }
                if (ptr === "fine") {
                    const on = await plate(page, "#b-quiet-on"), off = await plate(page, "#b-quiet-off");
                    row.quiet = { on: on.join(" "), off: off.join(" "), step: stepOf(off, on) };
                    const sel = "#p-table .data-table-sort";
                    const rs = await page.locator(sel).first().boundingBox();
                    const restS = await plate(page, sel, rs.width * 0.7);
                    await page.mouse.move(rs.x + rs.width - 6, rs.y + rs.height / 2);
                    await sleep(450);
                    const hovS = await plate(page, sel, rs.width * 0.7);
                    await page.mouse.move(2, 2);
                    row.sort = { rest: restS.join(" "), hover: hovS.join(" "), step: stepOf(restS, hovS) };
                }
                out[`${g} ${ptr}`] = row;
            } finally {
                await ctx.close();
            }
        }
        return out;
    },

    /* Rows 143, 59, G-SD1 and 145's Chip ink: each Chip's paint stack and words, and the icon
       Chip's glyph box at each size. */
    async chips(ctxFor, tree) {
        const out = {};
        for (const g of ["page", "card"]) {
            const ctx = await ctxFor({ viewport: DESK, deviceScaleFactor: 2 });
            const page = await ctx.newPage();
            try {
                await load(page, tree, `c=chips&g=${g}`);
                await page.mouse.move(2, 2);
                await sleep(500);
                const row = {};
                for (const id of ["k-off", "k-on", "k-static", "k-tone", "k-action"]) {
                    const paint = await page.evaluate((id) => {
                        const el = document.getElementById(id);
                        const cs = getComputedStyle(el);
                        return { border: `${cs.borderTopWidth} ${cs.borderTopStyle} ${cs.borderTopColor}`, bg: cs.backgroundColor, img: cs.backgroundImage.slice(0, 120), shadow: cs.boxShadow.slice(0, 200), color: cs.color, accent: cs.getPropertyValue("--glass-accent").trim().slice(0, 60) };
                    }, id);
                    row[id] = { ...paint, words: (await words(page, "#" + id)).ink };
                }
                for (const s of ["xs", "sm", "md", "lg"])
                    row["icon-" + s] = await page.evaluate((s) => {
                        const el = document.getElementById("k-icon-" + s);
                        const r = el.getBoundingClientRect();
                        const v = el.querySelector("svg").getBoundingClientRect();
                        const cs = getComputedStyle(el);
                        return `${r.width}x${r.height} pad ${cs.paddingLeft}/${cs.paddingTop} svg ${v.width.toFixed(1)}x${v.height.toFixed(1)}`;
                    }, s);
                out[g] = row;
            } finally {
                await ctx.close();
            }
        }
        return out;
    },

    /* Row 142 (LF-25): each disabled Switch and Checkbox against its enabled neighbour. */
    async states(ctxFor, tree) {
        const out = {};
        for (const g of ["page", "card"]) {
            const ctx = await ctxFor({ viewport: DESK, deviceScaleFactor: 2 });
            const page = await ctx.newPage();
            try {
                await load(page, tree, `c=states&g=${g}`);
                await page.mouse.move(2, 2);
                await sleep(500);
                const row = {};
                for (const [k, a, b] of [["switch off", "#s-off", "#s-off-d"], ["switch on", "#s-on", "#s-on-d"], ["checkbox off", "#c-off", "#c-off-d"], ["checkbox on", "#c-on", "#c-on-d"]])
                    row[k] = await differ(page, a, b);
                row.thumb = await page.evaluate(() => {
                    const t = document.querySelector("#s-off-d .switch__thumb");
                    const cs = getComputedStyle(t);
                    return { bg: cs.backgroundColor, shadow: cs.boxShadow.slice(0, 60) };
                });
                out[g] = row;
            } finally {
                await ctx.close();
            }
        }
        return out;
    },

    /* Row 141's sizing: the light Dialog plate's words at each --glass-level, with and
       without the firm plate's muted seat, over the mount's page and a black page. */
    async sweep(ctxFor, tree) {
        const out = {};
        for (const pg of ["", "black"]) {
            const ctx = await ctxFor({ viewport: DESK, deviceScaleFactor: 2 });
            const page = await ctx.newPage();
            try {
                await load(page, tree, `c=dialog${pg ? "&page=" + pg : ""}`);
                await page.mouse.move(2, 2);
                await sleep(900);
                for (const lv of ["base", "0.5", "0.35", "0.25", "0.15"]) for (const seat of [0, 1]) {
                    if (lv === "base" && seat) continue;
                    await page.evaluate(([lv, seat]) => {
                        document.getElementById("__lv")?.remove();
                        if (lv === "base") return;
                        const st = document.createElement("style");
                        st.id = "__lv";
                        st.textContent = `[data-slot=dialog-content] { --glass-level: ${lv} !important; ${seat ? "--muted-foreground: hsl(28 25% 22%) !important;" : ""} }`;
                        document.head.append(st);
                    }, [lv, seat]);
                    await sleep(250);
                    const row = {};
                    for (const [k, sel] of [["fg", "#d-desc"], ["muted", "#d-muted"], ["sep", "[data-slot=dialog-content] .separator-label"]]) {
                        const w = await words(page, sel);
                        row[k] = w.ink;
                        row.ground = w.ground;
                    }
                    out[`${pg || "page"} L=${lv}${seat ? " seat" : ""}`] = row;
                }
            } finally {
                await ctx.close();
            }
        }
        return out;
    },

    /* Row 141 (LF-17): the light glass Dialog's words off its painted plate. */
    async dialog(ctxFor, tree) {
        const ctx = await ctxFor({ viewport: DESK, deviceScaleFactor: 2 });
        const page = await ctx.newPage();
        try {
            await load(page, tree, "c=dialog");
            await page.mouse.move(2, 2);
            await sleep(900);
            const out = {};
            for (const [k, sel] of [["title", "#d-title"], ["description", "#d-desc"], ["muted", "#d-muted"], ["separator", "[data-slot=dialog-content] .separator-label"], ["body", "#d-body"]])
                out[k] = await words(page, sel);
            out.plate = await page.evaluate(() => {
                const el = document.querySelector("[data-slot=dialog-content]");
                const cs = getComputedStyle(el);
                return { bg: cs.backgroundColor, filter: cs.backdropFilter || cs.webkitBackdropFilter, cls: el.className.slice(0, 160) };
            });
            return out;
        } finally {
            await ctx.close();
        }
    },

    /* Row 139 (G11 (2), (3)): a pointer open, the highlighted row's ring, a pointer pick,
       the trigger's ring after it; then a keyboard open for the ring's return. */
    async pick(ctxFor, tree) {
        const out = {};
        const T = [["select", "#p-select", "Two"], ["menu", "#p-menu", "Second"], ["dock", "#p-dock", "Two"]];
        for (const [name, sel, item] of T) {
            const ctx = await ctxFor({ viewport: DESK });
            const page = await ctx.newPage();
            try {
                await load(page, tree, "c=pick");
                const r = await page.locator(sel).boundingBox();
                await page.mouse.move(r.x + r.width / 2, r.y + r.height / 2);
                await page.mouse.down();
                await page.mouse.up();
                await sleep(600);
                const open = await page.evaluate(() => {
                    const row = document.querySelector("[role=option][data-highlighted], [role=menuitem][data-highlighted], [role=option]:focus, [role=menuitem]:focus");
                    const content = document.querySelector("[data-open-input]");
                    const cs = row && getComputedStyle(row);
                    return {
                        row: row?.textContent?.trim() ?? null,
                        rowFv: row?.matches(":focus-visible") ?? null,
                        rowOutline: cs ? `${cs.outlineStyle} ${cs.outlineWidth}` : null,
                        openInput: content?.getAttribute("data-open-input") ?? null,
                    };
                });
                const it = page.getByRole(name === "menu" ? "menuitem" : "option", { name: item });
                const ib = await it.boundingBox();
                if (ib) {
                    await page.mouse.move(ib.x + ib.width / 2, ib.y + ib.height / 2, { steps: 4 });
                    await sleep(120);
                    await page.mouse.down();
                    await page.mouse.up();
                }
                await sleep(700);
                const after = await page.evaluate((s) => {
                    const t = document.querySelector(s);
                    const cs = getComputedStyle(t);
                    return { onTrigger: document.activeElement === t || t.contains(document.activeElement), fv: t.matches(":focus-visible"), outline: `${cs.outlineStyle} ${cs.outlineWidth} ${cs.outlineColor}` };
                }, sel);
                // The keyboard's half: Enter on the trigger opens with the row ringed.
                await page.keyboard.press("Escape");
                await page.evaluate((s) => document.querySelector(s).focus(), sel);
                await page.keyboard.press("Enter");
                await sleep(600);
                const kb = await page.evaluate(() => {
                    const row = document.querySelector("[role=option]:focus, [role=menuitem]:focus");
                    const cs = row && getComputedStyle(row);
                    return { row: row?.textContent?.trim() ?? null, rowFv: row?.matches(":focus-visible") ?? null, rowOutline: cs ? `${cs.outlineStyle} ${cs.outlineWidth}` : null };
                });
                out[name] = { open, picked: !!ib, after, kb };
            } finally {
                await ctx.close();
            }
        }
        return out;
    },
    /* Every atom's keyboard ring on each ground. */
    async rings(ctxFor, tree) {
        const out = {};
        for (const g of ["page", "card", "tint", "sheet"]) {
            const ctx = await ctxFor({ viewport: DESK });
            const page = await ctx.newPage();
            try {
                await load(page, tree, `c=atoms&g=${g}`);
                await page.mouse.move(2, 2);
                const row = {};
                for (const [name, fs, rs] of ATOMS) {
                    const how = await keyFocus(page, fs);
                    if (how === "missing" || how === "no") { row[name] = { found: false, how }; continue; }
                    row[name] = { how, ...(await ring(page, fs, rs)) };
                }
                out[g] = row;
            } finally {
                await ctx.close();
            }
        }
        return out;
    },
};

const browser = await pw[engine].launch({ headless: true, ...(engine === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {}) });
const results = { engine, version: browser.version(), scheme, forced, at: new Date().toISOString(), trees: {} };
try {
    for (const tree of treeArg.split(",")) {
        results.trees[tree] = {};
        for (const cell of cellArg.split(",")) {
            const ctxFor = async (opts) => {
                const ctx = await browser.newContext({ ...opts, colorScheme: scheme, reducedMotion: opts.reducedMotion ?? "no-preference", ...(forced === "1" ? { forcedColors: "active" } : {}) });
                await route(ctx, tree);
                return ctx;
            };
            try {
                results.trees[tree][cell] = await CELLS[cell](ctxFor, tree);
            } catch (e) {
                results.trees[tree][cell] = { error: String(e).slice(0, 400) };
            }
        }
    }
} finally {
    await browser.close();
}
writeFileSync(outPath, JSON.stringify(results, null, 1));
console.log("wrote", outPath);
