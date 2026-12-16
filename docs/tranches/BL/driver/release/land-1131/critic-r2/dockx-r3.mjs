// dockx-r3.mjs <engine> <port> <out.json> [webkit build: 2370]
// The dock text's scheme rule ("a light-dark() holds one only in a scheme whose arm does")
// composed with the other forms the same sentence names, which neither the build seat's nor
// the round-1 critic's cells read: a registered <color> holding a light-dark() with a mix in
// one arm (the form a site reaches for when it follows the note's advice to use a registered
// colour), a relative colour made from such a light-dark(), and a light-dark() whose one arm
// is currentcolor itself. Each in the scheme whose arm is plain and in the mix's, and the
// registered one turned into the mix's scheme by the page's class. Controls: nothing set;
// both knobs a mix; a registered plain colour. Live dock, fine 1440. Values are dockx.mjs's.
// One browser per run, a new context per cell, both closed in finally; a 25 s watchdog per cell.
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
const regMixPlain = { reg: `light-dark(${mixA}, ${plainA})` };
const relOfLd = { e: `rgb(from light-dark(${mixA}, ${plainA}) r g b / 0.5)`, c: `rgb(from light-dark(${mixB}, ${plainB}) r g b / 0.5)` };
const ldCurrent = { e: `light-dark(currentcolor, ${plainA})`, c: `light-dark(currentcolor, ${plainB})` };

// [name, query, scheme at load, scheme turned to (or null)]
const cells = [
    ["none", {}, "light", null],
    ["e+c mix (control)", { e: mixA, c: mixB }, "light", null],
    ["reg plain (control)", { reg: plainA }, "light", null],
    ["reg light-dark(mix, plain), the mix not drawn", regMixPlain, "dark", null],
    ["reg light-dark(mix, plain), the mix drawn", regMixPlain, "light", null],
    ["reg light-dark(mix, plain), turned to the mix", regMixPlain, "dark", "light"],
    ["e+c relative of light-dark(mix, plain), the mix not drawn", relOfLd, "dark", null],
    ["e+c relative of light-dark(mix, plain), the mix drawn", relOfLd, "light", null],
    ["e+c light-dark(currentcolor, plain), currentcolor not drawn", ldCurrent, "dark", null],
    ["e+c light-dark(currentcolor, plain), currentcolor drawn", ldCurrent, "light", null],
];
const url = (q) => `http://127.0.0.1:${port}/tests-visual/h/crit-harness.html?${new URLSearchParams(q)}`;
const readEdge = (page) =>
    page.evaluate(() => ({
        scheme: getComputedStyle(document.documentElement).colorScheme,
        dark: document.documentElement.classList.contains("dark"),
        t05: window.__crit.at(0.5),
    }));

const rows = [];
const closeIn = (p, ms) => Promise.race([p.catch(() => {}), new Promise((r) => setTimeout(() => r("timeout"), ms))]);
const browser = await type.launch(launch);
try {
    for (const [name, q0, theme, turn] of cells) {
        const q = { ...q0, ...(theme === "dark" ? { theme: "dark" } : {}) };
        const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: theme, reducedMotion: "no-preference" });
        const row = { cell: name, theme, turn, crashed: false, crashedAt: null, error: null };
        try {
            const page = await ctx.newPage();
            let phase = "load";
            page.on("crash", () => {
                row.crashed = true;
                row.crashedAt = phase;
            });
            const body = async () => {
                await page.goto(url(q), { timeout: 15000 });
                await page.locator(".crit-dock .dock-plate").first().waitFor({ timeout: 8000 });
                await page.waitForTimeout(500);
                row.atLoad = await readEdge(page);
                await page.evaluate(() => window.__crit.open());
                await page.waitForTimeout(900);
                await page.evaluate(() => window.__crit.fold());
                await page.waitForTimeout(900);
                row.afterFold = await page.evaluate(() => window.__crit.read());
                if (turn) {
                    phase = "turn";
                    await page.evaluate((d) => window.__crit.dark(d), turn === "dark");
                    await page.waitForTimeout(900);
                    row.afterTurn = await readEdge(page);
                    await page.evaluate(() => window.__crit.open());
                    await page.waitForTimeout(900);
                    await page.evaluate(() => window.__crit.fold());
                    await page.waitForTimeout(900);
                    row.afterTurnFold = await page.evaluate(() => window.__crit.read());
                }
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
        const where = row.crashed ? `CRASH at ${row.crashedAt}` : row.error ? "ERROR" : "draws";
        console.log(`${where} | ${name} | ${theme}${turn ? " -> " + turn : ""}${row.atLoad ? " | t.5 " + row.atLoad.t05[0] : ""}${row.afterTurn ? " | turned t.5 " + row.afterTurn.t05[0] : ""}${row.error && !row.crashed ? " | " + row.error : ""}`);
        if (row.closeTimeout || row.hung) { console.log(`STOP: ${row.hung ? "the read hung" : "the context did not close in 8 s"}; the cells after it are unread`); break; }
    }
} finally {
    await closeIn(browser.close(), 8000);
}
writeFileSync(out, JSON.stringify({ engine, build: build ?? null, version: browser.version(), rows }, null, 1));
process.exit(0);
