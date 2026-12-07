// Copied for the 11.2.1 landing's third part from the rings lane; pages are this seat's scratch
// tree's builds (rw-dist-<tree>): base (63f2dc716) and head. VW sets the viewport's width.
// tools/r5/probe.mjs <engine> <out.json> [schemes] [reduced] [cells]: round 5's reads over trees/base and
// trees/cure (each tree's w-dist, mount r5), served by a route on a fake host, so no server runs. One
// browser per run; a fresh context per tree, scheme and cell; every page, context and the browser closed
// in finally. The frame reads (tw, twc) are the round 4 critic's (critic-r4/probe.mjs), widened.
//   tw   each animation frame's ink and fill for 700 ms: a destructive quiet Button as a pointer enters,
//        presses, releases and leaves; a destructive and a neutral quiet toggle as aria-pressed flips on
//        and off (pointer away); a secondary and a primary Button pressed and released from their hover;
//        a destructive text Button pressed.
//   twc  the press from rest on a coarse pointer (isMobile, hasTouch): a neutral and a destructive quiet
//        Button. The media the page sees are recorded with it.
//   ring a keyboard focus on a quiet Button (Tab from the page), its outline colour each frame as the
//        ring comes and, on the next Tab, goes.
//   fc   forced colours (Chromium): quiet toggles on and off, live and disabled; each one's computed
//        border colour and ink, the mean of its top edge's middle half, and the mean of its inside.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/rings-1121";
const [engine = "chromium", outPath, schemeArg = "light,dark", reduced = "1", cellArg = "tw,twc,ring"] = process.argv.slice(2);
const CELLS = cellArg.split(",").filter((c) => c !== "fc" || engine === "chromium");
const req = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = req("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function route(ctx, tree) {
    const dist = join("/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121/trees/stack", `rw-dist-${tree}`);
    return ctx.route(`http://${tree}.test/**`, (rt) => {
        let p = new URL(rt.request().url()).pathname.replace(/^\/w\/?/, "");
        if (!p || p.endsWith("/")) p += "index.html";
        const f = join(dist, p);
        if (!existsSync(f)) return rt.fulfill({ status: 404, body: "" });
        return rt.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": TYPES[extname(f)] ?? "application/octet-stream" } });
    });
}

const HELPERS = `
window.__px = async (png) => { const im = new Image(); await new Promise((r) => { im.onload = r; im.src = "data:image/png;base64," + png; }); const cv = document.createElement("canvas"); cv.width = im.width; cv.height = im.height; const g = cv.getContext("2d"); g.drawImage(im, 0, 0); return { w: im.width, h: im.height, d: g.getImageData(0, 0, im.width, im.height).data }; };
`;

/* Each animation frame's values of props on sel for ms after act(). */
async function rec(page, sel, act, props = ["color", "backgroundColor"], ms = 700) {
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
    await sleep(ms + 200);
    const xs = await page.evaluate(() => window.__rec);
    return summ(xs, props);
}
/* Per prop: the values in order with repeats dropped, and how many frames fall strictly between the
   first value and the last (0 is a cut, or no change when first equals last). */
function summ(xs, props) {
    const one = (k) => {
        const v = xs.map((x) => x[k]);
        const first = v[0], last = v[v.length - 1];
        const seq = v.filter((x, i) => i === 0 || x !== v[i - 1]);
        const mid = v.filter((x) => x !== first && x !== last).length;
        const at = xs.filter((x, i) => i > 0 && x[k] !== xs[i - 1][k]).map((x) => x[0]);
        return { mid, steps: seq.length - 1, first, last, ms: at.length ? [at[0], at[at.length - 1]] : [], seq: seq.length > 8 ? [...seq.slice(0, 4), "…", ...seq.slice(-3)] : seq };
    };
    const out = { frames: xs.length, gap: xs.length > 1 ? Math.round((xs[xs.length - 1][0] - xs[0][0]) / (xs.length - 1)) : null };
    props.forEach((p, i) => (out[p] = one(i + 1)));
    return out;
}

async function at(page, sel) {
    const bb = await page.locator(sel).boundingBox();
    return [bb.x + bb.width - 6, bb.y + bb.height / 2];
}

async function tw(page) {
    const out = {};
    await page.mouse.move(2, 2);
    await sleep(600);
    let [x, y] = await at(page, "#t-dq-off");
    out["dq-enter"] = await rec(page, "#t-dq-off", () => page.mouse.move(x, y));
    out["dq-press"] = await rec(page, "#t-dq-off", () => page.mouse.down());
    out["dq-release"] = await rec(page, "#t-dq-off", () => page.mouse.up());
    out["dq-leave"] = await rec(page, "#t-dq-off", () => page.mouse.move(2, 2));
    await sleep(300);
    for (const id of ["t-dq-tog", "t-nq-tog", "c-nq-tog"]) {
        out[`${id}-on`] = await rec(page, `#${id}`, () => page.evaluate((i) => window.__m.flip(i), id));
        out[`${id}-off`] = await rec(page, `#${id}`, () => page.evaluate((i) => window.__m.flip(i), id));
    }
    for (const id of ["t-sec", "t-pri"]) {
        [x, y] = await at(page, `#${id}`);
        await page.mouse.move(x, y);
        await sleep(700);
        out[`${id}-press`] = await rec(page, `#${id}`, () => page.mouse.down());
        out[`${id}-release`] = await rec(page, `#${id}`, () => page.mouse.up());
        await page.mouse.move(2, 2);
        await sleep(600);
    }
    [x, y] = await at(page, "#t-dt");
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
        const [x, y] = await at(page, `#${id}`);
        await page.mouse.move(x, y);
        await sleep(600);
        out[`${id}-press`] = await rec(page, `#${id}`, () => page.mouse.down());
        out[`${id}-release`] = await rec(page, `#${id}`, () => page.mouse.up());
        await page.mouse.move(2, 2);
        await sleep(600);
    }
    return out;
}

