// glyphs.mjs <chromium|webkit> <base> <out.json> [shape]: on the fold fixture's comp
// scene, held and landed, each character's box in a line's copy against the same
// character in the run (the swap's cause, if the copy sits off the run). One browser,
// one context, both closed in finally.
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";

const [engine, base, outFile, shape = "underline"] = process.argv.slice(2);
const ROWS = ["inline", "mixed", "track", "link", "vw", "rtl", "nested", "big", "clear", "linkin"];
const browser = await (engine === "webkit" ? webkit : chromium).launch();
try {
    const context = await browser.newContext({ viewport: { width: 1000, height: 3000 }, deviceScaleFactor: 2 });
    try {
        const page = await context.newPage();
        await page.goto(`${base}/proto/challenge/index.html?scene=comp&shape=${shape}&hold=1`, { waitUntil: "load" });
        await page.waitForFunction(() => window.__ready === true, null, { timeout: 90_000 });
        await page.waitForTimeout(1500);
        await page.addStyleTag({ content: ".mark-line, .mark-slide { animation-name: none !important; }" });
        await page.waitForTimeout(150);
        const res = await page.evaluate((rows) => {
            const out = {};
            const boxes = (root, skip) => {
                const list = [];
                const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
                const r = document.createRange();
                for (let n = walk.nextNode(); n; n = walk.nextNode()) {
                    if (skip && skip.contains(n)) continue;
                    for (let i = 0; i < n.length; i++) {
                        r.setStart(n, i); r.setEnd(n, i + 1);
                        const c = r.getClientRects()[0];
                        if (c && c.width > 0) list.push({ ch: n.data[i], x: c.left, r: c.right, y: c.top });
                    }
                }
                return list;
            };
            for (const row of rows) {
                const host = document.querySelector(`[data-probe="${row}"][data-ink]`);
                if (!host) continue;
                const layer = host.querySelector(".mark-layer");
                if (!layer) { out[row] = { ink: host.dataset.ink }; continue; }
                const own = boxes(host, layer);
                const copies = Array.from(layer.querySelectorAll(".mark-slide")).flatMap((s) => boxes(s, null));
                const n = Math.min(own.length, copies.length);
                let maxDx = 0, maxDy = 0, at = null;
                for (let i = 0; i < n; i++) {
                    const dx = Math.abs(own[i].x - copies[i].x), dy = Math.abs(own[i].y - copies[i].y);
                    if (dx > maxDx) { maxDx = dx; at = { i, ch: own[i].ch, own: own[i].x, copy: copies[i].x }; }
                    maxDy = Math.max(maxDy, dy);
                }
                const end = (l) => l.length ? l[l.length - 1].r : null;
                const wins = Array.from(layer.querySelectorAll(".mark-line")).map((w) => ({ style: w.getAttribute("style"), rect: (({ left, top, width }) => ({ left, top, width }))(w.getBoundingClientRect()) }));
                out[row] = { ink: host.dataset.ink, chars: [own.length, copies.length], maxDx: +maxDx.toFixed(4), maxDy: +maxDy.toFixed(4), at, ownEnd: end(own), copyEnd: end(copies), hostRects: Array.from(host.getClientRects()).map((r) => [r.left, r.right, r.top]), wins };
            }
            return out;
        }, ROWS);
        writeFileSync(outFile, JSON.stringify({ engine, version: browser.version(), shape, rows: res }, null, 1));
        for (const [k, v] of Object.entries(res)) console.log(k, JSON.stringify({ chars: v.chars, maxDx: v.maxDx, maxDy: v.maxDy, at: v.at, ownEnd: v.ownEnd, copyEnd: v.copyEnd }));
    } finally { await context.close(); }
} finally { await browser.close(); }
