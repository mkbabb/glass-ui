// dbg-fine-webkit.mjs <port>: where the fine-pointer WebKit lane stops (debug read).
// Playwright WebKit, a desktop context at 390x844 (no touch, device scale 1), the
// select:4 cell: each step is logged as it ends, and each has its own 15 s limit, so a
// step that never returns is named in the log instead of hanging the run.
import { webkit } from "playwright";
const [port] = process.argv.slice(2);
const step = async (name, p) => {
    const t0 = Date.now();
    const r = await Promise.race([p.then((v) => ({ v })), new Promise((res) => setTimeout(() => res({ timeout: true }), 15000))]);
    console.log(`${name}: ${r.timeout ? "NO RETURN after 15 s" : `ok in ${Date.now() - t0} ms`}${r.v !== undefined ? " " + JSON.stringify(r.v).slice(0, 200) : ""}`);
    if (r.timeout) throw new Error(`stopped at ${name}`);
    return r.v;
};
const browser = await webkit.launch({ headless: true });
try {
    for (const dsf of [1, 3]) {
        const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: dsf });
        try {
            console.log(`-- device scale ${dsf}`);
            const page = await ctx.newPage();
            await step("goto", page.goto(`http://127.0.0.1:${port}/?ps=1&s=select&n=4`, { waitUntil: "load" }).then(() => null));
            await step("ready", page.waitForFunction(() => window.__psReady === true, null, { timeout: 14000 }).then(() => null));
            const t = await step("trigger box", page.evaluate(() => {
                const r = document.querySelector('[data-testid="trigger"]').getBoundingClientRect();
                return [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)];
            }));
            await step("mouse click", page.mouse.click(t[0], t[1]).then(() => null));
            await step("state", page.evaluate(() => ({
                open: !!document.querySelector('[data-slot="select-content"]'),
                root: getComputedStyle(document.documentElement).overflowY,
                layer: !!document.querySelector('[data-slot="overlay-outside"]'),
            })));
            await step("wheel", page.mouse.wheel(0, 100).then(() => null));
            await step("state after wheel", page.evaluate(() => Math.round(window.scrollY)));
        } catch (e) {
            console.log(String(e).slice(0, 200));
        } finally {
            await Promise.race([ctx.close(), new Promise((r) => setTimeout(r, 5000))]);
        }
    }
} finally {
    await Promise.race([browser.close(), new Promise((r) => setTimeout(r, 5000))]);
}
