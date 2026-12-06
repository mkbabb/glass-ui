// r4/wk-crash.mjs <engine> <out.json> [read]: which rule crashes the page in a view transition whose named elements
// leave (old pictures with no partner), as the zoom cells do. Each variant a fresh context over one page: three named
// rows that the update removes, and a variant's sheet; with `read`, the page reads every view-transition animation's
// timing each frame, as the lane probe does. One browser; each page, context and the browser closed in finally, each
// close bounded, since a crashed page's close can hang.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const [engine = "webkit", out, read = ""] = process.argv.slice(2);
const bounded = (p) => Promise.race([p.catch(() => {}), new Promise((r) => setTimeout(r, 3000))]);
const pw = createRequire("/Users/mkbabb/Programming/glass-ui/package.json")("playwright");
const FADE = "@keyframes fo{from{opacity:1}to{opacity:0}}@keyframes fi{from{opacity:0}to{opacity:1}}";
const V = {
    "ua-default": "",
    "group-none": "::view-transition-group(*){animation:none!important}",
    "group-none+old-fade": "::view-transition-group(*){animation:none!important}::view-transition-old(*){animation:fo 150ms linear both}::view-transition-new(*){animation:fi 150ms linear both}",
    "not-only-child-blend": "::view-transition-old(*):not(:only-child),::view-transition-new(*):not(:only-child){mix-blend-mode:plus-lighter}",
    "only-child-blend": "::view-transition-old(*):only-child{mix-blend-mode:normal}",
    "old-fade": "::view-transition-old(*){animation:fo 150ms linear both}::view-transition-new(*){animation:fi 150ms linear both}",
};
const page0 = (css) => `<!doctype html><style>${FADE}${css}.r{height:30px;margin:4px;background:#88c}</style>
<div id=list><div class=r style="view-transition-name:r1"></div><div class=r style="view-transition-name:r2"></div><div class=r style="view-transition-name:r3"></div></div><p id=p>page</p>`;
const browser = await pw[engine].launch({ headless: true });
const res = { engine, version: browser.version(), variants: {} };
try {
    for (const [name, css] of Object.entries(V)) {
        for (const leave of [true, false]) {
            const id = `${name}|${leave ? "rows leave" : "rows stay"}`;
            const ctx = await browser.newContext({ viewport: { width: 400, height: 300 } });
            let crashed = false;
            try {
                const page = await ctx.newPage();
                page.on("crash", () => (crashed = true));
                try {
                    await page.setContent(page0(css));
                    const r = await Promise.race([
                        page.evaluate(async ([leave, read]) => {
                            if (read) {
                                const t0 = performance.now();
                                const tick = (now) => {
                                    for (const a of document.getAnimations()) {
                                        const e = a.effect; const p = e && e.pseudoElement;
                                        if (p && p.startsWith("::view-transition")) { e.getTiming(); e.getComputedTiming(); }
                                    }
                                    if (now - t0 < 600) requestAnimationFrame(tick);
                                };
                                requestAnimationFrame(tick);
                                await new Promise((r) => setTimeout(r, 40));
                            }
                            const t = document.startViewTransition(() => {
                                if (leave) document.getElementById("list").remove();
                                else document.getElementById("p").textContent = "page 2";
                            });
                            const t0 = performance.now();
                            await t.finished;
                            return { finished: +(performance.now() - t0).toFixed(0) };
                        }, [leave, read]),
                        new Promise((r) => setTimeout(() => r({ timeout: true }), 5000)),
                    ]).catch((e) => ({ error: String(e).slice(0, 120) }));
                    res.variants[id] = { ...r, crashed };
                } finally {
                    await bounded(page.close());
                }
            } finally {
                await bounded(ctx.close());
            }
            console.log(id, JSON.stringify(res.variants[id]));
        }
    }
} finally {
    writeFileSync(out, JSON.stringify(res, null, 1));
    await bounded(browser.close());
    process.exit(0);
}
