// Whether a named glyph is drawn during a view transition under each form of the glyph's
// rules: its group without an animation, its new picture without one, its old one hidden.
// Usage: node probe-glyph-group.mjs chromium|webkit  (run through guarded; prints JSON).
import { chromium, webkit } from "/Users/mkbabb/Programming/glass-ui/node_modules/playwright/index.mjs";
import { PNG } from "/Users/mkbabb/Programming/glass-ui/node_modules/pngjs/lib/png.js";

const name = process.argv[2] === "webkit" ? "webkit" : "chromium";
const browser = await (name === "webkit" ? webkit : chromium).launch();
const variants = {
    asWritten: "::view-transition-group(.k),::view-transition-new(.k){animation:none}::view-transition-old(.k){animation:none;opacity:0}",
    defaults: "",
    newNoneOnly: "::view-transition-new(.k){animation:none}",
    newNoneOpaque: "::view-transition-new(.k){animation:none;opacity:1}",
    newHeld: "@keyframes hold{from{opacity:1}to{opacity:1}}::view-transition-new(.k){animation-name:hold}",
    newHeldOldHidden: "@keyframes hold{from{opacity:1}to{opacity:1}}@keyframes gone{from{opacity:0}to{opacity:0}}::view-transition-new(.k){animation-name:hold}::view-transition-old(.k){animation-name:gone}",
    oldNoneOnly: "::view-transition-old(.k){animation:none}",
    oldOnlyHidden: "::view-transition-old(.k){animation:none;opacity:0}",
};
const out = { engine: name };
try {
    for (const [key, css] of Object.entries(variants)) {
        const context = await browser.newContext({ viewport: { width: 400, height: 300 } });
        try {
            const page = await context.newPage();
            await page.setContent(`<style>
                body{margin:0;background:#fff}
                .g{position:absolute;left:100px;top:100px;width:80px;height:80px;background:#00f;view-transition-name:g;view-transition-class:k}
                ::view-transition-group(*),::view-transition-old(*),::view-transition-new(*){animation-duration:2s}
                ${css}
            </style><div class="g"></div>`);
            if (process.argv[3] === "live") await page.evaluate(() => (window.__live = true));
            out[key] = await page.evaluate(async () => {
                const vt = document.startViewTransition(() => {
                    document.body.style.background = "#000";
                });
                await vt.ready;
                const anims = document.getAnimations();
                if (!window.__live) {
                    anims.forEach((a) => a.pause());
                    anims.forEach((a) => (a.currentTime = 1000));
                    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
                } else await new Promise((r) => setTimeout(r, 1000));
                return anims.map((a) => a.effect.pseudoElement).join(" ");
            });
            const png = PNG.sync.read(await page.screenshot());
            const px = (x, y) => [...png.data.subarray((y * png.width + x) * 4, (y * png.width + x) * 4 + 3)];
            out[key] = { anims: out[key], glyph: px(140, 140), ground: px(20, 20), topLeft: px(10, 260) };
        } finally {
            await context.close();
        }
    }
} finally {
    await browser.close();
}
console.log(JSON.stringify(out, null, 1));
