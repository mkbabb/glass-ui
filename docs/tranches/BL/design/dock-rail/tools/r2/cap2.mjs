// cap2.mjs <engine>: is an animation made in a scroll handler drawn in that frame? A tall page;
// each scroll event writes the new value on a child and starts an additive glide on the
// parent of the old value minus the new one, as the rim does. A rAF reader takes the child's
// drawn value (the value minus the lag) each frame. Variants: the animation as made, and with
// its start time set to the timeline's time at once, and with a style read at once. One browser, closed in finally.
import { createRequire } from "node:module";
const pw = createRequire("/Users/mkbabb/Programming/glass-ui/package.json")("playwright");
const engine = process.argv[2] ?? "chromium";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await pw[engine].launch({ headless: true });
try {
    const out = { engine, ua: null, cells: {} };
    for (const variant of ["made", "started", "flushed"]) {
        const ctx = await browser.newContext({ viewport: { width: 800, height: 600 } });
        try {
            const page = await ctx.newPage();
            await page.setContent(`<style>@property --lag { syntax: "<number>"; inherits: true; initial-value: 0; }
                body { margin: 0; height: 6000px; } #p { position: fixed; top: 0; left: 0; }
                #c { width: 100px; height: 10px; --v: 0; }</style>
                <div id="p"><div id="c"></div></div>`);
            const res = await page.evaluate(async (variant) => {
                const p = document.getElementById("p"), c = document.getElementById("c");
                let v = 0;
                const rows = [];
                const read = () => {
                    const s = getComputedStyle(c);
                    return +(Number(s.getPropertyValue("--v")) - Number(s.getPropertyValue("--lag"))).toFixed(2);
                };
                addEventListener("scroll", () => {
                    const next = Math.round(scrollY / 10);
                    const prev = v;
                    v = next;
                    c.style.setProperty("--v", String(next));
                    if (Math.abs(next - prev) < 50) return;
                    const a = p.animate({ "--lag": [next - prev, 0] }, { duration: 400, easing: "linear", composite: "add" });
                    if (variant === "started") a.startTime = document.timeline.currentTime;
                    if (variant === "flushed") getComputedStyle(c).getPropertyValue("--lag");
                }, { passive: true });
                let on = true;
                const tick = () => { rows.push([Math.round(performance.now()), v, read()]); if (on) requestAnimationFrame(tick); };
                requestAnimationFrame(tick);
                const jumps = [];
                for (let k = 0; k < 6; k++) {
                    await new Promise((r) => setTimeout(r, 300));
                    jumps.push(Math.round(performance.now()));
                    scrollTo({ top: (k % 2 ? 0 : 4000), behavior: "instant" });
                }
                await new Promise((r) => setTimeout(r, 500));
                on = false;
                return { ua: navigator.userAgent, rows, jumps };
            }, variant);
            out.ua = res.ua;
            // per jump: the drawn value in the first frame whose value is the jump's
            const firsts = [];
            for (const j of res.jumps) {
                const i = res.rows.findIndex((r) => r[0] >= j && Math.abs(r[1] - (res.rows.filter((q) => q[0] < j).at(-1)?.[1] ?? 0)) >= 50);
                if (i < 0) { firsts.push(null); continue; }
                const prevDrawn = res.rows[i - 1][2];
                const r = res.rows[i];
                firsts.push({ from: prevDrawn, to: r[1], drawn: r[2], share: +(Math.abs(r[2] - prevDrawn) / Math.abs(r[1] - prevDrawn)).toFixed(3) });
            }
            out.cells[variant] = firsts;
            await page.close();
        } finally { await ctx.close(); }
    }
    console.log(JSON.stringify(out));
} finally { await browser.close(); }
