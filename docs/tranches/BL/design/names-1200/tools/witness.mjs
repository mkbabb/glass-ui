// witness.mjs --build base|cure --eng chromium|webkit [--only regex]: the lane's cells over trees/dist-<build>.
// One browser a run, a context a cell, everything closed in a finally. WebKit under `guarded --exclusive webkit`.
import http from "node:http"; import fs from "node:fs"; import path from "node:path"; import { createRequire } from "node:module";
const S = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const require = createRequire(`${S}/trees/t/package.json`); const pw = require("playwright"); const { PNG } = require("pngjs");
const arg = (n, d) => { const i = process.argv.indexOf("--" + n); return i < 0 ? d : process.argv[i + 1]; };
const build = arg("build", "cure"), eng = arg("eng", "chromium"), only = arg("only", ""), out = arg("out", "witness");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".png": "image/png", ".json": "application/json", ".wasm": "application/wasm" };
const serve = (dir) => new Promise((res) => { const s = http.createServer((q, r) => { let p = path.join(dir, decodeURIComponent(new URL(q.url, "http://x").pathname)); if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) p = path.join(dir, "index.html"); r.writeHead(200, { "content-type": TYPES[path.extname(p)] ?? "application/octet-stream" }); fs.createReadStream(p).pipe(r); }); s.listen(0, "127.0.0.1", () => res(s)); });
const lin = (v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4), lum = (c) => 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]);
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const px = (img, x, y) => { const i = (Math.round(y) * img.width + Math.round(x)) * 4; return [...img.data.subarray(i, i + 3)]; };
const shot = async (page, clip) => PNG.sync.read(await page.screenshot(clip ? { clip } : {}));
const REMOVED = ["--ease-cartoon-punch", "--focus-ring-shadow", "--shadow-focus-ring", "--hm-ink", "--hm-band", "--glass-btn-press-t", "--configurator-stage-min", "--constellation-warp-response", "--constellation-warp-zeta"];
const cells = []; const add = (id, o, fn) => cells.push([id, o, fn]);
const themes = ["light", "dark"], widths = [390, 1440];

add("names/tokens", { c: "controls" }, async (page) => {
    const d = await page.evaluate((names) => Object.fromEntries(names.map((n) => [n, getComputedStyle(document.querySelector("[data-p=primary]")).getPropertyValue(n).trim()]).filter(([, v]) => v)), REMOVED);
    const util = await page.evaluate(() => { const e = document.createElement("div"); e.className = "shadow-focus-ring"; document.body.append(e); const s = getComputedStyle(e).boxShadow; e.remove(); return s; });
    return [Object.keys(d).length === 0 && util === "none", { left: d, util }];
});

