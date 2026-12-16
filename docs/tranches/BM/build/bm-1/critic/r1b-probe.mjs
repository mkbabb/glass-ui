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
    const w = () => {};
    const state = (page) => page.evaluate(() => ({ dark: document.documentElement.classList.contains("dark"), isDark: window.dark.isDark.value, mark: document.documentElement.getAttribute("data-glass-theme-turn"), noTransition: document.documentElement.classList.contains("no-transition"), vt: document.documentElement.matches(":active-view-transition") }));
    // 5. A second turn asked for, then a site's own transition starts inside the reversal.
    out["turn, back at 80 ms, the site's transition at 110 ms"] = await on({}, {}, async (page) => {
        await page.evaluate(async () => {
            window.dark.toggleDark(); await new Promise((r) => setTimeout(r, 80));
            window.dark.toggleDark(); await new Promise((r) => setTimeout(r, 30));
            document.startViewTransition(() => {});
        });
        await page.waitForTimeout(900); return { want: "light", ...(await state(page)) };
    });
    // 6. Two turns in one task, and the second before the pictures are ready, then skipped.
    out["two turns in one task"] = await on({}, {}, async (page) => { await page.evaluate(() => { window.dark.toggleDark(); window.dark.toggleDark(); }); await page.waitForTimeout(900); return { want: "light", ...(await state(page)) }; });
    out["two turns in one task, two elements of one name (the engine skips)"] = await on({}, {}, async (page) => {
        await page.evaluate(() => { document.getElementById("ground").style.viewTransitionName = "x"; document.getElementById("other").style.viewTransitionName = "x"; window.dark.toggleDark(); window.dark.toggleDark(); });
        await page.waitForTimeout(900); return { want: "light", ...(await state(page)) };
    });
    // 7. A third turn in the frame the old theme is written back.
    out["a third turn as the old theme is written back"] = await on({}, {}, async (page) => {
        const r = await page.evaluate(async () => {
            const root = document.documentElement; let n = 0, at = null;
            new MutationObserver(() => {
                if (root.classList.contains("dark")) return void (n = 1);
                if (n !== 1) return; n = 2;
                at = { vt: root.matches(":active-view-transition") };
                window.dark.toggleDark();
                queueMicrotask(() => queueMicrotask(() => (at.darkAtOnce = root.classList.contains("dark"))));
            }).observe(root, { attributeFilter: ["class"] });
            window.dark.toggleDark(); await new Promise((r) => setTimeout(r, 100)); window.dark.toggleDark();
            await new Promise((r) => setTimeout(r, 1500)); return at;
        });
        return { want: "dark", at: r, ...(await state(page)) };
    });
    out["a third turn, swept 180 to 225 ms"] = await on({}, {}, async (page) => {
        const rows = await page.evaluate(async () => {
            const root = document.documentElement, rows = [], wait = (ms) => new Promise((r) => { const t = performance.now(); (function f() { performance.now() - t >= ms ? r() : setTimeout(f, 0); })(); });
            for (let t = 180; t <= 225; t += 3) {
                const was = root.classList.contains("dark");
                window.dark.toggleDark(); await wait(100); window.dark.toggleDark(); await wait(t - 100); window.dark.toggleDark();
                await wait(900);
                rows.push({ t, landed: root.classList.contains("dark") !== was, mark: root.getAttribute("data-glass-theme-turn") });
                root.removeAttribute("data-glass-theme-turn");
            }
            return rows;
        });
        return { lost: rows.filter((r) => !r.landed).map((r) => r.t), stuckMark: rows.filter((r) => r.mark).map((r) => r.t) };
    });
    // 8. A site's own transition carrying the toggle, in an engine with no :active-view-transition.
    for (const old of [false, true]) out[`the toggle inside the site's update, ${old ? "no :active-view-transition" : "as shipped"}`] = await on({}, { before: old ? () => {
        const m = Element.prototype.matches; Element.prototype.matches = function (s) { if (s.includes("active-view-transition")) throw new SyntaxError("no"); return m.call(this, s); };
        delete Document.prototype.activeViewTransition;
    } : undefined }, async (page) => {
        return page.evaluate(async () => {
            const calls = []; const s = Document.prototype.startViewTransition; Document.prototype.startViewTransition = function (a) { const v = s.call(this, a); calls.push(v); return v; };
            const t0 = performance.now(); let ready = "ran";
            const v = document.startViewTransition(async () => { window.dark.toggleDark(); await new Promise((r) => setTimeout(r, 0)); });
            await v.ready.catch((e) => (ready = e.message)); await v.finished;
            return { transitionsStarted: calls.length, siteTransition: ready, siteLasted: Math.round(performance.now() - t0) };
        });
    });
    // 9. The toggle pressed while a site's transition animates: the ground, frame by frame, from screenshots of the paused pictures.
    const px = async (page, id) => { const [x, y] = await centre(page, id); const p = PNG.sync.read(await page.screenshot()); const i = (Math.round(y) * p.width + Math.round(x)) * 4; return [...p.data.subarray(i, i + 3)]; };
    out["a turn while a site's transition animates"] = await on({}, {}, async (page) => {
        await page.addStyleTag({ content: "::view-transition-group(*),::view-transition-old(*),::view-transition-new(*){animation-duration:1000ms!important;animation-timing-function:linear!important}" });
        await page.evaluate(async () => { const v = document.startViewTransition(() => {}); await v.ready; for (const a of document.getAnimations()) { a.pause(); a.currentTime = 700; } await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))); });
        const a = await px(page, "ground");
        await page.evaluate(async () => { window.dark.toggleDark(); await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))); });
        const b = await px(page, "ground"); await page.waitForTimeout(400); const c = await px(page, "ground");
        return { before: a, twoFramesAfter: b, later: c };
    });
    // 10. A named element through the theme's turn, its pixel at set times on the crossfade.
    for (const motion of ["no-preference", "reduce"]) out[`a named element through the turn, ${motion}`] = await on({ reducedMotion: motion }, { named: true }, async (page) => {
        const r = { before: [await px(page, "hero"), await px(page, "ground")], at: {} };
        await page.evaluate(async () => { window.dark.toggleDark(); for (let i = 0; i < 60; i++) { if (document.getAnimations().some((a) => (a.effect.pseudoElement || "").startsWith("::view-transition-new(hero"))) break; await new Promise((r) => requestAnimationFrame(r)); } window.__a = document.getAnimations().filter((a) => a.playState !== "finished"); for (const a of window.__a) a.pause(); });
        for (const t of [0, 60, 100, 140, 190]) { await page.evaluate(async (t) => { for (const a of window.__a) a.currentTime = Math.min(t, a.effect.getComputedTiming().endTime - 0.1); await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))); }, t); r.at[t] = [await px(page, "hero"), await px(page, "ground")]; }
        await page.evaluate(() => { for (const a of window.__a) a.play(); }); await page.waitForTimeout(700);
        r.after = [await px(page, "hero"), await px(page, "ground")]; return r;
    });
} finally { await browser.close(); }
writeFileSync(`${L}/critic/r1b-${side}-${eng}.json`, JSON.stringify(out, null, 1));
for (const [k, v] of Object.entries(out)) { const { rows, ...rest } = Object(v); console.log(k, typeof v === "string" ? v : JSON.stringify(rest), rows ? `plate opacity: ${rows.map((r) => r.t + ":" + r.op.toFixed(2)).join(" ")}` : ""); }
