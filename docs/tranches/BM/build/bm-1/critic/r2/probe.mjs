// Critic round 2's probe, on the critic's own tree (trees/c2), base or cure as the tree holds it.
// Usage: guarded -- node probe.mjs <engine> <label>
// 1. press: a press in the first frames of a turn on a control that answers pointerdown, and on a
//    text field, by a real mouse, at gaps of 0, 16 and 40 ms after the toggle's press, at CPU
//    rates 1 and 4 (Chromium only for 4).
// 2. apps: two Vue apps on one page, each with the toggle; the masks' ids, and the second app's
//    glyph read by pixels with the first app hidden.
import { writeFileSync, mkdirSync } from "node:fs";
import { PNG } from "/Users/mkbabb/Programming/glass-ui/node_modules/pngjs/lib/png.js";
import { chromium, webkit } from "/Users/mkbabb/Programming/glass-ui/node_modules/playwright/index.mjs";
import { build } from "/Users/mkbabb/Programming/glass-ui/node_modules/vite/dist/node/index.js";
import vue from "/Users/mkbabb/Programming/glass-ui/node_modules/@vitejs/plugin-vue/dist/index.mjs";
import tailwindcss from "/Users/mkbabb/Programming/glass-ui/node_modules/@tailwindcss/vite/dist/index.mjs";

const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-1";
const T = `${L}/trees/c2`;
const [engineName, label, only] = process.argv.slice(2);
const engine = engineName === "webkit" ? webkit : chromium;
const built = await build({
    configFile: false, logLevel: "silent", root: T, plugins: [tailwindcss(), vue()],
    resolve: { alias: { "@glass": `${T}/src` } },
    define: { "process.env.NODE_ENV": JSON.stringify("production") },
    build: { write: false, minify: false, cssCodeSplit: false,
        lib: { entry: `${T}/tests/components/dark-mode-toggle/theme-turn.fixture.ts`, formats: ["iife"], name: "fixture" } },
});
let js = "", css = "";
for (const o of [built].flat()) for (const f of o.output) f.type === "chunk" ? (js += f.code) : f.fileName.endsWith(".css") && (css += f.source);