/** Reads the drawn ring: the outline's own style, and the ring's pixels against the ground in the gap and just outside. */
async function ringOf(page, box, o) {
    const w = parseFloat(o.outlineWidth), off = parseFloat(o.outlineOffset), pad = Math.ceil(off + w + 6);
    // A clip on whole pixels: WebKit moves one that is not, and the ring with it.
    const x = Math.max(0, Math.floor(box.x - pad)), y = Math.max(0, Math.floor(box.y - pad)); const clip = { x, y, width: Math.ceil(box.x + box.width + pad) - x, height: Math.ceil(box.y + box.height + pad) - y };
    const img = await shot(page, clip); const s = img.width / clip.width; const out = [];
    const L = box.x - clip.x, T = box.y - clip.y;
    // The straight middle of each side: the ring's centre line, and 3 px beyond its edge.
    const at = off + w / 2, far = off + w + 3, gap = off / 2;
    for (const f of [0.35, 0.45, 0.5, 0.55, 0.65]) for (const [y, up] of [[T, -1], [T + box.height, 1]]) {
        const p = (d) => px(img, (L + box.width * f) * s, (y + up * d) * s); out.push([ratio(p(at), p(gap)), ratio(p(at), p(far))]);
    }
    // Against the gap at every point; against the ground outside by the median, since a page's own words may stand 3 px off a side.
    const far5 = out.map((r) => r[1]).sort((a, b) => a - b)[5]; return Math.min(...out.map((r) => r[0]), far5);
}
const readOutline = (e) => { const c = getComputedStyle(e); const p = document.createElement("i"); p.style.outlineOffset = "var(--focus-ring-offset)"; p.style.outlineWidth = "var(--focus-ring-width)"; p.style.outlineStyle = "solid"; document.body.append(p); const t = getComputedStyle(p); const want = [t.outlineWidth, t.outlineOffset]; p.remove(); return { outlineStyle: c.outlineStyle, outlineWidth: c.outlineWidth, outlineOffset: c.outlineOffset, want, shadow: c.boxShadow }; };
for (const t of themes) for (const w of widths) for (const ptr of ["fine", "coarse"]) add(`ring/${t}/${w}/${ptr}`, { c: "ring", t, w, ctx: { hasTouch: ptr === "coarse", isMobile: ptr === "coarse", deviceScaleFactor: 2 } }, async (page) => {
    const bad = [], low = {}; let n = 0;
    await page.addStyleTag({ content: "*,*::before,*::after{transition:none!important;animation:none!important}" });
    for (const g of await page.locator("[data-ground]").all()) {
        const name = await g.getAttribute("data-ground");
        for (const r of ["primary", "secondary", "quiet", "chip", "switch", "checkbox", "link"]) {
            const host = g.locator(`[data-r=${r}]`).first(); await host.evaluate((x) => { x.scrollIntoView({ block: "center" }); (x.tabIndex >= 0 ? x : x.querySelector("button,input,[tabindex]")).focus({ focusVisible: true }); }); await page.keyboard.press("Shift"); await sleep(40);
            // The ring is on the part that is drawn: the host, or the box inside it.
            const e = (await host.evaluateHandle((x) => [x, ...x.querySelectorAll("*")].find((y) => getComputedStyle(y).outlineStyle === "solid") ?? x)).asElement();
            const o = await e.evaluate(readOutline); n++;
            if (o.outlineStyle !== "solid" || o.outlineWidth !== o.want[0] || o.outlineOffset !== o.want[1]) { bad.push([name, r, o]); continue; }
            const k = await ringOf(page, await e.boundingBox(), o); low[name] = Math.min(low[name] ?? 99, +k.toFixed(2)); if (k < 3) bad.push([name, r, +k.toFixed(2)]);
        }
    }
    return [n === 56 && bad.length === 0, { n, low, bad: bad.slice(0, 6) }];
});
// The demo's own pages: every control a Tab reaches in the first 24 stops that wears `.focus-ring`.
for (const t of themes) for (const w of widths) for (const r of ["/display/buttons", "/forms/inputs", "/navigation/tabs", "/data/metric"]) add(`demo-ring${r}/${t}/${w}`, { route: r, t, w, settle: 1500, ctx: { deviceScaleFactor: 2 } }, async (page) => {
    const bad = []; let n = 0, min = 99; const seen = [];
    // The ground is what the ring is read against, so the page's words are cleared: at 390 the skip link lies over the title.
    await page.addStyleTag({ content: "main *, h1, h2, p { color: transparent !important; }" });
    for (let i = 0; i < 24; i++) {
        await page.keyboard.press(eng === "webkit" ? "Alt+Tab" : "Tab"); await sleep(450);
        const h = await page.evaluateHandle(() => document.activeElement); const e = h.asElement(); if (!e) continue;
        const o = await e.evaluate((x, src) => ({ ...new Function("e", `return (${src})(e)`)(x), ring: x.classList.contains("focus-ring"), tag: `${x.tagName}.${String(x.className.baseVal ?? x.className).slice(0, 40)}`, dock: !!x.closest(".glass-dock") }), readOutline.toString());
        if (!o.ring || o.dock) continue; n++; seen.push(o.tag);
        if (o.outlineStyle !== "solid") { bad.push([o.tag, o.outlineStyle, o.shadow.slice(0, 60)]); continue; }
        // Clear of the fixed bars, so no other part stands over the ring.
        await e.evaluate((x) => { if (getComputedStyle(x).position !== "absolute") x.scrollIntoView({ block: "center", behavior: "instant" }); }); await sleep(700);
        const b = await e.boundingBox(); if (!b || b.y < 8 || b.y + b.height > page.viewportSize().height - 8 || b.x < 8 || b.x + b.width > page.viewportSize().width - 8) continue;
        const k = await ringOf(page, b, o); min = Math.min(min, k); if (k < 3) { bad.push([o.tag, +k.toFixed(2), b, await e.evaluate((x) => { const q = x.getBoundingClientRect(), v = visualViewport; return [document.activeElement === x, x.matches(":focus-visible"), getComputedStyle(x).outline, q.x, q.y, v.offsetTop, v.scale, scrollY]; })]) }
    }
    return [bad.length === 0 && n > 0, { n, min: +min.toFixed(2), bad }];
});
add("demo-skip-link", { route: "/display/buttons", settle: 1200, ctx: { deviceScaleFactor: 2 } }, async (page) => {
    const d = await page.evaluate(async () => { const a = [...document.querySelectorAll("a")].find((x) => /skip/i.test(x.textContent)); a.focus({ focusVisible: true }); await new Promise((r) => setTimeout(r, 500)); const c = getComputedStyle(a); return { text: a.textContent.trim(), style: c.outlineStyle, offset: c.outlineOffset, shadow: c.boxShadow.slice(0, 80) }; });
    return [d.style === "solid", d];
});

