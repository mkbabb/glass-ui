// diag2.mjs <engine> <port> <label> <out.json>: diag.mjs read the rim tweening in WebKit
// on a script click and jumping on a pointer click, which hovers the item a moment before
// it presses. These cases all pick with the pointer (Playwright's click: move, press,
// release), each with one rule injected or a wait, and sample the rim on every frame.
// One browser, a context per case, each closed in finally.
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";
const [engine, port, label, out] = process.argv.slice(2);
const I = ".toggle-group__item.control-surface";
const CASES = [
    ["as built", "", 0],
    ["as built, the pointer rests 400 ms before the press", "", 400],
    ["the hover moves no fill", `.control-surface:hover:not(:disabled, [data-disabled]) { --control-surface-fill: var(--control-surface-bg) !important; }`, 0],
    ["the list without the registered fill", `${I} { transition: background-color 180ms ease, border-color 180ms ease, color 180ms ease !important; }`, 0],
    ["the state sets the registered rim, which the list carries", `${I} { transition: --control-surface-fill 180ms ease, --control-surface-rim 180ms ease, background-color 180ms ease, color 180ms ease !important; } ${I}[data-state="on"] { --control-surface-rim: color-mix(in oklab, var(--foreground) 55%, transparent); border-color: var(--control-surface-rim) !important; }`, 0],
    ["no var() in the border", `${I} { border: 1px solid rgb(28 25 23 / 0.14) !important; } ${I}[data-state="on"] { border-color: rgb(28 25 23 / 0.55) !important; }`, 0],
    ["the label holds still", `${I}[data-state="on"] { color: var(--muted-foreground) !important; }`, 0],
];
const browser = await { chromium, webkit }[engine].launch({ headless: true });
const rows = [];
try {
    for (const [name, css, rest] of CASES) {
        const ctx = await browser.newContext({ viewport: { width: 1440, height: 844 }, colorScheme: "light" });
        try {
            const page = await ctx.newPage();
            await page.goto(`http://127.0.0.1:${port}/${label}/?pt=1&s=chip-pick`, { waitUntil: "load" });
            await page.waitForFunction(() => window.__ptReady === true, null, { timeout: 20000 });
            if (css) await page.addStyleTag({ content: css });
            await page.waitForTimeout(400);
            const sel = '[data-k="wake"]';
            if (rest) { await page.hover(sel); await page.waitForTimeout(rest); }
            await page.evaluate((q) => {
                const el = document.querySelector(q), out = [], t0 = performance.now();
                window.__s = out;
                el.addEventListener("click", () => setTimeout(() => { window.__running = el.getAnimations().map((a) => `${a.transitionProperty}:${a.playState}:${Math.round(a.currentTime ?? -1)}`); }, 30), { once: true });
                const tick = () => { out.push([Math.round(performance.now() - t0), getComputedStyle(el).borderTopColor, el.dataset.state]); performance.now() - t0 < 900 ? requestAnimationFrame(tick) : 0; };
                requestAnimationFrame(tick);
            }, sel);
            await page.click(sel);
            await page.waitForTimeout(1000);
            const { s, running } = await page.evaluate(() => ({ s: window.__s, running: window.__running }));
            const on = s.findIndex((r) => r[2] === "on");
            const after = s.slice(Math.max(0, on));
            const distinct = new Set(after.map((r) => r[1])).size;
            const row = { engine, label, name, css, rest, running, distinct, samples: after.slice(0, 16) };
            rows.push(row);
            console.log(engine, label, "|", name, "| rim values after the pick", distinct, "| running", JSON.stringify(running), "| first frames", JSON.stringify(after.slice(0, 4).map((r) => [r[0], r[1].replace(/0\.\d{4,}/g, (x) => x.slice(0, 5))])));
        } finally { await ctx.close(); }
    }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(rows, null, 1));
}
