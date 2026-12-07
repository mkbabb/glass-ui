// critic-r4/probe.mjs <engine> <out.json> [schemes] [reduced] [cells]: the round 4 critic's reads over
// trees/crit3/w-dist-base4 and w-dist-cure4 (critic-r4/w, mount c4), served by a route on a fake host,
// so no server runs. One browser per run; a fresh context per tree, scheme and cell; every page, context
// and the browser closed in finally.
//   dlg  on the glass Dialog's plate (?dlg=1): a destructive quiet Button off and on and a destructive
//        text Button, at rest, hovered and held (a fine pointer): the words' computed ink against every
//        ground pixel under them (the words made clear, transitions off), the lowest ratio.
//   txt  a destructive text Button on the page and on a light card, and a destructive quiet Button on the
//        card, at rest and held.
//   tw   frame by frame (each animation frame for 700 ms), the ink and fill of: a destructive quiet
//        Button as a pointer enters, presses, releases and leaves; a destructive quiet toggle as
//        aria-pressed flips on and off with the pointer away; a secondary Button pressed and released
//        from hover; a destructive text Button pressed.
//   dlg2 (?dlg=2) a site's confirm footer on the same plate: a neutral text Cancel and a destructive
//        Button at the default emphasis, at rest, hovered and held. SUF=<suffix> reads w-dist-<tree><suffix>.
//   dps  a live destructive primary and secondary Button on the page and on a light card, at rest, hovered
//        and held (SUF=c); dlg2 then also reads a destructive primary in the Dialog's footer.
//   fc   forced colours (Chromium): a quiet toggle flipped on beside a quiet Button that is off, each box's
//        painted pixels with its words made clear.
//   twc  the same press on a coarse pointer (Chromium's mobile emulation): a neutral and a destructive
//        quiet Button, from rest. Chromium only.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const T = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/rings-1121/trees/crit3";
const [engine = "chromium", outPath, schemeArg = "light,dark", reduced = "0", cellArg = "dlg,txt,tw,twc"] = process.argv.slice(2);
const CELLS = cellArg.split(",").filter((c) => !["twc", "fc"].includes(c) || engine === "chromium");
const req = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = req("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function route(ctx, tree) {
    const dist = join(T, `w-dist-${tree}${process.env.SUF ?? ""}`);
    return ctx.route(`http://${tree}.test/**`, (rt) => {
        let p = new URL(rt.request().url()).pathname.replace(/^\/w\/?/, "");
        if (!p || p.endsWith("/")) p += "index.html";
        const f = join(dist, p);
        if (!existsSync(f)) return rt.fulfill({ status: 404, body: "" });
        return rt.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": TYPES[extname(f)] ?? "application/octet-stream" } });
    });
}

const HELPERS = `
window.__lum = (c) => { const [r, g, b] = c.map((v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
window.__ratio = (a, b) => { const x = window.__lum(a), y = window.__lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
window.__rgb = (css) => { const cv = document.createElement("canvas"); cv.width = cv.height = 1; const g = cv.getContext("2d"); g.fillStyle = css; g.fillRect(0, 0, 1, 1); return [...g.getImageData(0, 0, 1, 1).data].slice(0, 3); };
window.__px = async (png) => { const im = new Image(); await new Promise((r) => { im.onload = r; im.src = "data:image/png;base64," + png; }); const cv = document.createElement("canvas"); cv.width = im.width; cv.height = im.height; const g = cv.getContext("2d"); g.drawImage(im, 0, 0); return { w: im.width, h: im.height, d: g.getImageData(0, 0, im.width, im.height).data }; };
`;

/* The words of a Button against the ground under them: the lowest ratio over the ground's pixels. */
async function words(page, sel) {
    const r = await page.evaluate((s) => {
        const t = document.querySelector(s);
        const texts = [];
        const walk = (n) => { for (const c of n.childNodes) { if (c.nodeType === 3 && c.textContent.trim()) texts.push(c); else if (c.nodeType === 1) walk(c); } };
        walk(t);
        const rg = document.createRange();
        rg.setStartBefore(texts[0]); rg.setEndAfter(texts[texts.length - 1]);
        const b = rg.getBoundingClientRect();
        const cs = getComputedStyle(t);
        return { x: b.left, y: b.top, w: b.width, h: b.height, color: cs.color, bg: cs.backgroundColor, active: t.matches(":active"), hover: t.matches(":hover") };
    }, sel);
    const clip = { x: Math.floor(r.x), y: Math.floor(r.y), width: Math.ceil(r.w), height: Math.ceil(r.h) };
    await page.evaluate((s) => { const t = document.querySelector(s); t.style.setProperty("transition", "none", "important"); t.style.setProperty("color", "transparent", "important"); t.style.setProperty("text-decoration-color", "transparent", "important"); }, sel);
    await sleep(150);
    const ground = (await page.screenshot({ clip })).toString("base64");
    await page.evaluate((s) => { const t = document.querySelector(s); t.style.removeProperty("color"); t.style.removeProperty("transition"); t.style.removeProperty("text-decoration-color"); }, sel);
    return page.evaluate(async ([r, b]) => {
        const ink = window.__rgb(r.color);
        const B = await window.__px(b);
        let min = Infinity, minPx = null, sum = [0, 0, 0], n = 0;
        for (let i = 0; i < B.d.length; i += 4) {
            const g = [B.d[i], B.d[i + 1], B.d[i + 2]];
            sum = sum.map((v, j) => v + g[j]); n++;
            const x = window.__ratio(ink, g);
            if (x < min) { min = x; minPx = g; }
        }
        return { color: r.color, ink, bg: r.bg, active: r.active, hover: r.hover, min: Math.round(min * 100) / 100, ground: minPx, mean: sum.map((v) => Math.round(v / n)) };
    }, [r, ground]);
}

