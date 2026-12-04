// right.mjs <engine> <port> <out.json> <labels>: a right-button press and release on the
// scrubber p, at 1440 with a mouse, light, with motion. Logs the pointer and mouse events the
// root and the window hear, data-held and the fill's ink at 0, 500 and 2000 ms after the
// release, then after a left click on the page outside the slider. One browser, a context per
// label, closed in finally.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const [engineName, port, out, labelsArg] = process.argv.slice(2);
const engine = engineName === "webkit" ? pw.webkit : pw.chromium;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const results = [];
const browser = await engine.launch({ headless: true });
try {
    for (const label of labelsArg.split(",")) {
        const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
        try {
            const page = await ctx.newPage();
            await page.goto(`http://127.0.0.1:${port}/${label}/?cr=1`);
            await page.waitForFunction(() => window.__crReady === true);
            await page.evaluate(() => {
                document.querySelector('[data-name="p"]').scrollIntoView({ block: "center" });
                window.__ev = [];
                for (const t of ["pointerdown", "pointerup", "pointercancel", "mousedown", "mouseup", "contextmenu", "lostpointercapture"])
                    window.addEventListener(t, (e) => window.__ev.push(`${t}:${e.button ?? ""}`), true);
            });
            await sleep(200);
            const box = await page.locator('[data-name="p"] .glass-slider').boundingBox();
            const read = () => page.evaluate(() => { const r = document.querySelector('[data-name="p"] .glass-slider'); return { held: r.hasAttribute("data-held"), ink: getComputedStyle(r.querySelector(".slider-range")).backgroundColor }; });
            await page.mouse.move(box.x + box.width * 0.6, box.y + box.height / 2);
            await sleep(300);
            const rest = await read();
            await page.mouse.down({ button: "right" });
            await sleep(300);
            const down = await read();
            await page.mouse.up({ button: "right" });
            const at0 = await read();
            await sleep(500);
            const at500 = await read();
            await page.mouse.move(box.x + box.width * 0.6, box.y + 200);
            await sleep(1500);
            const at2000 = await read();
            const valueAfterMove = await page.evaluate(() => document.querySelector('[data-name="p"] [role="slider"]').getAttribute("aria-valuenow"));
            await page.mouse.click(30, 30);
            await sleep(500);
            const afterClick = await read();
            results.push({ label, engine: engineName, rest, down, at0, at500, at2000, afterClick, valueAfterMove, events: await page.evaluate(() => window.__ev), log: await page.evaluate(() => window.__cr.p ?? null) });
        } finally { await ctx.close(); }
    }
} finally { await browser.close(); }
writeFileSync(out, JSON.stringify(results, null, 1));
console.log(JSON.stringify(results.map((r) => ({ label: r.label, rest: r.rest.held, down: r.down.held, at0: r.at0.held, at500: r.at500.held, at2000: r.at2000.held, afterClick: r.afterClick.held, inkStuck: r.at2000.ink !== r.rest.ink, value: r.valueAfterMove, events: r.events.join(" ") }))));
