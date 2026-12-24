// The end padding of a port past an inline row, on the built page (standards mode) and on a page with and without a
// doctype. critic-r3/endpad.mjs <engine> <dist>
import { createRequire } from "node:module";
import { serve } from "../serve.mjs";
const pw = createRequire("/Users/mkbabb/Programming/.glass-release-1140/node_modules/playwright/package.json")("playwright");
const [engine, dist] = process.argv.slice(2);
const server = await serve(dist);
const base = `http://127.0.0.1:${server.address().port}`;
let browser;
try {
    browser = await pw[engine].launch({ headless: true });
    console.log(engine, browser.version());
    const variants = {
        "as built (inline-flex, max-content)": ["", ""],
        "value.js: 2px pad, container-type": ["container-type:inline-size", "padding:2px"],
        "no width": ["", "width:auto"],
        "scrollbar shown": ["scrollbar-width:auto", ""],
        "inline-grid": ["", "display:inline-grid;grid-auto-flow:column"],
        "inline-block": ["", "display:inline-block;white-space:nowrap"],
        "flex max-content": ["", "display:flex"],
    };
    for (const [name, [port, row]] of Object.entries(variants)) {
        const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
        try {
            const page = await ctx.newPage();
            await page.goto(`${base}/?c=rules&which=reveal&scheme=light`);
            await page.waitForFunction(() => window.__ready === true);
            const r = await page.evaluate(async ([ps, rs]) => {
                const p = document.querySelector("[data-testid=port]"), w = p.querySelector(".r-tiles");
                p.style.cssText += ";" + ps; w.style.cssText += ";" + rs;
                if (/inline-block/.test(rs)) w.querySelectorAll("i").forEach((i) => (i.style.display = "inline-block"));
                const rest = () => new Promise((q) => setTimeout(q, 120));
                await rest(); p.scrollLeft = 1e5; await rest();
                const out = { mode: document.compatMode, padEnd: getComputedStyle(p).paddingInlineEnd, room: +(p.getBoundingClientRect().right - [...p.querySelectorAll("[data-item]")].at(-1).getBoundingClientRect().right).toFixed(1), max: p.scrollWidth - p.clientWidth };
                // a relayout after the first scroll, as a resize gives
                p.style.width = "280px"; await rest(); p.scrollLeft = 1e5; await rest();
                out.afterResize = +(p.getBoundingClientRect().right - [...p.querySelectorAll("[data-item]")].at(-1).getBoundingClientRect().right).toFixed(1);
                return out;
            }, [port, row]);
            console.log(name.padEnd(38), JSON.stringify(r));
        } finally { await ctx.close(); }
    }
    for (const doc of ["<!DOCTYPE html>", ""]) {
        const ctx = await browser.newContext({ viewport: { width: 900, height: 900 } });
        try {
            const page = await ctx.newPage();
            const kids = { "inline-flex": "display:inline-flex", "inline-flex max": "display:inline-flex;width:max-content", "flex max": "display:flex;width:max-content", "inline-block": "display:inline-block;width:808px" };
            await page.setContent(doc + "<body style='margin:0;padding:40px;width:300px'>" + Object.entries(kids).map(([k, s]) => `<div data-k="${k}" style="overflow-x:auto;box-sizing:content-box;margin-inline:-16px;padding-inline:16px"><div style="gap:8px;${s}">${'<i style="flex:0 0 60px;width:60px;height:20px;background:#141414"></i>'.repeat(12)}</div></div>`).join(""));
            console.log(doc || "no doctype", JSON.stringify(await page.evaluate(async () => {
                const o = { mode: document.compatMode };
                for (const p of document.querySelectorAll("[data-k]")) { p.scrollLeft = 1e5; await new Promise((q) => setTimeout(q, 50)); o[p.dataset.k] = Math.round(p.getBoundingClientRect().right - p.firstElementChild.getBoundingClientRect().right); }
                return o;
            })));
        } finally { await ctx.close(); }
    }
} finally { await browser?.close(); server.close(); }
