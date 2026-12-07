// critic-r5/probe.mjs <engine> <out.json> <cells>: the round 5 critic's reads over trees/crit3's
// w-dist-base5 and w-dist-cure5 (mount c5), served by a route on a fake host, so no server runs. One browser
// per run; a fresh context per tree, scheme and cell; every page, context and the browser closed in finally.
//   rm  Reduce Motion: each frame's ink, fill, scale or ring for 700 ms after an act.
//   mo  motion on: the same acts, for the base/cure comparison.
//   fc  forced colours (Chromium): the edge rows and inside of quiet toggles on and off.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const T = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/rings-1121/trees/crit3";
const [engine = "chromium", outPath, cellArg = "rm,mo"] = process.argv.slice(2);
const CELLS = cellArg.split(",").filter((c) => c !== "fc" || engine === "chromium");
const req = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = req("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function route(ctx, tree) {
    const dist = join(T, `w-dist-${tree}`);
    return ctx.route(`http://${tree}.test/**`, (rt) => {
        let p = new URL(rt.request().url()).pathname.replace(/^\/w\/?/, "");
        if (!p || p.endsWith("/")) p += "index.html";
        const f = join(dist, p);
        if (!existsSync(f)) return rt.fulfill({ status: 404, body: "" });
        return rt.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": TYPES[extname(f)] ?? "application/octet-stream" } });
    });
}

async function rec(page, sel, act, props, ms = 700) {
    await page.evaluate(([s, ms, props]) => {
        const t = document.querySelector(s);
        window.__rec = [];
        const t0 = performance.now();
        const loop = () => {
            const cs = getComputedStyle(t);
            window.__rec.push([Math.round(performance.now() - t0), ...props.map((p) => cs[p])]);
            if (performance.now() - t0 < ms) requestAnimationFrame(loop);
        };
        requestAnimationFrame(loop);
    }, [sel, ms, props]);
    await act();
    await sleep(ms + 150);
    const xs = await page.evaluate(() => window.__rec);
    const out = { frames: xs.length };
    props.forEach((p, i) => {
        const v = xs.map((x) => x[i + 1]);
        const first = v[0], last = v[v.length - 1];
        const mid = v.filter((x) => x !== first && x !== last).length;
        const at = xs.filter((x, j) => j > 0 && x[i + 1] !== xs[j - 1][i + 1]).map((x) => x[0]);
        out[p] = { mid, first, last, ms: at.length ? [at[0], at[at.length - 1]] : [] };
    });
    return out;
}
async function at(page, sel) {
    const bb = await page.locator(sel).boundingBox();
    return [bb.x + bb.width - 6, bb.y + bb.height / 2];
}
const C = ["color", "backgroundColor"];

async function acts(page) {
    const out = {};
    out.tp = await page.evaluate(() => Object.fromEntries(["sec", "nq-tog", "dq"].map((i) => { const cs = getComputedStyle(document.getElementById(i)); return [i, [cs.transitionProperty, cs.transitionDuration]]; })));
    await page.mouse.move(2, 2);
    await sleep(600);
    let [x, y] = await at(page, "#dq");
    out["dq-enter"] = await rec(page, "#dq", () => page.mouse.move(x, y), C);
    out["dq-leave"] = await rec(page, "#dq", () => page.mouse.move(2, 2), C);
    await sleep(300);
    for (const id of ["nq-tog", "dq-tog"]) {
        out[`${id}-on`] = await rec(page, `#${id}`, () => page.evaluate((i) => window.__m.flip(i), id), C);
        out[`${id}-off`] = await rec(page, `#${id}`, () => page.evaluate((i) => window.__m.flip(i), id), C);
    }
    [x, y] = await at(page, "#sec");
    await page.mouse.move(x, y);
    await sleep(700);
    out["sec-press"] = await rec(page, "#sec", () => page.mouse.down(), ["backgroundColor", "scale"]);
    out["sec-release"] = await rec(page, "#sec", () => page.mouse.up(), ["backgroundColor", "scale"]);
    await page.mouse.move(2, 2);
    await sleep(600);
    out["pri-disable"] = await rec(page, "#pri-dis", () => page.evaluate(() => window.__m.dis("pri-dis")), C);
    out["pri-enable"] = await rec(page, "#pri-dis", () => page.evaluate(() => window.__m.dis("pri-dis")), C);
    // Keyboard ring: a key, then a script focus (WebKit's Tab skips buttons), then a blur.
    await page.keyboard.press("Shift");
    out["ring-in"] = await rec(page, "#sec", () => page.evaluate(() => document.getElementById("sec").focus()), ["outlineColor"], 500);
    out["ring-fv"] = await page.evaluate(() => document.getElementById("sec").matches(":focus-visible"));
    out["ring-out"] = await rec(page, "#sec", () => page.evaluate(() => document.getElementById("sec").blur()), ["outlineColor"], 500);
    return out;
}

