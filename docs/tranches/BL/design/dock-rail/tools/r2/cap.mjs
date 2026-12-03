// cap.mjs <engine>: does the engine animate a registered custom property with WAAPI, and
// does it sum two such animations under composite "add"? One browser, closed in finally.
import { createRequire } from "node:module";
const pw = createRequire("/Users/mkbabb/Programming/glass-ui/package.json")("playwright");
const engine = process.argv[2] ?? "chromium";
const browser = await pw[engine].launch({ headless: true });
try {
    const ctx = await browser.newContext();
    try {
        const page = await ctx.newPage();
        await page.setContent(`<style>@property --lag { syntax: "<number>"; inherits: true; initial-value: 0; }
            #a { width: 100px; height: 10px; background: red; clip-path: inset(0 calc(50% - var(--lag) * 1%) 0 0); }</style><div id="a"></div>`);
        const out = await page.evaluate(() => {
            const el = document.getElementById("a");
            const read = () => getComputedStyle(el).getPropertyValue("--lag").trim();
            const clip = () => getComputedStyle(el).clipPath;
            const r = { ua: navigator.userAgent };
            const a1 = el.animate({ "--lag": [-20, 0] }, { duration: 1000, easing: "linear", composite: "add", fill: "none" });
            a1.pause(); a1.currentTime = 500;
            r.one = read(); r.oneClip = clip();
            const a2 = el.animate({ "--lag": [-10, 0] }, { duration: 1000, easing: "linear", composite: "add" });
            a2.pause(); a2.currentTime = 0;
            r.two = read(); r.twoClip = clip();
            const a3 = el.animate({ "--lag": [-10, 0] }, { duration: 1000, easing: "linear(0, 0.5 20%, 1)" });
            a3.pause(); a3.currentTime = 100;
            r.replaceLinear = read();
            a1.cancel(); a2.cancel(); a3.cancel();
            r.after = read();
            r.composite = a1.effect.composite;
            return r;
        });
        console.log(engine, JSON.stringify(out));
    } finally { await ctx.close(); }
} finally { await browser.close(); }
