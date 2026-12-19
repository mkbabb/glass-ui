// cov13.mjs <port> <out.json>: MEASURE-13 part H.2, RU-335 as amended R9: the coverage witnesses for the branches the
// census (census-q26-12.md) finds a site using, and the window resize during a fold. Chromium (Playwright's JS coverage
// is V8's), on the measure page's build with source maps (dist-tip); each witness is one context, its coverage taken
// alone, written in m12/covtour12.mjs's form ({ cells, js }) per witness, so m12/covmap12.mjs maps each to source lines
// and m13/covread13.py reads the witness's range. The witnesses and the range each must run:
//   resize   a window resize during a fold: w-std open, a press outside, and 60 ms into the fold the viewport goes from
//            1440 to 1200 px wide (`useDockBody.ts:1476-1497`)
//   swipe    a swipe settle: w-many at 390 fine, a far seat pressed so the run glides, a wheel on the run 60 ms into the
//            glide (`useDockRun.ts:493-530`)
//   long     a long press: w-std folded at 390 under a touch pointer, a finger held 700 ms on Home in #persistent
//            (Chromium's touch through CDP; `useDockState.ts:489-491`)
//   grasp    a Slider held in a dock: w-wide open, the pointer held 600 ms on its slider's thumb (`GlassDock.vue:678-682`)
//   posbox   a seat in a positioned box: w-valuejs at 1440, its Home current inside a layer face (`useDockRunMark.ts:120-122`)
// Not built, printed by covread13.py with the reason: the pinned arm (no cell gives a never-folding dock's ref to call
// expand() on), and the re-keyed layer (no cell binds a DockLayer's label to state); the census reads the pinned arm as
// changing nothing on a page, and daraksha's label re-register as hidden with its switcher.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const [port, outFile] = process.argv.slice(2);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const U = (c) => `http://127.0.0.1:${port}/?c=dock-wi8&cell=${c}`;
const out = {};
const b = await pw.chromium.launch({ headless: true });
const witness = async (name, o, act) => {
    const c = await b.newContext({ viewport: { width: 1440, height: 900 }, ...o });
    const p = await c.newPage();
    await p.coverage.startJSCoverage({ resetOnNavigation: false, reportAnonymousScripts: false });
    let note = "";
    try { note = (await act(p, c)) ?? ""; } catch (e) { note = `error ${String(e).slice(0, 140)}`; }
    const cov = await p.coverage.stopJSCoverage();
    out[name] = { cells: [{ variant: name, cell: name, note }], js: cov.filter((e) => /\/assets\/.*\.js/.test(e.url)).map((e) => ({ variant: name, url: e.url, functions: e.functions })) };
    console.log(`cov13 ${name}: ${note || "done"}`);
    await c.close();
};
const open = async (p, id) => { const sel = `[data-testid=${id}]`; await p.goto(U(id)); await p.waitForSelector(sel, { timeout: 30000 }); await p.mouse.move(4, 890); await sleep(800); const bx = await p.locator(sel).boundingBox(); await p.mouse.move(bx.x + bx.width / 2, bx.y + bx.height / 2, { steps: 2 }); await p.waitForFunction((s) => document.querySelector(s).classList.contains("expanded"), sel, { timeout: 8000 }).catch(() => {}); await sleep(900); return sel; };
try {
    await witness("resize", {}, async (p) => { const sel = await open(p, "w-std"); await p.mouse.click(4, 890); await sleep(60); await p.setViewportSize({ width: 1200, height: 900 }); await sleep(900); return `folded ${await p.evaluate((s) => document.querySelector(s).classList.contains("collapsed"), sel)}`; });
    await witness("swipe", { viewport: { width: 390, height: 844 } }, async (p) => {
        const sel = await open(p, "w-many");
        const far = await p.evaluate((s) => { const r = document.querySelector(`${s} .dock-run`); const seats = [...r.children].filter((e) => !e.classList.contains("dock-run-mark")); const t = seats.at(-1); t.scrollIntoView = () => {}; const b = r.getBoundingClientRect(); return { x: b.left + b.width - 10, y: b.top + b.height / 2, max: r.scrollWidth - r.clientWidth }; }, sel);
        await p.keyboard.press("End"); await sleep(60);
        await p.mouse.move(far.x, far.y); await p.mouse.wheel(-60, 0); await sleep(900);
        return `the run's range ${far.max}; End pressed, a wheel 60 ms into the glide`;
    });
    await witness("long", { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }, async (p, c) => {
        await p.goto(U("w-std")); await p.waitForSelector("[data-testid=w-std]", { timeout: 30000 }); await sleep(900);
        const h = await p.locator("[data-testid=w-std-home]").boundingBox();
        const cdp = await c.newCDPSession(p);
        await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: h.x + h.width / 2, y: h.y + h.height / 2 }] });
        await sleep(700);
        await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] }); await sleep(600);
        return `open after the hold ${await p.evaluate(() => document.querySelector("[data-testid=w-std]").classList.contains("expanded"))}`;
    });
    await witness("grasp", {}, async (p) => {
        await open(p, "w-wide");
        const t = await p.evaluate(() => { const s = document.querySelector("[data-testid=w-wide-slider]"); const th = s?.querySelector("[role=slider]") ?? s; const r = th?.getBoundingClientRect(); return r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null; });
        if (!t) return "no slider";
        await p.mouse.move(t.x, t.y); await p.mouse.down(); await sleep(600); await p.mouse.move(t.x + 20, t.y, { steps: 4 }); await p.mouse.up(); await sleep(500);
        return "held 600 ms and moved 20 px";
    });
    await witness("posbox", {}, async (p) => { await p.goto(U("w-valuejs")); await p.waitForSelector("[data-testid=w-valuejs]", { timeout: 30000 }); await sleep(1500); return `marked ${await p.evaluate(() => !!document.querySelector("[data-testid=w-valuejs] .dock-run-mark"))}`; });
} finally { await b.close(); }
for (const [k, v] of Object.entries(out)) writeFileSync(outFile.replace(/\.json$/, `.${k}.json`), JSON.stringify(v));
