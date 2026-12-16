// r3-cells.mjs <engine> <port> <out.json>
// Round 1's critic cells (critic-r1/cells.mjs, the same 15 host colour sets on the same
// page, a real GlassDock built from v11.3.0's src) with one more reading: a real fold.
// Each cell gets a fresh context. It reads whether the page dies, the edge at a forced t
// of 0, 0.5 and 1, then opens the dock and folds it again, reading the plate's t and edge
// on every frame, then the held edge. The browser and every context close in finally.
// engine: chromium and webkit (glass's playwright-core 1.61.1, so WebKit 2311);
// webkit-2336 and webkit-2359 (Playwright 1.62.0 and 1.63.0, installed into the session
// scratchpad by tools/r3-install.sh, each driven by its own playwright-core);
// webkit-2405 (Playwright 1.66.0's, installed the same way);
// webkit-2388 (Playwright 1.65.0's, read-only from another checkout).
import { writeFileSync } from "node:fs";

const [engine = "webkit", port = "5851", out] = process.argv.slice(2);
const build = engine.match(/^webkit-(\d+)$/)?.[1];
const S = "/private/tmp/claude-504/s/988127592248/scratchpad/pw";
const CACHE = `${process.env.HOME}/Library/Caches/ms-playwright`;
const GLASS = "/Users/mkbabb/Programming/glass-ui/node_modules/playwright-core/index.mjs";
const DRIVER = {
    2336: `${S}/1.62.0/package/index.mjs`,
    2359: `${S}/1.63.0/package/index.mjs`,
    2405: `${S}/1.66.0/package/index.mjs`,
    2388: "/Users/mkbabb/Programming/speedtest/node_modules/playwright-core/index.mjs",
};
const EXE = {
    2336: `${S}/browsers/webkit-2336/pw_run.sh`,
    2359: `${S}/browsers/webkit-2359/pw_run.sh`,
    2405: `${S}/browsers/webkit-2405/pw_run.sh`,
    2388: `${CACHE}/webkit-2388/pw_run.sh`,
};
const { chromium, webkit } = await import(DRIVER[build] ?? GLASS);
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

// In the page: run fn (open or fold), then read the first plate's t and edge each frame.
const frames = (which) =>
    new Promise((done) => {
        const seen = [];
        const end = performance.now() + 1400;
        window.__crit[which]();
        const tick = () => {
            const r = window.__crit.read()[0];
            if (r) seen.push([r.t, r.top]);
            performance.now() < end ? requestAnimationFrame(tick) : done(seen);
        };
        requestAnimationFrame(tick);
    });
const summary = (seen = []) => {
    const ts = seen.map(([t]) => Number.parseFloat(t)).filter(Number.isFinite);
    const mids = seen.filter(([t]) => Number.parseFloat(t) > 0.02 && Number.parseFloat(t) < 0.98);
    return {
        n: seen.length,
        mid: mids.length,
        tMin: ts.length ? Math.min(...ts) : null,
        tMax: ts.length ? Math.max(...ts) : null,
        midEdge: mids[Math.floor(mids.length / 2)] ?? null,
        last: seen.at(-1) ?? null,
    };
};

const browser = await type.launch(build && EXE[build] ? { executablePath: EXE[build] } : {});
const version = browser.version();
const rows = [];
try {
    for (const [name, q] of cells) {
        const id = `${name} | ${q.mode ?? "live"} | ${q.theme ?? "light"}`;
        const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: "no-preference" });
        const row = { id, q, crashed: false, error: null };
        try {
            const page = await ctx.newPage();
            page.on("crash", () => (row.crashed = true));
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
                    row.open = summary(await page.evaluate(frames, "open"));
                    row.fold = summary(await page.evaluate(frames, "fold"));
                    await page.evaluate(() => document.querySelector(".crit-dock").setAttribute("data-held", ""));
                    await page.waitForTimeout(300);
                    row.held = await page.evaluate(() => ({ t0: window.__crit.at(0), t1: window.__crit.at(1) }));
                }
            } catch (e) {
                row.error = String(e?.message ?? e).split("\n")[0].slice(0, 160);
            }
        } finally {
            await ctx.close().catch(() => {});
        }
        rows.push(row);
        const f = (s) => (s ? `${s.n} frames, ${s.mid} mid, t ${s.tMin}..${s.tMax}, mid ${s.midEdge?.[0] ?? "-"} ${s.midEdge?.[1] ?? "-"}` : "-");
        console.log(
            `${row.crashed ? "CRASH" : row.error ? "ERROR" : "alive"} | ${id} | t0 ${row.at?.t0?.[0] ?? "-"} | t.5 ${row.at?.t05?.[0] ?? "-"} | t1 ${row.at?.t1?.[0] ?? "-"}` +
                `${row.dark ? " | dark t.5 " + row.dark.t05[0] : ""} | open ${f(row.open)} | fold ${f(row.fold)}${row.held ? " | held " + row.held.t1[0] : ""}${row.error ? " | " + row.error : ""}`,
        );
    }
} finally {
    await browser.close().catch(() => {});
}
if (out) writeFileSync(out, JSON.stringify({ engine, version, at: new Date().toISOString(), rows }, null, 1));