async function fc(page) {
    const out = {};
    for (const id of ["fc-off", "fc-on", "fc-don", "fc-plain"]) {
        const bb = await page.locator(`#${id}`).boundingBox();
        const info = await page.evaluate((i) => { const t = document.getElementById(i); const cs = getComputedStyle(t); return { bg: cs.backgroundColor, color: cs.color, border: cs.borderTopColor, bw: cs.borderTopWidth }; }, id);
        const clip = { x: Math.round(bb.x), y: Math.round(bb.y), width: Math.round(bb.width), height: Math.round(bb.height) };
        const png = (await page.screenshot({ clip })).toString("base64");
        const px = await page.evaluate(async (b) => {
            const im = new Image(); await new Promise((r) => { im.onload = r; im.src = "data:image/png;base64," + b; });
            const cv = document.createElement("canvas"); cv.width = im.width; cv.height = im.height; const g = cv.getContext("2d"); g.drawImage(im, 0, 0);
            const d = g.getImageData(0, 0, im.width, im.height).data, w = im.width, h = im.height;
            const row = (y) => { const s = [0, 0, 0]; let n = 0; for (let x = Math.floor(w / 3); x < Math.floor((2 * w) / 3); x++) { const i = (y * w + x) * 4; s[0] += d[i]; s[1] += d[i + 1]; s[2] += d[i + 2]; n++; } return s.map((v) => Math.round(v / n)); };
            return { r0: row(0), r1: row(1), r2: row(2), r3: row(3), mid: row(Math.floor(h / 2)) };
        }, png);
        out[id] = { ...info, ...px };
    }
    return out;
}

const out = { engine, at: new Date().toISOString(), cells: {} };
const browser = await pw[engine].launch({ headless: true });
try {
    for (const scheme of ["light", "dark"]) {
        for (const tree of ["base5", "cure5"]) {
            for (const c of CELLS) {
                const ctx = await browser.newContext({ viewport: { width: 1280, height: 700 }, deviceScaleFactor: 1, colorScheme: scheme, reducedMotion: c === "mo" ? "no-preference" : "reduce", ...(c === "fc" ? { forcedColors: "active" } : {}) });
                try {
                    await route(ctx, tree);
                    const page = await ctx.newPage();
                    try {
                        await page.goto(`http://${tree}.test/w/?c=c5${scheme === "dark" ? "&scheme=dark" : ""}`, { timeout: 20000 });
                        await page.waitForFunction(() => window.__ready === true || window.__error, null, { timeout: 20000 });
                        const err = await page.evaluate(() => window.__error);
                        if (err) throw new Error(err);
                        const media = await page.evaluate(() => ({ reduce: matchMedia("(prefers-reduced-motion: reduce)").matches, forced: matchMedia("(forced-colors: active)").matches }));
                        await page.mouse.move(2, 2);
                        await sleep(600);
                        out.cells[`${tree}-${scheme}-${c}`] = { media, ...(c === "fc" ? await fc(page) : await acts(page)) };
                    } catch (e) {
                        out.cells[`${tree}-${scheme}-${c}`] = { error: String(e).slice(0, 300) };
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
    writeFileSync(outPath, JSON.stringify(out, null, 1));
}
