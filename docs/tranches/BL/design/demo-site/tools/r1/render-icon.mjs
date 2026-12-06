// render-icon.mjs <favicon.svg> <out.png>: the 180 px apple-touch-icon from the favicon,
// full bleed (the plate's corner taken off; iOS rounds the icon itself) and opaque.
// One headless Chromium, closed in finally. Run through the guard.
import { readFileSync, writeFileSync } from "node:fs";
import { chromium } from "playwright";

const [src, out] = process.argv.slice(2);
const svg = readFileSync(src, "utf8").replace('rx="14"', 'rx="0"');
if (svg.includes('rx="14"') || !svg.includes('rx="0"')) throw new Error("the plate's corner was not found");
const browser = await chromium.launch();
try {
    const context = await browser.newContext({ viewport: { width: 180, height: 180 }, deviceScaleFactor: 1 });
    try {
        const page = await context.newPage();
        await page.setContent(
            `<!doctype html><style>html,body{margin:0;background:#ae3f2c}svg{display:block;width:180px;height:180px}</style>${svg}`,
        );
        writeFileSync(out, await page.screenshot({ clip: { x: 0, y: 0, width: 180, height: 180 }, omitBackground: false }));
    } finally {
        await context.close();
    }
} finally {
    await browser.close();
}
console.log(`wrote ${out}`);
