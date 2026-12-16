// The toggle's plate on every frame of a mouse press, on a page slowed 1, 4 and 8 times, and
// what a press 0 to 60 ms after the first meets. Chromium only (the CDP throttle).
// Usage: guarded -- node probe-plate-slow.mjs LABEL
import { writeFileSync } from "node:fs";
import { chromium } from "/Users/mkbabb/Programming/glass-ui/node_modules/playwright/index.mjs";
import { build } from "/Users/mkbabb/Programming/glass-ui/node_modules/vite/dist/node/index.js";
import vue from "/Users/mkbabb/Programming/glass-ui/node_modules/@vitejs/plugin-vue/dist/index.mjs";
import tailwindcss from "/Users/mkbabb/Programming/glass-ui/node_modules/@tailwindcss/vite/dist/index.mjs";
const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-1";
const T = `${L}/trees/t`;
const label = process.argv[2];
const built = await build({ configFile: false, logLevel: "silent", root: T, plugins: [tailwindcss(), vue()], resolve: { alias: { "@glass": `${T}/src` } }, define: { "process.env.NODE_ENV": JSON.stringify("production") },
    build: { write: false, minify: false, cssCodeSplit: false, lib: { entry: `${T}/tests/components/dark-mode-toggle/theme-turn.fixture.ts`, formats: ["iife"], name: "fixture" } } });
let js = "", css = "";
for (const o of [built].flat()) for (const f of o.output) f.type === "chunk" ? (js += f.code) : f.fileName.endsWith(".css") && (css += f.source);
const browser = await chromium.launch();
const out = {};
try {
    for (const rate of (process.argv[3] ?? '1,4,8').split(',').map(Number)) for (const dt of [false, true]) for (const gap of (process.argv[4] ?? '0,20,40,60').split(',').map(Number)) {
        const ctx = await browser.newContext({ viewport: { width: 900, height: 900 }, colorScheme: "light" });
        try {
            const page = await ctx.newPage();
            await page.setContent(`<style>${css}</style>`);
            await page.addScriptTag({ content: js });
            await page.evaluate((d) => window.fixture.mount({ disableTransitions: d }), dt);
            // A long page, so the restyle costs what a site's does.
            await page.evaluate(() => { const m = document.createElement("section"); m.innerHTML = "<p class='glass-resting'>words <b>and</b> more</p>".repeat(1500); document.body.append(m); });
            await page.waitForTimeout(400);
            const cdp = await ctx.newCDPSession(page);
            await cdp.send("Emulation.setCPUThrottlingRate", { rate });
            const at = (id) => page.evaluate((i) => { const r = document.getElementById(i).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, id);
            const [x, y] = await at("toggle");
            await page.mouse.move(x, y); await page.waitForTimeout(500);
            if (process.argv[5]) console.log(JSON.stringify(await page.evaluate(([x, y]) => ({ xy: [x, y], hit: document.elementFromPoint(x, y)?.outerHTML.slice(0, 80), hovered: [...document.querySelectorAll(":hover")].map((e) => e.tagName + "#" + e.id), ids: document.querySelectorAll("#toggle").length, before: [getComputedStyle(document.getElementById("toggle"), "::before").content, getComputedStyle(document.getElementById("toggle"), "::before").opacity], hoverMedia: matchMedia("(hover: hover)").matches, rect: JSON.stringify(document.getElementById("toggle").getBoundingClientRect()) }), [x, y])));
            await page.evaluate(() => { window.ev = []; for (const k of ["pointerdown", "click"]) addEventListener(k, (e) => ev.push([k, Math.round(performance.now()), e.isTrusted, e.target.closest?.("button")?.id ?? e.target.tagName]), true);
                window.tr = (async () => { const r = [], t0 = performance.now(), el = document.getElementById("toggle"); while (performance.now() - t0 < 1500) { const s = getComputedStyle(el, "::before"); r.push([Math.round(performance.now() - t0), +(+s.opacity).toFixed(3), s.scale, el.matches(":hover"), document.documentElement.hasAttribute("data-glass-theme-turn"), el.matches(":focus-visible"), el.matches(":focus")]); await new Promise((r) => requestAnimationFrame(r)); } return r; })(); });
            await page.mouse.down(); await page.mouse.up();
            if (gap) await page.waitForTimeout(gap);
            await page.mouse.down(); await page.mouse.up();
            const rows = await page.evaluate(() => window.tr);
            await page.waitForTimeout(800);
            const t = rows.filter((r) => r[4]);
            out[`x${rate} dt=${dt} gap=${gap}`] = { min: Math.min(...rows.map((r) => r[1])), scale: Math.min(...rows.map((r) => (r[2] === "none" ? 1 : +r[2]))), changes: rows.filter((r, i) => !i || r.slice(1).join() !== rows[i - 1].slice(1).join()).map((r) => r.join(' ')), unhovered: rows.filter((r) => !r[3]).length, turn: t.length ? t.at(-1)[0] - t[0][0] : 0, light: await page.evaluate(() => !document.documentElement.classList.contains("dark")), ev: await page.evaluate(() => ev.map((e) => [e[0], e[1] - ev[0][1], e[2] ? "" : "given", e[3]].join(" ").trim())) };
        } finally { await ctx.close(); }
    }
} finally { await browser.close(); }
writeFileSync(`${L}/readings/probe/plate-slow-${label}.json`, JSON.stringify(out, null, 1));
for (const [k, v] of Object.entries(out)) console.log(k, JSON.stringify(v));