const out = { engine: engineName, label, press: {}, apps: null };
const browser = await engine.launch();
const html = `<!doctype html><style>${css}</style>`;
async function page(ctx) {
    const p = await ctx.newPage();
    await p.route("**/*", (r) => r.fulfill({ contentType: "text/html", body: html }));
    await p.goto("http://glass.test/");
    await p.addScriptTag({ content: js });
    return p;
}
try {
    // 1. A press in the first frames of a turn.
    if (!only || only === "press") for (const rate of engineName === "chromium" ? [1, 4] : [1])
        for (const target of ["pd", "field"])
            for (const gap of [0, 16, 40]) {
                const ctx = await browser.newContext({ viewport: { width: 900, height: 900 }, colorScheme: "light" });
                try {
                    const p = await page(ctx);
                    await p.evaluate(() => window.fixture.mount({}));
                    await p.evaluate(() => {
                        const b = document.createElement("button");
                        b.id = "pd"; b.textContent = "Opens on press"; b.style.cssText = "position:fixed;left:600px;top:40px;width:160px;height:44px";
                        window.pd = 0; b.addEventListener("pointerdown", () => window.pd++);
                        const f = document.createElement("input");
                        f.id = "field"; f.style.cssText = "position:fixed;left:600px;top:120px;width:160px;height:32px";
                        document.body.append(b, f);
                        window.ev = [];
                        for (const k of ["pointerdown", "mousedown", "click"])
                            addEventListener(k, (e) => ev.push([k, e.isTrusted ? "" : "given", e.target.id || e.target.tagName]), true);
                    });
                    await p.waitForTimeout(500);
                    if (rate > 1) await (await ctx.newCDPSession(p)).send("Emulation.setCPUThrottlingRate", { rate });
                    const at = (id) => p.evaluate((i) => { const r = document.getElementById(i).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, id);
                    const [tx, ty] = await at("toggle");
                    const [ox, oy] = await at(target);
                    await p.mouse.move(tx, ty);
                    await p.waitForTimeout(200);
                    await p.mouse.down(); await p.mouse.up();
                    if (gap) await p.waitForTimeout(gap);
                    await p.mouse.move(ox, oy);
                    await p.mouse.down(); await p.mouse.up();
                    await p.waitForTimeout(900);
                    out.press[`x${rate} ${target} gap=${gap}`] = await p.evaluate(() => ({
                        dark: document.documentElement.classList.contains("dark"),
                        pd: window.pd,
                        focused: document.activeElement?.id || document.activeElement?.tagName,
                        ev: ev.map((e) => e.join(" ").trim()),
                    }));
                } finally { await ctx.close(); }
            }

    // 3. How long a second press waits to be handled, on a short and a long page: the first press
    //    turns the theme, the second (20 ms on) is on another control. `wait` is the time from the
    //    event's creation to its handler; `at` is when it was handled after the first press.
    out.latency = {};
    if (!only || only === "latency") for (const n of [0, 1500])
        for (const dt of [false, true]) {
            const ctx = await browser.newContext({ viewport: { width: 900, height: 900 }, colorScheme: "light" });
            try {
                const p = await page(ctx);
                await p.evaluate((d) => window.fixture.mount({ disableTransitions: d }), dt);
                await p.evaluate((n) => {
                    const m = document.createElement("section");
                    m.innerHTML = "<p class='glass-resting'>words <b>and</b> more</p>".repeat(n);
                    document.body.append(m);
                    const b = document.createElement("button");
                    b.id = "pd"; b.textContent = "Another"; b.style.cssText = "position:fixed;left:600px;top:40px;width:160px;height:44px;z-index:5";
                    document.body.append(b);
                    window.lat = [];
                    for (const k of ["pointerdown", "click"])
                        addEventListener(k, (e) => lat.push([k, e.target.closest?.("button")?.id || e.target.tagName, Math.round(performance.now()), Math.round(performance.now() - e.timeStamp), e.isTrusted ? "" : "given"]), true);
                }, n);
                await p.waitForTimeout(600);
                const at = (id) => p.evaluate((i) => { const r = document.getElementById(i).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, id);
                const runs = [];
                for (let i = 0; i < 3; i++) {
                    const [tx, ty] = await at("toggle");
                    const [ox, oy] = await at("pd");
                    await p.evaluate(() => (window.lat = []));
                    await p.mouse.move(tx, ty);
                    await p.waitForTimeout(150);
                    await p.mouse.down(); await p.mouse.up();
                    await p.waitForTimeout(20);
                    await p.mouse.move(ox, oy);
                    await p.mouse.down(); await p.mouse.up();
                    await p.waitForTimeout(900);
                    runs.push(await p.evaluate(() => { const t0 = lat[0][2]; return lat.map((e) => [e[0], e[1], e[2] - t0, e[3], e[4]].join(" ").trim()); }));
                }
                out.latency[`${n} panels dt=${dt}`] = runs;
            } finally { await ctx.close(); }
        }

    // 2. Two apps on one page, in light and dark: the masks' ids, and the second app's large
    //    glyph read at its centre, a ray's tip, the bite and the crescent, with the first app
    //    shown and then hidden (display: none).
    out.apps = {};
    for (const scheme of ["light", "dark"]) {
        const ctx = await browser.newContext({ viewport: { width: 900, height: 1400 }, colorScheme: scheme });
        try {
            const p = await page(ctx);
            await p.evaluate(() => { window.fixture.mount({}); window.fixture.mount({}); });
            await p.waitForTimeout(500);
            const ids = await p.evaluate(() => [...document.querySelectorAll("mask")].map((m) => m.id));
            const read = async () => {
                const g = await p.evaluate(() => {
                    const s = [...document.querySelectorAll("#big svg")].at(-1).getBoundingClientRect();
                    const at = (x, y) => [s.left + (x / 24) * s.width, s.top + (y / 24) * s.height];
                    return { centre: at(12, 12), ray: at(21.5, 12), bite: at(14, 10), crescent: at(8, 15), ground: [s.right + 40, s.top + 10] };
                });
                const png = PNG.sync.read(await p.screenshot());
                const px = ([x, y]) => { const i = (Math.round(y) * png.width + Math.round(x)) * 4; return [png.data[i], png.data[i + 1], png.data[i + 2]]; };
                return Object.fromEntries(Object.entries(g).map(([k, v]) => [k, px(v)]));
            };
            const shown = await read();
            await p.evaluate(() => { document.body.querySelector(":scope > div").style.display = "none"; });
            await p.waitForTimeout(200);
            const firstHidden = await read();
            out.apps[scheme] = { ids, unique: new Set(ids).size === ids.length, shown, firstHidden };
        } finally { await ctx.close(); }
    }
} finally {
    await browser.close();
}
mkdirSync(`${L}/critic/r2/probe`, { recursive: true });
writeFileSync(`${L}/critic/r2/probe/${label}${only ? "-" + only : ""}-${engineName}.json`, JSON.stringify(out, null, 1));
console.log(JSON.stringify(out, null, 1));
