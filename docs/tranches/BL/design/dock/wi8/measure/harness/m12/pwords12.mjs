// pwords12.mjs <port> <label> <out.json> [--engine chromium|webkit]: MEASURE-12 part H.4 (RU-282, M5). m7/fit7.mjs's
// `pwords` drive (w-pwords: a capped dock whose #persistent seat grows and shrinks; the stage capped from 22 px over the
// dock's natural width down 40 px under it by 2; at each cap the word made longer and shorter again) on a build planted
// with m12/plant12.py's diag-fit, so each read that disagrees with its own rest read (the fit flag against `span <=
// lifted port`) carries the carrier's log since the cap was set: every observer delivery (whether it returned at the
// held-size guard, each entry with its size and the guard's answer), every sync's reason and every fit read (port,
// span, fits). One browser, one context, closed in finally.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const a = process.argv.slice(2);
const [port, label, outFile] = a;
const engine = a.includes("--engine") ? a[a.indexOf("--engine") + 1] : "chromium";
const READ = async () => {
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(r))));
    const d = document.querySelector("[data-testid=w-pwords]"); const run = d.querySelector(".dock-layers > .dock-run");
    const kids = [...run.children].filter((c) => c instanceof HTMLElement && c.offsetParent !== null && !c.hasAttribute("data-dock-leaving") && !c.classList.contains("dock-run-mark"));
    const span = Math.max(...kids.map((c) => c.offsetLeft + c.offsetWidth)) - Math.min(...kids.map((c) => c.offsetLeft));
    const whole = run.hasAttribute("data-run-whole"); const rest = run.clientWidth;
    if (whole) run.removeAttribute("data-run-whole"); const lifted = run.clientWidth; if (whole) run.setAttribute("data-run-whole", "");
    const pers = d.querySelector(".dock-persistent:not(.dock-persistent-end)");
    return { span, rest, lifted, fits: d.hasAttribute("data-run-fits"), whole, pers: pers ? pers.offsetWidth : null, dock: +d.getBoundingClientRect().width.toFixed(2) };
};
const out = { label, engine, reads: [], bad: [] };
const b = await pw[engine].launch(engine === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {});
try {
    const c = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
    const p = await c.newPage();
    await p.goto(`http://127.0.0.1:${port}/?c=dock-wi8&cell=w-pwords`);
    await p.waitForFunction(() => window.__animReady === true, null, { timeout: 15000 });
    await p.waitForTimeout(600);
    const natural = Math.ceil(await p.evaluate(() => document.querySelector("[data-testid=w-pwords]").getBoundingClientRect().width));
    out.natural = natural;
    const press = async () => { await p.locator("[data-testid=w-pwords-longer]").click(); await p.waitForTimeout(500); };
    const take = () => p.evaluate(() => { const l = window.__h12 ?? []; window.__h12 = []; return l; });
    for (let w = natural + 22; w >= natural - 40; w -= 2) {
        await take();
        await p.evaluate((w) => { const s = document.querySelector("[data-testid=wi8-stage]"); s.style.marginInline = "auto"; s.style.maxInlineSize = w + "px"; }, w);
        await p.waitForTimeout(400);
        const r0 = await p.evaluate(READ); const l0 = await take();
        await press(); const r1 = await p.evaluate(READ); const l1 = await take();
        await press(); const r2 = await p.evaluate(READ); const l2 = await take();
        for (const [k, r, l] of [["short", r0, l0], ["long", r1, l1], ["short again", r2, l2]]) {
            const ok = r.fits === r.span <= r.lifted;
            out.reads.push({ w, k, ...r, ok, log: l });
            if (!ok) out.bad.push(`${w} ${k}: fits ${r.fits}, span ${r.span}, lifted ${r.lifted}, persistent ${r.pers}`);
        }
    }
    await c.close();
} finally { await b.close(); }
writeFileSync(outFile, JSON.stringify(out, null, 1));
console.log(JSON.stringify({ label, engine, natural: out.natural, bad: out.bad.length, first: out.bad.slice(0, 4) }));
