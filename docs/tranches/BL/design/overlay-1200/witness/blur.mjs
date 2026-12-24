// Whether a plate in a raised layer blurs the page under it. node blur.mjs <chromium|webkit>
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
const here = fileURLToPath(new URL(".", import.meta.url));
const require = createRequire(`${here}../trees/w/package.json`);
const eng = process.argv[2] ?? "chromium"; const browser = await require("playwright")[eng].launch(); const out = {};
try {
    const page = await (await browser.newContext({ viewport: { width: 400, height: 300 } })).newPage();
    for (const [name, wrap] of Object.entries({
        "in the page": 'style="display:contents"',
        "a popover the size of nothing": 'popover="manual" style="position:fixed;inset:0 auto auto 0;width:0;height:0;margin:0;padding:0;border:0;overflow:visible;background:none"',
        "a popover the size of the screen, contain: layout": 'popover="manual" style="position:fixed;inset:0;width:auto;height:auto;margin:0;padding:0;border:0;overflow:visible;background:none;contain:layout"',
        "a popover the size of the screen": 'popover="manual" style="position:fixed;inset:0;width:auto;height:auto;margin:0;padding:0;border:0;overflow:visible;background:none"',
        "a layer in the page, contain: layout": 'style="position:fixed;inset:0;contain:layout;z-index:5"',
        "a popover, a dim beside the plate": 'data-dim popover="manual" style="position:fixed;inset:0;width:auto;height:auto;margin:0;padding:0;border:0;overflow:visible;background:none;contain:layout"',
    })) {
        await page.setContent(`<body style="margin:0;height:300px;background:repeating-linear-gradient(90deg,#000 0 10px,#fff 10px 20px)"><div id="l" ${wrap}>${wrap.includes("data-dim") ? '<div style="position:fixed;inset:0;background:rgb(0 0 0/.2)"></div>' : ""}<div style="position:fixed;left:100px;top:60px;width:200px;height:160px;-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px)"></div></div>`);
        await page.evaluate(() => { const l = document.getElementById("l"); if (l.hasAttribute("popover")) l.showPopover(); });
        await page.waitForTimeout(150);
        const b64 = (await page.screenshot({ clip: { x: 150, y: 120, width: 100, height: 20 } })).toString("base64");
        out[name] = await page.evaluate(async (b) => { const i = new Image(); i.src = "data:image/png;base64," + b; await i.decode(); const c = document.createElement("canvas"); c.width = i.width; c.height = i.height; const x = c.getContext("2d"); x.drawImage(i, 0, 0); const d = x.getImageData(0, 0, c.width, c.height).data; let lo = 255, hi = 0; for (let k = 0; k < d.length; k += 4) { lo = Math.min(lo, d[k]); hi = Math.max(hi, d[k]); } return [lo, hi]; }, b64);
    }
} finally { await browser.close(); }
writeFileSync(`${here}../readings/blur-${eng}.json`, JSON.stringify({ at: new Date().toString(), version: browser.version(), stripes: out }, null, 1)); console.log(JSON.stringify(out));
