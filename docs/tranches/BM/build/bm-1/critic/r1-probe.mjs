// The critic's round 1 probe. Usage: node r1-probe.mjs base|cure chromium|webkit
import { writeFileSync } from "node:fs";
import { chromium, webkit } from "/Users/mkbabb/Programming/glass-ui/node_modules/playwright/index.mjs";
import { build } from "/Users/mkbabb/Programming/glass-ui/node_modules/vite/dist/node/index.js";
import vue from "/Users/mkbabb/Programming/glass-ui/node_modules/@vitejs/plugin-vue/dist/index.mjs";
import tailwindcss from "/Users/mkbabb/Programming/glass-ui/node_modules/@tailwindcss/vite/dist/index.mjs";
import pngjs from "/Users/mkbabb/Programming/glass-ui/node_modules/pngjs/lib/png.js";
const { PNG } = pngjs;
const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-1";
const [side, eng] = process.argv.slice(2);
const root = side === "base" ? `${L}/trees/c1/basesrc` : `${L}/trees/c1`;
const out = { side, eng };
const built = await build({
    configFile: false, logLevel: "warn", root,
    plugins: [tailwindcss(), vue()],
    resolve: { alias: { "@glass": `${root}/src`, "@sheet": `${root}/tests/components/dark-mode-toggle/theme-turn.fixture.css` } },
    define: { "process.env.NODE_ENV": JSON.stringify("production") },
    build: { write: false, minify: false, cssCodeSplit: false, lib: { entry: `${L}/critic/r1.fixture.ts`, formats: ["iife"], name: "fixture" } },
});
let js = "", css = "";
for (const o of [built].flat()) for (const f of o.output) f.type === "chunk" ? (js += f.code) : f.fileName.endsWith(".css") && (css += f.source);
const browser = await (eng === "webkit" ? webkit : chromium).launch();
async function on(opts, how, body) {
    const ctx = await browser.newContext({ viewport: { width: 900, height: 700 }, colorScheme: "light", ...opts });
    try {
        const page = await ctx.newPage();
        page.on("pageerror", (e) => (out.errors ??= []).push(String(e)));
        await page.route("**/*", (r) => r.fulfill({ contentType: "text/html", body: "<!doctype html><html><head></head><body></body></html>" }));
        await page.goto("http://glass.test/");
        await page.addStyleTag({ content: css });
        if (how.before) await page.evaluate(how.before);
        await page.addScriptTag({ content: js });
        await page.evaluate((h) => window.fixture.mount(h), { named: how.named, field: how.field, dt: how.dt });
        await page.waitForTimeout(500);
        return await body(page);
    } finally { await ctx.close(); }
}
const centre = (page, id) => page.evaluate((i) => { const r = document.getElementById(i).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, id);
const dark = (page) => page.evaluate(() => document.documentElement.classList.contains("dark"));
// What the pointer meets on every frame, the toggle's plate and the class.
const trace = (page, x, y, ms) => page.evaluate(([x, y, ms]) => { window.__t = (async () => {
    const t = document.getElementById("t"), rows = [], t0 = performance.now();
    while (performance.now() - t0 < ms) {
        const p = getComputedStyle(t, "::before"), s = getComputedStyle(t);
        rows.push({ t: Math.round(performance.now() - t0), hit: (document.elementFromPoint(x, y) || {}).id || (document.elementFromPoint(x, y) || {}).tagName, hover: t.matches(":hover"), op: +p.opacity, sc: p.scale, bg: s.backgroundColor, vt: (() => { try { return document.documentElement.matches(":active-view-transition") } catch { return null } })(), dark: document.documentElement.classList.contains("dark") });
        await new Promise((r) => requestAnimationFrame(r));
    }
    return rows; })(); }, [x, y, ms]);
try {
    // 1. A real pointer: the second press on the toggle `gap` ms after the first.
    for (const gap of [60, 100, 150]) for (const touch of [false, true]) out[`second press ${gap} touch=${touch}`] = await on({ hasTouch: touch }, {}, async (page) => {
        const [x, y] = await centre(page, "t");
        const press = () => touch ? page.touchscreen.tap(x, y) : (async () => { await page.mouse.down(); await page.mouse.up(); })();
        await page.evaluate(() => { window.__c = []; addEventListener("click", (e) => window.__c.push([Math.round(performance.now()), e.target.id || e.target.tagName, document.documentElement.matches(":active-view-transition")]), true); });
        if (!touch) { await page.mouse.move(x, y, { steps: 3 }); await page.waitForTimeout(400); }
        await press(); await page.waitForTimeout(gap); await press();
        await page.waitForTimeout(900);
        const c = await page.evaluate(() => window.__c);
        return { endsDark: await dark(page), clicks: c, gap: c[1] ? c[1][0] - c[0][0] : null };
    });
    // 2. A press on another control during the turn.
    out["other control during the turn"] = await on({}, {}, async (page) => {
        const [x, y] = await centre(page, "t"), [a, b] = await centre(page, "other");
        await page.mouse.move(x, y); await page.mouse.down(); await page.mouse.up();
        await page.waitForTimeout(50); await page.mouse.move(a, b); await page.mouse.down(); await page.mouse.up();
        await page.waitForTimeout(600);
        return { clicks: await page.evaluate(() => window.reads.clicks.length) };
    });
    // 3. The plate under a pointer that stays.
    for (const motion of ["no-preference", "reduce"]) out[`plate through a press, ${motion}`] = await on({ reducedMotion: motion }, {}, async (page) => {
        const [x, y] = await centre(page, "t");
        await page.mouse.move(x, y, { steps: 3 }); await page.waitForTimeout(500);
        await trace(page, x, y, 900);
        await page.waitForTimeout(60); await page.mouse.down(); await page.mouse.up();
        const rows = await page.evaluate(() => window.__t);
        return { minOpacity: Math.min(...rows.map((r) => r.op)), minScale: Math.min(...rows.map((r) => r.sc === "none" ? 1 : +r.sc)), hoverLostFrames: rows.filter((r) => !r.hover).length, hits: [...new Set(rows.map((r) => r.hit + "/" + (r.vt ? "vt" : "-")))], rows: rows.filter((r, i) => !i || r.hover !== rows[i - 1].hover || r.vt !== rows[i - 1].vt || Math.abs(r.op - rows[i - 1].op) > 0.02) };
    });
    // 4. Reads of the palette after a system scheme change, and after a toggle.
    for (const how of ["system", "toggle", "storage"]) out[`reads after ${how}`] = await on({}, { field: true }, async (page) => {
        const want = await page.evaluate(() => getComputedStyle(document.getElementById("probe")).color);
        await page.evaluate(() => { window.reads.field = []; window.reads.sync = []; });
        if (how === "system") await page.emulateMedia({ colorScheme: "dark" });
        else if (how === "toggle") await page.evaluate(() => document.getElementById("t").click());
        else await page.evaluate(() => { try { window.dispatchEvent(new StorageEvent("storage", { key: "vueuse-color-scheme", newValue: "dark", oldValue: "auto", storageArea: localStorage })); } catch (e) { window.reads.err = String(e); } });
        await page.waitForTimeout(900);
        const r = await page.evaluate(() => ({ ...window.reads, now: getComputedStyle(document.getElementById("probe")).color }));
        return { light: want, dark: r.now, endsDark: await dark(page), sync: r.sync, field: r.field, err: r.err };
    });
} finally { await browser.close(); }
writeFileSync(`${L}/critic/r1-${side}-${eng}.json`, JSON.stringify(out, null, 1));
for (const [k, v] of Object.entries(out)) { const { rows, ...rest } = Object(v); console.log(k, typeof v === "string" ? v : JSON.stringify(rest), rows ? `plate opacity: ${rows.map((r) => r.t + ":" + r.op.toFixed(2)).join(" ")}` : ""); }
