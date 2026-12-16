// inventory.mjs <dist> <query> [<query> ...] — one Chromium page per query of a built tree at 1440, light; prints
// every element with a non-zero corner: its tag, classes, data-slot, box and the four
// corners. Used once to read the DOM the census's selectors classify.
import { createRequire } from "node:module";
import { serve } from "./serve.mjs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const [dist, ...queries] = process.argv.slice(2);
const server = await serve(dist);
const browser = await pw.chromium.launch();
try {
    for (const query of queries) {
    console.log(`## ${query}`);
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    try {
        const page = await context.newPage();
        await page.goto(`http://127.0.0.1:${server.address().port}/?${query}`);
        await page.waitForFunction(() => window.__shapeReady === true, null, { timeout: 30000 });
        const rows = await page.evaluate(() => {
            const out = [];
            for (const el of document.querySelectorAll("body *")) {
                const cs = getComputedStyle(el);
                const r = [cs.borderTopLeftRadius, cs.borderTopRightRadius, cs.borderBottomRightRadius, cs.borderBottomLeftRadius];
                if (r.every((x) => x === "0px")) continue;
                const b = el.getBoundingClientRect();
                if (b.width === 0) continue;
                out.push(`${el.tagName.toLowerCase()}\t${(el.getAttribute("class") ?? "").slice(0, 90)}\t${el.getAttribute("data-slot") ?? ""}\t${Math.round(b.width)}x${Math.round(b.height)}\t${r.join(" ")}`);
            }
            return out;
        });
        console.log(rows.join("\n"));
    } finally {
        await context.close();
    }
    }
} finally {
    await browser.close();
    server.close();
}
