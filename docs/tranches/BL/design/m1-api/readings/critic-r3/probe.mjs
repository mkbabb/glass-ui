// probe.mjs <engine> <out.json> [cells]: the round-3 critic's cells over trees/c3's pages, w-base (v11.2.1) and
// w-cure (the 19 rows over it). Served by a route on a fake host; no server runs. One browser per run, a context
// per cell; each page and context closed in finally, the browser closed in finally. RM=1 sets Reduce Motion.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const TREE = join(HERE, "../../trees/c3");
const [engine = "chromium", outPath, only = ""] = process.argv.slice(2);
const ONLY = only ? new Set(only.split(",")) : null;
const req = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = req("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const DESK = { viewport: { width: 1440, height: 900 } };
const PHONE = { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 };
const LABELS = (process.env.LABELS ?? "base,cure").split(",");
const RM = !!process.env.RM;

async function load(page, label, qs) {
    await page.goto(`http://${label}.test/w/?${qs}`, { timeout: 15000 });
    await page.waitForFunction(() => window.__ready === true || window.__error, null, { timeout: 15000 });
    const err = await page.evaluate(() => window.__error);
    if (err) throw new Error(err);
}

async function withPage(browser, label, opts, fn) {
    const ctx = await browser.newContext({ colorScheme: "light", reducedMotion: RM ? "reduce" : "no-preference", ...opts });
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

const CELLS = {
    /* M-20: an open light Dialog's or right Sheet's weight moved while open; per frame the plate's fill, its
       --glass-level, the muted line's ink and the scrim's alpha. */
    async plateLive(browser, label) {
        const out = {};
        for (const kind of ["dialog", "right"]) {
            for (const [from, to] of [["default", "strong"], ["strong", "default"]]) {
                out[`${kind}-${from}-${to}`] = await withPage(browser, label, DESK, async (page) => {
                    await load(page, label, `c=ylive&kind=${kind}&from=${from}&page=white`);
                    await sleep(1500);
                    await page.evaluate(FRAMES);
                    return page.evaluate(async (to) => {
                        const plate = document.querySelector("[data-w-plate]");
                        const muted = document.querySelector("[data-w-muted]");
                        const scrim = document.querySelector('[data-slot="modal-scrim"]');
                        const read = () => {
                            const p = getComputedStyle(plate);
                            return {
                                level: p.getPropertyValue("--glass-level").trim(),
                                bg: p.backgroundColor,
                                img: p.backgroundImage.slice(0, 90),
                                muted: getComputedStyle(muted).color,
                                scrim: scrim ? getComputedStyle(scrim).backgroundColor : null,
                            };
                        };
                        const before = read();
                        window.__m.set(to);
                        const frames = await window.__frames(read, 30);
                        const series = (k) => [before[k], ...frames.map((f) => f[k])];
                        const steps = (k) => { const s = series(k); let n = 0; for (let i = 1; i < s.length; i++) if (s[i] !== s[i - 1]) n++; return n; };
                        return {
                            before,
                            frame1: frames[0],
                            last: frames[frames.length - 1],
                            changes: { level: steps("level"), bg: steps("bg"), img: steps("img"), muted: steps("muted"), scrim: steps("scrim") },
                            firstFrameChanged: Object.fromEntries(["level", "bg", "img", "muted", "scrim"].map((k) => [k, before[k] !== frames[0][k]])),
                            settledAtFrame1: Object.fromEntries(["level", "bg", "img", "muted"].map((k) => [k, frames[0][k] === frames[frames.length - 1][k] && before[k] !== frames[0][k]])),
                        };
                    }, to);
                });
            }
        }
        return out;
    },
    /* G-CH-2: a query that narrows eight rows to one, per frame: each row that leaves, its opacity, whether it is
       drawn inside the list's box, and the list's height. */
    async shrink(browser, label) {
        return withPage(browser, label, DESK, async (page) => {
            await load(page, label, "c=yshrink");
            await sleep(500);
            await page.focus("[data-w-cmd] input");
            await page.evaluate(FRAMES);
            return page.evaluate(async () => {
                const input = document.querySelector("[data-w-cmd] input");
                const list = document.querySelector('[data-slot="command-list"]');
                const rows = [...document.querySelectorAll('[data-slot="command-item"]')];
                const name = (e) => e.textContent.trim().split(" ").slice(0, 2).join(" ");
                const read = () => {
                    const l = list.getBoundingClientRect();
                    const o = { listH: Math.round(l.height) };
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
                const before = read();
                input.value = "durham";
                input.dispatchEvent(new Event("input", { bubbles: true }));
                const frames = await window.__frames(read, 30);
                // A leaving row is cut when it goes from seen (opacity > 0.3, more than half inside the list) to unseen
                // (none, gone, opacity 0 or under a tenth inside) in one frame.
                const cuts = [];
                for (const e of rows) {
                    const k = name(e);
                    let prev = before[k];
                    frames.forEach((f, i) => {
                        const cur = f[k];
                        const seen = (v) => Array.isArray(v) && v[0] > 0.3 && v[1] > 0.5;
                        const unseen = (v) => !Array.isArray(v) || v[0] < 0.02 || v[1] < 0.1;
                        if (seen(prev) && unseen(cur)) cuts.push({ row: k, frame: i + 1, from: prev, to: cur });
                        prev = cur;
                    });
                }
                return { rm: matchMedia("(prefers-reduced-motion: reduce)").matches, before, frames: frames.slice(0, 18), cuts };
            });
        });
    },
    /* M-17: the room's corner on small and medium Cards, floating and resting, at a desk and a phone. */
    async card(browser, label) {
        const out = {};
        for (const [vpName, vp] of [["desk", DESK], ["phone", PHONE]]) {
            out[vpName] = await withPage(browser, label, vp, async (page) => {
                await load(page, label, "c=ycard");
                await sleep(500);
                return page.evaluate(() => Object.fromEntries([...document.querySelectorAll("[data-w]")].map((c) => {
                    const s = getComputedStyle(c);
                    const n = c.querySelector("[data-w-nested]");
                    return [c.dataset.w, { radius: s.borderTopLeftRadius, ctx: s.getPropertyValue("--radius-ctx").trim(), nested: n ? getComputedStyle(n).borderTopLeftRadius : null, corner: c.dataset.corner ?? null }];
                })));
            });
        }
        return out;
    },
    /* T-30: a hint with no trigger, placed against a point at (300, 400), side top. */
    async tipRef(browser, label) {
        return withPage(browser, label, DESK, async (page) => {
            await load(page, label, "c=tip&mode=ref");
            await sleep(300);
            await page.evaluate(() => window.__m.open());
            await sleep(900);
            return page.evaluate(() => {
                const tip = document.querySelector("[data-w-tip]");
                if (!tip) return { tip: false };
                const r = tip.getBoundingClientRect();
                return { left: Math.round(r.left), right: Math.round(r.right), top: Math.round(r.top), bottom: Math.round(r.bottom), cx: Math.round((r.left + r.right) / 2), opacity: getComputedStyle(tip).opacity };
            });
        });
    },
    /* G-CH-1: daraksha's contents palette (115 rows): each keystroke of "al-k", time to the next frame. */
    async daraPerf(browser, label) {
        return withPage(browser, label, DESK, async (page) => {
            await load(page, label, "c=xdara");
            await sleep(900);
            await page.evaluate(FRAMES);
            const input = 'input[aria-label="Find a surah or a verse"]';
            await page.focus(input);
            const out = [];
            for (const q of ["a", "al", "al-", "al-k", "al-", "al", "a", ""]) {
                out.push(await page.evaluate(async ([sel, q]) => {
                    const el = document.querySelector(sel);
                    const t0 = performance.now();
                    el.value = q;
                    el.dispatchEvent(new Event("input", { bubbles: true }));
                    await new Promise((r) => requestAnimationFrame(() => r()));
                    const t1 = performance.now();
                    await new Promise((r) => setTimeout(r, 450));
                    const shown = [...document.querySelectorAll('[data-slot="command-item"]')].filter((e) => getComputedStyle(e).display !== "none" && e.getAttribute("aria-hidden") !== "true").length;
                    return { q, toNextFrameMs: +(t1 - t0).toFixed(1), shown };
                }, [input, q]));
            }
            return out;
        });
    },
};

const browser = await pw[engine].launch({ headless: true });
const result = { engine, rm: RM, at: new Date().toISOString(), cells: {} };
try {
    for (const [name, cell] of Object.entries(CELLS)) {
        if (ONLY && !ONLY.has(name)) continue;
        result.cells[name] = {};
        for (const label of LABELS) {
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
