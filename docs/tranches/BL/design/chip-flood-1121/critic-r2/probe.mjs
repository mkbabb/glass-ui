// probe.mjs <engine> <out.json> <cells> [trees] [schemes] [widths]
// Reads over trees/t/w-dist-<tree> (the branch built by build.sh), served by a route on a fake host (no server).
// One browser per run; a fresh context per tree, scheme, width and mode; every page, context and the
// browser closed in finally.
//   profile (flood, house, stage): words hidden; along the long axis on the centre line, 4 px inside
//            each end, 41 samples of a three-row mean; and across the short axis on the centre column,
//            4 px inside each side, 21 samples. d = |middle - ends| in the worst sRGB channel.
//   words   (words, 390): each selected Chip pictured with its words and glyphs, then without; in
//            each third of its content box, the core pixel (the largest luminance step between the
//            two pictures) and its contrast against the ground under it.
//   forced  (words, 390, Chromium): the same under forced colours.
//   fade    (flood, 390): the `fade` Chip selected and cleared by a click; per frame the flood's
//            opacity and the host's fill and ink, motion on and Reduce Motion.
//   ring    (flood, 390): the first selected Chip focused and blurred by the keyboard (Option-Tab in
//            WebKit); per frame its outline alpha, motion on and Reduce Motion.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const TREE = join(HERE, "../trees/c1");
const [engine, outPath, cellArg, treeArg = "h2,rings4,row2", schemeArg = "light,dark", widthArg = "1440,390"] = process.argv.slice(2);
const req = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = req("playwright");
const { PNG } = req("pngjs");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const CELLS = cellArg.split(","), TREES = treeArg.split(","), SCHEMES = schemeArg.split(","), WIDTHS = widthArg.split(",").map(Number);
// W_MOUNT names the mount the words and forced cells read (default `words`; `under` puts the words
// under the flood).
const WORDS = process.env.W_MOUNT ?? "words";
const r2 = (v) => Math.round(v * 100) / 100;
const mean = (a) => a[0].map((_, i) => a.reduce((s, c) => s + c[i], 0) / a.length);
const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
const Y = (c) => 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]);
const ratio = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);

function route(ctx, tree) {
    const dist = join(TREE, `w-dist-${tree}`);
    return ctx.route(`http://${tree}.test/**`, (rt) => {
        let p = new URL(rt.request().url()).pathname.replace(/^\/w\/?/, "");
        if (!p || p.endsWith("/")) p += "index.html";
        const f = join(dist, p);
        if (!existsSync(f)) return rt.fulfill({ status: 404, body: "" });
        return rt.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": TYPES[extname(f)] ?? "application/octet-stream" } });
    });
}
async function open(browser, tree, scheme, width, opts = {}) {
    const dpr = width <= 500 ? 2 : 1;
    const ctx = await browser.newContext({ viewport: { width, height: width <= 500 ? 844 : 900 }, deviceScaleFactor: dpr, reducedMotion: opts.reduced ? "reduce" : "no-preference", colorScheme: scheme, ...(opts.forced ? { forcedColors: "active" } : {}) });
    await route(ctx, tree);
    return { ctx, dpr };
}
async function load(page, tree, mount, scheme) {
    await page.goto(`http://${tree}.test/w/?c=${mount}&scheme=${scheme}`);
    await page.waitForFunction(() => window.__ready === true || window.__error, null, { timeout: 20000 });
    const err = await page.evaluate(() => window.__error);
    if (err) throw new Error(`${mount}: ${err}`);
}
const shot = async (page) => PNG.sync.read(await page.screenshot({ fullPage: true }));
const pxOf = (png) => (x, y) => { const i = (Math.round(y) * png.width + Math.round(x)) * 4; return [png.data[i], png.data[i + 1], png.data[i + 2]]; };

async function profile(page, dpr, mount) {
    await page.evaluate(() => {
        document.querySelectorAll(".chip-stage .glass-chip").forEach((el, i) => el.setAttribute("data-w", `stage:${i}:${el.getAttribute("data-state")}`));
        document.documentElement.setAttribute("data-blank", "");
        const st = document.createElement("style");
        st.textContent = "html[data-blank] [data-w] { -webkit-text-fill-color: transparent; }";
        document.head.append(st);
    });
    await sleep(900);
    const boxes = await page.evaluate(() => [...document.querySelectorAll("[data-w]")].map((el) => { const r = el.getBoundingClientRect(); return { w: el.getAttribute("data-w"), x: r.left + scrollX, y: r.top + scrollY, width: r.width, height: r.height, state: el.getAttribute("data-state") }; }));
    const px = pxOf(await shot(page));
    const out = [];
    for (const b of boxes) {
        const horiz = b.width >= b.height;
        const cx = (b.x + b.width / 2) * dpr, cy = (b.y + b.height / 2) * dpr;
        const line = (alongX, len, N) => {
            const s = [];
            for (let k = 0; k < N; k++) {
                const t = (4 + ((len - 8) * k) / (N - 1)) * dpr;
                s.push(mean([-1, 0, 1].map((d) => (alongX ? px(b.x * dpr + t, cy + d) : px(cx + d, b.y * dpr + t)))));
            }
            const ends = mean([...s.slice(0, 3), ...s.slice(-3)]), mid = mean(s.slice(Math.floor(N / 2) - 1, Math.floor(N / 2) + 2));
            return { d: r2(Math.max(...[0, 1, 2].map((i) => Math.abs(mid[i] - ends[i])))), mid: mid.map(r2), ends: ends.map(r2) };
        };
        const long = line(horiz, horiz ? b.width : b.height, 41);
        const short = line(!horiz, horiz ? b.height : b.width, 21);
        out.push({ mount, w: b.w, state: b.state, size: [r2(b.width), r2(b.height)], long, short });
    }
    return out;
}

