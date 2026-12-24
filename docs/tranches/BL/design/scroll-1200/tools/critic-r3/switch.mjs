// keyframes.js's rail: a FadingScroll under a written cap, `box-sizing: border-box` as its letter asks, a ribbon after it in
// a flex column. The site turns fadeEnd off while the port rests at its top on a row's foot, and on again at the first px of
// scroll; fadeStart the same at the end. Reads where the ribbon and a row stand before and after each switch.
import { createRequire } from "node:module";
import { serve } from "../serve.mjs";
const pw = createRequire("/Users/mkbabb/Programming/.glass-release-1140/node_modules/playwright/package.json")("playwright");
const [engine, dist] = process.argv.slice(2);
const server = await serve(dist);
let browser;
try {
    browser = await pw[engine].launch({ headless: true });
    console.log(engine, browser.version(), dist);
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    try {
        const page = await ctx.newPage();
        await page.goto(`http://127.0.0.1:${server.address().port}/?c=fade&which=y&scheme=light`);
        await page.waitForFunction(() => window.__ready === true);
        for (const feather of ["1rem", "0.5rem"])
            console.log(feather, JSON.stringify(await page.evaluate(async (feather) => {
                const port = document.querySelector("[data-testid=port]"), host = document.querySelector("[data-testid=host]");
                host.style.height = "400px";
                port.style.cssText = `flex:0 1 auto;box-sizing:border-box;--fade-scroll-width:${feather};max-block-size:200px;overflow-y:auto`;
                document.querySelector("[data-testid=ribbon]")?.remove();
                const rib = document.createElement("div"); rib.dataset.testid = "ribbon"; rib.style.cssText = "flex:none;height:40px"; host.append(rib);
                const row = port.children[4], rest = () => new Promise((q) => requestAnimationFrame(() => requestAnimationFrame(q)));
                const at = () => ({ ribbon: rib.getBoundingClientRect().top, row: row.getBoundingClientRect().top, port: port.getBoundingClientRect().height });
                const set = (n, on) => port.toggleAttribute(`data-fade-${n}`, on); // what the prop writes
                const diff = (a, b) => ({ ribbon: b.ribbon - a.ribbon, row: b.row - a.row, port: b.port - a.port });
                set("start", true); set("end", false); port.scrollTop = 0; await rest();
                const a = at(); set("end", true); await rest(); const b = at();
                port.scrollTop = 1e5; await rest(); const c = at(); set("start", false); await rest(); const d = at(); set("start", true);
                return { "fadeEnd on again at the top": diff(a, b), "fadeStart off at the end": diff(c, d) };
            }, feather)));
    } finally { await ctx.close(); }
} finally { await browser?.close(); server.close(); }
