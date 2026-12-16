// dockx.mjs <engine> <port> <out.json> [webkit build: 2370]
// The dock text's "a light-dark() holds a mix when either arm does", read where it is decided:
// one arm a color-mix() and the other plain, the mix in the scheme drawn and in the scheme not
// drawn, on both knobs and on the root ink with no knob, live, light and dark, at 1440. A page
// that crashes says so. Controls: nothing set; both knobs a mix. One browser per run, a new
// context per cell, both closed in finally. Values are dock-cells.mjs's.
import { writeFileSync } from "node:fs";

const [engine, port, out, build] = process.argv.slice(2);
const CACHE = "/Users/mkbabb/Library/Caches/ms-playwright";
const pw = build === "2370" ? await import("/Users/mkbabb/Programming/gregg/node_modules/playwright-core/index.mjs") : await import("playwright");
const type = engine === "chromium" ? pw.chromium : pw.webkit;
const launch = { headless: true, ...(build ? { executablePath: `${CACHE}/webkit-${build}/pw_run.sh` } : {}) };

const mixA = "color-mix(in srgb, var(--foreground) 55%, transparent)";
const mixB = "color-mix(in oklab, rgb(0 0 200) 40%, rgb(0 160 0 / 0.5))";
const plainA = "rgb(28 25 23 / 0.3)";
const plainB = "rgb(240 230 220 / 0.1)";
const fgMix = "color-mix(in oklab, rgb(28 25 23) 92%, rgb(120 100 80))";
const fgMixDark = "color-mix(in oklab, rgb(240 230 220) 92%, rgb(120 100 80))";
// [name, query, scheme]: first the forms whose answer the text decides (the mix in the scheme
// not drawn), then the controls and the forms that hold a mix in the scheme drawn.
const ldMixPlain = { e: `light-dark(${mixA}, ${plainA})`, c: `light-dark(${mixB}, ${plainB})` };
const ldPlainMix = { e: `light-dark(${plainA}, ${mixA})`, c: `light-dark(${plainB}, ${mixB})` };
const fgMixPlain = { fg: `light-dark(${fgMix}, rgb(240 230 220))` };
const fgPlainMix = { fg: `light-dark(rgb(28 25 23), ${fgMixDark})` };
const cells = [
    ["none", {}, "light"],
    ["none", {}, "dark"],
    ["e+c light-dark(mix, plain), the mix not drawn", ldMixPlain, "dark"],
    ["e+c light-dark(plain, mix), the mix not drawn", ldPlainMix, "light"],
    ["root fg light-dark(mix, plain), no knob, the mix not drawn", fgMixPlain, "dark"],
    ["root fg light-dark(plain, mix), no knob, the mix not drawn", fgPlainMix, "light"],
    ["e+c mix (control)", { e: mixA, c: mixB }, "light"],
    ["e+c light-dark(mix, plain), the mix drawn", ldMixPlain, "light"],
    ["e+c light-dark(plain, mix), the mix drawn", ldPlainMix, "dark"],
    ["root fg light-dark(mix, plain), no knob, the mix drawn", fgMixPlain, "light"],
    ["root fg light-dark(plain, mix), no knob, the mix drawn", fgPlainMix, "dark"],
];
const url = (q) => `http://127.0.0.1:${port}/tests-visual/h/crit-harness.html?${new URLSearchParams(q)}`;

const rows = [];
const closeIn = (p, ms) => Promise.race([p.catch(() => {}), new Promise((r) => setTimeout(() => r("timeout"), ms))]);
const browser = await type.launch(launch);
try {
    for (const [name, q0, theme] of cells) {
            const q = { ...q0, ...(theme === "dark" ? { theme: "dark" } : {}) };
            const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: theme, reducedMotion: "no-preference" });
            const row = { cell: name, theme, crashed: false, error: null };
            try {
                const page = await ctx.newPage();
                page.on("crash", () => (row.crashed = true));
                const body = async () => {
                await page.goto(url(q), { timeout: 15000 });
                await page.locator(".crit-dock .dock-plate").first().waitFor({ timeout: 8000 });
                await page.waitForTimeout(500);
                row.at = await page.evaluate(() => ({ t0: window.__crit.at(0), t05: window.__crit.at(0.5), t1: window.__crit.at(1) }));
                await page.evaluate(() => window.__crit.open());
                await page.waitForTimeout(900);
                await page.evaluate(() => window.__crit.fold());
                await page.waitForTimeout(900);
                row.after = await page.evaluate(() => window.__crit.read());
                };
                const res = await Promise.race([body().then(() => ({})), new Promise((r) => setTimeout(() => r({ hung: true }), 25000))]);
                if (res.hung) { row.hung = true; throw new Error("the cell did not finish in 25 s"); }
            } catch (e) {
                row.error = String(e).slice(0, 200);
            } finally {
                if (!row.hung && (await closeIn(ctx.close(), 8000)) === "timeout") row.closeTimeout = true;
            }
            rows.push(row);
            writeFileSync(out, JSON.stringify({ engine, build: build ?? null, version: browser.version(), partial: true, rows }, null, 1));
            console.log(`${row.crashed ? "CRASH" : row.error ? "ERROR" : "draws"} | ${name} | ${theme}${row.at ? " | t.5 " + row.at.t05[0] : ""}${row.error && !row.crashed ? " | " + row.error : ""}`);
            if (row.closeTimeout || row.hung) { console.log(`STOP: ${row.hung ? "the read hung" : "the context did not close in 8 s"}; the cells after it are unread`); break; }
        }
} finally {
    await closeIn(browser.close(), 8000);
}
writeFileSync(out, JSON.stringify({ engine, build: build ?? null, version: browser.version(), rows }, null, 1));
process.exit(0);
