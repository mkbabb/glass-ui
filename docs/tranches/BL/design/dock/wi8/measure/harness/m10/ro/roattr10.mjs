// roattr10.mjs <base> <out.json> [reps] [project]: MEASURE-10 part H1 (RU-123). ro-loop.spec.ts's "unfold" cell (the
// one the guard-removed control raises the error in) with each loop error attributed by stack: every ResizeObserver
// callback is timed per frame with its observer's creation stack (the dev server serves source paths, so no map is
// needed), and an error frame's forcer is the first callback in it to run 2 ms or more (FINDING.md's rule). The cell's
// steps are the spec's: 1440x900, open, wait for the mount fold, hover the dock, wait for the unfold's morph, 60 ms,
// then 390x844 and ~230 ms later 1440x900. Project webkit-touch (default) or webkit, as in webkit-2287.config.ts.
// One browser per run, a context per rep, closed in finally.
import { webkit, devices } from "playwright";
import { writeFileSync } from "node:fs";
import { loadavg } from "node:os";
const [base, out, repsArg = "3", project = "webkit-touch"] = process.argv.slice(2);
const WK = `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh`;
const ctxOpts = { ...devices["Desktop Safari"], viewport: { width: 1280, height: 800 }, ...(project === "webkit-touch" ? { hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } } : {}), reducedMotion: "no-preference", colorScheme: "light" };
const init = () => {
    const R = (window.__ra = { frame: 0, obs: [], log: [], errs: [] });
    const tick = () => { R.frame++; requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
    window.addEventListener("error", (e) => { if (/ResizeObserver/.test(e.message ?? "")) R.errs.push({ frame: R.frame, t: +performance.now().toFixed(1), msg: e.message }); }, true);
    const Orig = window.ResizeObserver;
    let next = 0;
    window.ResizeObserver = class extends Orig {
        constructor(cb) {
            const id = ++next;
            R.obs.push({ id, stack: (new Error().stack ?? "").split("\n").slice(1, 9).map((l) => l.trim().replace(/\?[^:]*(?=:\d+:\d+)/, "").slice(0, 220)) });
            super(function (entries, obs) {
                const row = { id, frame: R.frame, t: +performance.now().toFixed(1), n: entries.length, el: entries.slice(0, 2).map((e) => `${e.target.tagName.toLowerCase()}.${String(e.target.className?.baseVal ?? e.target.className ?? "").split(" ").slice(0, 3).join(".")} ${Math.round(e.borderBoxSize?.[0]?.inlineSize ?? -1)}x${Math.round(e.borderBoxSize?.[0]?.blockSize ?? -1)}`) };
                R.log.push(row);
                const t0 = performance.now();
                try { return cb.call(this, entries, obs); } finally { row.ms = +(performance.now() - t0).toFixed(2); }
            });
        }
    };
};
const res = { base, project, load: loadavg()[0], reps: [] };
const browser = await webkit.launch({ executablePath: WK });
try {
    for (let rep = 1; rep <= Number(repsArg); rep++) {
        const ctx = await browser.newContext(ctxOpts);
        try {
            await ctx.addInitScript(init);
            const page = await ctx.newPage();
            const perrs = [];
            page.on("pageerror", (e) => perrs.push(e.message.slice(0, 200)));
            const morphing = (on) => page.waitForFunction((on) => (document.querySelector(".glass-dock[data-morphing]") !== null) === on, on, { timeout: 15000, polling: "raf" });
            await page.setViewportSize({ width: 1440, height: 900 });
            await page.goto(`${base}/tests-visual/ro-loop/ro-harness.html?scene=consumer&responsive=1`);
            await page.locator("body[data-ready='1'] .ro-dock").waitFor();
            await page.waitForTimeout(1200);
            await morphing(true); await morphing(false);
            const box = await page.locator(".ro-dock").boundingBox();
            await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 4 });
            await morphing(true);
            await page.waitForTimeout(60);
            const crossAt = await page.evaluate(() => window.__ra.frame);
            await page.setViewportSize({ width: 390, height: 844 });
            await page.waitForTimeout(230);
            await page.setViewportSize({ width: 1440, height: 900 });
            await page.waitForTimeout(2500);
            const R = await page.evaluate(() => window.__ra);
            const errs = R.errs.map((e) => {
                const rows = R.log.filter((l) => l.frame === e.frame);
                const f = rows.find((l) => (l.ms ?? 0) >= 2) ?? null;
                const o = f ? R.obs.find((x) => x.id === f.id) : null;
                const src = (o?.stack ?? []).filter((l) => /\/(src|demo|tests-visual|node_modules)\//.test(l)).map((l) => l.replace(/^.*?\/((src|demo|tests-visual|node_modules)\/[^:]+):(\d+):\d+.*$/, "$1:$3"));
                return { frame: e.frame, t: e.t, forcer: f, stack: src.slice(0, 4), frameRows: rows.map((r) => ({ id: r.id, ms: r.ms, el: r.el, src: (R.obs.find((x) => x.id === r.id)?.stack ?? []).map((l) => l.replace(/^.*?\/((src|demo|tests-visual)\/[^:]+):(\d+):\d+.*$/, "$1:$3")).filter((l) => /^(src|demo|tests-visual)\//.test(l)).slice(0, 3).join(" < ") || "?" })) };
            });
            res.reps.push({ rep, crossAt, errs, pageerrors: perrs, observers: R.obs.length, deliveries: R.log.length });
            console.log(`${project} unfold rep${rep}: ${errs.length} loop error(s)${errs.map((e) => ` | frame ${e.frame}: forcer ${e.forcer ? `obs#${e.forcer.id} ${e.forcer.ms} ms on ${e.forcer.el.join(", ")}` : "none >= 2 ms"} <- ${e.stack.slice(0, 2).join(" < ")}${/useDockBody/.test(e.stack[0] ?? "") ? "  << DOCK" : ""}`).join("")}`);
            for (const e of errs) console.log("   frame rows:", e.frameRows.map((r) => `#${r.id} ${r.ms}ms ${r.src}`).join("; "));
        } finally { await ctx.close(); }
    }
} finally { await browser.close(); }
writeFileSync(out, JSON.stringify(res, null, 1));
