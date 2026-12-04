// iso.mjs <engine> <port> <out.json> <label>: which held rule takes WebKit's page process down
// when a site's page ink is a mix. Each variant is a lane: one browser, a context per scheme on
// /<label>/?cr=1 with html's --foreground set to a color-mix and the variant's sheet injected;
// then p (glass's thumb) and v (a thumb in the fill's colour) are each held 450 ms. Every step
// races a timeout, since a crashed page can leave a call waiting; each context and browser is
// closed in finally, and the process exits at the end.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const [engineName, port, out, label, only] = process.argv.slice(2);
const engine = engineName === "webkit" ? pw.webkit : pw.chromium;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const HT = '.glass-slider[data-held]:not([data-variant="spectrum"]) .slider-thumb';
const HF = ".glass-slider[data-held] .slider-range";
const STEP = "calc(var(--fill-selected) * 100%)";
const variants = {
    asBuilt: "",
    thumbOff: `${HT} { background-color: var(--slider-thumb-bg, var(--foreground)) !important; }`,
    fillOff: `${HF} { --liquid-fill-paint: var(--liquid-fill-tint) !important; }`,
    bothOff: `${HT} { background-color: var(--slider-thumb-bg, var(--foreground)) !important; } ${HF} { --liquid-fill-paint: var(--liquid-fill-tint) !important; }`,
    fillCurrent: `${HT} { background-color: var(--slider-thumb-bg, var(--foreground)) !important; } .slider-range { color: var(--foreground); } ${HF} { --liquid-fill-paint: color-mix(in oklab, var(--liquid-fill-tint), currentColor ${STEP}) !important; }`,
    thumbCurrentOnly: `${HF} { --liquid-fill-paint: var(--liquid-fill-tint) !important; }`,
    thumbFallbackCurrent: `${HF} { --liquid-fill-paint: var(--liquid-fill-tint) !important; } ${HT} { background-color: color-mix(in oklab, var(--slider-thumb-bg, currentColor), var(--foreground) ${STEP}) !important; }`,
    channelThumbOff: `${HT} { --liquid-fill-paint: transparent !important; }`,
    channelThumbAlone: `${HF} { --liquid-fill-paint: var(--liquid-fill-tint) !important; }`,
    bothCurrent: `.slider-range { color: var(--foreground); } ${HF} { --liquid-fill-paint: color-mix(in oklab, var(--liquid-fill-tint), currentColor ${STEP}) !important; }`,
};
const race = (p, ms, what) => Promise.race([p, sleep(ms).then(() => { throw new Error(`${what}: no answer in ${ms} ms`); })]);
const inks = { light: "color-mix(in oklab, hsl(24 10% 10%), hsl(24 10% 14%))", dark: "color-mix(in oklab, hsl(30 14% 90%), hsl(30 14% 86%))" };
const results = [];
for (const [name, css] of Object.entries(variants).filter(([n]) => !only || only.split(",").includes(n))) {
    const browser = await engine.launch({ headless: true });
    try {
        for (const scheme of ["light", "dark"]) {
            const row = { variant: name, scheme };
            const ctx = await race(browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: scheme }), 20000, "newContext");
            try {
                const page = await race(ctx.newPage(), 20000, "newPage");
                let crashed = false;
                page.on("crash", () => { crashed = true; });
                await race(page.goto(`http://127.0.0.1:${port}/${label}/?cr=1${scheme === "dark" ? "&dark=1" : ""}`), 30000, "goto");
                await race(page.waitForFunction(() => window.__crReady === true, null, { timeout: 30000 }), 35000, "ready");
                await race(page.evaluate(({ ink, css }) => { const st = document.createElement("style"); st.textContent = `html, html.dark { --foreground: ${ink} !important; } ${css}`; document.head.append(st); }, { ink: inks[scheme], css }), 10000, "inject");
                await sleep(200);
                for (const s of ["p", "v"]) {
                    if (crashed) { row[s] = "page already gone"; continue; }
                    try {
                        await race(page.evaluate((n) => document.querySelector(`[data-name="${n}"]`).scrollIntoView({ block: "center" }), s), 10000, "scroll");
                        await sleep(150);
                        const tb = await race(page.locator(`[data-name="${s}"] .slider-thumb`).boundingBox(), 10000, "box");
                        await race(page.mouse.move(tb.x + tb.width / 2, tb.y + tb.height / 2), 10000, "move");
                        await sleep(250);
                        await race(page.mouse.down(), 10000, "down");
                        await sleep(450);
                        row[s] = await race(page.evaluate((n) => { const r = document.querySelector(`[data-name="${n}"] .glass-slider`); return { held: r.hasAttribute("data-held"), fill: getComputedStyle(r.querySelector(".slider-range")).backgroundColor, thumb: getComputedStyle(r.querySelector(".slider-thumb")).backgroundColor }; }, s), 10000, "read");
                        await race(page.mouse.up(), 10000, "up");
                        await sleep(300);
                    } catch (e) { row[s] = `error: ${String(e).slice(0, 90)}`; }
                }
                row.crashed = crashed;
            } catch (e) { row.error = String(e).slice(0, 120); }
            finally { await race(ctx.close(), 10000, "close").catch(() => {}); }
            results.push(row);
            console.log(JSON.stringify(row));
            writeFileSync(out, JSON.stringify(results, null, 1));
        }
    } finally { await race(browser.close(), 15000, "browser.close").catch(() => {}); }
}
writeFileSync(out, JSON.stringify(results, null, 1));
process.exit(0);
