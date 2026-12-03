// cap3.mjs <engine>: the glide as a transition. A tall page; each scroll event writes the new
// value on a child; a jump (50 or more) reads where a running glide stands, sets the parent's
// lag to that plus the jump with no transition, reads style, then sets the lag to 0 under the
// parent's own transition (400 ms, linear). A rAF reader takes the child's drawn value (the
// value plus the lag) each frame. Per jump: the drawn value in the frame the new value is
// first read, against the frame before (a share near 0 is a glide, near 1 a cut). Jumps 300 ms
// apart, and a pair 50 ms apart inside one glide. One browser, closed in finally.
import { createRequire } from "node:module";
const pw = createRequire("/Users/mkbabb/Programming/glass-ui/package.json")("playwright");
const engine = process.argv[2] ?? "chromium";
const browser = await pw[engine].launch({ headless: true });
try {
    const ctx = await browser.newContext({ viewport: { width: 800, height: 600 } });
    try {
        const page = await ctx.newPage();
        await page.setContent(`<style>@property --lag { syntax: "<number>"; inherits: true; initial-value: 0; }
            body { margin: 0; height: 6000px; } #p { position: fixed; top: 0; left: 0; transition: --lag 400ms linear; }
            #c { width: 100px; height: 10px; --v: 0; }</style>
            <div id="p"><div id="c"></div></div>`);
        const res = await page.evaluate(async () => {
            const p = document.getElementById("p"), c = document.getElementById("c");
            let v = 0;
            const rows = [];
            const read = () => {
                const s = getComputedStyle(c);
                return +(Number(s.getPropertyValue("--v")) + Number(s.getPropertyValue("--lag"))).toFixed(2);
            };
            addEventListener("scroll", () => {
                const next = Math.round(scrollY / 10);
                const prev = v;
                v = next;
                c.style.setProperty("--v", String(next));
                if (Math.abs(next - prev) < 50) return;
                const held = Number.parseFloat(getComputedStyle(p).getPropertyValue("--lag")) || 0;
                p.style.setProperty("transition", "none", "important");
                p.style.setProperty("--lag", String(held + prev - next));
                void getComputedStyle(p).getPropertyValue("--lag");
                p.style.removeProperty("transition");
                p.style.setProperty("--lag", "0");
            }, { passive: true });
            let on = true;
            const tick = () => { rows.push([performance.now(), v, read()]); if (on) requestAnimationFrame(tick); };
            requestAnimationFrame(tick);
            const jumps = [];
            const to = (y) => { jumps.push(performance.now()); scrollTo({ top: y, behavior: "instant" }); };
            for (let k = 0; k < 4; k++) {
                await new Promise((r) => setTimeout(r, 500));
                to(k % 2 ? 0 : 4000);
            }
            await new Promise((r) => setTimeout(r, 500));
            to(1000); // into a running glide, 50 ms later
            await new Promise((r) => setTimeout(r, 50));
            to(3000);
            await new Promise((r) => setTimeout(r, 600));
            on = false;
            return { ua: navigator.userAgent, rows, jumps };
        });
        const firsts = res.jumps.map((j) => {
            const i = res.rows.findIndex((r) => r[0] >= j);
            if (i < 1) return null;
            // the first frame whose value is not the one before the jump
            const before = res.rows[i - 1];
            const k = res.rows.findIndex((r, n) => n >= i && r[1] !== before[1]);
            if (k < 0) return null;
            const r = res.rows[k];
            const prevDrawn = res.rows[k - 1][2];
            return { from: prevDrawn, to: r[1], drawn: r[2], share: +(Math.abs(r[2] - prevDrawn) / Math.abs(r[1] - prevDrawn)).toFixed(3) };
        });
        // does the glide land: the drawn value 500 ms after the last jump
        const last = res.rows.at(-1);
        console.log(JSON.stringify({ engine, ua: res.ua, firsts, end: { value: last[1], drawn: last[2] } }));
        await page.close();
    } finally { await ctx.close(); }
} finally { await browser.close(); }
