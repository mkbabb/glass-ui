// feas.mjs <engine> <out.json>: static pages (setContent), no build. Part 1: painted pixels of a
// fill held two ways against a thumb held two ways, per thumb colour and scheme:
//   fill oklab  color-mix(in oklab, T, fg 12%) painted through the liquid fill's strength mix
//   fill srgb   color-mix(in srgb, T, fg 12%) the same way
//   thumb M     T under a ::before of color-mix(in oklab, T, fg 12%)
//   thumb plate T under a ::before of the ink at 12% (the Dialog close plate), masked by T
// Part 2: whether WebKit's page lives with a mixed page ink, per held form, in a fresh context
// each (a crash takes only that page). One browser, closed in finally.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const { PNG } = require("pngjs");
const [engineName, out] = process.argv.slice(2);
const engine = engineName === "webkit" ? pw.webkit : pw.chromium;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const race = (p, ms, what) => Promise.race([p, sleep(ms).then(() => { throw new Error(`${what}: no answer in ${ms} ms`); })]);
const mean = (buf) => { const p = PNG.sync.read(buf); let r = 0, g = 0, b = 0, n = 0; for (let i = 0; i < p.data.length; i += 4) { r += p.data[i]; g += p.data[i + 1]; b += p.data[i + 2]; n++; } return [r / n, g / n, b / n].map((v) => +v.toFixed(2)); };
const dist = (a, b) => +Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]).toFixed(2);
const FG = { light: "hsl(24 10% 10%)", dark: "rgb(233 230 226)" };
const BG = { light: "rgb(250 247 242)", dark: "rgb(30 27 24)" };
const T = {
    red: "oklch(0.62 0.19 25)",
    violet: "light-dark(oklch(0.56 0.17 295), oklch(0.74 0.13 305))",
    amber: "oklch(0.7 0.15 60)",
    warm: "oklch(0.88 0.05 75)",
    trans: "color-mix(in oklab, var(--fg) 22%, transparent)",
};
const step = "calc(0.12 * 100%)";
const css = (scheme) => `:root { color-scheme: ${scheme}; --fg: ${FG[scheme]}; } body { margin: 0; background: ${BG[scheme]}; }
.row { display: flex; gap: 0; margin: 4px; }
.cell { width: 40px; height: 40px; position: relative; }
.f { --p: var(--t); background: color-mix(in oklab, var(--p) 100%, oklch(0.9 0.05 75 / 0)); }
.f.ok { --p: color-mix(in oklab, var(--t), var(--fg) ${step}); }
.f.sr { --p: color-mix(in srgb, var(--t), var(--fg) ${step}); }
.th { background: var(--t); }
.th::before { content: ""; position: absolute; inset: 0; }
.th.m::before { background: color-mix(in oklab, var(--t), var(--fg) ${step}); }
.th.pl::before { background: color-mix(in oklab, var(--fg) ${step}, transparent); mask-image: linear-gradient(var(--t), var(--t)); }
.th.plnm::before { background: color-mix(in oklab, var(--fg) ${step}, transparent); }
`;
const html = (scheme) => `<style>${css(scheme)}</style>` + Object.entries(T).map(([k, v]) => `<div class="row" data-k="${k}" style="--t: ${v}">
<div class="cell f rest"></div><div class="cell f ok"></div><div class="cell f sr"></div><div class="cell th"></div><div class="cell th m"></div><div class="cell th pl"></div><div class="cell th plnm"></div></div>`).join("");
const results = { pixels: [], crash: [] };
const browser = await engine.launch({ headless: true });
try {
    for (const scheme of ["light", "dark"]) {
        const ctx = await browser.newContext({ viewport: { width: 400, height: 300 }, colorScheme: scheme });
        try {
            const page = await ctx.newPage();
            await page.setContent(html(scheme));
            await sleep(200);
            for (const k of Object.keys(T)) {
                const cells = await page.locator(`[data-k="${k}"] .cell`).all();
                const px = [];
                for (const c of cells) { const b = await c.boundingBox(); px.push(mean(await page.screenshot({ clip: { x: b.x + 10, y: b.y + 10, width: 20, height: 20 } }))); }
                const [fRest, fOk, fSr, th, thM, thPl, thPlNoMask] = px;
                results.pixels.push({ scheme, k, fRest, fOk, fSr, th, thM, thPl, thPlNoMask,
                    seamOkM: dist(fOk, thM), seamSrPlate: dist(fSr, thPl), seamOkPlate: dist(fOk, thPl),
                    fillStepOk: dist(fRest, fOk), fillStepSr: dist(fRest, fSr), thumbStepM: dist(th, thM), thumbStepPlate: dist(th, thPl), thumbStepPlateNoMask: dist(th, thPlNoMask) });
            }
        } finally { await ctx.close(); }
    }
    // Part 2: a mixed page ink, held forms, painted once each in its own context.
    const MIX = { light: "color-mix(in oklab, hsl(24 10% 10%), hsl(24 10% 14%))", dark: "color-mix(in oklab, hsl(30 14% 90%), hsl(30 14% 86%))" };
    const REG = `@property --_ink { syntax: "<color>"; inherits: true; initial-value: transparent; } body { --_ink: var(--fg); }`;
    const TINT = "--tint: color-mix(in oklab, var(--fg) 22%, transparent);";
    const forms = {
        // the round 2 fill step on glass's dark fill ink: both ends hold the page ink
        r2fill: () => `.x { ${TINT} background: color-mix(in oklab, var(--tint), var(--fg) ${step}); }`,
        // the step's ink end resolved through a private registered colour
        inkReg: () => `${REG} .x { ${TINT} background: color-mix(in oklab, var(--tint), var(--_ink) ${step}); }`,
        // the thumb layer on a ::before over fourier's translucent thumb, the ink unresolved
        r3thumb: () => `.x { --tb: var(--tint); ${TINT} background: var(--tb); } .x::before { content: ""; position: absolute; inset: 0; background-color: color-mix(in oklab, var(--tb), var(--fg) ${step}); }`,
        // the same, the ink resolved
        r3thumbReg: () => `${REG} .x { --tb: var(--tint); ${TINT} background: var(--tb); } .x::before { content: ""; position: absolute; inset: 0; background-color: color-mix(in oklab, var(--tb), var(--_ink) ${step}); }`,
        // the same with a plain thumb colour
        r3thumbPlain: () => `.x { --tb: rgb(200 100 100); background: var(--tb); } .x::before { content: ""; position: absolute; inset: 0; background-color: color-mix(in oklab, var(--tb), var(--fg) ${step}); }`,
    };
    for (const [name, f] of Object.entries(forms)) {
        for (const scheme of ["light", "dark"]) {
            const ctx = await race(browser.newContext({ viewport: { width: 200, height: 200 }, colorScheme: scheme }), 20000, "ctx");
            let crashed = false;
            try {
                const page = await race(ctx.newPage(), 20000, "page");
                page.on("crash", () => { crashed = true; });
                await race(page.setContent(`<style>:root { --fg: ${MIX[scheme]}; } .x { position: relative; width: 50px; height: 50px; } ${f(scheme)}</style><div class="x"></div>`), 15000, "set");
                await sleep(300);
                const bg = crashed ? null : await race(page.evaluate(() => getComputedStyle(document.querySelector(".x")).backgroundColor), 8000, "read").catch((e) => `error ${String(e).slice(0, 60)}`);
                const shot = crashed ? null : await race(page.screenshot({ clip: { x: 10, y: 10, width: 20, height: 20 } }), 8000, "shot").then(mean).catch((e) => `error ${String(e).slice(0, 60)}`);
                results.crash.push({ form: name, scheme, crashed, bg, shot });
            } catch (e) { results.crash.push({ form: name, scheme, crashed, error: String(e).slice(0, 100) }); }
            finally { await race(ctx.close(), 8000, "close").catch(() => {}); }
            console.log(JSON.stringify(results.crash.at(-1)));
        }
    }
} finally { await race(browser.close(), 15000, "close").catch(() => {}); }
writeFileSync(out, JSON.stringify(results, null, 1));
for (const p of results.pixels) console.log(JSON.stringify({ s: p.scheme, k: p.k, seamOkM: p.seamOkM, seamSrPlate: p.seamSrPlate, seamOkPlate: p.seamOkPlate, fillOk: p.fillStepOk, fillSr: p.fillStepSr, thM: p.thumbStepM, thPl: p.thumbStepPlate, thPlNoMask: p.thumbStepPlateNoMask }));
process.exit(0);
