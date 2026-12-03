// title-box.mjs <engine> <port> <out.json>: the title's own box against the ✕'s, and every rect
// of its text range, in one engine, for the title shape on both trees. One browser, a context per cell.
import { chromium, firefox, webkit } from "playwright";
import { writeFileSync } from "node:fs";
const [engine, port, out] = process.argv.slice(2);
const launcher = { chromium, firefox, webkit }[engine];
const browser = await launcher.launch({ headless: true });
const res = { engine, version: browser.version(), cells: {} };
try {
    for (const label of ["critic3-base", "critic3-cure"]) {
        const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
        try {
            const page = await context.newPage();
            await page.goto(`http://127.0.0.1:${port}/${label}/?c=1&s=sheet&h=title`, { waitUntil: "load" });
            await page.waitForFunction(() => window.__cReady === true, null, { timeout: 20000 });
            await page.waitForTimeout(1500);
            res.cells[label] = await page.evaluate(() => {
                const sh = document.querySelector('[data-slot="sheet-content"]');
                const s = sh.getBoundingClientRect();
                const c = sh.querySelector(':scope > [data-slot="dialog-close"]').getBoundingClientRect();
                const t = document.querySelector('[data-c="title"]');
                const b = t.getBoundingClientRect();
                const range = document.createRange();
                range.selectNodeContents(t);
                const text = document.createRange();
                text.selectNodeContents(t.firstChild);
                const cs = getComputedStyle(t);
                const r = (n) => Math.round(n * 100) / 100;
                return {
                    titleBoxTop: r(b.top - s.top), titleBoxH: r(b.height), titleBoxMidToClose: r(b.top + b.height / 2 - (c.top + c.height / 2)),
                    marginTop: cs.marginTop, lineHeight: cs.lineHeight,
                    rangeRects: [...range.getClientRects()].map((x) => [r(x.top - s.top), r(x.height)]),
                    textRects: [...text.getClientRects()].map((x) => [r(x.top - s.top), r(x.height)]),
                    closeTop: r(c.top - s.top),
                };
            });
        } finally {
            await context.close();
        }
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(res, null, 2));
console.log(JSON.stringify(res));
