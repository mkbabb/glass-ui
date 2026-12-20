// mixcells13m.mjs: MEASURE-13 part M. The mix-crash lane's tools/dock-cells.mjs (read-only in design/mix-crash-1131), copied, with
// one change: an engine named webkit-<revision> launches that installed WebKit build (2287, 2311, 2370, 2388); `webkit`
// is still 2311, the build Playwright 1.61.1 resolves. Its header:
// dock-cells.mjs <engine> <label> <port> <out.json> [filter]
// The dock edge mix on the lane's harness (tests-visual/mix-crash/mix-harness.html), one
// fresh context per cell: a GlassDock whose root carries the host colours of the cell,
// light and dark, live and static. Each cell reads whether the page crashes, and if it
// lives, the plate edge at rest folded, at a forced t of 0, 0.5 and 1, open at rest, and
// on every frame of a fold. The browser and every context close in finally.
// engine: webkit (2311, the build Playwright 1.61.1 resolves), webkit-2287, chromium.
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";

const [engine = "webkit", label = "base", port = "5791", out, filter] = process.argv.slice(2);
const exe = /^webkit-\d+$/.test(engine) ? `${process.env.HOME}/Library/Caches/ms-playwright/${engine}/pw_run.sh` : undefined;
const type = engine === "chromium" ? chromium : webkit;

const V = {
    mixA: "color-mix(in srgb, var(--foreground) 55%, transparent)",
    mixB: "color-mix(in oklab, rgb(0 0 200) 40%, rgb(0 160 0 / 0.5))",
    mixW: "color-mix(in oklab, oklch(55% 0.11 82) calc(var(--mix-share) * 100%), oklch(from oklch(55% 0.11 82) l c h / 0.5))",
    rel: "oklch(from oklch(55% 0.11 82) l c h / 0.618)",
    red: "rgb(200 0 0 / 0.5)",
    blue: "rgb(0 0 200 / 0.5)",
};
// e, c: the end knobs; d, f: --glass-border-dock, --glass-border-floating.
const sets = [
    ["none", {}],
    ["e mix", { e: V.mixA }],
    ["c mix", { c: V.mixB }],
    ["d mix", { d: V.mixA }],
    ["f mix", { f: V.mixB }],
    ["e+c mix", { e: V.mixA, c: V.mixB }],
    ["d+f mix", { d: V.mixA, f: V.mixB }],
    ["e+f mix", { e: V.mixA, f: V.mixB }],
    ["c+d mix", { c: V.mixB, d: V.mixA }],
    ["e+d mix", { e: V.mixA, d: V.mixB }],
    ["c+f mix", { c: V.mixB, f: V.mixA }],
    ["site: e=c the same calc() mix", { e: V.mixW, c: V.mixW }],
    ["all four mix", { e: V.mixA, c: V.mixB, d: V.mixW, f: V.mixA }],
    ["e=c relative (daraksha)", { e: V.rel, c: V.rel }],
    ["e+c literal", { e: V.red, c: V.blue }],
];
const cells = [];
for (const [name, knobs] of sets)
    for (const mode of ["live", "static"])
        for (const theme of ["light", "dark"]) cells.push({ name, knobs, mode, theme, capsule: false });
for (const [name, knobs] of sets.filter(([n]) => n === "site: e=c the same calc() mix" || n === "d+f mix" || n === "none"))
    for (const theme of ["light", "dark"]) cells.push({ name, knobs, mode: "live", theme, capsule: true });

// --dock-expand-t reads as a number at rest and as `calc(1 - x)` through a morph.
export const tOf = (v) => {
    const m = String(v ?? "").match(/^calc\(1 - ([\d.e-]+)\)$/);
    return m ? 1 - Number(m[1]) : Number(v);
};

const url = (c) => {
    const q = new URLSearchParams();
    for (const [k, v] of Object.entries(c.knobs)) q.set(k, v);
    if (c.theme === "dark") q.set("theme", "dark");
    if (c.mode === "static") q.set("mode", "static");
    if (c.capsule) q.set("capsule", "1");
    return `http://127.0.0.1:${port}/tests-visual/mix-crash/mix-harness.html?${q}`;
};

const browser = await type.launch(exe ? { executablePath: exe } : {});
const version = browser.version();
const rows = [];
try {
    for (const cell of cells) {
        const id = `${cell.name} | ${cell.mode}${cell.capsule ? " capsule" : ""} | ${cell.theme}`;
        if (filter && !id.includes(filter)) continue;
        const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: "no-preference" });
        const row = { id, ...cell, crashed: false, error: null, warnings: [] };
        try {
            const page = await ctx.newPage();
            page.on("crash", () => (row.crashed = true));
            page.on("console", (m) => {
                if (m.type() === "warning" && m.text().startsWith("[GlassDock] the edge mixes ")) row.warnings.push(m.text());
            });
            try {
                await page.goto(url(cell), { timeout: 15000 });
                await page.locator(".mix-dock .dock-plate").first().waitFor({ timeout: 8000 });
                await page.waitForTimeout(500);
                row.folded = await page.evaluate(() => window.__mix.read());
                row.forced = await page.evaluate(() => ({ t0: window.__mix.at(0), t05: window.__mix.at(0.5), t1: window.__mix.at(1) }));
                row.refs = await page.evaluate((k) => Object.fromEntries(Object.entries(k).map(([n, v]) => [n, window.__mix.ref(v)])), cell.knobs);
                await page.evaluate(() => window.__mix.open());
                await page.waitForTimeout(1100);
                row.open = await page.evaluate(() => window.__mix.read());
                // Every frame of a fold, until the plate rests at t = 0 or 1.2 s pass.
                row.fold = await page.evaluate(
                    () =>
                        new Promise((done) => {
                            const frames = [];
                            const t0 = performance.now();
                            window.__mix.fold();
                            const tick = () => {
                                const r = window.__mix.read()[0];
                                frames.push({ ms: Math.round(performance.now() - t0), t: r?.t, top: r?.top });
                                if (performance.now() - t0 < 1200) requestAnimationFrame(tick);
                                else done(frames);
                            };
                            requestAnimationFrame(tick);
                        }),
                );
                await page.waitForTimeout(200);
                row.after = await page.evaluate(() => window.__mix.read());
                // Held, as the root carries it under a pointer hold: the open end takes the
                // floating ring (morph.css), at a forced t of 1 and 0.
                if (process.env.CELL_HELD) {
                    await page.evaluate(() => document.querySelector(".mix-dock").setAttribute("data-held", ""));
                    await page.waitForTimeout(250);
                    row.held = await page.evaluate(() => ({ t1: window.__mix.at(1), t0: window.__mix.at(0) }));
                }
            } catch (e) {
                row.error = String(e?.message ?? e).split("\n")[0];
            }
        } finally {
            await ctx.close().catch(() => {});
        }
        rows.push(row);
        const mid = row.fold?.filter((f) => tOf(f.t) > 0.05 && tOf(f.t) < 0.95).length ?? 0;
        console.log(`${row.crashed ? "CRASH" : row.error ? "ERROR" : "alive"} | ${id} | folded ${row.folded?.[0]?.top ?? "-"} | open ${row.open?.[0]?.top ?? "-"} | mid-fold frames ${mid}${row.held ? " | held " + row.held.t1[0] : ""} | warned ${row.warnings.length}${row.error ? " | " + row.error : ""}`);
    }
} finally {
    await browser.close().catch(() => {});
}
if (out) writeFileSync(out, JSON.stringify({ engine, version, label, at: new Date().toISOString(), rows }, null, 1));
