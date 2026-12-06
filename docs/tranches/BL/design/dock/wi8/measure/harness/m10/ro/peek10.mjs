// peek10.mjs <url> [engine]: MEASURE-10 part H1. What a demo route mounts: the body's size, the docks, the story cards,
// the stylesheets, the page errors. One browser, one context, closed in finally.
import { chromium, webkit } from "playwright";
const [url, engine = "chromium", waitMs = "5000"] = process.argv.slice(2);
const b = await (engine === "webkit" ? webkit.launch({ executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` }) : chromium.launch());
try {
    const c = await b.newContext({ viewport: { width: 1440, height: 900 } });
    try {
        const p = await c.newPage(); const errs = [];
        p.on("pageerror", (e) => errs.push(String(e).slice(0, 300)));
        p.on("console", (m) => m.type() === "error" && errs.push(m.text().slice(0, 300)));
        await p.goto(url, { waitUntil: "load" }); await p.waitForTimeout(Number(waitMs));
        console.log(JSON.stringify(await p.evaluate(() => ({ html: document.body.innerHTML.length, docks: [...document.querySelectorAll(".glass-dock")].map((d) => d.className + " " + (d.getAttribute("data-testid") ?? "")), cards: document.querySelectorAll("[data-story-card]").length, links: [...document.querySelectorAll('link[rel=stylesheet]')].map((l) => l.href.replace(location.origin, "")), path: location.pathname + location.hash })), null, 1));
        console.log("errors", errs);
    } finally { await c.close(); }
} finally { await b.close(); }
