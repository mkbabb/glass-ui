// probe-demo.mjs --dist <trees/dist-label> [--routes display/buttons,/]
// Why a demo route reads empty: for each route, the console's errors, page errors, failed
// requests, what #app holds and how many elements draw a corner, at 1 s and 4 s after
// load. One browser, one context, both closed in `finally`; the server stopped on exit.
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { serve } from "./serve.mjs";

const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const opt = { dist: "", routes: "display/buttons,", engine: "chromium" };
const av = process.argv.slice(2);
for (let i = 0; i < av.length; i += 2) opt[av[i].replace(/^--/, "")] = av[i + 1];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const server = await serve(resolve(opt.dist));
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await pw[opt.engine].launch();
try {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
    try {
        const page = await context.newPage();
        const log = [];
        page.on("console", (m) => m.type() !== "debug" && log.push(`console.${m.type()}: ${m.text().slice(0, 300)}`));
        page.on("pageerror", (e) => log.push(`pageerror: ${String(e).slice(0, 300)}`));
        page.on("requestfailed", (r) => log.push(`requestfailed: ${r.url()} ${r.failure()?.errorText}`));
        page.on("response", (r) => r.status() >= 400 && log.push(`http ${r.status()}: ${r.url()}`));
        for (const r of opt.routes.split(",")) {
            log.length = 0;
            await page.goto(`${base}/${r}`, { waitUntil: "load", timeout: 30000 });
            for (const t of [1000, 3000]) {
                await sleep(t);
                const s = await page.evaluate(() => {
                    const app = document.querySelector("#app");
                    let corners = 0;
                    for (const el of document.querySelectorAll("body *")) if (getComputedStyle(el).borderTopLeftRadius !== "0px") corners++;
                    return {
                        url: location.pathname + location.search,
                        app: app ? app.innerHTML.length : -1,
                        appKids: app ? app.children.length : -1,
                        bodyKids: [...document.body.children].map((e) => e.tagName.toLowerCase() + (e.id ? "#" + e.id : "")).join(" "),
                        corners,
                        text: document.body.innerText.slice(0, 160).replace(/\s+/g, " "),
                        htmlAttrs: [...document.documentElement.attributes].map((a) => `${a.name}=${a.value.slice(0, 40)}`).join(" "),
                    };
                });
                console.log(`/${r} +${t}ms`, JSON.stringify(s));
            }
            for (const l of log.slice(0, 25)) console.log("   ", l);
        }
    } finally {
        await context.close();
    }
} finally {
    await browser.close();
    server.close();
}