// WebKit's Tab skips buttons; Alt+Tab moves focus through them, as Safari's option-Tab does.
const KEY = engine === "webkit" ? "Alt+Tab" : "Tab";
async function ring(page) {
    const out = {};
    await page.mouse.click(4, 600);
    await sleep(300);
    out.in = await rec(page, "#t-dq-off", () => page.keyboard.press(KEY), ["outlineColor", "outlineStyle"], 500);
    out.focused = await page.evaluate(() => document.activeElement?.id ?? null);
    out.out = await rec(page, "#t-dq-off", () => page.keyboard.press(KEY), ["outlineColor", "outlineStyle"], 500);
    out.next = await page.evaluate(() => document.activeElement?.id ?? null);
    return out;
}

/* Forced colours: each Button's computed edge and ink, its top edge's middle half and its inside. */
async function fc(page) {
    await page.evaluate(() => window.__m.flip("t-nq-tog"));
    await sleep(600);
    const out = {};
    for (const id of ["t-nq-off", "t-nq-tog", "f-nq-on", "t-dq-off", "f-dq-on", "f-nq-dis-off", "f-nq-dis-on"]) {
        const bb = await page.locator(`#${id}`).boundingBox();
        const info = await page.evaluate((i) => { const t = document.getElementById(i); const cs = getComputedStyle(t); return { pressed: t.getAttribute("aria-pressed"), disabled: t.disabled, bg: cs.backgroundColor, color: cs.color, border: cs.borderTopColor, borderWidth: cs.borderTopWidth }; }, id);
        await page.evaluate((i) => document.getElementById(i).style.setProperty("color", "transparent", "important"), id);
        await sleep(100);
        const clip = { x: Math.round(bb.x), y: Math.round(bb.y), width: Math.round(bb.width), height: Math.round(bb.height) };
        const png = (await page.screenshot({ clip })).toString("base64");
        await page.evaluate((i) => document.getElementById(i).style.removeProperty("color"), id);
        const px = await page.evaluate(async (b) => {
            const B = await window.__px(b);
            const mean = (pts) => { const s = [0, 0, 0]; for (const [x, y] of pts) { const i = (y * B.w + x) * 4; s[0] += B.d[i]; s[1] += B.d[i + 1]; s[2] += B.d[i + 2]; } return s.map((v) => Math.round(v / pts.length)); };
            const top = [], inside = [];
            for (let x = Math.floor(B.w / 4); x < Math.floor((3 * B.w) / 4); x++) top.push([x, 0]);
            for (let y = 4; y < B.h - 4; y++) for (let x = 4; x < B.w - 4; x++) inside.push([x, y]);
            return { top: mean(top), inside: mean(inside) };
        }, png);
        out[id] = { ...info, ...px };
    }
    return out;
}

const out = { engine, reduced, schemes: schemeArg, at: new Date().toISOString(), cells: {} };
const browser = await pw[engine].launch({ headless: true });
try {
    for (const scheme of schemeArg.split(",")) {
        for (const tree of (process.env.TREES ?? "base,head").split(",")) {
            const cell = (out.cells[`${tree}-${scheme}`] = {});
            for (const c of CELLS) {
                const coarse = c === "twc";
                const ctx = await browser.newContext({ ...(c === "fc" ? { forcedColors: "active" } : {}), viewport: { width: Number(process.env.VW ?? 1280), height: 900 }, deviceScaleFactor: 1, colorScheme: scheme, reducedMotion: reduced === "1" ? "reduce" : "no-preference", ...(coarse ? { isMobile: true, hasTouch: true } : {}) });
                try {
                    await route(ctx, tree);
                    await ctx.addInitScript(HELPERS);
                    const page = await ctx.newPage();
                    try {
                        await page.goto(`http://${tree}.test/w/?c=r5${scheme === "dark" ? "&scheme=dark" : ""}`, { timeout: 20000 });
                        await page.waitForFunction(() => window.__ready === true || window.__error, null, { timeout: 20000 });
                        const err = await page.evaluate(() => window.__error);
                        if (err) throw new Error(err);
                        const media = await page.evaluate(() => ({ hover: matchMedia("(hover: hover)").matches, coarse: matchMedia("(pointer: coarse)").matches, reduce: matchMedia("(prefers-reduced-motion: reduce)").matches, forced: matchMedia("(forced-colors: active)").matches }));
                        await page.mouse.move(2, 2);
                        await sleep(700);
                        cell[c] = { media, ...(await { tw, twc, ring, fc }[c](page)) };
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