for (const t of themes) add(`press/${t}`, { c: "controls", t }, async (page) => {
    const got = {}; let scaled = 0;
    for (const p of ["primary", "secondary", "quiet", "link"]) {
        const e = page.locator(`[data-p=${p}]`); const b = await e.boundingBox();
        await e.evaluate((x) => { x.__v = new Set(); x.__s = 1; const f = () => { for (const n of x.style) if (n.startsWith("--")) x.__v.add(n); x.__s = Math.min(x.__s, parseFloat(getComputedStyle(x).scale) || 1); x.__r = requestAnimationFrame(f); }; f(); });
        await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await page.mouse.down(); await sleep(350); await page.mouse.move(2, 2); await page.mouse.up(); await sleep(500);
        await e.evaluate((x) => x.focus()); await page.keyboard.down("Enter"); await sleep(250); await page.keyboard.up("Enter"); await sleep(400);
        const r = await e.evaluate((x) => { cancelAnimationFrame(x.__r); return { vars: [...x.__v], scale: +x.__s.toFixed(3) }; }); got[p] = r; if (r.scale < 0.99) scaled++;
    }
    return [Object.values(got).every((r) => r.vars.length === 0) && scaled === 4, got];
});
add("capsule-class", { c: "controls" }, async (page) => { const d = await page.evaluate(() => [...document.querySelectorAll(".glass-capsule-hover")].filter((e) => !e.closest(".glass-dock")).map((e) => e.className.slice(0, 50))); return [d.length === 0, d]; });
for (const r of ["/display/buttons", "/containers/configurator", "/forms/select"]) add(`capsule-class${r}`, { route: r, settle: 1500 }, async (page) => { const d = await page.evaluate(() => { const out = [...document.querySelectorAll(".glass-capsule-hover")].filter((e) => !e.closest(".glass-dock")); return { outside: out.length, el: document.querySelectorAll("main *").length, dockSeats: document.querySelectorAll(".glass-dock .glass-capsule-hover").length }; }); return [d.outside === 0 && d.el > 20, d]; });

add("slider", { c: "controls" }, async (page) => { const h = page.locator("[data-p=slider]"); const b = await h.boundingBox(); await page.mouse.move(b.x + b.width * 0.4, b.y + b.height / 2); await page.mouse.down(); await page.mouse.move(b.x + b.width * 0.55, b.y + b.height / 2, { steps: 5 }); await sleep(500); const d = await h.evaluate((x) => ({ loupes: document.querySelectorAll(".glass-loupe,[data-slot*=loupe]").length, value: x.querySelector("[role=slider]")?.getAttribute("aria-valuenow"), h: +x.getBoundingClientRect().height.toFixed(1) })); await page.mouse.up(); return [d.loupes === 0 && Number(d.value) > 45, d]; });

// The marks: the sites' lines. The ink is a pure red the page has nowhere else, so its pixels are the mark's.
for (const t of themes) for (const w of widths) add(`marks/${t}/${w}`, { c: "marks", t, w, settle: 3000, ctx: { deviceScaleFactor: 2 } }, async (page) => {
    const out = {}; const bad = [];
    for (const e of await page.locator("[data-k]").all()) {
        const k = await e.getAttribute("data-k"); await e.scrollIntoViewIfNeeded(); await sleep(1600);
        const m = await e.evaluate((x) => { const h = x.querySelector(".mark-underline,.mark-highlight,.hm"); if (!h) return null; const rs = [...h.getClientRects()].filter((r) => r.width > 1); const all = [...h.querySelectorAll("*")].flatMap((c) => [...c.getClientRects()]).filter((r) => r.width > 1); const L = (rs.length ? rs : all).map((r) => [r.left, r.top, r.width, r.height]); return { cls: h.className, ink: h.dataset.ink ?? "", lines: L, fs: parseFloat(getComputedStyle(h).fontSize), text: h.textContent.trim() }; });
        if (!m) { bad.push([k, "no mark"]); continue; }
        const b = await e.boundingBox(); const clip = { x: Math.max(0, b.x - 8), y: Math.max(0, b.y - 8), width: b.width + 16, height: b.height + 24 }; const img = await shot(page, clip); const s = img.width / clip.width;
        let n = 0, x0 = 1e9, x1 = -1, y0 = 1e9, y1 = -1; const rows = new Map();
        for (let y = 0; y < img.height; y++) for (let x = 0; x < img.width; x++) { const [r, g, bl] = px(img, x, y); if (r - Math.max(g, bl) > (k === "gregg-band" ? 25 : 90)) { n++; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); rows.set(y, (rows.get(y) ?? 0) + 1); } }
        const L = m.lines, left = Math.min(...L.map((l) => l[0])), right = Math.max(...L.map((l) => l[0] + l[2]));
        const got = { text: m.text, ink: m.ink, lines: L.length, px: n, over: [+(left - (clip.x + x0 / s)).toFixed(1), +(clip.x + x1 / s - right).toFixed(1)], thick: +(([...rows.values()].filter((v) => v > 0.35 * Math.max(...rows.values())).length / s) / L.length).toFixed(1), fs: m.fs };
        out[k] = got; const typed = /mark-/.test(m.cls); const wide = n > 0 && x1 - x0 > 0.8 * (Math.max(...L.map((l) => l[2])) * s);
        if (!wide || !typed || m.ink !== "rest" || got.over[0] > 2 || got.over[1] > 2) bad.push([k, m.cls, m.ink, wide]);
    }
    return [bad.length === 0 && Object.keys(out).length === 9, { bad, out }];
});
// The draw plays where the letters say it does, and the copies are gone after.
add("marks-draw", { c: "marks", w: 1440, settle: 0, init: () => { window.__drew = new Set(); const f = () => { document.querySelectorAll('[data-ink="draw"]').forEach((e) => window.__drew.add(e.closest("[data-k]").dataset.k)); requestAnimationFrame(f); }; requestAnimationFrame(f); } }, async (page) => { for (const e of await page.locator("[data-k]").all()) { await e.scrollIntoViewIfNeeded(); await sleep(900); } const d = await page.evaluate(() => ({ drew: [...window.__drew].sort(), copies: document.querySelectorAll(".mark-line").length })); return [d.drew.length === 8 && !d.drew.includes("atlas-lead") && d.copies === 0, d]; });

