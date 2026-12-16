// site-fade.mjs <chromium|webkit> <out.json>
//
// A site that fades one view-transition picture itself, under Reduce Motion, read on each
// tree's built sheet. The page is keyframes.js's scene swap as its demo writes it at
// origin/master: a view transition typed `kf-page`, its new picture held at 0 by an unlayered
// rule (`demo/app/App.vue:552`) and faded in by `fadeInPage` (`useSceneTransition.ts:179`),
// 160 ms on `--ease-out`, once the transition is ready. Four ways:
//   site-fade         v11.3.0 and the cure, the site's code as it is
//   glass-fade        the cure, with the site's rule and its fade taken out (the letter's fix)
//   site-holds-old    the cure, the site's fade kept and the old picture set still and
//                     unblended by the site's own rule (the CHANGELOG's other way)
// Each swap is held at 20, 55, 100 and 140 ms, and the page's own grey (128) is read from a
// 4 x 4 screenshot. One browser for the run, a context per way, each closed in `finally`.
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, normalize } from "node:path";

const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const { PNG } = require("pngjs");
const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-3";
const [ENGINE, OUT] = process.argv.slice(2);
if (!["chromium", "webkit"].includes(ENGINE) || !OUT) {
    console.error("usage: site-fade.mjs <chromium|webkit> <out.json>");
    process.exit(2);
}
const WAYS = [
    { name: "site-fade", label: "base", siteRule: true, siteFade: true, holdOld: false },
    { name: "site-fade", label: "cure", siteRule: true, siteFade: true, holdOld: false },
    { name: "glass-fade", label: "cure", siteRule: false, siteFade: false, holdOld: false },
    { name: "site-holds-old", label: "cure", siteRule: true, siteFade: true, holdOld: true },
];
const TIMES = [20, 55, 100, 140];
const cssOf = (label) => readdirSync(`${L}/builds/demo-${label}/assets`).filter((f) => /^index-.*\.css$/.test(f)).map((f) => `/builds/demo-${label}/assets/${f}`);
const pageOf = (way) => {
    const rules = [];
    if (way.siteRule) rules.push(":root:active-view-transition-type(kf-page)::view-transition-new(root){opacity:0}");
    if (way.holdOld) rules.push(":root:active-view-transition-type(kf-page)::view-transition-old(root){animation:none}", ":root:active-view-transition-type(kf-page)::view-transition-old(root),:root:active-view-transition-type(kf-page)::view-transition-new(root){mix-blend-mode:normal}");
    return `<!doctype html><html><head><meta charset="utf-8">${cssOf(way.label).map((h) => `<link rel="stylesheet" href="${h}">`).join("")}
<style>html,body{margin:0;background:rgb(128,128,128)}main{padding:40px;font:24px sans-serif}
@media (prefers-reduced-motion: reduce){${rules.join("")}}</style></head>
<body><main>Shared page content</main></body></html>`;
};
const server = createServer((req, res) => {
    const url = new URL(req.url, "http://localhost");
    const m = /^\/way-(\d)\.html$/.exec(url.pathname);
    if (m && WAYS[Number(m[1])]) { res.writeHead(200, { "content-type": "text/html" }); res.end(pageOf(WAYS[Number(m[1])])); return; }
    const p = normalize(join(L, decodeURIComponent(url.pathname)));
    if (!p.startsWith(`${L}/builds/`) || !existsSync(p)) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { "content-type": p.endsWith(".css") ? "text/css" : "application/octet-stream" });
    res.end(readFileSync(p));
});
const out = { engine: ENGINE, at: new Date().toISOString(), ways: [] };
let browser = null;
try {
    await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
    const origin = `http://127.0.0.1:${server.address().port}`;
    browser = await pw[ENGINE].launch({ headless: true });
    out.version = browser.version();
    for (const [i, way] of WAYS.entries()) {
        const context = await browser.newContext({ viewport: { width: 800, height: 600 }, reducedMotion: "reduce" });
        try {
            const page = await context.newPage();
            await page.goto(`${origin}/way-${i}.html`);
            await page.waitForTimeout(150);
            const grey = async () => [...PNG.sync.read(await page.screenshot({ clip: { x: 700, y: 500, width: 4, height: 4 } })).data.slice(0, 3)];
            const rest = await grey();
            const started = await page.evaluate(async (siteFade) => {
                const html = document.documentElement;
                if (typeof document.startViewTransition !== "function") return { noApi: true };
                const vt = document.startViewTransition({ update: () => { document.querySelector("main").dataset.n = "2"; }, types: ["kf-page"] });
                await vt.ready;
                if (siteFade) {
                    const ease = getComputedStyle(html).getPropertyValue("--ease-out").trim() || "ease-out";
                    html.animate([{ opacity: 0 }, { opacity: 1 }], { pseudoElement: "::view-transition-new(root)", duration: 160, easing: ease, fill: "both" });
                }
                window.__vt = document.getAnimations().filter((a) => (a.effect?.pseudoElement ?? "").startsWith("::view-transition"));
                for (const a of window.__vt) a.pause();
                return { animations: window.__vt.map((a) => ({ pseudo: a.effect.pseudoElement, duration: a.effect.getComputedTiming().duration, name: a.animationName ?? "script" })) };
            }, way.siteFade);
            const held = [];
            if (!started.noApi) {
                for (const t of TIMES) {
                    const pictures = await page.evaluate((t) => {
                        for (const a of window.__vt) a.currentTime = t;
                        const html = document.documentElement;
                        const o = getComputedStyle(html, "::view-transition-old(root)"), n = getComputedStyle(html, "::view-transition-new(root)");
                        return { old: +Number(o.opacity).toFixed(4), new: +Number(n.opacity).toFixed(4), oldBlend: o.mixBlendMode, newBlend: n.mixBlendMode };
                    }, t);
                    await page.waitForTimeout(60);
                    held.push({ t, ...pictures, grey: await grey() });
                }
                await page.evaluate(() => { for (const a of window.__vt) a.finish(); });
            }
            const greys = held.map((h) => h.grey[0]);
            out.ways.push({ way: way.name, tree: way.label, rest, ...started, held, brightest: Math.max(...greys), darkest: Math.min(...greys), pass: greys.every((g) => Math.abs(g - rest[0]) <= 2) });
        } catch (e) {
            out.ways.push({ way: way.name, tree: way.label, error: String(e).slice(0, 300) });
        } finally {
            await context.close();
        }
    }
} finally {
    if (browser) await browser.close();
    server.close();
    writeFileSync(OUT, JSON.stringify(out, null, 1));
}
console.log(ENGINE, out.version, out.ways.map((w) => `${w.way}/${w.tree}: ${w.error ? "error" : `${w.darkest}-${w.brightest} (rest ${w.rest?.[0]})`}`).join("; "));
