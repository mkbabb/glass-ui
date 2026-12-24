// endpad.mjs <engine>: does a padded scroll port keep its end padding past what overflows it? One static page of ports,
// each 300px wide with 16px at each end, over 808px of content laid out in every way a site does. Prints, for each, the
// room between the content's end and the port's at the end of the scroll: 16 is right.
import { createRequire } from "node:module";
const pw = createRequire("/Users/mkbabb/Programming/.glass-release-1140/node_modules/playwright/package.json")("playwright");
const tiles = `<i style="flex:0 0 60px;width:60px;height:20px;display:inline-block;background:#141414"></i>`.repeat(12);
const kids = {
    "inline-flex": `<div data-e style="display:inline-flex;gap:8px">${tiles}</div>`,
    "flex max-content": `<div data-e style="display:flex;gap:8px;width:max-content">${tiles}</div>`,
    "flex max-content min 100%": `<div data-e style="display:flex;gap:8px;width:max-content;min-width:100%">${tiles}</div>`,
    "grid max-content": `<div data-e style="display:grid;grid-auto-flow:column;gap:8px;width:max-content">${tiles}</div>`,
    "block max-content": `<div data-e style="width:max-content"><b style="display:block;width:808px;height:20px"></b></div>`,
    "block fixed": `<div data-e style="width:808px;height:20px"></div>`,
    "inline-block": `<div data-e style="display:inline-block;width:808px;height:20px"></div>`,
    pre: `<pre data-e style="margin:0;width:max-content;font:16px monospace">${"0123456789".repeat(9)}</pre>`,
};
const ports = {
    block: "", "block, no scrollbar": "scrollbar-width:none", "block, no reach": "margin-inline:0;box-sizing:border-box;width:100%",
    "block, y hidden": "overflow-y:hidden", flex: "display:flex", grid: "display:grid", "grid, auto track": "display:grid;grid-template-columns:minmax(0,1fr)", "grid, max track": "display:grid;grid-template-columns:minmax(min-content,1fr)",
};
let html = "<body style='margin:0;padding:40px;width:300px'>";
for (const [p, s] of Object.entries(ports)) for (const [k, h] of Object.entries(kids)) html += `<div data-p="${p}" data-k="${k}" style="overflow-x:auto;box-sizing:content-box;margin-inline:-16px;padding-inline:16px;${s}">${h}</div>`;
const browser = await pw[process.argv[2]].launch({ headless: true });
try {
    const ctx = await browser.newContext({ viewport: { width: 900, height: 900 } });
    try {
        const page = await ctx.newPage();
        await page.setContent(html);
        const r = await page.evaluate(async () => {
            const out = {};
            for (const p of document.querySelectorAll("[data-p]")) {
                p.scrollLeft = 1e5;
                await new Promise((q) => requestAnimationFrame(() => q()));
                (out[p.dataset.p] ??= {})[p.dataset.k] = Math.round(p.getBoundingClientRect().right - p.querySelector("[data-e]").getBoundingClientRect().right);
            }
            return out;
        });
        console.log(process.argv[2], browser.version());
        for (const [p, v] of Object.entries(r)) console.log(p.padEnd(22), JSON.stringify(v));
    } finally { await ctx.close(); }
} finally { await browser.close(); }
