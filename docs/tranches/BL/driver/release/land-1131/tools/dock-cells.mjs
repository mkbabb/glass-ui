// cells.mjs <engine> <port> <out.json>: the round-3 critic's cells on round 1's critic page
// (one real GlassDock built from v11.3.0's src, the host colours written in a sheet before
// the dock mounts). Two groups:
//   rule  - forms no earlier round read, to test the row's stated rule ("both colours hold a
//           color-mix() or currentcolor"): two light-dark() arms, two relative colours of
//           currentcolor, light-dark() holding mixes, system colours, a root ink that is a
//           light-dark() of mixes; with two controls (nothing set; both knobs a mix).
//   state - plain colours, to read the README's state sentences on the real dock: which
//           colour the edge shows at t = 0 and t = 1, live, static and held.
// Each cell is read at 1440 (a mouse) and 390 (touch), and a cell with no scheme of its own
// in light and in dark. Each gets a fresh context; the browser and every context close in
// finally.
// engine: chromium and webkit (glass's playwright-core 1.61.1, so WebKit 2311);
// webkit-2287 (by executablePath under 1.61.1); webkit-2370 (playwright-core 1.64.1,
// read-only from another checkout, as round 2's critic drove it).
import { writeFileSync } from "node:fs";

const [engine = "webkit", port = "5861", out] = process.argv.slice(2);
const build = engine.match(/^webkit-(\d+)$/)?.[1];
const CACHE = `${process.env.HOME}/Library/Caches/ms-playwright`;
const GLASS = "/Users/mkbabb/Programming/glass-ui/node_modules/playwright-core/index.mjs";
const DRIVER = { 2370: "/Users/mkbabb/Programming/gregg/node_modules/playwright-core/index.mjs" };
const EXE = { 2287: `${CACHE}/webkit-2287/pw_run.sh`, 2370: `${CACHE}/webkit-2370/pw_run.sh` };
const { chromium, webkit } = await import(DRIVER[build] ?? GLASS);
const type = engine === "chromium" ? chromium : webkit;

const V = {
    mixA: "color-mix(in srgb, var(--foreground) 55%, transparent)",
    mixB: "color-mix(in oklab, rgb(0 0 200) 40%, rgb(0 160 0 / 0.5))",
    ldA: "light-dark(rgb(28 25 23 / 0.3), rgb(240 230 220 / 0.3))",
    ldB: "light-dark(rgb(28 25 23 / 0.1), rgb(240 230 220 / 0.1))",
    ccA: "rgb(from currentcolor r g b / 0.3)",
    ccB: "rgb(from currentcolor r g b / 0.1)",
};
V.ldMixA = `light-dark(${V.mixA}, ${V.mixB})`;
V.ldMixB = `light-dark(${V.mixB}, ${V.mixA})`;
const P = { red: "rgb(200 0 0)", blue: "rgb(0 0 200)", green: "rgb(0 160 0)", yellow: "rgb(200 200 0)" };
const cells = [
    ["rule: none", {}],
    ["rule: e+c mix (control)", { e: V.mixA, c: V.mixB }],
    ["rule: e+c light-dark() of plain colours", { e: V.ldA, c: V.ldB }],
    ["rule: e+c relative colours of currentcolor", { e: V.ccA, c: V.ccB }],
    ["rule: e relative of currentcolor, c mix", { e: V.ccA, c: V.mixB }],
    ["rule: e+c light-dark() holding mixes", { e: V.ldMixA, c: V.ldMixB }],
    ["rule: e mix, c light-dark() of plain colours", { e: V.mixA, c: V.ldB }],
    ["rule: e+c system colours", { e: "CanvasText", c: "GrayText" }],
    ["rule: root fg light-dark() of mixes, no knob", { fg: "light-dark(color-mix(in oklab, rgb(28 25 23) 92%, rgb(120 100 80)), color-mix(in oklab, rgb(240 230 220) 92%, rgb(120 100 80)))" }],
    ["state: d red, f blue", { d: P.red, f: P.blue }],
    ["state: d red, f blue", { d: P.red, f: P.blue, mode: "static" }],
    ["state: d red, f blue, c green", { d: P.red, f: P.blue, c: P.green }],
    ["state: d red, f blue, e yellow", { d: P.red, f: P.blue, e: P.yellow }],
    ["state: d red, f blue, e yellow", { d: P.red, f: P.blue, e: P.yellow, mode: "static" }],
];
const url = (q) => `http://127.0.0.1:${port}/tests-visual/h/crit-harness.html?${new URLSearchParams(q)}`;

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
    const VIEW = {
        1440: { viewport: { width: 1440, height: 900 } },
        390: { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true },
    };
    const runs = [];
    for (const [name, q0] of cells)
        for (const theme of q0.theme ? [q0.theme] : ["light", "dark"])
            for (const w of ["1440", "390"]) runs.push([name, { ...q0, theme }, w]);
    for (const [name, q, w] of runs) {
        const id = `${name} | ${q.mode ?? "live"} | ${q.theme} | ${w}`;
        const ctx = await browser.newContext({ ...VIEW[w], reducedMotion: "no-preference" });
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
                `${row.dark ? " | dark t.5 " + row.dark.t05[0] : ""} | open ${f(row.open)} | fold ${f(row.fold)}${row.held ? " | held t0 " + row.held.t0[0] + " t1 " + row.held.t1[0] : ""}${row.error ? " | " + row.error : ""}`,
        );
    }
} finally {
    await browser.close().catch(() => {});
}
if (out) writeFileSync(out, JSON.stringify({ engine, version, at: new Date().toISOString(), rows }, null, 1));
