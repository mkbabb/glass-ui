// Copied for the 11.2.1 landing's third part from the Chip flood's round-3 critic; pages are this
// seat's scratch tree's builds (cw-dist-<tree>): base (63f2dc716), chiprow (the rings rows and the
// lane's row as cut) and head.
// r3/probe3.mjs <engine> <out.json> <cells> [trees] [schemes] [widths]
// Round 3's reads: round 2's probe (tools/probe.mjs), with its words read on the `tones` mount at
// both widths over three grounds, and three new cells:
//   step  (tones): words hidden; each selected pill's centre against its resting partner's (WCAG
//         ratio, oklab L x100, worst sRGB channel), and the selected pill's ends against its centre.
//   rim   (edge, the round 2 critic's mount, in a viewport tall enough that the page is captured
//         as drawn, not by a full-page capture): words hidden; per selected and resting Chip, the
//         device rows of each round end and the device columns of its top and bottom edges that
//         hold no pixel 8 levels (mean channel) below the ground beside them (`miss`), or none 8
//         levels from it either way (`any`); and on the middle row the pixel inside the left end's
//         first CSS pixel against the fill 6 to 8 px inside it.
//   sweep, sweepstep (tones, Chromium, 390): words (or the step), with the dark flood's strength set by an injected rule to
//         each value of SWEEP (percent of the band), to find the strength the words need.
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
const TREE = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121/trees/stack";
const [engine, outPath, cellArg, treeArg = "base,rings,r2", schemeArg = "light,dark", widthArg = "1440,390"] = process.argv.slice(2);
const req = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = req("playwright");
const { PNG } = req("pngjs");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const CELLS = cellArg.split(","), TREES = treeArg.split(","), SCHEMES = schemeArg.split(","), WIDTHS = widthArg.split(",").map(Number);
// W_MOUNT names the mount the words and forced cells read (default `words`; `under` puts the words
// under the flood).
const WORDS = process.env.W_MOUNT ?? "tones";
const SWEEP = (process.env.SWEEP ?? "0,20,25,30,35,40,45,50,60").split(",").map(Number);
const r2 = (v) => Math.round(v * 100) / 100;
const mean = (a) => a[0].map((_, i) => a.reduce((s, c) => s + c[i], 0) / a.length);
const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
const Y = (c) => 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]);
const ratio = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);

