// Round 2: what the page is told when it stops seeing the pointer's moves.
//   node r2-boundary-probe.mjs <chromium|webkit|firefox> <out.json>
// frame:   the pointer moves on the page, then into a same-page iframe, then moves inside it.
// leave:   the pointer moves on the page, then to a point outside the viewport.
// menu:    a right press on the page (the native menu's contextmenu event).
// drag:    a press on a draggable link and a move past the drag threshold.
// tab:     a second page in the same context is brought to the front.
// Each cell logs the top document's window-capture events (pointer boundary and move events,
// contextmenu, drag, blur and visibilitychange) with the target's and relatedTarget's tag.
// One browser per run, one context per cell, every context and the browser closed in finally.
import { writeFileSync } from "node:fs";
import { chromium, firefox, webkit } from "/Users/mkbabb/Programming/glass-ui/node_modules/playwright/index.mjs";

const [engineName, outPath] = process.argv.slice(2);
const engine = { chromium, firefox, webkit }[engineName];
const VIEW = { width: 1000, height: 700 };

const PAGE = `<!doctype html><html><body style="margin:0">
<div id="top" style="height:200px;background:#eee"><a id="link" href="#x" style="display:inline-block;margin:40px;padding:20px;background:#ccd">a link</a></div>
<iframe id="frame" srcdoc="<body style='margin:0;height:300px;background:#eef'>an embed</body>" style="display:block;width:100%;height:300px;border:0"></iframe>
<div style="height:1200px;background:#efe"></div>
</body></html>`;

const LOG = () => {
    window.__log = [];
    const tag = (n) => (n && n.nodeType === 1 ? n.localName + (n.id ? "#" + n.id : "") : n === window ? "window" : n === document ? "document" : String(n));
    const rec = (e) =>
        window.__log.push(
            `${e.type} ${tag(e.composedPath ? e.composedPath()[0] : e.target)}` +
                ("relatedTarget" in e ? ` rel=${tag(e.relatedTarget)}` : "") +
                ("screenX" in e ? ` @${e.screenX},${e.screenY}` : "") +
                (e.type === "visibilitychange" ? ` ${document.visibilityState}` : ""),
        );
    for (const t of ["pointerover", "pointerout", "pointermove", "pointercancel", "contextmenu", "dragstart", "dragend"]) {
        window.addEventListener(t, rec, true);
    }
    // documentElement's own leave (it does not bubble), the window's own blur and focus, and
    // the document's visibility.
    document.documentElement.addEventListener("pointerleave", rec);
    window.addEventListener("blur", (e) => e.target === window && rec(e));
    window.addEventListener("focus", (e) => e.target === window && rec(e));
    document.addEventListener("visibilitychange", rec);
};

async function cell(browser, run) {
    const ctx = await browser.newContext({ viewport: VIEW });
    try {
        const page = await ctx.newPage();
        await page.setContent(PAGE);
        await page.evaluate(LOG);
        await page.mouse.move(500, 20);
        await page.waitForTimeout(100);
        await page.evaluate(() => (window.__log.length = 0));
        await run(page, ctx);
        await page.waitForTimeout(300);
        return await page.evaluate(() => window.__log.slice());
    } finally {
        await ctx.close();
    }
}

const browser = await engine.launch({ headless: true });
const out = { engine: engineName, version: browser.version(), at: new Date().toISOString(), cells: {} };
try {
    out.cells.frame = await cell(browser, async (page) => {
        await page.mouse.move(500, 150, { steps: 2 });
        await page.mouse.move(500, 300, { steps: 3 });
        await page.mouse.move(520, 320, { steps: 2 });
    });
    out.cells.leave = await cell(browser, async (page) => {
        await page.mouse.move(500, 150, { steps: 2 });
        await page.mouse.move(500, -30, { steps: 3 });
    });
    out.cells.menu = await cell(browser, async (page) => {
        await page.mouse.move(500, 150);
        await page.mouse.down({ button: "right" });
        await page.mouse.up({ button: "right" });
    });
    out.cells.drag = await cell(browser, async (page) => {
        const b = await page.locator("#link").boundingBox();
        await page.mouse.move(b.x + 10, b.y + 10);
        await page.mouse.down();
        await page.mouse.move(b.x + 40, b.y + 60, { steps: 5 });
        await page.mouse.move(b.x + 80, b.y + 90, { steps: 5 });
        await page.mouse.up();
    });
    out.cells.tab = await cell(browser, async (page, ctx) => {
        await page.mouse.move(500, 150);
        const other = await ctx.newPage();
        try {
            await other.bringToFront();
            await other.waitForTimeout(300);
            await page.bringToFront();
        } finally {
            await other.close();
        }
    });
} finally {
    await browser.close();
}
writeFileSync(outPath, JSON.stringify(out, null, 1));
console.log(`wrote ${outPath}`);
