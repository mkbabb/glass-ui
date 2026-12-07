// probe.mjs <engine> <out.json> [reduced 0|1] [forced 0|1] [schemes]: the round 2 critic's sweep over
// trees/crit2/w-{base,cure}, served by a route on a fake host, so no server runs. For every focusable
// control on the r2 and crit2 mounts it finds the element whose outline the keyboard focus inks, and reads
// that outline per frame as focus comes and as it goes: alpha, offset, width and style. It also reads a
// few state cells. One browser per run, a fresh context per tree and scheme; page, context and browser
// closed in finally.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const T = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/rings-1121/trees/crit2";
const [engine = "chromium", outPath, reduced = "0", forced = "0", schemeArg = "light,dark"] = process.argv.slice(2);
const req = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = req("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function route(ctx, tree) {
    const dist = join(T, `w-${tree}`);
    return ctx.route(`http://${tree}.test/**`, (rt) => {
        let p = new URL(rt.request().url()).pathname.replace(/^\/w\/?/, "");
        if (!p || p.endsWith("/")) p += "index.html";
        const f = join(dist, p);
        if (!existsSync(f)) return rt.fulfill({ status: 404, body: "" });
        return rt.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": TYPES[extname(f)] ?? "application/octet-stream" } });
    });
}

const HELPERS = `
window.__alpha = (c, s) => {
    if (s === "none" || !c || c === "transparent") return 0;
    let m = c.match(/\\/\\s*([\\d.]+%?)\\s*\\)$/);
    if (m) return m[1].endsWith("%") ? parseFloat(m[1]) / 100 : parseFloat(m[1]);
    m = c.match(/^rgba\\(([^)]*)\\)$/);
    if (m) return parseFloat(m[1].split(",")[3]);
    return 1;
};
window.__focusables = () => [...document.querySelectorAll('button, [tabindex], input, a[href], [role=slider], [role=tab], [role=radio], [role=switch], [role=checkbox]')]
    .filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && e.tabIndex >= 0 && !e.disabled && !e.closest('[data-state=closed][role=dialog], [hidden]'); });
window.__cands = (f) => {
    const out = new Set([f]);
    let a = f.parentElement;
    for (let i = 0; i < 4 && a; i++, a = a.parentElement) out.add(a);
    for (const d of f.querySelectorAll('*')) { out.add(d); if (out.size > 60) break; }
    const sl = f.closest('.glass-slider');
    if (sl) for (const t of sl.querySelectorAll('.slider-track')) out.add(t);
    return [...out];
};
window.__read = (el, pseudo) => {
    const cs = getComputedStyle(el, pseudo);
    return { a: Math.round(window.__alpha(cs.outlineColor, cs.outlineStyle) * 100) / 100, s: cs.outlineStyle, w: cs.outlineWidth, o: cs.outlineOffset, c: cs.outlineColor };
};
window.__name = (el) => (el.id ? '#' + el.id : '') + '.' + [...el.classList].slice(0, 3).join('.') + '<' + el.tagName.toLowerCase() + '>';
`;

/* One focusable: per-frame reads of every candidate as focus comes and as it goes. */
async function sweepOne(page, i) {
    await page.keyboard.press("Shift");
    return page.evaluate(async (i) => {
        const f = window.__focusables()[i];
        if (!f) return null;
        f.scrollIntoView({ block: "center" });
        const raf = () => new Promise((r) => requestAnimationFrame(() => r()));
        const cands = window.__cands(f);
        const pseud = cands.filter((e) => e.matches('.command__input-wrapper'));
        const readAll = () => [...cands.map((e) => window.__read(e)), ...pseud.map((e) => window.__read(e, '::after'))];
        if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur();
        await new Promise((r) => setTimeout(r, 250));
        const rest = readAll();
        const inF = [];
        f.focus();
        for (let k = 0; k < 14; k++) { await raf(); inF.push(readAll()); }
        await new Promise((r) => setTimeout(r, 250));
        const fv = f.matches(':focus-visible');
        const foc = readAll();
        const outF = [];
        f.blur();
        for (let k = 0; k < 16; k++) { await raf(); outF.push(readAll()); }
        await new Promise((r) => setTimeout(r, 250));
        const after = readAll();
        const names = [...cands.map((e) => window.__name(e)), ...pseud.map((e) => window.__name(e) + '::after')];
        const rings = [];
        foc.forEach((fr, j) => {
            const r = rest[j];
            if (fr.s !== 'none' && fr.a > 0.2 && parseFloat(fr.w) > 0 && !(r.s !== 'none' && r.a > 0.2)) {
                rings.push({
                    el: names[j], rest: r, focus: fr, after: after[j],
                    inA: inF.map((x) => x[j].a), outA: outF.map((x) => x[j].a),
                    outO: outF.map((x) => x[j].o), outW: outF.map((x) => x[j].w), outS: outF.map((x) => x[j].s),
                });
            }
        });
        return { f: window.__name(f), fv, rings };
    }, i);
}

