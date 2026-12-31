// node page.mjs <before> <after>: the list on the page itself, by picture and by every computed style of its parts.
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
const here = fileURLToPath(new URL(".", import.meta.url)), builds = process.argv.slice(2, 4), eng = process.argv[4] ?? "chromium";
const pw = createRequire(`${here}../trees/${builds[0]}/package.json`)("playwright");
const P = eng === "webkit" ? 5686 : 5684; let build; const file = (f) => readFileSync(`${here}../trees/out/${build}/${f}`);
const server = createServer((req, res) => { const [t, b] = req.url === "/w.js" ? ["text/javascript", file("w.js")] : req.url === "/w.css" ? ["text/css", file("w.css")] : ["text/html", '<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="/w.css"><body style="margin:0;height:1200px"><div id="app"></div><script src="/w.js"></script>']; res.writeHead(200, { "content-type": `${t}; charset=utf-8` }); res.end(b); });
const got = {}; let browser;
const cells = []; for (const [w, h] of [[390, 844], [350, 667], [1100, 800]]) for (const n of [5, 13]) for (const y of [157, 560]) for (const dark of [false, true]) cells.push({ w, h, n, y, dark });
try {
    await new Promise((ok, no) => server.once("error", no).listen(P, ok)); browser = await pw[eng].launch();
    for (build of builds) for (const c of cells) {
        const ctx = await browser.newContext({ viewport: { width: c.w, height: c.h }, hasTouch: c.w < 500, isMobile: c.w < 500 && eng === "chromium" });
        try {
            const page = await ctx.newPage(); await page.goto(`http://localhost:${P}/?n=${c.n}&y=${c.y}`); await page.waitForSelector("#t");
            if (c.dark) await page.evaluate(() => document.documentElement.classList.add("dark"));
            await (c.w < 500 ? page.tap("#t") : page.click("#t")); await page.waitForTimeout(900);
            const style = await page.evaluate(() => { const l = document.querySelector('[data-slot="select-content"]'); return [l.parentElement, l, ...l.querySelectorAll("*")].map((e) => { const c = getComputedStyle(e); return [e.tagName, JSON.stringify(e.dataset), // Chromium gives the custom properties in no fixed order.
 ...[...c].sort().map((k) => `${k}:${c.getPropertyValue(k)}`)].join(";"); }); });
            (got[JSON.stringify(c)] ??= []).push({ shot: (await page.screenshot()).toString("base64"), style });
        } finally { await ctx.close(); }
    }
} finally { await browser?.close(); server.closeAllConnections(); server.close(); }
const rows = Object.entries(got).map(([cell, [a, b]]) => ({ cell, picture: a.shot === b.shot, elements: a.style.length, styles: a.style.length === b.style.length && a.style.every((s, i) => s === b.style[i]), differ: [...new Set(a.style.flatMap((s, i) => { const x = s.split(";"), y = (b.style[i] ?? "").split(";"); return x.map((v, k) => (v === y[k] ? null : `${v.slice(0, 160)} | ${String(y[k]).slice(0, 160)}`)).filter(Boolean); }))].slice(0, 6) }));
writeFileSync(`${here}r2-page-${builds[1]}-${eng}.json`, JSON.stringify({ at: new Date().toString(), rows }, null, 1));
for (const r of rows) if (!r.picture || !r.styles) console.log(JSON.stringify(r));
console.log(`${builds.join(" ")}: ${rows.filter((r) => r.picture).length} of ${rows.length} pictures the same, ${rows.filter((r) => r.styles).length} of ${rows.length} the same styles`);
