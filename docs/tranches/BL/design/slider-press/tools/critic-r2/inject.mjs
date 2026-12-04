// inject.mjs <engine> <port> <out.json> <labels>: consumer paints the build seat's page did not
// carry, set at run time on the v slider (a site's scrubber), each in its own context, light and
// dark, with motion. The paint is a stylesheet rule with !important, which a re-render keeps. Each variant: the page lives through a 500 ms hold?; the painted fill and
// thumb at rest, held and after; the thumb's computed background at rest. One browser per label;
// every step races a timeout; each context and the browser closed in finally.
//   kf      keyframes.js: --slider-range-bg: light-dark(two oklch); thumb = the range colour
//   vboot   value.js before its first certification: --slider-range-bg: var(--foreground);
//           thumb = the range colour
//   timg    a thumb image given through the documented token: --slider-thumb-bg: a gradient
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const { PNG } = require("pngjs");
const [engineName, port, out, labelsArg] = process.argv.slice(2);
const engine = engineName === "webkit" ? pw.webkit : pw.chromium;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const race = (p, ms, what) => Promise.race([p, sleep(ms).then(() => { throw new Error(`${what}: no answer in ${ms} ms`); })]);
const painted = (buf) => { const png = PNG.sync.read(buf); let r = 0, g = 0, b = 0, n = 0; for (let i = 0; i < png.data.length; i += 4) { r += png.data[i]; g += png.data[i + 1]; b += png.data[i + 2]; n++; } return [Math.round(r / n), Math.round(g / n), Math.round(b / n)]; };
const dist = (a, b) => +Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]).toFixed(1);
const variants = {
    kf: "--slider-range-bg: light-dark(oklch(0.56 0.17 295), oklch(0.74 0.13 305)); --slider-thumb-bg: var(--slider-range-bg)",
    vboot: "--slider-range-bg: var(--foreground); --slider-thumb-bg: var(--slider-range-bg)",
    timg: "--slider-range-bg: oklch(0.62 0.19 25); --slider-thumb-bg: radial-gradient(circle, rgb(255 255 255) 0 35%, rgb(30 120 200) 37%)",
};
const results = [];
for (const label of labelsArg.split(",")) {
    const browser = await engine.launch({ headless: true });
    try {
        for (const [variant, style] of Object.entries(variants)) {
            for (const scheme of ["light", "dark"]) {
                const row = { label, variant, scheme };
                let crashed = false;
                const ctx = await race(browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: scheme }), 20000, "newContext");
                try {
                    const page = await race(ctx.newPage(), 20000, "newPage");
                    page.on("crash", () => { crashed = true; });
                    await race(page.goto(`http://127.0.0.1:${port}/${label}/?cr=1${scheme === "dark" ? "&dark=1" : ""}`), 30000, "goto");
                    await race(page.waitForFunction(() => window.__crReady === true, null, { timeout: 30000 }), 35000, "ready");
                    // A stylesheet, not the inline style: Vue re-applies the slider's bound inline style on
                    // each render, so an inline write is lost at the press.
                    await race(page.evaluate((s) => { const st = document.createElement("style"); st.textContent = `[data-name="v"] .glass-slider { ${s.split(";").map((d) => d.trim()).filter(Boolean).map((d) => `${d} !important`).join("; ")} }`; document.head.append(st); document.querySelector('[data-name="v"] .glass-slider').scrollIntoView({ block: "center" }); }, style), 10000, "inject");
                    await sleep(250);
                    const box = async (which) => race(page.evaluate((which) => {
                        const root = document.querySelector('[data-name="v"] .glass-slider');
                        const th = root.querySelector(".slider-thumb").getBoundingClientRect();
                        if (which === "thumb") return { x: th.x + th.width / 2 - 3, y: th.y + th.height / 2 - 3, width: 6, height: 6 };
                        const r = root.querySelector(".slider-range").getBoundingClientRect();
                        return { x: Math.max(r.x + r.height, th.x - 40), y: r.y + r.height / 2 - 3, width: 16, height: 6 };
                    }, which), 10000, "box");
                    const shot = async (which) => painted(await race(page.screenshot({ clip: await box(which) }), 15000, "shot"));
                    const read = async () => ({ ...(await race(page.evaluate(() => { const r = document.querySelector('[data-name="v"] .glass-slider'); const t = getComputedStyle(r.querySelector(".slider-thumb")); return { held: r.hasAttribute("data-held"), fill: getComputedStyle(r.querySelector(".slider-range")).backgroundColor, thumbColor: t.backgroundColor, thumbImage: t.backgroundImage.slice(0, 110) }; }), 10000, "read")), fillPaint: await shot("fill"), thumbPaint: await shot("thumb") });
                    const tb = await box("thumb");
                    await page.mouse.move(tb.x + 3, tb.y + 3);
                    await sleep(400);
                    const rest = await read();
                    await race(page.mouse.down(), 10000, "down");
                    await sleep(500);
                    const held = crashed ? "page gone" : await read();
                    await race(page.mouse.up(), 10000, "up");
                    await sleep(600);
                    const after = crashed ? "page gone" : await read();
                    Object.assign(row, { rest, held, after });
                    if (typeof held === "object") Object.assign(row, { seamRest: dist(rest.fillPaint, rest.thumbPaint), seamHeld: dist(held.fillPaint, held.thumbPaint), fillStep: dist(rest.fillPaint, held.fillPaint), thumbStep: dist(rest.thumbPaint, held.thumbPaint) });
                } catch (e) { row.error = String(e).slice(0, 160); }
                finally { row.crashed = crashed; await race(ctx.close(), 10000, "close").catch(() => {}); }
                results.push(row);
                console.log(JSON.stringify({ label, variant, scheme, crashed, error: row.error, seamRest: row.seamRest, seamHeld: row.seamHeld, fillStep: row.fillStep, thumbStep: row.thumbStep, thumbRest: row.rest?.thumbPaint, thumbImage: row.rest?.thumbImage?.slice(0, 40) }));
                writeFileSync(out, JSON.stringify(results, null, 1));
            }
        }
    } finally { await race(browser.close(), 15000, "browser.close").catch(() => {}); }
}
writeFileSync(out, JSON.stringify(results, null, 1));
process.exit(0);