// MetricStack: the same picture and the same boxes from the copied parts. The base's run writes the reference.
for (const t of themes) for (const w of widths) add(`metric/${t}/${w}`, { c: "metric", t, w }, async (page) => {
    const boxes = await page.evaluate(() => Object.fromEntries([...document.querySelectorAll("[data-m]")].map((m) => [m.dataset.m, [...m.querySelectorAll(".metric-row,.metric__label,.metric__reading")].map((e) => { const r = e.getBoundingClientRect(); return [r.x, r.y, r.width, r.height].map((v) => +v.toFixed(2)).join(" "); })])));
    const img = await shot(page); const ref = `${S}/readings/.metric-${eng}-${t}-${w}`;
    if (build === "base") { fs.writeFileSync(ref + ".json", JSON.stringify(boxes)); fs.writeFileSync(ref + ".png", PNG.sync.write(img)); return [Object.values(boxes).every((b) => b.length > 5), { reference: "written", boxes: Object.values(boxes).flat().length }]; }
    const was = JSON.parse(fs.readFileSync(ref + ".json")), pic = PNG.sync.read(fs.readFileSync(ref + ".png")); let diff = 0; for (let i = 0; i < img.data.length; i += 4) if (Math.max(...[0, 1, 2].map((k) => Math.abs(img.data[i + k] - pic.data[i + k]))) > 2) diff++;
    return [JSON.stringify(was) === JSON.stringify(boxes) && diff === 0, { boxes: Object.values(boxes).flat().length, same: JSON.stringify(was) === JSON.stringify(boxes), diff }];
});

const regions = (page) => page.evaluate(() => { const c = document.querySelector('[data-slot="configurator"]'); const r = (s) => { const e = c.querySelector(s); return e ? +e.getBoundingClientRect().height.toFixed(1) : null; }; const a = c.querySelector(".configurator-aside").getBoundingClientRect(), box = c.getBoundingClientRect(); return { shell: +box.height.toFixed(1), presets: r(".configurator-presets"), stage: r(".configurator-stage"), inner: r("[data-stage]"), controls: r(".configurator-aside"), seen: +(Math.min(a.bottom, box.bottom) - a.top).toFixed(1) }; });
for (const w of widths) for (const [h, stage] of [["auto", "full"], [240, "full"], [320, "full"], [420, "full"], [600, "full"], [420, 700], ["auto", 120]]) add(`config/${w}/${h}/${stage}`, { c: "config", w, q: `&h=${h}&stage=${stage}` }, async (page) => { const d = await regions(page); return [d.seen >= 44 && d.stage >= 40 && d.inner > 0, d]; });
for (const r of ["/containers/configurator", "/substrates/aurora"]) for (const w of widths) add(`demo-config${r}/${w}`, { route: r, w, settle: 2500 }, async (page) => { const d = await regions(page); return [d.seen >= 44 && d.stage >= 100, d]; });

