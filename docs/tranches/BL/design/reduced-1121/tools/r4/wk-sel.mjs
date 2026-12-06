// r4/wk-sel.mjs <engine> <out.json>: the zoom cells' WebKit page crash (wk-mark.mjs), across the selector that keys
// the pictures' fade: an attribute or a class on <html>, the same through :root, a transition type, or no condition.
// Three named rows that leave, and the page reading every view-transition animation's timing each frame. One
// browser; each page, context and the browser closed in finally, each close bounded.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const [engine = "webkit", out] = process.argv.slice(2);
const pw = createRequire("/Users/mkbabb/Programming/glass-ui/package.json")("playwright");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const bounded = (p) => Promise.race([p.catch(() => {}), sleep(3000)]);
const SEL = {
    "html[data-m]": ["html[data-m]::view-transition-old(*)", "attr"],
    "html.m": ["html.m::view-transition-old(*)", "class"],
    ":root[data-m]": [":root[data-m]::view-transition-old(*)", "attr"],
    "html:active-view-transition-type(m)": ["html:active-view-transition-type(m)::view-transition-old(*)", "type"],
    "no condition": ["::view-transition-old(*)", "none"],
    "no condition, name from a property on html": ["::view-transition-old(*)", "prop"],
};
const browser = await pw[engine].launch({ headless: true });
const res = { engine, version: browser.version(), variants: {} };
try {
    for (const [id, [sel, how]] of Object.entries(SEL)) {
        const anim = how === "prop" ? "var(--m-old, none) 150ms linear both" : "fo 150ms linear both";
        const html = `<!doctype html><style>@keyframes fo{from{opacity:1}to{opacity:0}}${sel}{animation:${anim}}.r{height:30px;margin:4px;background:#88c}</style><div id=list><div class=r style="view-transition-name:r1"></div><div class=r style="view-transition-name:r2"></div></div><p>page</p>`;
        const ctx = await browser.newContext({ viewport: { width: 400, height: 300 } });
        let crashed = false;
        try {
            const page = await ctx.newPage();
            page.on("crash", () => (crashed = true));
            try {
                await page.setContent(html);
                const r = await Promise.race([
                    page.evaluate(async (how) => {
                        const t0 = performance.now();
                        const seen = new Set();
                        const tick = (now) => {
                            for (const a of document.getAnimations()) {
                                const e = a.effect; const p = e && e.pseudoElement;
                                if (p && p.startsWith("::view-transition")) { e.getTiming(); e.getComputedTiming(); seen.add(`${a.animationName}${p}`); }
                            }
                            if (now - t0 < 800) requestAnimationFrame(tick);
                        };
                        requestAnimationFrame(tick);
                        await new Promise((r) => setTimeout(r, 40));
                        const root = document.documentElement;
                        if (how === "attr") root.setAttribute("data-m", "");
                        if (how === "class") root.classList.add("m");
                        if (how === "prop") root.style.setProperty("--m-old", "fo");
                        const go = () => document.getElementById("list").remove();
                        const t = how === "type" ? document.startViewTransition({ update: go, types: ["m"] }) : document.startViewTransition(go);
                        const s = performance.now();
                        await t.finished;
                        const at = +(performance.now() - s).toFixed(0);
                        await new Promise((r) => setTimeout(r, 500));
                        return { finished: at, seen: [...seen] };
                    }, how),
                    sleep(4000).then(() => ({ timeout: true })),
                ]).catch((e) => ({ error: String(e).slice(0, 100) }));
                res.variants[id] = { ...r, crashed };
            } finally {
                await bounded(page.close());
            }
        } finally {
            await bounded(ctx.close());
        }
        console.log(id, JSON.stringify(res.variants[id]));
    }
} finally {
    writeFileSync(out, JSON.stringify(res, null, 1));
    await bounded(browser.close());
    process.exit(0);
}
