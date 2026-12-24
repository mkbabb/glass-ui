// What each engine does with a site's own hidden="until-found" panel: the control for find.mjs.
import { createRequire } from "node:module"; import http from "node:http"; import fs from "node:fs";
const require = createRequire(new URL("../trees/a/package.json", import.meta.url)); const pw = require("playwright");
const H = process.env.HOME + "/Library/Caches/ms-playwright/";
const list = process.argv[2] === "webkit" ? ["webkit-2287", "webkit-2388"] : ["chromium_headless_shell-1228", "chromium_headless_shell-1255"];
const s = http.createServer((q, r) => { r.setHeader("content-type", "text/html"); r.end(`<!doctype html><p>top</p><div id=a hidden="until-found"><p id=deep>pelican marmalade</p></div><script>window.n=0;a.addEventListener("beforematch",()=>n++)</script>`); }).listen(0, "127.0.0.1");
await new Promise((r) => s.on("listening", r)); const U = `http://127.0.0.1:${s.address().port}/`;
try { for (const v of list) { const exe = v.startsWith("webkit") ? `${H}${v}/pw_run.sh` : `${H}${v}/${fs.readdirSync(H + v).find((x) => x.startsWith("chrome"))}/chrome-headless-shell`;
  const b = await pw[process.argv[2] ?? "chromium"].launch({ executablePath: exe }).catch((e) => console.log(v, String(e).slice(0, 200))); if (!b) continue;
  try { const o = { v, version: b.version() }; const go = async (h, f) => { const c = await b.newContext(); const p = await c.newPage(); await p.goto(U + h); if (f) await f(p); await p.waitForTimeout(500); const r = await p.evaluate(() => ({ n, hidden: a.getAttribute("hidden"), cv: getComputedStyle(a).contentVisibility, d: getComputedStyle(a).display, api: "onbeforematch" in HTMLElement.prototype, h: a.offsetHeight, vis: deep.checkVisibility({ visibilityProperty: true, contentVisibilityAuto: true }), snap: null })); r.snap = (await p.locator("body").ariaSnapshot()).includes("pelican"); await c.close(); return r; };
    o.rest = await go(""); o.fragment = await go("#:~:text=pelican%20marmalade"); o.hash = await go("#deep"); o.find = await go("", (p) => p.evaluate(() => window.find("pelican marmalade")));
    o.findClick = await go("", async (p) => { await p.mouse.click(5, 5); await p.evaluate(() => window.find("pelican marmalade", false, false, true, false, true, false)); }); console.log(JSON.stringify(o)); } finally { await b.close(); } } } finally { s.close(); s.closeAllConnections(); }
process.exit(0);
