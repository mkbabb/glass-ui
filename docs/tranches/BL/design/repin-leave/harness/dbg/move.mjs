// dbg/move.mjs <port> <engine> — one cell: open the menu, Escape, sample the trigger, the
// popper wrapper's transform and the plate's box for 30 frames.
import { chromium, webkit } from "playwright";
const [port, engine = "chromium"] = process.argv.slice(2);
const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
try {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
    try {
        const page = await ctx.newPage();
        await page.goto(`http://127.0.0.1:${port}/?rl=1&s=menu&move=30`);
        await page.waitForFunction(() => window.__rlReady === true);
        const t = await page.locator('[data-testid="trigger"]').boundingBox();
        await page.touchscreen.tap(t.x + 20, t.y + 20);
        await page.waitForSelector('[data-slot="menu-content"][data-state="open"]');
        await page.waitForTimeout(800);
        await page.keyboard.press("Escape");
        const rows = await page.evaluate(() => new Promise((done) => {
            const out = [];
            const sample = () => {
                const c = document.querySelector('[data-slot="menu-content"]');
                const w = c?.parentElement;
                const tr = document.querySelector('[data-testid="trigger"]').getBoundingClientRect();
                let ref = null;
                for (let i = c?.__vueParentComponent; i; i = i.parent) {
                    if (i.props && "reference" in i.props) { ref = i.props.reference ? (i.props.reference instanceof Element ? "element" : "virtual@" + Math.round(i.props.reference.getBoundingClientRect().left)) : "none"; break; }
                }
                out.push({ trig: Math.round(tr.left), x: c ? Math.round(c.getBoundingClientRect().left) : null, tf: w?.style.transform, st: c?.getAttribute("data-state"), ref });
                if (out.length < 30) requestAnimationFrame(sample); else done(out);
            };
            requestAnimationFrame(sample);
        }));
        for (const r of rows) console.log(JSON.stringify(r));
    } finally { await ctx.close(); }
} finally { await browser.close(); }
