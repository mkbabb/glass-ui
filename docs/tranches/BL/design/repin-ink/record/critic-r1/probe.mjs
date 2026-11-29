// probe.mjs <dist-dir> <chromium|webkit> <label> <part> : the round-1 critic's witness.
// part: ink | motion | tooltip | all. Serves <dist-dir> on 127.0.0.1 (closed in finally),
// one browser per run, one context per cell (closed in finally). One JSON line a cell.
import { createRequire } from "node:module";
import http from "node:http";
import { readFile } from "node:fs/promises";
import { join, extname } from "node:path";
const req = createRequire("/Users/mkbabb/Programming/glass-ui/");
const pw = req("@playwright/test");
const [DIST, ENGINE = "chromium", LABEL = "?", PART = "all"] = process.argv.slice(2);
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".png": "image/png", ".json": "application/json" };
const server = http.createServer(async (rq, rs) => {
    const p = decodeURIComponent(new URL(rq.url, "http://x").pathname);
    let file = join(DIST, p === "/" ? "index.html" : p);
    let body;
    try { body = await readFile(file); } catch { file = join(DIST, "index.html"); body = await readFile(file); }
    rs.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" });
    rs.end(body);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const BASE = `http://127.0.0.1:${server.address().port}`;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const lin = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return +((x + 0.05) / (y + 0.05)).toFixed(2); };
const out = (o) => console.log(JSON.stringify({ label: LABEL, engine: ENGINE, ...o }));

async function open(browser, opts, q) {
    const ctx = await browser.newContext({ deviceScaleFactor: 2, ...opts });
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e).slice(0, 120)));
    await page.goto(`${BASE}/?${new URLSearchParams({ crit: "1", ...q })}`, { waitUntil: "load" });
    await page.waitForFunction(() => window.__critReady === true, null, { timeout: 30_000 });
    await wait(300);
    return { ctx, page, errors };
}

// The painted ground of a row: the median of its pixels with every text in it transparent.
async function ground(page, row) {
    await row.evaluate((el) => {
        el.style.setProperty("color", "transparent", "important");
        for (const k of el.querySelectorAll("*")) k.style.setProperty("color", "transparent", "important");
    });
    await wait(60);
    const b64 = (await row.screenshot()).toString("base64");
    const px = await page.evaluate(async (b64) => {
        const img = new Image(); img.src = `data:image/png;base64,${b64}`; await img.decode();
        const c = document.createElement("canvas"); c.width = img.width; c.height = img.height;
        const g = c.getContext("2d"); g.drawImage(img, 0, 0);
        const d = g.getImageData(0, 0, c.width, c.height).data; const o = [];
        for (let y = 2; y < c.height - 2; y += 2) for (let x = 2; x < c.width - 2; x += 3) { const j = (y * c.width + x) * 4; o.push([d[j], d[j + 1], d[j + 2]]); }
        return o;
    }, b64);
    px.sort((a, b) => lum(a) - lum(b));
    return px[Math.floor(px.length / 2)];
}

// An element's ink as painted: its computed colour through its own alpha and the opacity
// of itself and its ancestors up to (not including) `stop`, over the ground.
const inkOf = (el, stop) => {
    const g = document.createElement("canvas").getContext("2d");
    g.fillStyle = "#000"; g.fillStyle = getComputedStyle(el).color; g.fillRect(0, 0, 1, 1);
    const d = g.getImageData(0, 0, 1, 1).data;
    let op = d[3] / 255;
    for (let n = el; n && n !== stop; n = n.parentElement) op *= Number(getComputedStyle(n).opacity);
    return { rgb: [d[0], d[1], d[2]], op };
};
const over = (ink, gr) => ink.rgb.map((v, i) => ink.op * v + (1 - ink.op) * gr[i]);