async function words(page, dpr, house = false) {
    if (house) await page.evaluate(() => {
        // Home Assistant's pills: the name's own text is the content read; the hide rule as words.vue's.
        document.querySelectorAll('[data-w$=":on"]').forEach((el) => el.setAttribute("data-k", el.getAttribute("data-w")));
        const st = document.createElement("style");
        st.textContent = "html[data-hide] [data-k] { -webkit-text-fill-color: transparent; } html[data-hide] [data-k] > * { visibility: hidden; }";
        document.head.append(st);
    });
    await sleep(900);
    const boxes = await page.evaluate(() => [...document.querySelectorAll("[data-k]")].map((el) => {
        const r = el.getBoundingClientRect();
        const rg = document.createRange(); rg.selectNodeContents(el.querySelector(".tile-name") ?? el); const c = rg.getBoundingClientRect();
        return { k: el.getAttribute("data-k"), x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height, c: { x: c.left + scrollX, y: c.top + scrollY, w: c.width, h: c.height }, ink: getComputedStyle(el).color, state: el.getAttribute("data-state") };
    }));
    const vis = pxOf(await shot(page));
    await page.evaluate(() => document.documentElement.setAttribute("data-hide", ""));
    await sleep(300);
    const hid = pxOf(await shot(page));
    await page.evaluate(() => document.documentElement.removeAttribute("data-hide"));
    const out = [];
    for (const b of boxes) {
        const horiz = b.c.w >= b.c.h;
        // The chip-wide largest step, so a letter pixel is one at 0.8 of it or more.
        let top = 0;
        for (let y = Math.ceil(b.c.y * dpr); y < Math.floor((b.c.y + b.c.h) * dpr); y++) for (let x = Math.ceil(b.c.x * dpr); x < Math.floor((b.c.x + b.c.w) * dpr); x++) top = Math.max(top, Math.abs(Y(vis(x, y)) - Y(hid(x, y))));
        const thirds = [0, 1, 2].map((t) => {
            let best = null, worst = null;
            const x0 = Math.max(b.c.x, b.x + 3), x1 = Math.min(b.c.x + b.c.w, b.x + b.w - 3), y0 = Math.max(b.c.y, b.y + 3), y1 = Math.min(b.c.y + b.c.h, b.y + b.h - 3);
            const [a0, a1] = horiz ? [x0 + ((x1 - x0) * t) / 3, x0 + ((x1 - x0) * (t + 1)) / 3] : [y0 + ((y1 - y0) * t) / 3, y0 + ((y1 - y0) * (t + 1)) / 3];
            for (let y = Math.ceil((horiz ? y0 : a0) * dpr); y < Math.floor((horiz ? y1 : a1) * dpr); y++) for (let x = Math.ceil((horiz ? a0 : x0) * dpr); x < Math.floor((horiz ? a1 : x1) * dpr); x++) {
                const v = vis(x, y), h = hid(x, y), dy = Math.abs(Y(v) - Y(h));
                if (!best || dy > best.dy) best = { dy, v, h };
                if (top > 0 && dy >= 0.8 * top) { const c = ratio(Y(v), Y(h)); if (!worst || c < worst) worst = c; }
            }
            return best ? { cr: r2(ratio(Y(best.v), Y(best.h))), worst: worst ? r2(worst) : null, ink: best.v, ground: best.h.map(Math.round) } : null;
        });
        out.push({ k: b.k, state: b.state, ink: b.ink, size: [r2(b.w), r2(b.h)], thirds, min: Math.min(...thirds.filter(Boolean).map((t) => t.cr)) });
    }
    return out;
}

