// node run.mjs <base|cure|stack> <chromium|webkit> [case regex]; W, TH, RM=1 set width, theme and reduced motion.
import http from "node:http"; import fs from "node:fs"; import path from "node:path"; import { createRequire } from "node:module";
const HERE = path.dirname(new URL(import.meta.url).pathname); const pw = createRequire(HERE + "/../trees/a/package.json")("playwright");
const [which, eng, only] = process.argv.slice(2); const dir = `${HERE}/../trees/out-critic4-${which}`; const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const T = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2" };
const srv = http.createServer((q, r) => { let p = path.join(dir, new URL(q.url, "http://x").pathname); if (p.endsWith("/")) p += "index.html"; if (!fs.existsSync(p)) { r.writeHead(404); return r.end(); } r.writeHead(200, { "content-type": T[path.extname(p)] ?? "application/octet-stream" }); fs.createReadStream(p).pipe(r); });
await new Promise((r) => srv.listen(0, "127.0.0.1", r)); const U = `http://127.0.0.1:${srv.address().port}/`;
const who = (pg) => pg.evaluate(() => { const a = document.activeElement; return a.dataset.k || a.getAttribute("role") || (a.dataset.slot === "configurator-layer-trigger" ? "t" : a.tagName); });
const on = (pg, k) => pg.evaluate((k) => document.querySelector(`[data-k=${k}]`).focus(), k);
const watch = async (pg) => { const o = []; for (let i = 0; i < 7; i++) { await sleep(i ? 180 : 30); o.push(await who(pg)); } return o.join(" "); };
const done = async (pg) => { await on(pg, "done"); await pg.keyboard.press("Enter"); return watch(pg); };
const state = (pg) => pg.evaluate(() => { const e = document.querySelector("#email"); const r = e?.getBoundingClientRect(); return { inView: !!r && r.height > 0 && r.top >= 0 && r.bottom <= innerHeight, expanded: document.querySelector("[aria-expanded]").getAttribute("aria-expanded") }; });
const follow = async (pg) => { await on(pg, "link"); await pg.keyboard.press("Enter"); const seen = await watch(pg); return { seen, ...(await state(pg)) }; };
const html = (pg) => pg.evaluate(() => document.querySelector("#dump").outerHTML.replace(/<!--.*?-->/g, "").replace(/v-\d+(-\d+)*/g, "ID").replace(/reka-[a-z-]+-ID/g, "ID"));
const C = [];
for (const part of ["coll", "acc", "layer"]) {
  C.push([`link-fresh-${part}`, `s=link&k=1&part=${part}`, follow]);
  C.push([`link-after-close-${part}`, `s=link&k=1&open&part=${part}`, async (pg) => { await on(pg, "link"); await pg.evaluate(() => { __m.o = false; __m.a = undefined; }); await sleep(1200); return follow(pg); }]);
  C.push([`both-${part}`, `s=both&k=1&open&part=${part}`, async (pg) => { await on(pg, "open"); await pg.keyboard.press("Enter"); await sleep(1000); return done(pg); }]);
  C.push([`nested-${part}`, `s=nested&k=1&open&part=${part}`, done]);
  if (part !== "layer") { C.push([`ownid-${part}`, `s=ownid&k=1&open&part=${part}`, done]); C.push([`disabled-${part}`, `s=disabled&k=1&open&part=${part}`, done]); }
}
C.push(["dump", "s=dump", async (pg) => { const o = [await html(pg)]; await pg.click("[data-k=t1]"); await pg.click("[data-k=h1]"); await sleep(1200); o.push(await html(pg)); await pg.click("[data-k=t1]"); await pg.click("[data-k=h1]"); await sleep(1400); o.push(await html(pg)); await on(pg, "h1"); const w = []; for (const k of ["ArrowDown", "ArrowDown", "ArrowDown", "End", "Home", "Tab", "Tab", "Tab", "Tab", "Tab"]) { await pg.keyboard.press(k); await sleep(60); w.push(await who(pg)); } fs.writeFileSync(`${HERE}/dump-${which}-${eng}.json`, JSON.stringify(o, null, 1)); return { len: o.map((x) => x.length), w: w.join(" ") }; }]);
const b = await pw[eng].launch(eng === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {});
try { for (const [k, qs, fn] of C) { if (only && !new RegExp(only).test(k)) continue; const x = await b.newContext({ viewport: { width: +(process.env.W ?? 1440), height: 900 }, colorScheme: process.env.TH ?? "light", reducedMotion: process.env.RM ? "reduce" : "no-preference" }); try { const pg = await x.newPage(); const errs = []; pg.on("pageerror", (e) => errs.push(String(e).slice(0, 160))); await pg.goto(`${U}?${qs}&t=${process.env.TH ?? "light"}`); await pg.waitForSelector("main > *:nth-child(2)"); await sleep(700); console.log(which, eng, k, JSON.stringify(await fn(pg)), errs.length ? JSON.stringify(errs) : ""); } catch (e) { console.log(which, eng, k, "ERR", String(e).slice(0, 200)); } finally { await x.close(); } } } finally { await b.close(); srv.close(); srv.closeAllConnections(); }
