// probe.mjs <engine> <out.json> [schemes] [reduced]: the critic's cells over the base and cure builds
// of w/mounts/crit.vue (trees/critic/w-dist-{base,cure}), served by a route on a fake host, so no
// server runs. One browser per run, a fresh context per tree and scheme, everything closed in finally.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const TREE = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/rings-1121/trees/critic";
const [engine = "chromium", outPath, schemeArg = "light,dark", reduced = "0"] = process.argv.slice(2);
const req = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = req("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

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

/* Per-frame reads of the ring element's outline after a keyboard focus and after the blur. */
async function frames(page, focusSel, ringSel) {
    return page.evaluate(async ([fs, rs]) => {
        const alpha = (c, s) => {
            if (s === "none") return 0;
            if (!c || c === "transparent") return 0;
            const m = c.match(/\/\s*([\d.]+%?)\s*\)$/);
            if (m) return m[1].endsWith("%") ? parseFloat(m[1]) / 100 : parseFloat(m[1]);
            const r = c.match(/^rgba\(([^)]*)\)$/);
            if (r) return parseFloat(r[1].split(",")[3]);
            return 1;
        };
        const f = document.querySelector(fs);
        const r = document.querySelector(rs);
        if (!f || !r) return { found: false };
        const read = () => {
            const cs = getComputedStyle(r);
            return { a: Math.round(alpha(cs.outlineColor, cs.outlineStyle) * 100) / 100, o: cs.outlineOffset };
        };
        const raf = () => new Promise((res) => requestAnimationFrame(() => res()));
        const run = async (act) => {
            const out = [read()];
            act();
            for (let i = 0; i < 14; i++) {
                await raf();
                out.push(read());
            }
            return out;
        };
        const on = await run(() => f.focus());
        const fv = f.matches(":focus-visible");
        await new Promise((res) => setTimeout(res, 300));
        const off = await run(() => f.blur());
        return { found: true, fv, on: on.map((x) => x.a), off: off.map((x) => x.a), offOn: on.at(-1).o, offOff: off.map((x) => x.o) };
    }, [focusSel, ringSel]);
}

/* Pixels a keyboard focus changes round a card: focused against blurred, each channel > 8. */
async function focusDiff(page, sel) {
    const box = await page.evaluate((s) => {
        const el = document.querySelector(s);
        if (!el) return null;
        el.scrollIntoView({ block: "center" });
        const r = el.getBoundingClientRect();
        return { x: r.x - 8, y: r.y - 8, width: r.width + 16, height: r.height + 16 };
    }, sel);
    if (!box) return { found: false };
    await page.keyboard.press("Shift");
    await page.evaluate((s) => document.querySelector(s).focus(), sel);
    await sleep(400);
    const st = await page.evaluate((s) => {
        const el = document.querySelector(s), cs = getComputedStyle(el);
        return { fv: el.matches(":focus-visible"), outline: `${cs.outlineStyle} ${cs.outlineWidth} ${cs.outlineColor} @${cs.outlineOffset}`, cls: el.className };
    }, sel);
    const on = await page.screenshot({ clip: box });
    await page.evaluate(() => document.activeElement?.blur?.());
    await sleep(400);
    const st2 = await page.evaluate((s) => {
        const el = document.querySelector(s), cs = getComputedStyle(el);
        return `${cs.outlineStyle} ${cs.outlineWidth} ${cs.outlineColor} @${cs.outlineOffset}`;
    }, sel);
    const off = await page.screenshot({ clip: box });
    const changed = await page.evaluate(async ([a, b]) => {
        const load = (s) => new Promise((res) => {
            const im = new Image();
            im.onload = () => {
                const cv = document.createElement("canvas");
                cv.width = im.width; cv.height = im.height;
                const g = cv.getContext("2d");
                g.drawImage(im, 0, 0);
                res(g.getImageData(0, 0, im.width, im.height).data);
            };
            im.src = "data:image/png;base64," + s;
        });
        const A = await load(a), B = await load(b);
        let n = 0;
        for (let i = 0; i < A.length; i += 4) if (Math.max(Math.abs(A[i] - B[i]), Math.abs(A[i + 1] - B[i + 1]), Math.abs(A[i + 2] - B[i + 2])) > 8) n++;
        return n;
    }, [on.toString("base64"), off.toString("base64")]);
    return { found: true, ...st, outlineOff: st2, changedPx: changed };
}