function route(ctx, tree) {
    const dist = join(TREE, `cw-dist-${tree}`);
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
    const ctx = await browser.newContext({ viewport: { width, height: opts.vh ?? (width <= 500 ? 844 : 900) }, deviceScaleFactor: dpr, reducedMotion: opts.reduced ? "reduce" : "no-preference", colorScheme: scheme, ...(opts.forced ? { forcedColors: "active" } : {}) });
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


const toOklabL = (c) => { const [r, g, b] = c.map(lin); const l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b, m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b, s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b; return 0.2104542553 * Math.cbrt(l) + 0.793617785 * Math.cbrt(m) - 0.0040720468 * Math.cbrt(s); };
async function step(page, dpr) {
    await page.evaluate(() => document.documentElement.setAttribute("data-hide", ""));
    await sleep(900);
    const boxes = await page.evaluate(() => [...document.querySelectorAll('[data-k$=":pill"], [data-r]')].map((el) => { const r = el.getBoundingClientRect(); return { k: el.getAttribute("data-k") ?? el.getAttribute("data-r"), x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height }; }));
    const px = pxOf(await shot(page));
    const at = (b, fx) => mean([-2, 0, 2].flatMap((dx) => [-1, 0, 1].map((dy) => px((b.x + b.w * fx) * dpr + dx, (b.y + b.h / 2) * dpr + dy))));
    const out = [];
    for (const b of boxes.filter((b) => b.k.endsWith(":pill"))) {
        const rest = boxes.find((x) => x.k === b.k.replace(/:pill$/, ":rest"));
        const on = at(b, 0.5), off = at(rest, 0.5);
        const endL = mean([0, 1, 2].map((o) => px((b.x + 6 + o) * dpr, (b.y + b.h / 2) * dpr))), endR = mean([0, 1, 2].map((o) => px((b.x + b.w - 6 - o) * dpr, (b.y + b.h / 2) * dpr)));
        const ends = mean([endL, endR]);
        out.push({ k: b.k, on: on.map(Math.round), off: off.map(Math.round), cr: r2(ratio(Y(on), Y(off))), dL: r2(100 * (toOklabL(on) - toOklabL(off))), d: r2(Math.max(...[0, 1, 2].map((i) => Math.abs(on[i] - off[i])))), evenD: r2(Math.max(...[0, 1, 2].map((i) => Math.abs(on[i] - ends[i])))) });
    }
    return out;
}
async function rim(page, dpr) {
    await page.evaluate(() => document.documentElement.setAttribute("data-blank", ""));
    await sleep(900);
    const boxes = await page.evaluate(() => [...document.querySelectorAll("[data-e]")].map((el) => { const r = el.getBoundingClientRect(); const rad = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0; return { e: el.getAttribute("data-e"), x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height, rad }; }));
    const png = await shot(page), px = pxOf(png);
    const m = (c) => (c[0] + c[1] + c[2]) / 3;
    const out = [];
    for (const b of boxes) {
        const X0 = Math.round(b.x * dpr), X1 = Math.round((b.x + b.w) * dpr), Y0 = Math.round(b.y * dpr), Y1 = Math.round((b.y + b.h) * dpr);
        const r = Math.min(b.rad, b.h / 2, b.w / 2) * dpr;
        let missL = 0, missR = 0, missT = 0, missB = 0, anyL = 0, anyR = 0, anyT = 0, anyB = 0, rows = 0, cols = 0;
        const far = (lo, hi, g) => lo <= g - 8 || hi >= g + 8;
        for (let y = Y0 + 1; y < Y1 - 1; y++) {
            rows++;
            const gL = m(mean([4, 5, 6].map((o) => px(X0 - o * dpr, y)))), gR = m(mean([4, 5, 6].map((o) => px(X1 + o * dpr, y))));
            let lo = 999, hi = -1; for (let x = X0 - 1; x <= X0 + r + 2; x++) { const v = m(px(x, y)); lo = Math.min(lo, v); hi = Math.max(hi, v); }
            if (lo > gL - 8) missL++; if (!far(lo, hi, gL)) anyL++;
            lo = 999; hi = -1; for (let x = X1 - r - 2; x <= X1; x++) { const v = m(px(x, y)); lo = Math.min(lo, v); hi = Math.max(hi, v); }
            if (lo > gR - 8) missR++; if (!far(lo, hi, gR)) anyR++;
        }
        for (let x = X0 + Math.ceil(r); x < X1 - Math.ceil(r); x++) {
            cols++;
            const gT = m(mean([4, 5, 6].map((o) => px(x, Y0 - o * dpr)))), gB = m(mean([4, 5, 6].map((o) => px(x, Y1 + o * dpr))));
            let lo = 999, hi = -1; for (let y = Y0 - 1; y <= Y0 + 2 * dpr; y++) { const v = m(px(x, y)); lo = Math.min(lo, v); hi = Math.max(hi, v); }
            if (lo > gT - 8) missT++; if (!far(lo, hi, gT)) anyT++;
            lo = 999; hi = -1; for (let y = Y1 - 2 * dpr; y <= Y1; y++) { const v = m(px(x, y)); lo = Math.min(lo, v); hi = Math.max(hi, v); }
            if (lo > gB - 8) missB++; if (!far(lo, hi, gB)) anyB++;
        }
        const cy = Math.round((b.y + b.h / 2) * dpr);
        const ring = px(X0 + Math.floor(dpr / 2), cy), fill = mean([6, 7, 8].map((o) => px(X0 + o * dpr, cy))), ground = mean([4, 5, 6].map((o) => px(X0 - o * dpr, cy)));
        out.push({ e: b.e, rows, cols, missL, missR, missT, missB, anyL, anyR, anyT, anyB, ring, fill: fill.map(Math.round), ground: ground.map(Math.round) });
    }
    return out;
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
            if (cell === "words") for (const width of WIDTHS) rows.push(...(await each(tree, scheme, width, {}, WORDS, words)).map((r) => ({ tree, scheme, width, ...r })));
            if (cell === "hwords") for (const width of WIDTHS) rows.push(...(await each(tree, scheme, width, {}, "house", (p, d) => words(p, d, true))).map((r) => ({ tree, scheme, width, ...r })));
            if (cell === "step") for (const width of WIDTHS) rows.push(...(await each(tree, scheme, width, {}, "tones", step)).map((r) => ({ tree, scheme, width, ...r })));
            if (cell === "rim") for (const width of WIDTHS) rows.push(...(await each(tree, scheme, width, { vh: 3000 }, "edge", rim)).map((r) => ({ tree, scheme, width, ...r })));
            if (cell === "sweep") for (const s of SWEEP) rows.push(...(await each(tree, scheme, 390, {}, "tones", async (p, d) => {
                await p.addStyleTag({ content: `.dark .glass-chip[data-mode="selectable"]::after { background: linear-gradient(color-mix(in oklab, var(--accent-band) ${s}%, oklch(0.9 0.05 75 / 0)) 0 0) !important; }` });
                return words(p, d);
            })).map((r) => ({ tree, scheme, s, ...r })));
            if (cell === "sweepstep") for (const s of SWEEP) rows.push(...(await each(tree, scheme, 390, {}, "tones", async (p, d) => {
                await p.addStyleTag({ content: `.dark .glass-chip[data-mode="selectable"]::after { background: linear-gradient(color-mix(in oklab, var(--accent-band) ${s}%, oklch(0.9 0.05 75 / 0)) 0 0) !important; }` });
                return step(p, d);
            })).map((r) => ({ tree, scheme, s, ...r })));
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
