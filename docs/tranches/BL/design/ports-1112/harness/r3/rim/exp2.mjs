// exp2.mjs <engine> <out.json>: the rim page again, with the ink as glass declares it,
// `light-dark()` under `color-scheme: light`. Which pairs of resting and selected rim
// tween over 180 ms, and does a registered colour (as the fill is) carry the rim.
// One browser, a context per case, each closed in finally.
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";
const [engine, out] = process.argv.slice(2);
const LD = "light-dark(hsl(24 10% 10%), hsl(30 14% 90%))";
const REL = (a) => `rgb(from var(--fg) r g b / ${a})`;
const MIX = (p) => `color-mix(in oklab, var(--fg) ${p}%, transparent)`;
const PROP = `@property --rim { syntax: "<color>"; inherits: false; initial-value: transparent; }`;
// [name, --fg, css for #c, css for #c.on, transition, property read]
const CASES = [
    ["plain: rel to rel", "rgb(28 25 23)", `border-color: ${REL(0.14)};`, `border-color: ${REL(0.55)};`, "border-color", "borderTopColor"],
    ["ld: rel to rel", LD, `border-color: ${REL(0.14)};`, `border-color: ${REL(0.55)};`, "border-color", "borderTopColor"],
    ["ld: rel to mix", LD, `border-color: ${REL(0.14)};`, `border-color: ${MIX(55)};`, "border-color", "borderTopColor"],
    ["ld: rel to literal", LD, `border-color: ${REL(0.14)};`, `border-color: rgb(28 25 23 / 0.55);`, "border-color", "borderTopColor"],
    ["ld: literal to rel", LD, `border-color: rgb(28 25 23 / 0.14);`, `border-color: ${REL(0.55)};`, "border-color", "borderTopColor"],
    ["ld: bg rel to mix", LD, `background-color: ${REL(0.14)};`, `background-color: ${MIX(55)};`, "background-color", "backgroundColor"],
    ["ld: registered rim, state sets it", LD, `--rim: ${REL(0.14)}; border-color: var(--rim);`, `--rim: ${MIX(55)};`, "--rim", "borderTopColor"],
    ["ld: registered rim, state sets border", LD, `--rim: ${REL(0.14)}; border-color: var(--rim);`, `border-color: ${MIX(55)};`, "border-color", "borderTopColor"],
];
const browser = await { chromium, webkit }[engine].launch({ headless: true });
const rows = [];
try {
    for (const [name, fg, rest, on, prop, read] of CASES) {
        const ctx = await browser.newContext({ viewport: { width: 400, height: 200 } });
        try {
            const page = await ctx.newPage();
            await page.setContent(`<style>
              ${PROP}
              :root { color-scheme: light; --fg: ${fg}; }
              #c { width: 120px; height: 32px; border: 1px solid transparent; ${rest} transition: ${prop} 180ms ease; }
              #c.on { ${on} }
            </style><div id="c"></div>`);
            await page.waitForTimeout(200);
            const s = await page.evaluate((read) => new Promise((done) => {
                const el = document.getElementById("c"), out = [], t0 = performance.now();
                el.classList.add("on");
                const tick = () => { out.push([Math.round(performance.now() - t0), getComputedStyle(el)[read]]); performance.now() - t0 < 400 ? requestAnimationFrame(tick) : done(out); };
                requestAnimationFrame(tick);
            }), read);
            const distinct = new Set(s.map(([, c]) => c)).size;
            rows.push({ engine, name, rest, on, prop, distinct, first: s[0][1], mid: s[Math.floor(s.length / 4)][1], last: s.at(-1)[1] });
            console.log(engine, "|", name, "| distinct", distinct, "|", s[0][1], "|", s[Math.floor(s.length / 4)][1], "|", s.at(-1)[1]);
        } finally { await ctx.close(); }
    }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(rows, null, 1));
}
