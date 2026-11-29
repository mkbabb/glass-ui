// dbg-bar.mjs <chromium|webkit>: what scroll bar the engine draws on a tall page's root,
// by style: none (the engine's own), `scrollbar-width: thin`, and `::-webkit-scrollbar`
// styled before the page loads; the root's bar width (innerWidth less clientWidth) and
// its width with the root at `overflow: hidden` and `scrollbar-gutter: stable`. A second
// argument `legacy` starts the browser through bin/legacy-bars.sh, which passes Cocoa's
// `-AppleShowScrollBars Always` to the browser process.
import { chromium, webkit } from "playwright";
const engine = process.argv[2] ?? "chromium";
const legacy = process.argv[3] === "legacy";
const HERE = new URL(".", import.meta.url).pathname;
const SHELL = `${process.env.HOME}/Library/Caches/ms-playwright/chromium_headless_shell-1228/chrome-headless-shell-mac-arm64/chrome-headless-shell`;
if (legacy) process.env.LEGACY_BARS_EXE = engine === "webkit" ? webkit.executablePath() : SHELL;
const exe = legacy ? { executablePath: `${HERE}bin/legacy-bars.sh` } : {};
const browser = engine === "webkit" ? await webkit.launch({ headless: true, ...exe }) : await chromium.launch({ headless: true, ignoreDefaultArgs: ["--hide-scrollbars"], ...exe });
const STYLES = {
    native: "",
    thin: "html{scrollbar-width:thin}",
    styled: "html::-webkit-scrollbar{width:15px}html::-webkit-scrollbar-thumb{background:#888}",
    styledAny: "::-webkit-scrollbar{width:15px}::-webkit-scrollbar-thumb{background:#888}",
};
try {
    for (const [name, css] of Object.entries(STYLES)) {
        const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
        try {
            const page = await ctx.newPage();
            await page.setContent(`<!doctype html><html style="scrollbar-gutter:stable"><head><style>${css} body{margin:0} .c{width:200px;height:4px;margin:0 auto}</style></head><body><div class="c" id="c"></div><div style="height:4000px"></div></body></html>`);
            const read = () => page.evaluate(() => { const r = document.getElementById("c").getBoundingClientRect(); return { bar: innerWidth - document.documentElement.clientWidth, rootWidth: document.documentElement.getBoundingClientRect().width, bodyWidth: document.body.getBoundingClientRect().width, centre: r.left + r.width / 2 }; });
            const before = await read();
            await page.evaluate(() => { document.documentElement.style.overflow = "hidden"; });
            await new Promise((r) => setTimeout(r, 200));
            const held = await read();
            console.log(engine, name, JSON.stringify({ before, held }));
        } finally { await ctx.close(); }
    }
} finally { await browser.close(); }
