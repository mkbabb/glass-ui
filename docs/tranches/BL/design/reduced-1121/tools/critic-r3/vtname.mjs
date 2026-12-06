// critic-r3/vtname.mjs <engine> <out.json>: does a `view-transition-name` alone change how a page paints, outside
// any transition? (1) a backdrop-filter box inside a wrapper whose only possible backdrop-root trigger is its
// name, over stripes: the box's pixels with the name and without; (2) a z-indexed child of a positioned wrapper
// whose only possible stacking trigger is its name, and an overlapping sibling: which one is on top, with and
// without. One browser; the page and context closed in finally.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const [engine = "chromium", out] = process.argv.slice(2);
const pw = createRequire("/Users/mkbabb/Programming/glass-ui/package.json")("playwright");
const HTML = `<!doctype html><style>
body{margin:0;background:repeating-linear-gradient(90deg,#e00 0 8px,#00e 8px 16px)}
.wrap{position:relative;margin:40px;height:120px;width:300px}
.glassy{position:absolute;inset:10px;backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);background:rgb(255 255 255/.15)}
.st{position:relative;height:100px;width:100px;margin:20px}
.child{position:absolute;left:0;top:0;width:100px;height:100px;z-index:10;background:green}
.sib{position:relative;margin-top:-100px;margin-left:50px;width:100px;height:100px;z-index:5;background:yellow}
</style><div class="wrap" id="w"><div class="glassy"></div></div>
<div class="st" id="s"><div class="child" id="child"></div></div><div class="sib" id="sib"></div>`;
const browser = await pw[engine].launch({ headless: true });
const res = { engine, version: browser.version() };
try {
    const ctx = await browser.newContext({ viewport: { width: 500, height: 400 }, deviceScaleFactor: 1 });
    try {
        const page = await ctx.newPage();
        try {
            await page.setContent(HTML);
            const shot = () => page.screenshot({ clip: { x: 60, y: 60, width: 260, height: 80 } });
            const top = () => page.evaluate(() => document.elementFromPoint(70, 280 - 10)?.id ?? null);
            const setName = (on) => page.evaluate((on) => {
                for (const id of ["w", "s"]) document.getElementById(id).style.viewTransitionName = on ? id + "-n" : "";
            }, on);
            const geo = await page.evaluate(() => { const r = document.getElementById("s").getBoundingClientRect(); return [r.x, r.y]; });
            const topAt = () => page.evaluate(([x, y]) => document.elementFromPoint(x + 75, y + 50)?.id ?? null, geo);
            await setName(false); await page.waitForTimeout(100);
            const a = await shot(); const ta = await topAt();
            await setName(true); await page.waitForTimeout(100);
            const b = await shot(); const tb = await topAt();
            await setName(false); await page.waitForTimeout(100);
            const c = await shot();
            res.backdrop = { unnamedEqualsNamed: a.equals(b), unnamedRepeatable: a.equals(c), bytes: [a.length, b.length] };
            res.stacking = { topUnnamed: ta, topNamed: tb };
            res.computedName = await page.evaluate(() => getComputedStyle(document.getElementById("w")).viewTransitionName);
        } finally { await page.close(); }
    } finally { await ctx.close(); }
} finally { await browser.close(); }
writeFileSync(out, JSON.stringify(res, null, 1));
console.log(JSON.stringify(res));