async function inkCells(browser) {
    const pages = (process.env.INK_PAGES ?? "dark,light,black,white,spec,spec-dark,blue,yellow").split(",");
    for (const cell of ["select", "menu"])
        for (const scheme of ["light", "dark"])
            for (const contrast of (process.env.INK_CONTRAST ?? "no-preference,more").split(","))
                for (const bg of contrast === "more" ? ["black", "white"] : pages) {
                    const { ctx, page, errors } = await open(browser, {
                        viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: ENGINE === "chromium",
                        colorScheme: scheme, contrast,
                    }, { s: cell, scheme, bg });
                    try {
                        await page.locator(cell === "select" ? '[data-testid="trigger"]' : '[data-testid="menu-trigger"]').tap();
                        const plate = page.locator(cell === "select" ? '[data-slot="select-content"]' : '[role="menu"]').last();
                        await plate.waitFor({ state: "visible" });
                        await wait(900);
                        const attrs = await plate.evaluate((el) => {
                            const p = el.closest("[data-plate]") ?? el.querySelector("[data-plate]");
                            return { plate: p?.getAttribute("data-plate") ?? null };
                        });
                        const rowSel = cell === "select" ? '[role="option"]' : '[role="menuitem"], [data-slot="dropdown-menu-label"], .menu__label';
                        const rows = plate.locator(rowSel);
                        const n = await rows.count();
                        const read = [];
                        for (let i = 0; i < n; i++) {
                            const row = rows.nth(i);
                            const inks = await row.evaluate((el, inkSrc) => {
                                const inkOf = eval(inkSrc);
                                const pick = (sel) => { const e = sel === ":self" ? el : el.querySelector(sel); return e ? inkOf(e, el.parentElement) : null; };
                                return {
                                    kind: el.matches(".menu__label, [data-slot=dropdown-menu-label]") ? "label" : "row",
                                    desc: pick(".crit-desc"),
                                    name: pick(el.matches(".menu__label, [data-slot=dropdown-menu-label]") ? ":self" : '[id^="reka-select-item-text"], .crit-name'),
                                    shortcut: pick(".menu__shortcut, [data-slot=dropdown-menu-shortcut]"),
                                    hl: el.hasAttribute("data-highlighted"),
                                };
                            }, `(${inkOf.toString()})`);
                            const gr = await ground(page, row);
                            const r = { kind: inks.kind, hl: inks.hl };
                            for (const k of ["desc", "name", "shortcut"]) if (inks[k]) r[k] = ratio(over(inks[k], gr), gr);
                            read.push(r);
                        }
                        const min = (k, kind) => { const v = read.filter((r) => r[k] != null && (!kind || r.kind === kind)).map((r) => r[k]); return v.length ? Math.min(...v) : null; };
                        out({ part: "ink", cell, scheme, contrast, page: bg, ...attrs, descMin: min("desc"), nameMin: min("name", "row"), labelMin: min("name", "label"), shortcutMin: min("shortcut"), rows: read.length, errors });
                    } catch (e) {
                        out({ part: "ink", cell, scheme, contrast, page: bg, error: String(e).slice(0, 200), errors });
                    } finally {
                        await ctx.close();
                    }
                }
}

// A sampler in the page: each animation frame, read `fn` (a source string returning an
// object of numbers) for `frames` frames; resolves to [{t, ...}].
const SAMPLER = `window.__sample = (src, frames) => new Promise((done) => {
    const fn = eval(src); const s = []; const t0 = performance.now(); let k = 0;
    const tick = () => { s.push({ t: +(performance.now() - t0).toFixed(1), ...fn() }); if (++k >= frames) done(s); else requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
});`;

// A series' summary: how much it changed, over how long, the largest share in one frame.
function series(samples, key) {
    const v = samples.map((s) => s[key]).filter((x) => x != null && !Number.isNaN(x));
    if (v.length < 2) return null;
    const total = v[v.length - 1] - v[0];
    let first = -1, last = -1, maxStep = 0;
    for (let i = 1; i < v.length; i++) {
        const d = v[i] - v[i - 1];
        if (Math.abs(d) > 1e-3) { if (first < 0) first = i - 1; last = i; }
        maxStep = Math.max(maxStep, Math.abs(d));
    }
    const span = Math.max(...v) - Math.min(...v);
    const t = (i) => samples[i]?.t ?? 0;
    return {
        from: +v[0].toFixed(3), to: +v[v.length - 1].toFixed(3), span: +span.toFixed(3),
        ms: first < 0 ? 0 : +(t(last) - t(first)).toFixed(0), frames: first < 0 ? 0 : last - first,
        maxShare: span > 1e-3 ? +(maxStep / span).toFixed(2) : 0,
    };
}

