// capture.mjs --dist <trees/dist-label> --out <captures/label> [--engine chromium]
// Pictures of the demo's main pages for the owner, at 390 and 1440, light and dark: one
// browser, a context per view (closed in `finally`), the scheme seeded before the page
// loads, motion reduced so each picture is the settled page. JPEG, the viewport only.
import { mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { join, resolve } from "node:path";
import { serve } from "../serve.mjs";

const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const opt = { dist: "", out: "", engine: "chromium" };
const av = process.argv.slice(2);
for (let i = 0; i < av.length; i += 2) opt[av[i].replace(/^--/, "")] = av[i + 1];
const PAGES = [
    "display/buttons",
    "forms/inputs",
    "forms/toggle",
    "forms/chip",
    "forms/select",
    "display/card",
    "containers/dialog",
    "containers/popover",
    "navigation/tabs",
    "data/data-table",
    "dock/dials",
    "compositions/settings",
];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const out = resolve(opt.out);
mkdirSync(out, { recursive: true });
const server = await serve(resolve(opt.dist));
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await pw[opt.engine].launch();
try {
    for (const w of [1440, 390]) {
        for (const scheme of ["light", "dark"]) {
            const context = await browser.newContext({
                viewport: { width: w, height: w <= 500 ? 844 : 900 },
                deviceScaleFactor: w <= 500 ? 2 : 1,
                colorScheme: scheme,
                reducedMotion: "reduce",
            });
            try {
                await context.addInitScript((s) => {
                    try {
                        localStorage.setItem("vueuse-color-scheme", s);
                    } catch {}
                }, scheme);
                const page = await context.newPage();
                for (const p of PAGES) {
                    await page.goto(`${base}/${p}`, { waitUntil: "load", timeout: 30000 });
                    await page.evaluate(() => document.fonts.ready);
                    await sleep(1800);
                    await page.screenshot({ path: join(out, `${p.replace("/", "-")}-${w}-${scheme}.jpg`), type: "jpeg", quality: 78 });
                }
            } finally {
                await context.close();
            }
        }
    }
} finally {
    await browser.close();
    server.close();
}
console.log(`captured ${PAGES.length * 4} pictures to ${out}`);