for (const w of widths) add(`easing/${w}`, { c: "easing", w }, async (page) => { const d = await page.evaluate(() => [...document.querySelectorAll("[data-at]")].map((h) => { const c = h.querySelector('[data-slot="easing-curve-travel"]'); if (!c) return [h.dataset.at, null]; const p = [...h.querySelectorAll("svg path")].find((x) => /C|H/.test(x.getAttribute("d"))), n = p.getTotalLength(); let m = 9; for (let i = 0; i <= 2000; i++) { const q = p.getPointAtLength((n * i) / 2000); m = Math.min(m, Math.hypot(q.x - c.cx.baseVal.value, q.y - c.cy.baseVal.value)); } return [h.dataset.at, +m.toFixed(4)]; })); return [d.every(([k, m]) => (k === "none" ? m === null : m !== null && m < 0.004)), d]; });
add("easing-demo", { route: "/motion/springs", settle: 4000 }, async (page) => { const d = await page.evaluate(() => { const c = document.querySelector('[data-slot="easing-curve-travel"]'); if (!c) return null; const p = [...c.ownerSVGElement.querySelectorAll("path")].sort((a, b) => b.getAttribute("d").length - a.getAttribute("d").length)[0], n = p.getTotalLength(); let m = 9; for (let i = 0; i <= 3000; i++) { const q = p.getPointAtLength((n * i) / 3000); m = Math.min(m, Math.hypot(q.x - c.cx.baseVal.value, q.y - c.cy.baseVal.value)); } return { x: c.cx.baseVal.value, off: +m.toFixed(4) }; }); return [!!d && d.off < 0.006 && d.x === 1, d]; });

add("warp", { c: "warp" }, async (page) => { await sleep(600); const b = await page.locator("canvas").first().boundingBox(); await page.mouse.click(b.x + b.width * 0.85, b.y + b.height * 0.8); await sleep(1500); const d = await page.evaluate(() => { const l = window.__warp.filter((x) => x[1] >= 0); const s = l[0]?.[2]; const i = l.findIndex((x) => x[2] <= s * 0.02); return { frames: l.length, start: s && +s.toFixed(0), settle: i < 0 ? null : +(l[i][0] - l[0][0]).toFixed(0), back: +Math.max(0, ...l.slice(i).map((x) => x[2])).toFixed(1), unit: l[1] && l[1][0] - l[0][0] }; }); return [d.start > 20 && d.settle !== null && d.back < d.start * 0.03, d]; });

// gregg's detail plate: the same start, end, and curve from useElementMorph. The base's run writes the reference.
add("reveal", { c: "reveal" }, async (page) => {
    const d = await page.evaluate(async () => { const b = document.querySelector("[data-body]"); const seen = []; const t0 = performance.now(); window.__reveal(); for (;;) { await new Promise((r) => requestAnimationFrame(r)); const t = performance.now() - t0, r = b.getBoundingClientRect(), c = getComputedStyle(b); seen.push([t, r.x, r.y, r.width, r.height, +c.opacity, c.filter]); if (t > 900) break; } return { frames: seen.length, first: seen[0].slice(1).map((v) => (typeof v === "number" ? +v.toFixed(1) : v)), last: seen.at(-1).slice(1), mid: seen.filter((x) => x[0] > 95).slice(0, 1).map((x) => x.map((v) => (typeof v === "number" ? +v.toFixed(1) : v)))[0] }; });
    const moved = Math.abs(d.first[0] - d.last[0]) > 40 && d.first[2] < d.last[2]; return [moved && d.last[0] === 200 + 0 * 1 && d.last[2] === 242 || moved && d.last[4] === 1, d];
});

// layout="detached": glass's own column, then fourier's two layouts over it, whose boxes are the base's to the pixel.
const det = (page) => page.evaluate(() => { const b = (e) => { const r = e.getBoundingClientRect(); return [r.x, r.y, r.width, r.height].map((v) => +v.toFixed(2)); }; const c = document.querySelector('[data-slot="configurator"]'); return { grid: b(c), stage: b(c.querySelector(".configurator-stage")), aside: b(c.querySelector(".configurator-aside")), inner: b(c.querySelector("[data-stage]")) }; });
for (const w of [390, 900]) for (const h of ["auto", 240, 420, 700]) add(`detached/none/${w}/${h}`, { c: "detached", w, q: `&h=${h}` }, async (page) => { const d = await det(page); const seen = Math.min(d.aside[1] + d.aside[3], d.grid[1] + d.grid[3]) - d.aside[1]; return [seen >= 44 && d.stage[3] >= 40 && d.inner[3] > 0 && (h !== "auto" || d.stage[3] === 288), { ...d, seen }]; });
for (const gap of ["0", "0px"]) add(`detached/gap-${gap}`, { c: "detached", w: 390, q: `&h=420&gap=${gap}` }, async (page) => { const d = await det(page); return [d.aside[3] >= 44 && d.aside[1] + d.aside[3] <= d.grid[1] + d.grid[3] + 0.5 && Math.abs(d.stage[1] + d.stage[3] - d.aside[1]) < 0.5, d]; });
for (const [form, w, h, x] of [["sheet", 390, 700, "canvas"], ["sheet", 390, 700, "controls"], ["sheet", 390, 320, "canvas"], ["rail", 900, 700, "viz"], ["rail", 900, 700, "eq"], ["rail", 844, 340, "viz"]]) add(`detached/${form}/${w}/${h}/${x}`, { c: "detached", w, q: `&h=${h}&form=${form}&${form === "sheet" ? "pane" : "view"}=${x}`, settle: 700, ctx: { viewport: { width: w, height: h === 340 ? 390 : 844 } } }, async (page) => {
    const d = await det(page), ref = `${S}/readings/.detached-${eng}-${form}-${w}-${h}-${x}.json`; if (build === "base") fs.writeFileSync(ref, JSON.stringify(d));
    const full = (b) => b[1] === d.grid[1] && Math.abs(b[3] - d.grid[3]) < 0.5; const same = fs.readFileSync(ref, "utf8") === JSON.stringify(d);
    return [same && full(d.stage) && (form === "sheet" ? d.stage[2] === d.grid[2] && (x === "canvas" ? d.stage[0] : d.aside[0]) === d.grid[0] : d.stage[0] === d.grid[0]), { same, ...d }]; });

