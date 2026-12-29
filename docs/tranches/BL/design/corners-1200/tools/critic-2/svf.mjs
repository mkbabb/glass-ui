import { createRequire } from "node:module";
import { serve } from "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/corners-1200/tools/serve.mjs";
const pw = createRequire("/Users/mkbabb/Programming/.glass-release-1140/node_modules/playwright/package.json")("playwright");
const eng = process.argv[2];
const server = await serve("/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/corners-1200/trees/dist-c2-probe");
const b = await pw[eng].launch();
// sci's own block, ToolDocks.vue:481-495, with the class doubled for the scope attribute; `own` stands for `svf-chip`, `.row` for `.svf-docks__chips`
const SVF = `.own-leave-active.own-leave-active { transition: opacity var(--spring-present-exit-duration, 200ms) var(--exit-curve, ease-in), scale var(--spring-present-exit-duration, 200ms) var(--exit-curve, ease-in) !important; } .own-leave-to.own-leave-to { opacity: 0; scale: 0.96; transform: none !important }`;
try { for (const [n, css] of [["no rule", ""], ["the letter's rule", `:is(.edd-place__chip, .svf-search__chip, .row .glass-chip)[data-leaving] { opacity: 1; scale: none; }`], [":where()", `:where(.row .glass-chip[data-leaving]) { opacity: 1; scale: none; }`]]) {
  const c = await b.newContext({ viewport: { width: 1000, height: 900 } }); try { const p = await c.newPage(); await p.goto(`http://127.0.0.1:${server.address().port}/?c=corners`); await p.waitForFunction(() => window.__ready);
    await p.addStyleTag({ content: SVF + (n === "no rule" ? "" : "") + css }); await p.waitForTimeout(200);
    console.log(eng, n, JSON.stringify(await p.evaluate(() => new Promise(done => { const el = document.querySelector('[data-t="own-b"]'), t0 = performance.now(), fr = []; el.querySelector(".glass-chip__remove").click(); const f = () => { if (el.isConnected) { const s = getComputedStyle(el); fr.push([Math.round(performance.now() - t0), +(+s.opacity).toFixed(2), s.scale]); } performance.now() - t0 < 700 ? requestAnimationFrame(f) : done({ gone: !el.isConnected, frames: fr.length, last: fr.at(-1), every3rd: fr.filter((_, i) => i % 3 === 0) }); }; f(); })))); } finally { await c.close(); } }
} finally { await b.close(); server.close(); }