async function cells(page, tree) {
    const c = {};
    // the quiet toggle that is on: rest, hover, held
    const fill = (sel) => page.evaluate((s) => getComputedStyle(document.querySelector(s)).backgroundColor, sel);
    for (const sel of ["#r-quiet-on", "#r-quiet-off"]) {
        const el = await page.$(sel);
        if (!el) continue;
        await el.scrollIntoViewIfNeeded();
        await page.mouse.move(5, 5);
        await sleep(400);
        const rest = await fill(sel);
        const b = await el.boundingBox();
        await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
        await sleep(400);
        const hover = await fill(sel);
        await page.mouse.down();
        await sleep(400);
        const held = await fill(sel);
        await page.mouse.up();
        await page.mouse.move(5, 5);
        await sleep(300);
        c[sel] = { rest, hover, held };
    }
    // the disabled Switch's thumb per frame as disabled flips
    c.disable = await page.evaluate(async () => {
        const th = document.querySelector("#r-switch .switch__thumb");
        if (!th || !window.__m?.disable) return { found: false };
        const raf = () => new Promise((r) => requestAnimationFrame(() => r()));
        const run = async (v) => {
            const out = [];
            window.__m.disable(v);
            for (let i = 0; i < 16; i++) { await raf(); const cs = getComputedStyle(th); out.push(cs.backgroundColor + '|' + cs.boxShadow.slice(0, 30)); }
            return out;
        };
        const on = await run(true);
        await new Promise((r) => setTimeout(r, 600));
        const off = await run(false);
        return { on: new Set(on).size, off: new Set(off).size };
    });
    c.badges = await page.evaluate(() => ["sm", "md", "lg"].map((s) => { const e = document.querySelector('#x-badge-' + s); return e ? Math.round(e.getBoundingClientRect().height * 10) / 10 : null; }));
    return c;
}

const out = { engine, reduced, forced, runs: {} };
const browser = await pw[engine].launch({ headless: true });
try {
    for (const scheme of schemeArg.split(",")) {
        for (const tree of ["base", "cure"]) {
            for (const mount of ["r2", "crit2"]) {
                const ctx = await browser.newContext({
                    viewport: { width: 1280, height: 1000 }, deviceScaleFactor: 1, colorScheme: scheme,
                    reducedMotion: reduced === "1" ? "reduce" : "no-preference",
                    forcedColors: forced === "1" ? "active" : "none",
                });
                try {
                    await route(ctx, tree);
                    await ctx.addInitScript(HELPERS);
                    const page = await ctx.newPage();
                    await page.goto(`http://${tree}.test/w/?c=${mount}${scheme === "dark" ? "&scheme=dark" : ""}`, { timeout: 20000 });
                    await page.waitForFunction(() => window.__ready === true || window.__error, null, { timeout: 20000 });
                    const err = await page.evaluate(() => window.__error);
                    if (err) throw new Error(err);
                    const n = await page.evaluate(() => window.__focusables().length);
                    const sweep = [];
                    for (let i = 0; i < n; i++) sweep.push(await sweepOne(page, i));
                    const key = `${tree}-${scheme}-${mount}`;
                    out.runs[key] = { n, dark: await page.evaluate(() => document.documentElement.classList.contains("dark")), sweep, cells: forced === "1" ? null : await cells(page, tree) };
                    console.log(key, n);
                    await page.close();
                } finally {
                    await ctx.close();
                }
            }
        }
    }
} finally {
    await browser.close();
}
writeFileSync(outPath, JSON.stringify(out));
console.log("wrote", outPath);