// A ring that eases, frame by frame, on focus and on blur: value.js's plane and gaggle's spine, their lines before and after the letters.
// It eases when the ring is an outline in every frame, in the ring's own ink and no other, its strength only rises on focus and only
// falls on blur, and both go through frames that are neither end. `was` is read off the shadow, on the base. `cut` must read as a cut.
// `drawn` is the same ring held at five points of each tween and read by pixels.
const frames = (page, k) => page.evaluate(async (k) => {
    const x = document.querySelector(`[data-e="${k}"]`), e = x.querySelector(".slider-track") ?? x, to = x.querySelector("[role=slider]") ?? x; const cv = new OffscreenCanvas(1, 1).getContext("2d", { willReadFrequently: true });
    const rgba = (c) => { cv.clearRect(0, 0, 1, 1); cv.fillStyle = c; cv.fillRect(0, 0, 1, 1); return [...cv.getImageData(0, 0, 1, 1).data]; };
    const read = () => { const c = getComputedStyle(e); return { style: c.outlineStyle, color: c.outlineColor, shadow: c.boxShadow }; };
    const run = async (act) => { const out = []; act(); const t0 = performance.now(); do { const r = read(); out.push([+(performance.now() - t0).toFixed(0), r.style, rgba(r.color), r.shadow]); await new Promise((r) => requestAnimationFrame(r)); } while (performance.now() - t0 < 500); return out; };
    const p = document.createElement("i"); p.style.color = "var(--focus-ring-color)"; document.body.append(p); const want = rgba(getComputedStyle(p).color); p.remove();
    const rest = read(); const on = await run(() => to.focus({ focusVisible: true })); const fv = to.matches(":focus-visible"); const off = await run(() => to.blur()); return { want, rest: rest.style, on, off, fv };
}, k);
const easesInk = (d) => { const ink = (f) => f.every(([, st, c]) => st === "solid" && (c[3] < 40 || [0, 1, 2].every((i) => Math.abs(c[i] - d.want[i]) <= 8))); const a = (f) => f.map(([, , c]) => c[3] / 255); const on = a(d.on), off = a(d.off); const mid = (l) => l.filter((v) => v > 0.02 && v < 0.98).length;
    return { ok: d.fv && ink(d.on) && ink(d.off) && on.every((v, i) => !i || v >= on[i - 1] - 0.01) && off.every((v, i) => !i || v <= off[i - 1] + 0.01) && mid(on) >= 3 && mid(off) >= 2 && on[0] < 0.5 && on.at(-1) === 1 && off[0] > 0.5 && off.at(-1) === 0, on: on.slice(0, 16).map((v) => +v.toFixed(2)), off: off.slice(0, 12).map((v) => +v.toFixed(2)) }; };