/* The disabled Switch's thumb, per frame, as `disabled` flips on and back off. */
async function disable(page) {
    return page.evaluate(async () => {
        const th = document.querySelector("#c-switch .switch__thumb") ?? document.querySelector(".switch__thumb");
        if (!th) return { found: false };
        const raf = () => new Promise((res) => requestAnimationFrame(() => res()));
        const run = async (v) => {
            const out = [];
            window.__m.disable(v);
            for (let i = 0; i < 16; i++) {
                await raf();
                const cs = getComputedStyle(th);
                out.push(`${cs.backgroundColor} | ${cs.boxShadow.slice(0, 40)}`);
            }
            return out;
        };
        const on = await run(true);
        await new Promise((res) => setTimeout(res, 600));
        const off = await run(false);
        const distinct = (xs) => [...new Set(xs)].length;
        return { found: true, onDistinct: distinct(on), offDistinct: distinct(off), on: [on[0], on[1], on.at(-1)], off: [off[0], off[1], off.at(-1)] };
    });
}

const CELLS = [
    ["button", "#c-btn", "#c-btn"],
    ["switch", "#c-switch", "#c-switch .control-bit__face"],
    ["checkbox", "#c-check", "#c-check .control-bit__face"],
    ["input", "#c-input", "#c-input"],
    ["slider", "#c-slider [role=slider]", "#c-slider .slider-track"],
    ["tab", "#c-tabs .segmented-tab[tabindex='0']", "#c-tabs .segmented-tab[tabindex='0']"],
    ["card-option", "#c-card", "#c-card"],
];

const out = { engine, reduced, cells: {} };
const browser = await pw[engine].launch({ headless: true });
try {
    for (const scheme of schemeArg.split(",")) {
        for (const tree of ["base", "cure"]) {
            const ctx = await browser.newContext({ viewport: { width: 1200, height: 900 }, deviceScaleFactor: 1, reducedMotion: reduced === "1" ? "reduce" : "no-preference" });
            try {
                await route(ctx, tree);
                const page = await ctx.newPage();
                await page.goto(`http://${tree}.test/w/?c=crit${scheme === "dark" ? "&scheme=dark" : ""}`, { timeout: 20000 });
                await page.waitForFunction(() => window.__ready === true || window.__error, null, { timeout: 20000 });
                const err = await page.evaluate(() => window.__error);
                if (err) throw new Error(err);
                const key = `${tree}-${scheme}`;
                const cell = (out.cells[key] = {});
                // the input's own element: Input may wrap, so ring the .field-control
                const inputSel = await page.evaluate(() => (document.querySelector("#c-input.field-control") ? "#c-input" : "#c-input .field-control, .field-control"));
                for (const [name, fsel, rsel] of CELLS) {
                    await page.keyboard.press("Shift");
                    const f = name === "input" ? inputSel : fsel;
                    const r = name === "input" ? inputSel : rsel;
                    cell[name] = await frames(page, f, r);
                }
                cell.selectedCard = await focusDiff(page, ".data-table-card[data-state='selected']");
                cell.otherCard = await focusDiff(page, ".data-table-card.data-table-row-interactive:not([data-state='selected'])");
                cell.disable = await disable(page);
                await page.close();
            } finally {
                await ctx.close();
            }
        }
    }
} finally {
    await browser.close();
}
writeFileSync(outPath, JSON.stringify(out, null, 1));
console.log("wrote", outPath);
