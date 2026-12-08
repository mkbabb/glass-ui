// probe.mjs <engine> <out.json> [cells]: the round-4 critic's cells over trees/c4's pages: w-base (v11.2.1),
// w-r3 (round 3's rows) and w-cure (round 4's rows). Served by a route on a fake host; no server runs. One browser
// per run, a context per cell; each page and context closed in finally, the browser closed in finally.
// RM=1 sets Reduce Motion; SCHEME=dark sets the dark scheme (the page's .dark class and the context's scheme).
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const TREE = join(HERE, "../../trees/c4");
const [engine = "chromium", outPath, only = ""] = process.argv.slice(2);
const ONLY = only ? new Set(only.split(",")) : null;
const req = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = req("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const DESK = { viewport: { width: 1440, height: 900 } };
const RM = !!process.env.RM;
const DARK = process.env.SCHEME === "dark";
const SCHEME = DARK ? "&scheme=dark" : "";

async function load(page, label, qs, scheme = SCHEME) {
    await page.goto(`http://${label}.test/w/?${qs}${scheme}`, { timeout: 15000 });
    await page.waitForFunction(() => window.__ready === true || window.__error, null, { timeout: 15000 });
    const err = await page.evaluate(() => window.__error);
    if (err) throw new Error(err);
}

async function withPage(browser, label, fn) {
    const ctx = await browser.newContext({ ...DESK, colorScheme: DARK ? "dark" : "light", reducedMotion: RM ? "reduce" : "no-preference" });
    await ctx.route(`http://${label}.test/**`, (rt) => {
        let p = new URL(rt.request().url()).pathname.replace(/^\/w\/?/, "");
        if (!p || p.endsWith("/")) p += "index.html";
        const f = join(TREE, `w-${label}`, p);
        if (!existsSync(f)) return rt.fulfill({ status: 404, body: "" });
        return rt.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": TYPES[extname(f)] ?? "application/octet-stream" } });
    });
    const page = await ctx.newPage();
    try {
        return await fn(page);
    } catch (e) {
        return { error: String(e).slice(0, 300) };
    } finally {
        await page.close();
        await ctx.close();
    }
}

const FRAMES = `window.__frames = (read, frames) => new Promise((done) => { const out = []; const tick = () => { out.push(read()); if (out.length >= frames) done(out); else requestAnimationFrame(tick); }; requestAnimationFrame(tick); });`;

/* Per leg of a series (index 0 = before the change): the first and last frame it changes on, whether it lands in
   frame 1 (frame 1 already holds the final value), and its largest one-frame step as a share of its whole change. */
const LEGS = `window.__legs = (before, frames, keys, num) => Object.fromEntries(keys.map((k) => {
    const s = [before[k], ...frames.map((f) => f[k])];
    let first = null, last = null;
    for (let i = 1; i < s.length; i++) if (s[i] !== s[i - 1]) { if (first === null) first = i; last = i; }
    const fin = s[s.length - 1];
    const n = s.map((v) => num(k, v));
    const whole = Math.abs(n[n.length - 1] - n[0]);
    let big = 0, at = null;
    for (let i = 1; i < n.length; i++) { const d = Math.abs(n[i] - n[i - 1]); if (d > big) { big = d; at = i; } }
    return [k, { first, last, landsF1: s[0] !== fin && s[1] === fin, steps: new Set(s).size - 1, from: s[0], to: fin, bigShare: whole ? +(big / whole).toFixed(2) : null, bigAt: at }];
}));`;

async function plateCase(browser, label, mount, kind, from, to) {
    return withPage(browser, label, async (page) => {
        await load(page, label, `c=${mount}&kind=${kind}&from=${from}&page=white`);
        await sleep(1600);
        await page.evaluate(FRAMES);
        await page.evaluate(LEGS);
        return page.evaluate(async (to) => {
            const plate = document.querySelector("[data-w-plate]");
            const muted = document.querySelector("[data-w-muted]");
            const scrim = document.querySelector('[data-slot="modal-scrim"]');
            const read = () => {
                const p = getComputedStyle(plate);
                return {
                    level: p.getPropertyValue("--glass-level").trim(),
                    bg: p.backgroundColor,
                    muted: getComputedStyle(muted).color,
                    scrim: scrim ? getComputedStyle(scrim).backgroundColor : null,
                };
            };
            const alpha = (v) => { const m = String(v).match(/[\d.]+/g); if (!m) return 0; return m.length >= 4 ? +m[m.length - 1] : 1; };
            const lum = (v) => { const m = String(v).match(/[\d.]+/g); if (!m) return 0; return m.slice(0, 3).reduce((a, b) => a + +b, 0) + alpha(v); };
            const num = (k, v) => (k === "level" ? +v : k === "scrim" ? alpha(v) : lum(v));
            const before = read();
            window.__m.set(to);
            const frames = await window.__frames(read, 60);
            return { scrimAttr: plate.getAttribute("data-scrim"), transition: getComputedStyle(plate).transitionProperty, legs: window.__legs(before, frames, ["level", "bg", "muted", "scrim"], num), series: [before, ...frames.slice(0, 30)] };
        }, to);
    });
}

/* A narrowing (or widening) typed run over the eight-row palette: per frame each row's opacity and the share of its
   height inside the list's box, and the list's height. `keys` is [[query, ms to wait before typing it], ...]. */
async function typed(browser, label, keys) {
    return withPage(browser, label, async (page) => {
        await load(page, label, "c=yshrink");
        await sleep(600);
        await page.focus("[data-w-cmd] input");
        await page.evaluate(FRAMES);
        return page.evaluate(async (keys) => {
            const input = document.querySelector("[data-w-cmd] input");
            const list = document.querySelector('[data-slot="command-list"]');
            const rows = [...document.querySelectorAll('[data-slot="command-item"]')];
            const name = (e) => e.textContent.trim().split(" ").slice(0, 2).join(" ");
            const read = () => {
                const l = list.getBoundingClientRect();
                const o = { listH: +l.height.toFixed(1) };
                for (const e of rows) {
                    if (!e.isConnected) { o[name(e)] = "gone"; continue; }
                    const s = getComputedStyle(e);
                    if (s.display === "none") { o[name(e)] = "none"; continue; }
                    const r = e.getBoundingClientRect();
                    const inside = Math.max(0, Math.min(r.bottom, l.bottom) - Math.max(r.top, l.top)) / Math.max(1, r.height);
                    o[name(e)] = [+(+s.opacity).toFixed(2), +inside.toFixed(2)];
                }
                return o;
            };
            const type = (q) => { input.value = q; input.dispatchEvent(new Event("input", { bubbles: true })); };
            const before = read();
            const t0 = performance.now();
            const marks = [];
            const all = window.__frames(read, 75);
            for (const [q, wait] of keys) {
                if (wait) await new Promise((r) => setTimeout(r, wait));
                type(q);
                marks.push({ q, at: +(performance.now() - t0).toFixed(0) });
            }
            const frames = await all;
            const seen = (v) => Array.isArray(v) && v[0] > 0.3 && v[1] > 0.5;
            const unseen = (v) => !Array.isArray(v) || v[0] < 0.02 || v[1] < 0.1;
            const cuts = [];
            const clipped = {};
            for (const e of rows) {
                const k = name(e);
                let prev = before[k];
                const base = Array.isArray(before[k]) ? before[k][1] : 1;
                frames.forEach((f, i) => {
                    const cur = f[k];
                    if (seen(prev) && unseen(cur)) cuts.push({ row: k, frame: i + 1, from: prev, to: cur });
                    if (Array.isArray(cur) && cur[0] > 0.02 && cur[1] < base - 0.01) (clipped[k] ??= []).push({ frame: i + 1, opacity: cur[0], inside: cur[1] });
                    prev = cur;
                });
            }
            const hs = [before.listH, ...frames.map((f) => f.listH)];
            let jump = 0, jumpAt = null;
            for (let i = 1; i < hs.length; i++) { const d = Math.abs(hs[i] - hs[i - 1]); if (d > jump) { jump = d; jumpAt = i; } }
            let firstMove = null, rest = null;
            for (let i = 1; i < hs.length; i++) if (hs[i] !== hs[i - 1]) { if (firstMove === null) firstMove = i; rest = i; }
            return {
                rm: matchMedia("(prefers-reduced-motion: reduce)").matches,
                marks,
                listH: { from: hs[0], to: hs[hs.length - 1], firstMove, lastMove: rest, biggestStep: +jump.toFixed(1), biggestAt: jumpAt, min: Math.min(...hs), series: hs },
                cuts,
                clipped: Object.fromEntries(Object.entries(clipped).map(([k, v]) => [k, { frames: v.length, worst: v.reduce((a, b) => (b.inside < a.inside ? b : a)) }])),
            };
        }, keys);
    });
}


/* The scheme flipped under an open glass plate (the class and color-scheme, as glass's toggleDark does by default,
   with no no-transition class): per frame the muted line's ink, the plate's fill and level. */
async function flipCase(browser, label, mount, kind, weight, from, to) {
    return withPage(browser, label, async (page) => {
        await load(page, label, `c=${mount}&kind=${kind}&from=${weight}&page=white`, from === "dark" ? "&scheme=dark" : "");
        await sleep(1600);
        await page.evaluate(FRAMES);
        await page.evaluate(LEGS);
        return page.evaluate(async (to) => {
            const plate = document.querySelector("[data-w-plate]");
            const muted = document.querySelector("[data-w-muted]");
            const read = () => {
                const p = getComputedStyle(plate);
                return { level: p.getPropertyValue("--glass-level").trim(), bg: p.backgroundColor, muted: getComputedStyle(muted).color };
            };
            const alpha = (v) => { const m = String(v).match(/[\d.]+/g); if (!m) return 0; return m.length >= 4 ? +m[m.length - 1] : 1; };
            const lum = (v) => { const m = String(v).match(/[\d.]+/g); if (!m) return 0; return m.slice(0, 3).reduce((a, b) => a + +b, 0) + alpha(v); };
            const num = (k, v) => (k === "level" ? +v : lum(v));
            const before = read();
            document.documentElement.classList.toggle("dark", to === "dark");
            document.documentElement.style.colorScheme = to;
            const frames = await window.__frames(read, 40);
            const mutedAlpha = [before, ...frames].map((f) => alpha(f.muted));
            return { legs: window.__legs(before, frames, ["level", "bg", "muted"], num), mutedAlphaMin: Math.min(...mutedAlpha), mutedAlpha: mutedAlpha.slice(0, 20), muted: [before, ...frames].map((f) => f.muted).slice(0, 20) };
        }, to);
    });
}

const PLATES = [
    ["ylive", "dialog"],
    ["ylive", "right"],
    ["zlive", "dialog"],
    ["zlive", "right"],
    ["qdet", "bottom"],
];

const CELLS = {
    async plate(browser, label) {
        if (label === "base") return null;
        const out = {};
        for (const [mount, kind] of PLATES) {
            for (const [from, to] of [["default", "strong"], ["strong", "default"]]) {
                out[`${mount}-${kind}-${from}-${to}`] = await plateCase(browser, label, mount, kind, from, to);
            }
        }
        return out;
    },
    async flip(browser, label) {
        const out = {};
        for (const [mount, kind, weight, from, to] of [["ylive", "right", "default", "dark", "light"], ["ylive", "right", "strong", "dark", "light"], ["ylive", "right", "default", "light", "dark"], ["ylive", "dialog", "default", "dark", "light"], ["qdet", "bottom", "default", "dark", "light"], ["qnon", "bottom", "default", "dark", "light"]]) {
            out[`${mount}-${kind}-${weight}-${from}-${to}`] = await flipCase(browser, label, mount, kind, weight, from, to);
        }
        return out;
    },
    shrink: (browser, label) => typed(browser, label, [["durham", 0]]),
    /* A second narrowing key mid-hold: "w" keeps the three Wake rows, then "wakef" 120 ms later keeps one. */
    fast: (browser, label) => typed(browser, label, [["w", 0], ["wakef", 120]]),
    /* The list grows back mid-hold: "durham", then the query cleared 120 ms later. */
    back: (browser, label) => typed(browser, label, [["durham", 0], ["", 120]]),
};

const browser = await pw[engine].launch({ headless: true });
const result = { engine, rm: RM, scheme: DARK ? "dark" : "light", at: new Date().toISOString(), cells: {} };
try {
    for (const [name, cell] of Object.entries(CELLS)) {
        if (ONLY && !ONLY.has(name)) continue;
        result.cells[name] = {};
        for (const label of ["base", "r3", "cure"]) {
            const t0 = Date.now();
            result.cells[name][label] = await cell(browser, label);
            console.log(`${engine} ${name} ${label} ${Date.now() - t0} ms`);
        }
    }
} finally {
    await browser.close();
}
writeFileSync(outPath, JSON.stringify(result, null, 1));
console.log(`wrote ${outPath}`);