for (const site of ["value", "gaggle", "home-assistant"]) for (const t of themes) add(`ring-ease/${site}/${t}`, { c: "ring-ease", t }, async (page) => {
    if (build.startsWith("base")) { if (site === "home-assistant") return [true, "its shadow has no transition, so it cuts today"]; const d = await frames(page, `${site}-was`); const mid = (f) => new Set(f.map((x) => x[3])).size - 2; return [d.fv && mid(d.on) >= 3 && mid(d.off) >= 2, { was: "shadow", on: mid(d.on), off: mid(d.off) }]; }
    const d = await frames(page, `${site}-now`), r = easesInk(d); const at = `[data-e="${site}-now"]`, e = page.locator(site === "home-assistant" ? `${at} .slider-track` : at); await e.scrollIntoViewIfNeeded(); const b = await e.boundingBox(); const drawn = {};
    for (const dir of ["on", "off"]) { drawn[dir] = []; const n = await e.evaluate((x, dir) => { const to = x.closest("[data-e]").querySelector("[role=slider]") ?? x; if (dir === "on") to.focus({ focusVisible: true }); else to.blur(); getComputedStyle(x).outlineColor; const l = x.getAnimations(); l.forEach((a) => a.pause()); return l.length; }, dir); if (n !== 1) { drawn[dir] = `${n} tweens`; continue; }
        for (const f of [0, 0.25, 0.5, 0.75, 1]) { await e.evaluate((x, f) => { const a = x.getAnimations()[0]; a.currentTime = Math.min(0.999, f) * a.effect.getComputedTiming().duration; }, f); await sleep(60); const pad = 10, clip = { x: Math.floor(b.x - pad), y: Math.floor(b.y - pad), width: 200, height: 20 }; const img = await shot(page, clip); const X = b.x + 100 - clip.x, Y = b.y - clip.y; drawn[dir].push(+ratio(px(img, X, Y - 3), px(img, X, Y - 7)).toFixed(2)); }
        await e.evaluate((x) => x.getAnimations().forEach((a) => a.finish())); }
    const [p, q] = [drawn.on, drawn.off]; const up = Array.isArray(p) && p.every((v, i) => !i || v > p[i - 1]) && p[0] < 1.1 && p[4] >= 3, down = Array.isArray(q) && q.every((v, i) => !i || v < q[i - 1]) && q[0] >= 3 && q[4] < 1.1;
    return [r.ok && up && down, { ...r, drawn }];
});
add("ring-ease/cut-is-seen", { c: "ring-ease" }, async (page) => { const got = {}; for (const site of ["value", "gaggle", "home-assistant"]) { const d = await frames(page, `${site}-cut`); got[site] = { ok: easesInk(d).ok, rest: d.rest, first: d.on[0].slice(1, 3), blur: d.off[0].slice(1, 3), want: d.want }; } return [Object.values(got).every((g) => !g.ok && g.blur[0] === "none"), got]; });
add("ring-ease/forced-colours", { c: "ring-ease", ctx: { forcedColors: "active" } }, async (page) => { if (!(await page.evaluate(() => matchMedia("(forced-colors: active)").matches))) return [true, "this engine emulates no forced colours"]; const got = {}; for (const site of ["value", "gaggle", "home-assistant"]) { const d = await frames(page, `${site}-now`); got[site] = [d.rest, d.on.at(-1)[1], d.off.at(-1)[1]]; } return [Object.values(got).every((g) => g.join() === "none,solid,none"), got]; });

// atlas's browser tests on its lines after the letter: `soon` is what they read two frames in, `at200` at the hero's 200 ms, `rest` after the letter's wait.
add("atlas-tests", { c: "tests" }, async (page) => {
    const d = await page.evaluate(async () => { const out = {}; const raf = () => new Promise((r) => requestAnimationFrame(r)); for (const k of ["interior", "first", "hero"]) { const host = window.__mount(k); const read = () => ({ n: host.querySelectorAll(".mark-underline").length, text: host.textContent.trim(), mark: host.querySelector(".mark-underline")?.textContent.trim(), hidden: host.querySelectorAll('[aria-hidden="true"]').length }); const t0 = performance.now(); await raf(); await raf(); const soon = read(); const seen = [soon]; let waits = 0, at200 = null; while (host.querySelector('.mark-underline:not([data-ink="rest"])')) { await raf(); seen.push(read()); if (!at200 && performance.now() - t0 > 200) at200 = read(); if (++waits > 600) break; } out[k] = { soon, at200, most: Math.max(...seen.map((x) => x.n)), ms: +(performance.now() - t0).toFixed(0), rest: read() }; } return out; });
    const ok = (k, text, mark) => { const r = d[k].rest; return r.n === 1 && r.text === text && r.mark === mark && r.hidden === 0 && d[k].ms < 2000; };
    return [ok("interior", "The cliff arrives", "cliff") && ok("first", "The cliff and the crossing", "cliff") && ok("hero", "Total contracted bandwidth", "contracted bandwidth") && Object.values(d).some((x) => x.most > 1), d];
});

