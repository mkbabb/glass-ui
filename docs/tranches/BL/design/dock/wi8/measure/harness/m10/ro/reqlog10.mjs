// reqlog10.mjs <url> [waitMs]: MEASURE-10 part H1. Every request a route makes, its status, the failures and page
// errors, and whether the app mounted. One browser, one context, closed in finally.
import { chromium } from "playwright";
const [url, waitMs = "15000"] = process.argv.slice(2);
const b = await chromium.launch();
try { const c = await b.newContext({ viewport: { width: 1440, height: 900 } }); try { const p = await c.newPage();
 const t0 = Date.now();
 p.on("console", (m) => console.log("console", m.type(), m.text().slice(0, 300)));
 p.on("pageerror", (e) => console.log("pageerror", String(e).slice(0, 500)));
 p.on("requestfailed", (r) => console.log("failed", r.url(), r.failure()?.errorText));
 p.on("request", (r) => console.log("req", Date.now() - t0, r.resourceType(), r.url().replace(/^https?:\/\/[^/]+/, "")));
 p.on("response", (r) => r.status() >= 300 && console.log("status", r.status(), r.url()));
 await p.goto(url, { waitUntil: "load" }); await p.waitForTimeout(Number(waitMs));
 console.log(JSON.stringify(await p.evaluate(() => ({ app: !!document.querySelector("#app").__vue_app__, html: document.body.innerHTML.length, links: [...document.querySelectorAll("link")].map((l) => l.rel + " " + l.href.replace(location.origin, "") + " " + (l.sheet ? "sheet" : "nosheet")) }))));
} finally { await c.close(); } } finally { await b.close(); }