async function motionCells(browser) {
    for (const reducedMotion of ["reduce", "no-preference"])
        for (const scheme of ["light", "dark"]) {
            const base = { viewport: { width: 1280, height: 800 }, colorScheme: scheme, reducedMotion };
            // tw-animate
            {
                const { ctx, page, errors } = await open(browser, base, { s: "anim", scheme });
                try {
                    await page.addScriptTag({ content: SAMPLER });
                    const spinner = await page.locator('[data-testid="spinner"]').evaluate((el) => {
                        const a = el.getAnimations()[0];
                        return a ? { duration: a.effect.getComputedTiming().duration, iterations: a.effect.getComputedTiming().iterations, rotate: getComputedStyle(el).transform } : null;
                    });
                    const read = `() => { const o = {}; for (const id of ["host","zoom","spin","state"]) { const e = document.querySelector('[data-testid="' + id + '"]'); const cs = getComputedStyle(e); const r = e.getBoundingClientRect(); o[id + "_op"] = +cs.opacity; o[id + "_x"] = r.x; o[id + "_w"] = r.width; o[id + "_tf"] = cs.transform === "none" ? 0 : 1; } return o; }`;
                    for (const dir of ["show", "hide"]) {
                        const p = page.evaluate(([src]) => window.__sample(src, 40), [read]);
                        await wait(20);
                        await page.locator('[data-testid="toggle"]').click();
                        const s = await p;
                        const r = {};
                        for (const id of ["host", "zoom", "spin", "state"]) {
                            const xs = s.map((q) => q[id + "_x"]), ws = s.map((q) => q[id + "_w"]);
                            r[id] = { op: series(s, id + "_op"), travel: +Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ws) - Math.min(...ws)).toFixed(1), transformed: s.some((q) => q[id + "_tf"]) };
                        }
                        out({ part: "motion", cell: "anim", dir, scheme, reducedMotion, ...r, spinner, errors });
                        await wait(500);
                    }
                } finally { await ctx.close(); }
            }
            // chevrons
            for (const [id, closeBy] of [["dock-trigger", "Escape"], ["disclosure", "click"], ["select-trigger", "Escape"]]) {
                const { ctx, page, errors } = await open(browser, base, { s: "chev", scheme });
                try {
                    await page.addScriptTag({ content: SAMPLER });
                    const read = `() => { const t = document.querySelector('[data-testid="${id}"]'); const svg = t.querySelector("svg"); const cs = getComputedStyle(svg); const m = (cs.rotate || "none").match(/(-?[0-9.]+)deg/); const f = svg.querySelectorAll("[data-face]"); return { rot: m ? Math.abs(+m[1]) : 0, rest: f[0] ? +getComputedStyle(f[0]).opacity : null, turned: f[1] ? +getComputedStyle(f[1]).opacity : null, faces: f.length }; }`;
                    for (const dir of ["open", "close", "interrupt"]) {
                        const p = page.evaluate(([src]) => window.__sample(src, 36), [read]);
                        await wait(20);
                        if (dir === "open") await page.locator(`[data-testid="${id}"]`).click();
                        else if (dir === "close") { if (closeBy === "Escape") await page.keyboard.press("Escape"); else await page.locator(`[data-testid="${id}"]`).click(); }
                        else { await page.locator(`[data-testid="${id}"]`).click(); await wait(50); if (closeBy === "Escape") await page.keyboard.press("Escape"); else await page.locator(`[data-testid="${id}"]`).click(); }
                        const s = await p;
                        out({ part: "motion", cell: "chev", id, dir, scheme, reducedMotion, faces: s[0]?.faces, rot: series(s, "rot"), rest: series(s, "rest"), turned: series(s, "turned"), errors });
                        await wait(500);
                    }
                } finally { await ctx.close(); }
            }
            // Configurator layer
            {
                const { ctx, page, errors } = await open(browser, base, { s: "config", scheme });
                try {
                    await page.addScriptTag({ content: SAMPLER });
                    const read = `() => { const r = document.querySelector(".configurator-layer-region"); const b = r.firstElementChild; const below = document.querySelector('[data-testid="below"]'); return { h: r.getBoundingClientRect().height, op: +getComputedStyle(b).opacity, below: below.getBoundingClientRect().y }; }`;
                    const trig = page.locator('[data-slot="configurator-layer-trigger"], [data-testid="layer"] button').first();
                    for (const dir of ["open", "close", "open-then-close", "close-then-open"]) {
                        const p = page.evaluate(([src]) => window.__sample(src, 40), [read]);
                        await wait(20);
                        if (dir === "open" || dir === "close") await trig.click();
                        else { await trig.click(); await wait(50); await trig.click(); }
                        const s = await p;
                        // A cut: the row's height or the line below moving its whole way in one frame
                        // while the body is visible.
                        const steps = s.slice(1).map((q, i) => ({ dh: Math.abs(q.h - s[i].h), op: Math.max(q.op, s[i].op) }));
                        const span = Math.max(...s.map((q) => q.h)) - Math.min(...s.map((q) => q.h));
                        const visibleJump = steps.filter((q) => q.dh > 0.5 * span && span > 1 && q.op > 0.05).length;
                        out({ part: "motion", cell: "config", dir, scheme, reducedMotion, h: series(s, "h"), op: series(s, "op"), below: series(s, "below"), visibleJump, endOp: s[s.length - 1].op, errors });
                        await wait(600);
                    }
                } finally { await ctx.close(); }
            }
        }
}

