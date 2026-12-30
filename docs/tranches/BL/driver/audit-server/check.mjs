// node check.mjs <port> <name>: opens the demo's sections and names what is blank or throws.
import { createRequire } from "node:module";
const pw = createRequire("/Users/mkbabb/Programming/.glass-release-1140/package.json")("@playwright/test");
const [port, name] = process.argv.slice(2);
const b = await pw.chromium.launch();
try {
    const c = await b.newContext({ viewport: { width: 1440, height: 900 } });
    const p = await c.newPage();
    let errs = [];
    p.on("pageerror", (e) => errs.push(String(e).slice(0, 160)));
    p.on("response", (r) => r.status() >= 400 && errs.push(`${r.status()} ${r.url().slice(0, 120)}`));
    const go = async (path) => {
        errs = [];
        await p.goto(`http://localhost:${port}${path}`, { waitUntil: "load", timeout: 30000 });
        await p.waitForTimeout(900);
        const t = await p.evaluate(() => document.querySelector("#app")?.innerText.length ?? 0);
        console.log(name, path, `text ${t}`, errs.length ? JSON.stringify(errs.slice(0, 3)) : "ok");
    };
    await go("/");
    const links = await p.evaluate(() => [...new Set([...document.querySelectorAll('a[href^="/"]')].map((a) => a.getAttribute("href")))]);
    const want = /dock|sheet|slider|button|dialog|chip|fading|tabs|select|command/;
    let pages = links.filter((l) => want.test(l));
    for (const s of links.filter((l) => /^\/[a-z-]+$/.test(l))) {
        await p.goto(`http://localhost:${port}${s}`); await p.waitForTimeout(400);
        pages.push(...(await p.evaluate(() => [...document.querySelectorAll('a[href^="/"]')].map((a) => a.getAttribute("href")))).filter((l) => want.test(l)));
    }
    pages = [...new Set(pages)];
    console.log(name, "pages", pages.join(" "));
    for (const x of pages.slice(0, 14)) await go(x);
    await p.goto(`http://localhost:${port}/dock`); await p.waitForTimeout(1500);
    await p.screenshot({ path: `${name}.png` });
    await c.close();
} finally { await b.close(); }
