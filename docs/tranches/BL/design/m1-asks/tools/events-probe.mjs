// What a scroll under a still pointer dispatches on an in-flow box, and in what order a
// real move into a box dispatches its enter and its first move. One browser per run,
// one context per cell, everything closed in finally.
import { chromium, webkit } from "/Users/mkbabb/Programming/glass-ui/node_modules/playwright/index.mjs";

const engine = process.argv[2] === "webkit" ? webkit : chromium;
const html = `<!doctype html><html><body style="margin:0;height:3000px">
<div style="height:400px"></div>
<div id="box" style="height:120px;width:300px;margin-left:20px;background:#ccd"></div>
<script>
window.log = [];
const box = document.getElementById("box");
for (const t of ["pointerover","pointerenter","pointermove","mouseover","mouseenter","mousemove","pointerleave","mouseleave"]) {
  box.addEventListener(t, (e) => log.push({ t, sx: e.screenX, sy: e.screenY, cx: e.clientX, cy: e.clientY, mx: e.movementX, my: e.movementY, pt: e.pointerType, ts: Math.round(e.timeStamp) }));
}
</script></body></html>`;

const browser = await engine.launch({ headless: true });
const out = {};
try {
    // Cell 1: a single-step real move into the box.
    {
        const ctx = await browser.newContext({ viewport: { width: 800, height: 600 } });
        try {
            const page = await ctx.newPage();
            await page.setContent(html);
            await page.mouse.move(100, 100);
            await page.waitForTimeout(100);
            await page.mouse.move(100, 450);
            await page.waitForTimeout(200);
            out.realMove = await page.evaluate(() => log);
        } finally { await ctx.close(); }
    }
    // Cell 2: the pointer rests above the box; the wheel scrolls the box under it.
    {
        const ctx = await browser.newContext({ viewport: { width: 800, height: 600 } });
        try {
            const page = await ctx.newPage();
            await page.setContent(html);
            await page.mouse.move(100, 250);
            await page.waitForTimeout(150);
            await page.evaluate(() => (log.length = 0));
            await page.mouse.wheel(0, 200);
            await page.waitForTimeout(600);
            out.wheel = { scrollY: await page.evaluate(() => scrollY), log: await page.evaluate(() => log) };
        } finally { await ctx.close(); }
    }
    // Cell 3: the same, scrolled by script (a page that scrolls itself, a router, a smooth scroll).
    {
        const ctx = await browser.newContext({ viewport: { width: 800, height: 600 } });
        try {
            const page = await ctx.newPage();
            await page.setContent(html);
            await page.mouse.move(100, 250);
            await page.waitForTimeout(150);
            await page.evaluate(() => (log.length = 0));
            await page.evaluate(() => window.scrollBy(0, 200));
            await page.waitForTimeout(600);
            out.script = { scrollY: await page.evaluate(() => scrollY), log: await page.evaluate(() => log) };
        } finally { await ctx.close(); }
    }
    // Cell 4: a two-step move inside the box after the enter.
    {
        const ctx = await browser.newContext({ viewport: { width: 800, height: 600 } });
        try {
            const page = await ctx.newPage();
            await page.setContent(html);
            await page.mouse.move(100, 100);
            await page.waitForTimeout(100);
            await page.mouse.move(100, 450, { steps: 3 });
            await page.waitForTimeout(200);
            out.steps = await page.evaluate(() => log);
        } finally { await ctx.close(); }
    }
    out.version = browser.version();
} finally {
    await browser.close();
}
console.log(JSON.stringify(out, null, 1));