async function tooltipCells(browser) {
    for (const reducedMotion of ["reduce", "no-preference"])
        for (const scheme of ["light", "dark"])
            for (const [how, delay] of [["hover", 700], ["focus", 0]]) {
                const { ctx, page, errors } = await open(browser, { viewport: { width: 1280, height: 800 }, colorScheme: scheme, reducedMotion }, { s: "tooltip", scheme, delay: String(delay) });
                try {
                    await page.addScriptTag({ content: SAMPLER });
                    const read = `() => { const e = document.querySelector('[data-slot="tooltip-content"]'); if (!e) return { op: null }; let op = 1; for (let n = e; n && n !== document.body; n = n.parentElement) op *= +getComputedStyle(n).opacity; return { op, state: e.getAttribute("data-state") === "delayed-open" ? 1 : e.getAttribute("data-state") === "instant-open" ? 2 : 0 }; }`;
                    if (how === "focus") await page.locator('[data-testid="before"]').focus();
                    const p = page.evaluate(([src, n]) => window.__sample(src, n), [read, how === "hover" ? 260 : 40]);
                    await wait(20);
                    if (how === "hover") await page.locator('[data-testid="tip-trigger"]').hover();
                    else await page.keyboard.press("Shift+Tab");
                    const s = await p;
                    const shown = s.filter((q) => q.op != null);
                    out({ part: "tooltip", how, scheme, reducedMotion, state: shown[0]?.state ?? null, firstOp: shown[0] ? +shown[0].op.toFixed(3) : null, secondOp: shown[1] ? +shown[1].op.toFixed(3) : null, op: series(shown, "op"), errors });
                } finally { await ctx.close(); }
            }
}