async function fade(page) {
    return page.evaluate(async () => {
        const el = document.getElementById("fade");
        const read = () => { const cs = getComputedStyle(el); return { t: performance.now(), o: parseFloat(getComputedStyle(el, "::after").opacity), bg: cs.backgroundColor, ink: cs.color, st: el.getAttribute("data-state") }; };
        const run = async () => {
            const t0 = performance.now(); el.click(); const f = [];
            while (performance.now() - t0 < 800) { await new Promise((r) => requestAnimationFrame(r)); const s = read(); s.t = Math.round(s.t - t0); f.push(s); }
            return f;
        };
        await new Promise((r) => setTimeout(r, 300));
        const on = await run();
        await new Promise((r) => setTimeout(r, 300));
        const off = await run();
        return { on, off };
    });
}
function fadeSumm(f, rising) {
    const mid = new Set(f.map((x) => x.o).filter((o) => o > 0.001 && o < 0.999).map((o) => o.toFixed(3))).size;
    const start = f.find((x) => (rising ? x.o > 0.001 : x.o < 0.999)), end = f.find((x) => (rising ? x.o >= 0.999 : x.o <= 0.001));
    return { flood: mid, start: start?.t ?? null, end: end?.t ?? null, fills: new Set(f.map((x) => x.bg)).size, inks: new Set(f.map((x) => x.ink)).size, frames: f.length };
}
async function ring(page) {
    await page.mouse.click(3, 3);
    await page.evaluate(() => {
        const el = document.querySelector('[data-w="page:one:on"]');
        const alpha = (c, st) => { if (st === "none" || !c || c === "transparent") return 0; let m = c.match(/\/\s*([\d.]+%?)\s*\)$/); if (m) return m[1].endsWith("%") ? parseFloat(m[1]) / 100 : parseFloat(m[1]); m = c.match(/^rgba\(([^)]*)\)$/); if (m) return parseFloat(m[1].split(",")[3]); return 1; };
        window.__rs = []; const t0 = performance.now();
        const tick = () => { const cs = getComputedStyle(el); window.__rs.push({ t: Math.round(performance.now() - t0), a: Math.round(alpha(cs.outlineColor, cs.outlineStyle) * 1000) / 1000, fv: el.matches(":focus-visible") }); if (performance.now() - t0 < 1300) requestAnimationFrame(tick); };
        requestAnimationFrame(tick);
    });
    const key = engine === "webkit" ? "Alt+Tab" : "Tab";
    await sleep(150); await page.keyboard.press(key); await sleep(550); await page.keyboard.press(key); await sleep(700);
    const f = await page.evaluate(() => window.__rs);
    const i = f.findIndex((x) => x.fv), j = f.findIndex((x, k) => k > i && !x.fv && i >= 0);
    const top = Math.max(...f.map((x) => x.a));
    const mid = (xs) => xs.filter((x) => x.a > 0.001 && x.a < top - 0.001).length;
    return { focused: i >= 0, top, in: i >= 0 ? mid(f.slice(i, j < 0 ? f.length : j)) : null, out: j >= 0 ? mid(f.slice(j)) : null };
}

const result = { engine, when: new Date().toISOString(), cells: {} };
const browser = await pw[engine].launch({ headless: true });
result.version = browser.version();
const each = async (tree, scheme, width, opts, mount, fn) => {
    const { ctx, dpr } = await open(browser, tree, scheme, width, opts);
    try { const page = await ctx.newPage(); try { await load(page, tree, mount, scheme); return await fn(page, dpr); } finally { await page.close(); } } finally { await ctx.close(); }
};
try {
    for (const cell of CELLS) {
        const rows = (result.cells[cell] = []);
        for (const tree of TREES) for (const scheme of SCHEMES) {
            if (cell === "profile") for (const width of WIDTHS) for (const mount of ["flood", "house", "stage"]) rows.push(...(await each(tree, scheme, width, {}, mount, (p, d) => profile(p, d, mount))).map((r) => ({ tree, scheme, width, ...r })));
            if (cell === "words") rows.push(...(await each(tree, scheme, 390, {}, WORDS, words)).map((r) => ({ tree, scheme, ...r })));
            if (cell === "hwords") rows.push(...(await each(tree, scheme, 390, {}, "house", (p, d) => words(p, d, true))).map((r) => ({ tree, scheme, ...r })));
            if (cell === "forced") rows.push(...(await each(tree, scheme, 390, { forced: true }, WORDS, words)).map((r) => ({ tree, scheme, ...r })));
            if (cell === "fade") for (const reduced of [false, true]) { const f = await each(tree, scheme, 390, { reduced }, "flood", fade); rows.push({ tree, scheme, reduced, on: fadeSumm(f.on, true), off: fadeSumm(f.off, false), frames: f }); }
            if (cell === "ring") for (const reduced of [false, true]) rows.push({ tree, scheme, reduced, ...(await each(tree, scheme, 390, { reduced }, "flood", ring)) });
            console.log(`${engine} ${cell} ${tree} ${scheme} done`);
        }
    }
} finally {
    await browser.close();
}
writeFileSync(outPath, JSON.stringify(result, null, 1));
console.log(`wrote ${outPath}`);