async function threeStates(page, sel, states = ["rest", "hover", "held"]) {
    const bb = await page.locator(sel).boundingBox();
    const row = {};
    await page.mouse.move(2, 2);
    await sleep(600);
    if (states.includes("rest")) row.rest = await words(page, sel);
    await page.mouse.move(bb.x + bb.width - 6, bb.y + bb.height / 2);
    await sleep(600);
    if (states.includes("hover")) row.hover = await words(page, sel);
    await page.mouse.down();
    await sleep(600);
    if (states.includes("held")) row.held = await words(page, sel);
    await page.mouse.up();
    await page.mouse.move(2, 2);
    await sleep(600);
    return row;
}

async function dlg(page) {
    await sleep(900);
    const out = { plate: await page.evaluate(() => { const p = document.getElementById("d-plate"); const cs = getComputedStyle(p); return { level: cs.getPropertyValue("--glass-level").trim(), bg: cs.backgroundColor }; }) };
    for (const id of ["d-dq-off", "d-dq-on", "d-dt"]) out[id] = await threeStates(page, `#${id}`);
    return out;
}

async function dlg2(page) {
    await sleep(900);
    const out = {};
    for (const id of ["d-ds", "d-tc", ...(process.env.SUF === "c" ? ["d-dp"] : [])]) out[id] = await threeStates(page, `#${id}`);
    out["d-dq-off"] = await threeStates(page, "#d-dq-off", ["rest"]);
    return out;
}

/* Forced colours: a quiet toggle that is on beside one that is off, each Button's box as painted. */
async function fc(page) {
    await page.evaluate(() => window.__m.flip("t-dq-tog"));
    await sleep(600);
    const out = {};
    for (const id of ["t-dq-off", "t-dq-tog"]) {
        const bb = await page.locator(`#${id}`).boundingBox();
        const info = await page.evaluate((i) => { const t = document.getElementById(i); const cs = getComputedStyle(t); return { pressed: t.getAttribute("aria-pressed"), bg: cs.backgroundColor, color: cs.color, border: cs.borderColor }; }, id);
        await page.evaluate((i) => document.getElementById(i).style.setProperty("color", "transparent", "important"), id);
        await sleep(100);
        const png = (await page.screenshot({ clip: { x: Math.floor(bb.x) + 4, y: Math.floor(bb.y) + 4, width: Math.floor(bb.width) - 8, height: Math.floor(bb.height) - 8 } })).toString("base64");
        await page.evaluate((i) => document.getElementById(i).style.removeProperty("color"), id);
        const px = await page.evaluate(async (b) => { const B = await window.__px(b); const set = new Set(); let sum = [0, 0, 0], n = 0; for (let i = 0; i < B.d.length; i += 4) { set.add(`${B.d[i]},${B.d[i + 1]},${B.d[i + 2]}`); sum = [sum[0] + B.d[i], sum[1] + B.d[i + 1], sum[2] + B.d[i + 2]]; n++; } return { mean: sum.map((v) => Math.round(v / n)), distinct: [...set].slice(0, 4) }; }, png);
        out[id] = { ...info, ...px };
    }
    return out;
}

async function dps(page) {
    const out = {};
    for (const id of ["t-dp", "t-ds", "c-dp", "c-ds"]) out[id] = await threeStates(page, `#${id}`);
    return out;
}

async function txt(page) {
    const out = {};
    for (const id of ["t-dt", "c-dt", "c-dq-off"]) out[id] = await threeStates(page, `#${id}`, ["rest", "held"]);
    return out;
}

/* Each animation frame's ink and fill for ms after act(). */
async function rec(page, sel, act, ms = 700) {
    await page.evaluate(([s, ms]) => {
        const t = document.querySelector(s);
        window.__rec = [];
        const t0 = performance.now();
        const loop = () => {
            const cs = getComputedStyle(t);
            window.__rec.push([Math.round(performance.now() - t0), cs.color, cs.backgroundColor]);
            if (performance.now() - t0 < ms) requestAnimationFrame(loop);
        };
        requestAnimationFrame(loop);
    }, [sel, ms]);
    await act();
    await sleep(ms + 200);
    const xs = await page.evaluate(() => window.__rec);
    return summ(xs);
}
/* For the ink and the fill: the values in order with repeats dropped, and how many frames fall between
   the first value and the last (0 is a cut). */
