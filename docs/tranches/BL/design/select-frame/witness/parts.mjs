// node parts.mjs <build>: where each other part stands on the reader's screen from a 1,200 px frame, 390 by 844, by finger.
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
const here = fileURLToPath(new URL(".", import.meta.url)), build = process.argv[2];
const pw = createRequire(`${here}../trees/base-1200/package.json`)("playwright");
const [js, css] = ["w.js", "w.css"].map((f) => readFileSync(`${here}../trees/out/${build}/${f}`));
const FRAME = "http://localhost:5685", H = 844;
const send = (res, type, body) => { res.writeHead(200, { "content-type": `${type}; charset=utf-8` }); res.end(body); };
const head = '<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1">';
const servers = [[5684, (req, res) => send(res, "text/html", `${head}<body style="margin:0"><div style="height:1200px"></div><iframe src="${FRAME}/figure${new URL(req.url, "http://x").search}" style="display:block;border:0;width:100%;height:1200px"></iframe><div style="height:1800px"></div>`)],
    [5685, (req, res) => req.url === "/w.js" ? send(res, "text/javascript", js) : req.url === "/w.css" ? send(res, "text/css", css) : send(res, "text/html", `${head}<link rel="stylesheet" href="/w.css"><body style="margin:0"><div id="app"></div><script src="/w.js"></script>`)]].map(([p, f]) => [p, createServer(f)]);
const rows = []; let browser;
try {
    for (const [p, s] of servers) await new Promise((ok, no) => s.once("error", no).listen(p, ok));
    browser = await pw.chromium.launch();
    for (const part of ["dialog", "sheet", "command", "menu", "popover", "dock", "toast"]) for (const place of [0.2, 0.5, 0.85]) {
        const ctx = await browser.newContext({ viewport: { width: 390, height: H }, hasTouch: true, isMobile: true });
        try {
            const page = await ctx.newPage(); await page.goto(`http://127.0.0.1:5684/?part=${part}`);
            const f = page.frames().find((x) => x.url().startsWith(FRAME)); await f.waitForFunction(() => !!window.w && !!document.querySelector("#t"));
            await page.evaluate((y) => scrollTo(0, 1200 + 177 - y), place * H); await page.waitForTimeout(200);
            const off = () => page.evaluate(() => document.querySelector("iframe").getBoundingClientRect().top), before = await off();
            await page.touchscreen.tap(40, 177 + before); await page.waitForTimeout(800);
            const r = await f.evaluate(() => window.w.read()), o = await off();
            const row = r ? { part, place, slot: r.slot, frame: [Math.round(r.t), Math.round(r.b)], screen: [Math.round(r.t + o), Math.round(r.b + o)], seen: +(Math.max(0, Math.min(r.b + o, H) - Math.max(r.t + o, 0)) / (r.b - r.t)).toFixed(2), moved: Math.round(o - before) } : { part, place, none: true };
            rows.push(row); console.log(JSON.stringify(row));
        } catch (e) { console.log(part, place, String(e).split("\n")[0]); } finally { await ctx.close(); }
    }
} finally { await browser?.close(); for (const [, s] of servers) { s.closeAllConnections(); s.close(); } }
writeFileSync(`${here}../readings/parts-${build}.json`, JSON.stringify({ at: new Date().toString(), rows }, null, 1));
