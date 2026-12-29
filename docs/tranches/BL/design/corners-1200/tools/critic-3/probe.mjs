// probe.mjs <engine> <dist>: critic round 3. The kept Chip under the keyboard (focus kept, a second remove works, a press while it is
// away does nothing), remove with transitions off, and the two sheets' marks on a page theme set after load. One browser, contexts closed.
import { createRequire } from "node:module";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { serve } from "../serve.mjs";
const pw = createRequire("/Users/mkbabb/Programming/.glass-release-1140/node_modules/playwright/package.json")("playwright");
const [engine, dist] = process.argv.slice(2), here = dirname(fileURLToPath(import.meta.url));
const server = await serve(resolve(here, "../..", dist)), base = `http://127.0.0.1:${server.address().port}`;
const browser = await pw[engine].launch();
try {
    for (const scheme of ["light", "dark"]) for (const reducedMotion of ["no-preference", "reduce"]) {
        const ctx = await browser.newContext({ viewport: { width: 390, height: 900 }, colorScheme: scheme, reducedMotion });
        try {
            const p = await ctx.newPage(), errors = []; p.on("pageerror", (e) => errors.push(String(e)));
            await p.goto(`${base}/?c=corners&api=new&scheme=${scheme}`); await p.waitForFunction(() => window.__ready === true);
            const sel = '[data-cell="leave-kept"] .glass-chip__remove', n = () => p.evaluate(() => (window.__log ?? []).filter((l) => l.id === "kept").length);
            await p.focus(sel); await p.keyboard.press("Enter"); await p.waitForTimeout(40); await p.keyboard.press("Enter"); await p.waitForTimeout(860);
            const one = await n(), focused = await p.evaluate((s) => document.activeElement === document.querySelector(s), sel), op = await p.evaluate(() => getComputedStyle(document.querySelector('[data-cell="leave-kept"]')).opacity);
            await p.keyboard.press("Space"); await p.waitForTimeout(860); const two = await n();
            await p.addStyleTag({ content: "*{transition:none!important}" });
            const t = await p.evaluate((s) => new Promise((r) => { const t0 = performance.now(), k = (window.__log ?? []).length; document.querySelector(s).click(); const f = () => (window.__log.length > k ? r(Math.round(performance.now() - t0)) : requestAnimationFrame(f)); f(); }), sel);
            const theme = await p.evaluate(() => { document.documentElement.style.setProperty("--radius-control", "9px"); const q = (c) => getComputedStyle(document.querySelector(`[data-cell="${c}"]`)).borderTopLeftRadius; return [q("wrap-button"), q("wrap-toggle"), getComputedStyle(document.querySelector(".cell-icon-both-on")).borderTopLeftRadius]; });
            console.log(engine, scheme, reducedMotion, JSON.stringify({ one, focused, op, two, noTransitionMs: t, theme, errors }));
        } finally { await ctx.close(); }
    }
} finally { await browser.close(); server.close(); }