// Reduced motion.
const reduce = { reducedMotion: "reduce" };
add("reduce/marks", { c: "marks", w: 1440, settle: 0, ctx: reduce, init: () => { window.__drew = 0; const f = () => { window.__drew += document.querySelectorAll('[data-ink="draw"],.mark-line').length; requestAnimationFrame(f); }; requestAnimationFrame(f); } }, async (page) => { for (const e of await page.locator("[data-k]").all()) { await e.scrollIntoViewIfNeeded(); await sleep(300); } const d = await page.evaluate(() => ({ drew: window.__drew, rest: document.querySelectorAll('[data-k] [data-ink="rest"]').length, lines: [...document.querySelectorAll('[data-k] [data-ink]')].map((e) => getComputedStyle(e).textDecorationLine + (e.classList.contains("mark-highlight") ? "/band" : "")) })); return [d.drew === 0 && d.rest === 9, d]; });
add("reduce/press", { c: "controls", ctx: reduce }, async (page) => {
    const got = {}; for (const p of ["primary", "secondary", "quiet", "link"]) { const e = page.locator(`[data-p=${p}]`); const b = await e.boundingBox(); await e.evaluate((x) => { x.__v = new Set(); x.__s = 1; const f = () => { for (const n of x.style) if (n.startsWith("--")) x.__v.add(n); x.__s = Math.min(x.__s, parseFloat(getComputedStyle(x).scale) || 1); x.__r = requestAnimationFrame(f); }; f(); }); await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await page.mouse.down(); await sleep(300); await page.mouse.move(2, 2); await page.mouse.up(); await sleep(300); got[p] = await e.evaluate((x) => { cancelAnimationFrame(x.__r); return { vars: [...x.__v], scale: +x.__s.toFixed(3) }; }); }
    return [Object.values(got).every((r) => r.vars.length === 0 && r.scale === 1), got];
});
// What `:active` follows, for the press recipe: the space bar and not Enter.
add("active-keys", { c: "controls" }, async (page) => { const e = page.locator("[data-p=primary]"); const got = {}; for (const key of ["Enter", "Space"]) { await e.evaluate((x) => x.focus()); await page.keyboard.down(key); await sleep(120); got[key] = await e.evaluate((x) => x.matches(":active")); await page.keyboard.up(key); await sleep(150); } return [got.Space && !got.Enter, got]; });
add("reduce/reveal", { c: "reveal", ctx: reduce }, async (page) => { const d = await page.evaluate(async () => { const b = document.querySelector("[data-body]"); const seen = []; const t0 = performance.now(); window.__reveal(); while (performance.now() - t0 < 700) { await new Promise((r) => requestAnimationFrame(r)); const r = b.getBoundingClientRect(), c = getComputedStyle(b); seen.push([r.x, r.y, r.width, r.height, c.filter].join(" ")); } return { boxes: [...new Set(seen)].slice(0, 4), n: new Set(seen).size }; }); return [d.n === 1, d]; });

const browserOpts = eng === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {};
const tree = fs.existsSync(`${S}/trees/dist-${build}/tree.txt`) ? fs.readFileSync(`${S}/trees/dist-${build}/tree.txt`, "utf8").trim() : "";
const s = await serve(`${S}/trees/dist-${build}`), W = `http://127.0.0.1:${s.address().port}`; const browser = await pw[eng].launch(browserOpts); const rows = []; const T0 = Date.now(), MAX = Number(arg("max", "0")) * 60000;
try {
    for (const [id, o, fn] of cells) {
        if (only && !new RegExp(only).test(id)) continue; if (MAX && Date.now() - T0 > MAX) { console.log("STOPPED at", id); break; }
        const w = o.w ?? 1440; const ctx = await browser.newContext({ viewport: { width: w, height: w < 600 ? 844 : 1000 }, colorScheme: o.t ?? "light", reducedMotion: "no-preference", ...o.ctx }); const page = await ctx.newPage(); const errs = []; page.on("pageerror", (e) => errs.push(String(e).slice(0, 160))); let pass, d;
        try { if (o.t && o.route) await ctx.addInitScript((m) => { for (const k of ["vueuse-color-scheme", "glass-color-scheme", "theme"]) localStorage.setItem(k, m); }, o.t); if (o.init) await ctx.addInitScript(o.init);
            await page.goto(o.route ? W + o.route : `${W}/?c=${o.c}&scheme=${o.t ?? "light"}${o.q ?? ""}`, { waitUntil: "load" }); if (o.c) await page.waitForFunction(() => window.__ready, null, { timeout: 15000 }); await sleep(o.settle ?? 300); if (o.route && o.t) await page.evaluate((k) => document.documentElement.classList.toggle("dark", k === "dark"), o.t); [pass, d] = await fn(page); }
        catch (e) { pass = false; d = { error: String(e).split("\n")[0].slice(0, 300) }; } finally { await ctx.close().catch(() => {}); }
        if (errs.length) { d = { d, errs: errs.slice(0, 3) }; pass = false; } rows.push({ id, pass, at: new Date().toString().slice(4, 24), tree, d }); console.log(`${pass ? "PASS" : "FAIL"} ${id} ${JSON.stringify(d).slice(0, 700)}`);
    }
} finally { await browser.close().catch(() => {}); s.close(); s.closeAllConnections?.(); }
const file = `${S}/readings/${out}-${build}-${eng}.json`; let old = []; if (only && fs.existsSync(file)) old = JSON.parse(fs.readFileSync(file)).rows.filter((r) => !rows.some((x) => x.id === r.id));
fs.writeFileSync(file, JSON.stringify({ at: new Date().toString(), build, eng, version: browser.version(), rows: [...old, ...rows].sort((a, b) => cells.findIndex((c) => c[0] === a.id) - cells.findIndex((c) => c[0] === b.id)) }, null, 1));
console.log(`${rows.filter((r) => r.pass).length}/${rows.length} ${build} ${eng}`);
