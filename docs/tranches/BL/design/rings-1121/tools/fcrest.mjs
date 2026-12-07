// fcrest.mjs: under forced colours, does a resting transparent outline paint (outline-color
// is a forced property)? Chromium only (Playwright emulates forced colours there).
import { createRequire } from "node:module";
const pw = createRequire("/Users/mkbabb/Programming/glass-ui/package.json")("playwright");
const browser = await pw.chromium.launch({ headless: true });
try {
    for (const fc of ["none", "active"]) {
        const ctx = await browser.newContext({ forcedColors: fc });
        try {
            const page = await ctx.newPage();
            await page.setContent(`<style>body{margin:40px;background:#fff} button{outline:2px solid transparent;outline-offset:2px;border:0;background:#eee;padding:8px}</style><button id=b>Rest</button>`);
            const r = await page.evaluate(() => getComputedStyle(document.getElementById("b")).outlineColor);
            const shot = await page.screenshot({ clip: { x: 30, y: 30, width: 90, height: 50 } });
            const dark = await page.evaluate(async (b64) => {
                const im = new Image();
                await new Promise((res) => { im.onload = res; im.src = "data:image/png;base64," + b64; });
                const cv = document.createElement("canvas"); cv.width = im.width; cv.height = im.height;
                const g = cv.getContext("2d"); g.drawImage(im, 0, 0);
                const D = g.getImageData(0, 0, im.width, im.height).data;
                let n = 0; for (let i = 0; i < D.length; i += 4) if (D[i] + D[i + 1] + D[i + 2] < 200) n++;
                return n;
            }, shot.toString("base64"));
            console.log(fc, "outline-color", r, "dark px", dark);
        } finally {
            await ctx.close();
        }
    }
} finally {
    await browser.close();
}