function summ(xs) {
    const one = (k) => {
        const v = xs.map((x) => x[k]);
        const first = v[0], last = v[v.length - 1];
        const seq = v.filter((x, i) => i === 0 || x !== v[i - 1]);
        const mid = v.filter((x) => x !== first && x !== last).length;
        return { mid, steps: seq.length - 1, first, last, seq: seq.length > 8 ? [...seq.slice(0, 4), "…", ...seq.slice(-3)] : seq };
    };
    return { frames: xs.length, ink: one(1), fill: one(2) };
}

async function tw(page) {
    const out = {};
    const at = async (sel) => { const bb = await page.locator(sel).boundingBox(); return [bb.x + bb.width - 6, bb.y + bb.height / 2]; };
    await page.mouse.move(2, 2);
    await sleep(600);
    let [x, y] = await at("#t-dq-off");
    out["dq-enter"] = await rec(page, "#t-dq-off", () => page.mouse.move(x, y));
    out["dq-press"] = await rec(page, "#t-dq-off", () => page.mouse.down());
    out["dq-release"] = await rec(page, "#t-dq-off", () => page.mouse.up());
    out["dq-leave"] = await rec(page, "#t-dq-off", () => page.mouse.move(2, 2));
    await sleep(300);
    out["tog-on"] = await rec(page, "#t-dq-tog", () => page.evaluate(() => window.__m.flip("t-dq-tog")));
    out["tog-off"] = await rec(page, "#t-dq-tog", () => page.evaluate(() => window.__m.flip("t-dq-tog")));
    [x, y] = await at("#t-sec");
    await page.mouse.move(x, y);
    await sleep(700);
    out["sec-press"] = await rec(page, "#t-sec", () => page.mouse.down());
    out["sec-release"] = await rec(page, "#t-sec", () => page.mouse.up());
    await page.mouse.move(2, 2);
    await sleep(600);
    [x, y] = await at("#t-dt");
    await page.mouse.move(x, y);
    await sleep(700);
    out["dt-press"] = await rec(page, "#t-dt", () => page.mouse.down());
    await page.mouse.up();
    await page.mouse.move(2, 2);
    await sleep(600);
    return out;
}

async function twc(page) {
    const out = {};
    for (const id of ["t-nq-off", "t-dq-off"]) {
        const bb = await page.locator(`#${id}`).boundingBox();
        await page.mouse.move(bb.x + bb.width - 6, bb.y + bb.height / 2);
        await sleep(600);
        out[`${id}-press`] = await rec(page, `#${id}`, () => page.mouse.down());
        out[`${id}-release`] = await rec(page, `#${id}`, () => page.mouse.up());
        await page.mouse.move(2, 2);
        await sleep(600);
    }
    return out;
}

const out = { engine, reduced, schemes: schemeArg, at: new Date().toISOString(), cells: {} };
const browser = await pw[engine].launch({ headless: true });
try {
    for (const scheme of schemeArg.split(",")) {
        for (const tree of ["base4", "cure4"]) {
            const cell = (out.cells[`${tree}-${scheme}`] = {});
            for (const c of CELLS) {
                const coarse = c === "twc";
                const ctx = await browser.newContext({ ...(c === "fc" ? { forcedColors: "active" } : {}), viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1, colorScheme: scheme, reducedMotion: reduced === "1" ? "reduce" : "no-preference", ...(coarse ? { isMobile: true, hasTouch: true } : {}) });
                try {
                    await route(ctx, tree);
                    await ctx.addInitScript(HELPERS);
                    const page = await ctx.newPage();
                    try {
                        await page.goto(`http://${tree}.test/w/?c=c4${scheme === "dark" ? "&scheme=dark" : ""}${c === "dlg" ? "&dlg=1" : c === "dlg2" ? "&dlg=2" : ""}`, { timeout: 20000 });
                        await page.waitForFunction(() => window.__ready === true || window.__error, null, { timeout: 20000 });
                        const err = await page.evaluate(() => window.__error);
                        if (err) throw new Error(err);
                        const media = await page.evaluate(() => ({ hover: matchMedia("(hover: hover)").matches, coarse: matchMedia("(pointer: coarse)").matches, reduce: matchMedia("(prefers-reduced-motion: reduce)").matches }));
                        await page.mouse.move(2, 2);
                        await sleep(700);
                        cell[c] = { media, ...(await { dlg, dlg2, dps, fc, txt, tw, twc }[c](page)) };
                    } catch (e) {
                        cell[c] = { error: String(e).slice(0, 300) };
                    } finally {
                        await page.close();
                    }
                } finally {
                    await ctx.close();
                }
            }
        }
    }
} finally {
    await browser.close();
}
writeFileSync(outPath, JSON.stringify(out, null, 1));
console.log(`${engine} reduced=${reduced} -> ${outPath}`);
