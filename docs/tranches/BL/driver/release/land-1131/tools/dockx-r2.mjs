// dockx-r2.mjs <engine> <port> <out.json> [webkit build: 2370]
// The rest of the dock note's light-dark() rule, beside the critic's dockx.mjs (whose eleven
// cells read each arm on load): a light-dark() holds a mix or currentcolor only in a scheme
// whose arm does, so the crash comes on load in that scheme or at the turn to it.
// - an arm that is a relative colour of currentcolor, in its scheme and in the other;
// - the two knobs with their mixes in opposite arms (never both at once), in each scheme;
// - turns: load in the scheme whose arm is plain, read, then turn the page to the other
//   scheme by its class (glass's mode is the class) and read again.
// Live dock, fine, 1440. Values are dockx.mjs's. One browser per run, a new context per
// cell, both closed in finally; a 25 s watchdog per cell.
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
const relA = "rgb(from currentcolor r g b / 0.5)";
const relB = "rgb(from currentcolor r g b / 0.25)";
const fgMix = "color-mix(in oklab, rgb(28 25 23) 92%, rgb(120 100 80))";
const fgMixDark = "color-mix(in oklab, rgb(240 230 220) 92%, rgb(120 100 80))";

const ldMixPlain = { e: `light-dark(${mixA}, ${plainA})`, c: `light-dark(${mixB}, ${plainB})` };
const ldPlainMix = { e: `light-dark(${plainA}, ${mixA})`, c: `light-dark(${plainB}, ${mixB})` };
const ldRelPlain = { e: `light-dark(${relA}, ${plainA})`, c: `light-dark(${relB}, ${plainB})` };
const ldCross = { e: `light-dark(${mixA}, ${plainA})`, c: `light-dark(${plainB}, ${mixB})` };
const fgMixPlain = { fg: `light-dark(${fgMix}, rgb(240 230 220))` };
const fgPlainMix = { fg: `light-dark(rgb(28 25 23), ${fgMixDark})` };

// [name, query, scheme at load, scheme turned to (or null)]
const cells = [
    ["e+c light-dark(relative of currentcolor, plain), the relative colour not drawn", ldRelPlain, "dark", null],
    ["e+c light-dark(relative of currentcolor, plain), the relative colour drawn", ldRelPlain, "light", null],
    ["e light-dark(mix, plain), c light-dark(plain, mix): one end holds a mix", ldCross, "light", null],
    ["e light-dark(mix, plain), c light-dark(plain, mix): one end holds a mix", ldCross, "dark", null],
    ["none, turned", {}, "light", "dark"],
    ["none, turned", {}, "dark", "light"],
    ["e light-dark(mix, plain), c light-dark(plain, mix), turned", ldCross, "light", "dark"],
    ["e+c light-dark(mix, plain), turned to the mix", ldMixPlain, "dark", "light"],
    ["e+c light-dark(plain, mix), turned to the mix", ldPlainMix, "light", "dark"],
    ["root fg light-dark(mix, plain), no knob, turned to the mix", fgMixPlain, "dark", "light"],
    ["root fg light-dark(plain, mix), no knob, turned to the mix", fgPlainMix, "light", "dark"],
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
                if (turn) {
                    phase = "turn";
                    await page.evaluate((on) => window.__crit.dark(on), turn === "dark");
                    await page.waitForTimeout(1200);
                    row.afterTurn = await readEdge(page);
                    await page.evaluate(() => window.__crit.open());
                    await page.waitForTimeout(900);
                    await page.evaluate(() => window.__crit.fold());
                    await page.waitForTimeout(900);
                    row.afterTurnFold = await page.evaluate(() => window.__crit.read());
                }
            };
            const res = await Promise.race([body().then(() => ({})), new Promise((r) => setTimeout(() => r({ hung: true }), 25000))]);
            if (res.hung) {
                row.hung = true;
                throw new Error("the cell did not finish in 25 s");
            }
        } catch (e) {
            row.error = String(e).slice(0, 200);
            // A crash can reject the pending read before the page's crash event lands.
            await new Promise((r) => setTimeout(r, 500));
        } finally {
            if (!row.hung && (await closeIn(ctx.close(), 8000)) === "timeout") row.closeTimeout = true;
        }
        rows.push(row);
        writeFileSync(out, JSON.stringify({ engine, build: build ?? null, version: browser.version(), partial: true, rows }, null, 1));
        const state = row.crashed ? `CRASH at ${row.crashedAt}` : row.error ? "ERROR" : "draws";
        const edge = [row.atLoad && `load ${row.atLoad.scheme} t.5 ${row.atLoad.t05[0]}`, row.afterTurn && `turned ${row.afterTurn.scheme} t.5 ${row.afterTurn.t05[0]}`]
            .filter(Boolean)
            .join(" | ");
        console.log(`${state} | ${name} | ${theme}${turn ? " -> " + turn : ""}${edge ? " | " + edge : ""}${row.error && !row.crashed ? " | " + row.error : ""}`);
        if (row.closeTimeout || row.hung) {
            console.log(`STOP: ${row.hung ? "the read hung" : "the context did not close in 8 s"}; the cells after it are unread`);
            break;
        }
    }
} finally {
    await closeIn(browser.close(), 8000);
}
writeFileSync(out, JSON.stringify({ engine, build: build ?? null, version: browser.version(), rows }, null, 1));
process.exit(0);