// The spinner that also carries a state variant, restarted and filmed under each motion
// setting; and a Configurator layer closed from open and reopened 50 ms later.
async function extraCells(browser) {
    for (const reducedMotion of ["reduce", "no-preference"]) {
        const base = { viewport: { width: 1280, height: 800 }, colorScheme: "light", reducedMotion };
        {
            const { ctx, page, errors } = await open(browser, base, { s: "anim", scheme: "light" });
            try {
                await page.addScriptTag({ content: SAMPLER });
                const read = `() => { const e = document.querySelector('[data-testid="spinner"]'); const m = new DOMMatrix(getComputedStyle(e).transform === "none" ? undefined : getComputedStyle(e).transform); return { deg: Math.round(Math.atan2(m.b, m.a) * 180 / Math.PI) }; }`;
                const timing = await page.locator('[data-testid="spinner"]').evaluate((el) => {
                    el.classList.remove("animate-spin"); void el.offsetWidth; el.classList.add("animate-spin");
                    const a = el.getAnimations()[0];
                    return a ? { duration: a.effect.getComputedTiming().duration, iterations: a.effect.getComputedTiming().iterations } : null;
                });
                const s = await page.evaluate(([src]) => window.__sample(src, 20), [read]);
                const degs = [...new Set(s.map((q) => q.deg))];
                out({ part: "extra", cell: "spinner", reducedMotion, timing, angles: degs.slice(0, 12), errors });
            } finally { await ctx.close(); }
        }
        {
            const { ctx, page, errors } = await open(browser, base, { s: "config", scheme: "light" });
            try {
                await page.addScriptTag({ content: SAMPLER });
                const trig = page.locator('[data-testid="layer"] button').first();
                await trig.click();
                await wait(600);
                const read = `() => { const r = document.querySelector(".configurator-layer-region"); return { h: r.getBoundingClientRect().height, op: +getComputedStyle(r.firstElementChild).opacity }; }`;
                const p = page.evaluate(([src]) => window.__sample(src, 30), [read]);
                await wait(20);
                await trig.click(); await wait(50); await trig.click();
                const s = await p;
                const steps = s.slice(1).map((q, i) => ({ dh: Math.abs(q.h - s[i].h), op: Math.max(q.op, s[i].op) }));
                out({ part: "extra", cell: "config-close-then-open", reducedMotion, h: series(s, "h"), op: series(s, "op"), minOp: Math.min(...s.map((q) => q.op)), heightSteps: steps.filter((q) => q.dh > 1).length, endOp: s[s.length - 1].op, errors });
            } finally { await ctx.close(); }
        }
    }
}

// The Configurator layer with overflow's row form (release/11.1.2 writes `minmax(0, 1fr)` and
// `minmax(0, 0fr)`): a MutationObserver rewrites the region's inline rows the moment Vue
// writes them, before the frame's style is computed.
async function minmaxCells(browser) {
    for (const scheme of ["light", "dark"]) {
        const { ctx, page, errors } = await open(browser, { viewport: { width: 1280, height: 800 }, colorScheme: scheme, reducedMotion: "reduce" }, { s: "config", scheme });
        try {
            await page.addScriptTag({ content: SAMPLER });
            const form = await page.evaluate(() => {
                const r = document.querySelector(".configurator-layer-region");
                const fix = () => {
                    const v = r.style.gridTemplateRows;
                    if (v === "1fr") r.style.gridTemplateRows = "minmax(0, 1fr)";
                    else if (v === "0fr") r.style.gridTemplateRows = "minmax(0, 0fr)";
                };
                fix();
                new MutationObserver(fix).observe(r, { attributes: true, attributeFilter: ["style"] });
                return r.style.gridTemplateRows;
            });
            const trig = page.locator('[data-testid="layer"] button').first();
            const read = `() => { const r = document.querySelector(".configurator-layer-region"); const below = document.querySelector('[data-testid="below"]'); return { h: r.getBoundingClientRect().height, op: +getComputedStyle(r.firstElementChild).opacity, below: below.getBoundingClientRect().y }; }`;
            for (const dir of ["open", "close", "open-then-close"]) {
                const p = page.evaluate(([src]) => window.__sample(src, 40), [read]);
                await wait(20);
                if (dir === "open-then-close") { await trig.click(); await wait(50); await trig.click(); } else await trig.click();
                const s = await p;
                const steps = s.slice(1).map((q, i) => ({ dh: Math.abs(q.h - s[i].h), op: Math.max(q.op, s[i].op) }));
                const span = Math.max(...s.map((q) => q.h)) - Math.min(...s.map((q) => q.h));
                const rows = await page.evaluate(() => document.querySelector(".configurator-layer-region").style.gridTemplateRows);
                out({ part: "minmax", scheme, dir, form, rows, h: series(s, "h"), op: series(s, "op"), visibleJump: steps.filter((q) => q.dh > 0.5 * span && span > 1 && q.op > 0.05).length, endOp: s[s.length - 1].op, endH: s[s.length - 1].h, errors });
                await wait(600);
            }
        } finally { await ctx.close(); }
    }
}

const browser = await pw[ENGINE].launch();
try {
    if (PART === "minmax") await minmaxCells(browser);
    if (PART === "extra") await extraCells(browser);
    if (PART === "ink" || PART === "all") await inkCells(browser);
    if (PART === "motion" || PART === "all") await motionCells(browser);
    if (PART === "tooltip" || PART === "all") await tooltipCells(browser);
} finally {
    await browser.close();
    server.close();
}
