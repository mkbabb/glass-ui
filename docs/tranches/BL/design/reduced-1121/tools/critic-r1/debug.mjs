// debug.mjs <tree> <mount>: open one mount of the critic's page in Chromium and print its errors.
import { createRequire } from "node:module";
import { readFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";
const [tree, mount] = process.argv.slice(2);
const req = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = req("playwright");
const dist = `/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/reduced-1121/trees/${tree}/slim-dist-c1`;
const T = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html" };
const browser = await pw.chromium.launch({ headless: true });
try {
    const ctx = await browser.newContext();
    try {
        await ctx.route(`http://${tree}.test/**`, (rt) => {
            let p = new URL(rt.request().url()).pathname.replace(/^\/slim\/?/, "");
            if (!p || p.endsWith("/")) p += "index.html";
            const f = join(dist, p);
            if (!existsSync(f)) { console.log("404", p); return rt.fulfill({ status: 404, body: "" }); }
            return rt.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": T[extname(f)] ?? "application/octet-stream" } });
        });
        const page = await ctx.newPage();
        page.on("pageerror", (e) => console.log("pageerror", String(e).slice(0, 300)));
        page.on("console", (m) => m.type() === "error" && console.log("console", m.text().slice(0, 300)));
        await page.goto(`http://${tree}.test/slim/?c=${mount}`);
        await new Promise((r) => setTimeout(r, 4000));
        console.log(await page.evaluate(() => ({ ready: window.__ready, err: window.__error, html: document.body.innerHTML.slice(0, 200) })));
    } finally { await ctx.close(); }
} finally { await browser.close(); }
