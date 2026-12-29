// ownleave.mjs <trees/dist-label>: a Chip whose site keeps its own leave: when `remove` comes and what the chip draws until then,
// by the letter's rule, and for a site rule whose transition list names no opacity.
import { createRequire } from "node:module";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { serve } from "./serve.mjs";
const H = dirname(fileURLToPath(import.meta.url));
const pw = createRequire("/Users/mkbabb/Programming/.glass-release-1140/node_modules/playwright/package.json")("playwright");
const server = await serve(resolve(H, "..", process.argv[2])), b = await pw.chromium.launch();
try {
    for (const [name, css] of [["glass's own", ":root{}"], ["the letter's rule", ".glass-chip[data-leaving]{opacity:1;scale:none}"], ["a list with no opacity", ".glass-chip.glass-chip{transition:color .1s}"]]) {
        const c = await b.newContext();
        try {
            const p = await c.newPage(); await p.goto(`http://127.0.0.1:${server.address().port}/?c=corners&api=new`); await p.waitForFunction(() => window.__ready);
            await p.addStyleTag({ content: css }); await p.waitForTimeout(100);
            console.log(name, JSON.stringify(await p.evaluate(() => new Promise((done) => { const el = document.querySelector('[data-cell="leave-one"]'), t = performance.now(); el.querySelector(".glass-chip__remove").click(); setTimeout(() => done(window.__log.map((l) => ({ ms: Math.round(l.at - t), opacity: l.opacity }))), 500); }))));
        } finally { await c.close(); }
    }
} finally { await b.close(); server.close(); }
