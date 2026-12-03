// tap.mjs <engine> <port> <out.json> <labels> [afters] [n]: a tap on the close while the sheet
// opens, as the exits gate's rise cell takes it (read the close where the frame draws it at
// open plus `after`, then Playwright's tap there: touch in Chromium, mouse in WebKit), on
// r2/app's s=rev sheet at 430 x 932. Each event is kept with its target, the element stack at
// its point, the point's distance from the close's box and the box's top. One browser per run;
// a context per tap, closed in a finally.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");

const [engine, port, out, labelsArg, aftersArg, nArg] = process.argv.slice(2);
const labels = labelsArg.split(",");
const afters = (aftersArg || "120,190,250").split(",").map(Number);
const n = Number(nArg || 10);
const base = `http://127.0.0.1:${port}`;
const results = [];
const browser = await pw[engine].launch({ headless: true });
try {
    for (const label of labels)
        for (const after of afters)
            for (let i = 0; i < n; i += 1) {
                const touch = engine === "chromium";
                const context = await browser.newContext({
                    viewport: { width: 430, height: 932 },
                    hasTouch: touch,
                    isMobile: touch,
                });
                try {
                    const page = await context.newPage();
                    await page.goto(`${base}/${label}/?c=1&s=rev`);
                    await page.waitForFunction(() => window.__cReady === true, null, { timeout: 15000 });
                    await page.waitForTimeout(300);
                    const drawn = await page.evaluate(async (after) => {
                        const close = '[data-slot="sheet-content"] [data-slot="dialog-close"]';
                        const desc = (el) => {
                            if (!el) return null;
                            const slot = el.closest("[data-slot]")?.getAttribute("data-slot");
                            return `${el.tagName.toLowerCase()}${slot ? `@${slot}` : ""}`;
                        };
                        const tap = { openAt: 0, frames: -1, events: [] };
                        window.__tap = tap;
                        const on = (e) => {
                            if (!tap.openAt) return;
                            const b = document.querySelector(close)?.getBoundingClientRect();
                            const { clientX: x, clientY: y } = e;
                            const off = b
                                ? Math.hypot(Math.max(0, b.left - x, x - b.right), Math.max(0, b.top - y, y - b.bottom))
                                : null;
                            tap.events.push({
                                type: e.type,
                                t: Math.round(performance.now() - tap.openAt),
                                frames: tap.frames,
                                target: desc(e.target),
                                stack: document.elementsFromPoint(x, y).slice(0, 3).map(desc),
                                off: off === null ? null : Math.round(off),
                                top: b ? Math.round(b.top * 10) / 10 : null,
                            });
                        };
                        for (const type of ["pointerdown", "pointerup", "click"]) addEventListener(type, on, { capture: true });
                        window.__c.open.value = true;
                        tap.openAt = performance.now();
                        await new Promise((r) => setTimeout(r, Math.max(0, tap.openAt + after - performance.now())));
                        await new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)));
                        const b = document.querySelector(close).getBoundingClientRect();
                        tap.frames = 0;
                        const count = () => {
                            tap.frames += 1;
                            if (tap.frames < 200) requestAnimationFrame(count);
                        };
                        requestAnimationFrame(count);
                        return { at: Math.round(performance.now() - tap.openAt), x: b.left + b.width / 2, y: b.top + b.height / 2, top: Math.round(b.top * 10) / 10 };
                    }, after);
                    if (touch) await page.touchscreen.tap(drawn.x, drawn.y);
                    else await page.mouse.click(drawn.x, drawn.y);
                    await page.waitForTimeout(700);
                    const after2 = await page.evaluate(() => ({ events: window.__tap.events, open: window.__c.open.value }));
                    results.push({ label, after, i, drawn, ...after2 });
                    const ev = after2.events.map((e) => `${e.type}@${e.t}ms f${e.frames} ${e.target} [${e.stack.join(",")}] off${e.off} top${e.top}`).join(" | ");
                    console.log(`${label} ${after} #${i}: read ${drawn.at}ms top ${drawn.top}; closed ${!after2.open}; ${ev}`);
                } finally {
                    await context.close();
                }
            }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify({ engine, results }, null, 1));
}
