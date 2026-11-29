// dbg-gutter.mjs <port> [chromium|webkit]: the root's scrollbar gutter under a modal Sheet with `scroll`
// (debug read). Chromium (default) or WebKit at 1280x800 with a mouse, the page parked at 1000, the root's
// classic 15 px scrollbar styled after load. Read before the open and while open: the
// root's computed overflow and scrollbar-gutter, its clientWidth, the stage's left and
// right edges, and the centre of a block centred in the page.
import { chromium, webkit } from "playwright";
const [port, engine = "chromium"] = process.argv.slice(2);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser =
    engine === "webkit"
        ? await webkit.launch({ headless: true })
        : await chromium.launch({ headless: true, ignoreDefaultArgs: ["--hide-scrollbars"] });
function read() {
    const html = document.documentElement;
    const c = getComputedStyle(html);
    const st = document.querySelector('[data-testid="stage"]');
    const r = st ? st.getBoundingClientRect() : null;
    let probe = document.getElementById("gutter-probe");
    if (!probe) {
        probe = document.createElement("div");
        probe.id = "gutter-probe";
        probe.style.cssText = "width:200px;height:4px;margin:0 auto;";
        document.body.prepend(probe);
    }
    const p = probe.getBoundingClientRect();
    return {
        overflow: c.overflowY,
        gutter: c.scrollbarGutter,
        clientWidth: html.clientWidth,
        innerWidth: window.innerWidth,
        stage: r ? [Math.round(r.left * 10) / 10, Math.round(r.right * 10) / 10] : null,
        centre: Math.round((p.left + p.width / 2) * 10) / 10,
        scrollY: Math.round(window.scrollY),
    };
}
try {
    for (const modal of [1, 0]) {
        const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
        try {
            const page = await ctx.newPage();
            await page.goto(`http://127.0.0.1:${port}/?ps=1&s=gl11&modal=${modal}&n=40`);
            await page.waitForFunction(() => window.__psReady === true);
            await page.addStyleTag({ content: "html::-webkit-scrollbar{width:15px}html::-webkit-scrollbar-thumb{background:#888}" });
            await page.evaluate(() => window.scrollTo(0, 1000));
            await sleep(300);
            const before = await page.evaluate(read);
            const t = await page.evaluate(() => {
                const r = document.querySelector('[data-testid="trigger"]').getBoundingClientRect();
                return [r.left + r.width / 2, r.top + r.height / 2];
            });
            await page.mouse.click(t[0], t[1]);
            await sleep(1200);
            const open = await page.evaluate(read);
            console.log(`modal=${modal} before ${JSON.stringify(before)}\nmodal=${modal} open   ${JSON.stringify(open)}`);
        } finally {
            await ctx.close();
        }
    }
} finally {
    await browser.close();
}
