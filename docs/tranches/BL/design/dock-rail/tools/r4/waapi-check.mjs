// waapi-check.mjs <engine>: does this engine run a Web Animation of a registered <number>
// custom property, composited by addition, on a linear() easing read from a custom
// property, and does a host's own `transition` on the element leave it alone? One browser,
// one context, closed in finally.
import { createRequire } from "node:module";

const pw = createRequire("/Users/mkbabb/Programming/glass-ui/package.json")("playwright");
const engine = process.argv[2] ?? "chromium";
const HTML = `<!doctype html><style>
@property --lag { syntax: "<number>"; inherits: true; initial-value: 0; }
@property --clock { syntax: "<time>"; inherits: false; initial-value: 0s; }
#r { --clock: calc(0.43s * 1); --ease: linear(0, 0.5 20%, 0.9 50%, 1); transition: opacity 0.2s ease; }
#c { width: calc(100px + var(--lag) * 1px); height: 10px; background: red; }
</style><div id="r"><div id="c"></div></div>`;
const browser = await pw[engine].launch({ headless: true });
try {
    const ctx = await browser.newContext();
    try {
        const page = await ctx.newPage();
        await page.setContent(HTML);
        const out = await page.evaluate(async () => {
            const r = document.getElementById("r");
            const c = document.getElementById("c");
            const cs = getComputedStyle(r);
            const clock = cs.getPropertyValue("--clock").trim();
            const ease = cs.getPropertyValue("--ease").trim();
            const frame = () => new Promise((f) => requestAnimationFrame(f));
            const a = r.animate({ "--lag": ["-60", "0"] }, { duration: 430, easing: ease, composite: "add" });
            await frame();
            const w1 = c.getBoundingClientRect().width;
            const b = r.animate({ "--lag": ["20", "0"] }, { duration: 430, easing: ease, composite: "add" });
            await frame();
            const w2 = c.getBoundingClientRect().width;
            const lag2 = getComputedStyle(r).getPropertyValue("--lag").trim();
            b.cancel();
            await frame();
            const w3 = c.getBoundingClientRect().width;
            await new Promise((f) => setTimeout(f, 600));
            const w4 = c.getBoundingClientRect().width;
            return { clock, ease: ease.slice(0, 40), w1, w2, lag2, w3, w4, tp: cs.transitionProperty };
        });
        console.log(engine, browser.version(), JSON.stringify(out));
    } finally {
        await ctx.close();
    }
} finally {
    await browser.close();
}
