// diag.mjs <engine> <port> <label> <out.json>: on a served build's chip page, why the
// selected rim changes in one frame. Each case injects one rule (or none), picks the first
// item, lists the transitions running on it 30 ms after the pick, and samples its rim on
// every frame. The server is run.sh's (harness/r2/serve.mjs). One browser, a context per
// case, each closed in finally.
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";
const [engine, port, label, out] = process.argv.slice(2);
const I = ".toggle-group__item.control-surface";
const CASES = [
    ["as built, pointer click", "", "pointer"],
    ["as built, script click (no hover)", "", "script"],
    ["the list holds border-color alone", `${I} { transition: border-color 180ms ease !important; }`, "script"],
    ["the list without the registered fill", `${I} { transition: background-color 180ms ease, border-color 180ms ease, color 180ms ease !important; }`, "script"],
    ["the longhands border-top-color", `${I} { transition: border-top-color 180ms ease, border-right-color 180ms ease, border-bottom-color 180ms ease, border-left-color 180ms ease !important; }`, "script"],
    ["no var() in the border shorthand", `${I} { border: 1px solid rgb(28 25 23 / 0.14) !important; } ${I}[data-state="on"] { border-color: rgb(28 25 23 / 0.55) !important; }`, "script"],
    ["no backdrop filter", `${I} { backdrop-filter: none !important; -webkit-backdrop-filter: none !important; }`, "script"],
    ["no box-shadow rim", `${I} { box-shadow: none !important; }`, "script"],
    ["all transitions on the item, 180 ms", `${I} { transition: all 180ms ease !important; }`, "script"],
];
const browser = await { chromium, webkit }[engine].launch({ headless: true });
const rows = [];
try {
    for (const [name, css, how] of CASES) {
        const ctx = await browser.newContext({ viewport: { width: 1440, height: 844 }, colorScheme: "light" });
        try {
            const page = await ctx.newPage();
            await page.goto(`http://127.0.0.1:${port}/${label}/?pt=1&s=chip-pick`, { waitUntil: "load" });
            await page.waitForFunction(() => window.__ptReady === true, null, { timeout: 20000 });
            if (css) await page.addStyleTag({ content: css });
            await page.waitForTimeout(400);
            const sel = '[data-k="wake"]';
            const before = await page.evaluate((q) => {
                const cs = getComputedStyle(document.querySelector(q));
                return { property: cs.transitionProperty, duration: cs.transitionDuration, border: cs.borderTopColor, style: cs.borderTopStyle, width: cs.borderTopWidth };
            }, sel);
            if (how === "pointer") await page.hover(sel);
            const s = await page.evaluate(({ q, how }) => new Promise((done) => {
                const el = document.querySelector(q), out = [], t0 = performance.now();
                let running = null;
                if (how === "script") el.click();
                else el.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true })), el.click();
                setTimeout(() => { running = el.getAnimations().map((a) => `${a.transitionProperty ?? a.animationName ?? a.constructor.name}:${a.playState}`); }, 30);
                const tick = () => { out.push([Math.round(performance.now() - t0), getComputedStyle(el).borderTopColor]); performance.now() - t0 < 400 ? requestAnimationFrame(tick) : done({ out, running }); };
                requestAnimationFrame(tick);
            }), { q: sel, how });
            const distinct = new Set(s.out.map(([, c]) => c)).size;
            const row = { engine, label, name, how, css, before, running: s.running, distinct, first: s.out[0][1], mid: s.out[Math.floor(s.out.length / 6)][1], last: s.out.at(-1)[1] };
            rows.push(row);
            console.log(engine, label, "|", name, "| rim values", distinct, "| running", JSON.stringify(s.running), "| before", JSON.stringify(before));
        } finally { await ctx.close(); }
    }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(rows, null, 1));
}
