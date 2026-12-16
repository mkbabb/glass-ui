// cells.mjs <engine> <label> <port> <out.json>
// The critic's cells on tests-visual/crit/crit-harness.html: one fresh context per cell;
// whether the page dies, the development build's warnings, the edge at a forced t of 0,
// 0.5 and 1, held, and (darkonly) after a turn to dark. The browser and every context
// close in finally. engine: chromium, webkit (the build Playwright 1.61.1 resolves, 2311),
// webkit-2287, webkit-2370, webkit-2388 (the cached builds, by executablePath).
import { writeFileSync } from "node:fs";

const [engine = "webkit", label = "base", port = "5841", out] = process.argv.slice(2);
const build = engine.match(/^webkit-(\d+)$/)?.[1];
// A newer WebKit build speaks its own Playwright's protocol: glass's 1.61.1 hung on 2388.
// 2370 and 2388 are driven by the playwright-core that installed them (read-only).
const DRIVER = {
    2370: "/Users/mkbabb/Programming/gregg/node_modules/playwright-core/index.mjs",
    2388: "/Users/mkbabb/Programming/speedtest/node_modules/playwright-core/index.mjs",
};
const { chromium, webkit } = await import(DRIVER[build] ?? "playwright");
const exe = build ? `${process.env.HOME}/Library/Caches/ms-playwright/webkit-${build}/pw_run.sh` : undefined;
const type = engine === "chromium" ? chromium : webkit;

const V = {
    mixA: "color-mix(in srgb, var(--foreground) 55%, transparent)",
    mixB: "color-mix(in oklab, rgb(0 0 200) 40%, rgb(0 160 0 / 0.5))",
    mixW: "color-mix(in oklab, oklch(55% 0.11 82) calc(var(--mix-share) * 100%), oklch(from oklch(55% 0.11 82) l c h / 0.5))",
    rel: "oklch(from oklch(55% 0.11 82) l c h / 0.618)",
    fg: "color-mix(in oklab, rgb(28 25 23) 92%, rgb(120 100 80))",
};
const cells = [
    ["none", {}],
    ["e+c mix", { e: V.mixA, c: V.mixB }],
    ["e+c mix", { e: V.mixA, c: V.mixB, theme: "dark" }],
    ["e+c mix", { e: V.mixA, c: V.mixB, mode: "static" }],
    ["d+f mix", { d: V.mixA, f: V.mixB }],
    ["site e=c calc mix", { e: V.mixW, c: V.mixW }],
    ["e mix alone", { e: V.mixA }],
    ["e=c relative", { e: V.rel, c: V.rel }],
    ["fg mix, no knob", { fg: V.fg }],
    ["fg mix, no knob", { fg: V.fg, mode: "static" }],
    ["fg mix, no dock", { fg: V.fg, nodock: "1" }],
    ["reg mix on both knobs", { reg: V.mixA }],
    ["e+c mix under .dark only, turned dark after mount", { e: V.mixA, c: V.mixB, darkonly: "1" }],
    ["e currentcolor, c mix", { e: "currentcolor", c: V.mixB }],
    ["capsule d+f mix", { d: V.mixA, f: V.mixB, capsule: "1" }],
];

const url = (q) => `http://127.0.0.1:${port}/tests-visual/crit/crit-harness.html?${new URLSearchParams(q)}`;

const browser = await type.launch(exe ? { executablePath: exe } : {});
const version = browser.version();
const rows = [];
try {
    for (const [name, q] of cells) {
        const id = `${name} | ${q.mode ?? "live"} | ${q.theme ?? "light"}`;
        const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: "no-preference" });
        const row = { id, q, crashed: false, error: null, warnings: [] };
        try {
            const page = await ctx.newPage();
            page.on("crash", () => (row.crashed = true));
            page.on("console", (m) => {
                if (m.type() === "warning" && m.text().startsWith("[GlassDock]")) row.warnings.push(m.text());
            });
            try {
                await page.goto(url(q), { timeout: 15000 });
                if (!q.nodock) await page.locator(".crit-dock .dock-plate").first().waitFor({ timeout: 8000 });
                await page.waitForTimeout(500);
                if (!q.nodock) {
                    row.at = await page.evaluate(() => ({ t0: window.__crit.at(0), t05: window.__crit.at(0.5), t1: window.__crit.at(1) }));
                    if (q.darkonly) {
                        await page.evaluate(() => window.__crit.dark(true));
                        await page.waitForTimeout(400);
                        row.dark = await page.evaluate(() => ({ t0: window.__crit.at(0), t05: window.__crit.at(0.5), t1: window.__crit.at(1) }));
                    }
                    await page.evaluate(() => document.querySelector(".crit-dock").setAttribute("data-held", ""));
                    await page.waitForTimeout(300);
                    row.held = await page.evaluate(() => ({ t0: window.__crit.at(0), t1: window.__crit.at(1) }));
                }
            } catch (e) {
                row.error = String(e?.message ?? e).split("\n")[0];
            }
        } finally {
            await ctx.close().catch(() => {});
        }
        rows.push(row);
        console.log(
            `${row.crashed ? "CRASH" : row.error ? "ERROR" : "alive"} | ${id} | t0 ${row.at?.t0?.[0] ?? "-"} | t.5 ${row.at?.t05?.[0] ?? "-"} | t1 ${row.at?.t1?.[0] ?? "-"}` +
                `${row.dark ? " | dark t.5 " + row.dark.t05[0] : ""}${row.held ? " | held " + row.held.t1[0] : ""} | warned ${row.warnings.length}${row.error ? " | " + row.error : ""}`,
        );
    }
} finally {
    await browser.close().catch(() => {});
}
if (out) writeFileSync(out, JSON.stringify({ engine, version, label, at: new Date().toISOString(), rows }, null, 1));
