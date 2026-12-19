// Round 2's copy of tools/bm13/run-fit.mjs: the reading goes to readings/r2/.
// run-fit.mjs <node|chromium|webkit>: BM-13's fit bundle (trees/b13/out/fit.iife.js) in node's
// main context or in a blank page of one browser, closed in `finally`; writes
// readings/bm13-fit-<engine>.json.
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140";
const E = process.argv[2];
const code = readFileSync(`${L}/trees/b13/out/fit.iife.js`, "utf8");
let out;
if (E === "node") {
    (0, eval)(code);
    out = { engine: `node ${process.version}`, ...globalThis.fit.run() };
} else {
    const pw = createRequire("/Users/mkbabb/Programming/glass-ui/package.json")("playwright");
    const browser = await pw[E].launch({ headless: true });
    try {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.setContent("<!doctype html><html><body></body></html>");
        await page.addScriptTag({ content: code });
        out = { engine: `${E} ${browser.version()}`, ...(await page.evaluate(() => window.fit.run())) };
        await context.close();
    } finally {
        await browser.close();
    }
}
writeFileSync(`${L}/readings/r2/bm13-fit-${E}.json`, JSON.stringify(out, null, 1) + "\n");
const rows = out.rows ?? [];
console.log(out.engine, "rows", rows.filter((r) => r.pass).length, "of", rows.length, "pass:", out.pass, "bit-identical", rows.filter((r) => r.identicalBits).length,
    "shared-index (C)", (out.sharedIndex ?? []).filter((r) => r.round2Pass).length, "of", (out.sharedIndex ?? []).length,
    "(R)", (out.sharedIndex ?? []).filter((r) => r.round1Pass).length);
