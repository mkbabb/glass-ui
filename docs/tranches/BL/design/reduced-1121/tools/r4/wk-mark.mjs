// r4/wk-mark.mjs <engine> <out.json>: the zoom cells' WebKit page crash, reduced to a page of its own. Three named rows
// and a view transition whose pictures fade by a rule keyed to an attribute on <html>, set before the call; the page
// reads every view-transition animation's timing each frame (as the lane probe does). Variants: when the attribute
// comes off (on `finished`, as glass's mark does; never; or 300 ms after), and whether the rows leave or stay. One
// browser; each page, context and the browser closed in finally, each close bounded.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const [engine = "webkit", out] = process.argv.slice(2);
const pw = createRequire("/Users/mkbabb/Programming/glass-ui/package.json")("playwright");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const bounded = (p) => Promise.race([p.catch(() => {}), sleep(3000)]);
const CSS_ = `@keyframes fo{from{opacity:1}to{opacity:0}}@keyframes fi{from{opacity:0}to{opacity:1}}
html[data-m]::view-transition-old(*){animation:fo 150ms linear both}html[data-m]::view-transition-new(*){animation:fi 150ms linear both}
.r{height:30px;margin:4px;background:#88c}`;
const HTML = `<!doctype html><style>${CSS_}</style><div id=list><div class=r style="view-transition-name:r1"></div><div class=r style="view-transition-name:r2"></div></div><p id=p>page</p>`;
const browser = await pw[engine].launch({ headless: true });
const res = { engine, version: browser.version(), variants: {} };
try {
    for (const off of ["finished", "never", "later"]) {
        for (const leave of [true, false]) {
            for (const read of [true, false]) {
                const id = `off ${off}|${leave ? "rows leave" : "rows stay"}|${read ? "read" : "no read"}`;
                const ctx = await browser.newContext({ viewport: { width: 400, height: 300 } });
                let crashed = false;
                try {
                    const page = await ctx.newPage();
                    page.on("crash", () => (crashed = true));
                    try {
                        await page.setContent(HTML);
                        const r = await Promise.race([
                            page.evaluate(async ([off, leave, read]) => {
                                if (read) {
                                    const t0 = performance.now();
                                    const tick = (now) => {
                                        for (const a of document.getAnimations()) {
                                            const e = a.effect; const p = e && e.pseudoElement;
                                            if (p && p.startsWith("::view-transition")) { e.getTiming(); e.getComputedTiming(); }
                                        }
                                        if (now - t0 < 800) requestAnimationFrame(tick);
                                    };
                                    requestAnimationFrame(tick);
                                    await new Promise((r) => setTimeout(r, 40));
                                }
                                const html = document.documentElement;
                                html.setAttribute("data-m", "");
                                const t = document.startViewTransition(() => {
                                    if (leave) document.getElementById("list").remove();
                                    else document.getElementById("p").textContent = "page 2";
                                });
                                const t0 = performance.now();
                                await t.finished;
                                const at = +(performance.now() - t0).toFixed(0);
                                if (off === "finished") html.removeAttribute("data-m");
                                if (off === "later") setTimeout(() => html.removeAttribute("data-m"), 300);
                                await new Promise((r) => setTimeout(r, 500));
                                return { finished: at };
                            }, [off, leave, read]),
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
        }
    }
} finally {
    writeFileSync(out, JSON.stringify(res, null, 1));
    await bounded(browser.close());
    process.exit(0);
}
