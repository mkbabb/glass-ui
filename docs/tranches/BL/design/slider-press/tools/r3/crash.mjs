// crash.mjs <engine> <out.json>: whether the page process lives with a mixed page ink (html's
// --fg a color-mix), per held form, each in a fresh context of one browser (a crash takes only
// that page); and the computed value a private registered colour takes from the mixed ink.
// The browser is closed in finally.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const [engineName, out] = process.argv.slice(2);
const engine = engineName === "webkit" ? pw.webkit : pw.chromium;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const race = (p, ms, what) => Promise.race([p, sleep(ms).then(() => { throw new Error(`${what}: no answer in ${ms} ms`); })]);
const MIX = { light: "color-mix(in oklab, hsl(24 10% 10%), hsl(24 10% 14%))", dark: "color-mix(in oklab, hsl(30 14% 90%), hsl(30 14% 86%))" };
const step = "calc(0.12 * 100%)";
const REG = `@property --_ink { syntax: "<color>"; inherits: true; initial-value: transparent; } .r { --_ink: var(--fg); }`;
const forms = {
    // no page ink in it: glass's own shape with plain colours, the weight a calc()
    plainCalc: () => `.x { --tint: color-mix(in oklab, red 22%, transparent); background: color-mix(in oklab, var(--tint), blue ${step}); }`,
    // the registered ink both ends, the weight a literal
    inkRegBothLit: () => `${REG} .x { --tint: color-mix(in oklab, var(--_ink) 22%, transparent); background: color-mix(in oklab, var(--tint), var(--_ink) 12%); }`,
    // a registered colour holding a literal plain colour, both ends
    regLiteral: () => `@property --_ink { syntax: "<color>"; inherits: true; initial-value: transparent; } .r { --_ink: oklab(0.24 0.004 0.006); } .x { --tint: color-mix(in oklab, var(--_ink) 22%, transparent); background: color-mix(in oklab, var(--tint), var(--_ink) ${step}); }`,
    // the tint itself registered (resolved before the step), the step's ink the page's
    regTint: () => `@property --_tint { syntax: "<color>"; inherits: false; initial-value: transparent; } .x { --_tint: color-mix(in oklab, var(--fg) 22%, transparent); background: color-mix(in oklab, var(--_tint), var(--fg) ${step}); }`,
    // the tint registered and the ink registered
    regTintInk: () => `${REG} @property --_tint { syntax: "<color>"; inherits: false; initial-value: transparent; } .x { --_tint: color-mix(in oklab, var(--fg) 22%, transparent); background: color-mix(in oklab, var(--_tint), var(--_ink) ${step}); }`,
    // the page ink plain (glass as shipped), the round 2 shape
    plainInk: () => `.x { --fg: hsl(24 10% 10%); --tint: color-mix(in oklab, var(--fg) 22%, transparent); background: color-mix(in oklab, var(--tint), var(--fg) ${step}); }`,
};
const results = [];
const browser = await engine.launch({ headless: true });
try {
    for (const [name, f] of Object.entries(forms)) {
        for (const scheme of ["light", "dark"]) {
            const ctx = await race(browser.newContext({ viewport: { width: 200, height: 200 }, colorScheme: scheme }), 20000, "ctx");
            let crashed = false;
            const row = { form: name, scheme };
            try {
                const page = await race(ctx.newPage(), 20000, "page");
                page.on("crash", () => { crashed = true; });
                await race(page.setContent(`<style>:root { --fg: ${MIX[scheme]}; } .x { position: relative; width: 50px; height: 50px; } ${f()}</style><div class="r"><div class="x"></div></div>`), 15000, "set");
                await sleep(300);
                Object.assign(row, await race(page.evaluate(() => { const x = document.querySelector(".x"); const cs = getComputedStyle(x); return { bg: cs.backgroundColor, ink: cs.getPropertyValue("--_ink").trim(), tint: cs.getPropertyValue("--tint").trim().slice(0, 120), before: getComputedStyle(x, "::before").backgroundColor }; }), 8000, "read"));
            } catch (e) { row.error = String(e).slice(0, 80); }
            finally { row.crashed = crashed; await race(ctx.close(), 8000, "close").catch(() => {}); }
            results.push(row);
            console.log(JSON.stringify(row));
        }
    }
} finally { await race(browser.close(), 15000, "close").catch(() => {}); }
writeFileSync(out, JSON.stringify(results, null, 1));
process.exit(0);
