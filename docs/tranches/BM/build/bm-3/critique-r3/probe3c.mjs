// probe3c.mjs <chromium|webkit> <base|cure> <out.json>: under Reduce Motion, every transition
// and animation that really runs while a pointer hovers, presses, opens and closes the parts of
// each story page. The witness's sweep reads the clocks of parts at rest; this reads what plays.
// For each `transitionrun` and `animationstart`, the property, its clock and its two ends.
// One browser, one context per page, everything closed in `finally`.
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { extname, join, normalize } from "node:path";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-3";
const [ENGINE, LABEL, OUT] = process.argv.slice(2);
const ROOT = `${L}/builds/demo-${LABEL}`;
const T = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".png": "image/png", ".wasm": "application/wasm" };
const server = createServer((req, res) => {
    const url = new URL(req.url, "http://x");
    let path = normalize(join(ROOT, decodeURIComponent(url.pathname)));
    if (!path.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
    if (!existsSync(path) || statSync(path).isDirectory()) path = join(ROOT, "index.html");
    res.writeHead(200, { "content-type": T[extname(path)] ?? "application/octet-stream" }); res.end(readFileSync(path));
});
const stories = readdirSync(`${L}/trees/critic2/demo/stories`, { withFileTypes: true }).filter((d) => d.isDirectory() && d.name !== "manifest")
    .flatMap((d) => readdirSync(`${L}/trees/critic2/demo/stories/${d.name}`).filter((f) => f.endsWith(".vue") && !/\.(stage|card|tile)\.vue$/.test(f)).map((f) => `/${d.name}/${f.replace(/\.vue$/, "")}`))
    .filter((p) => !process.env.PAGES || process.env.PAGES.split(",").includes(p));
const RECORD = () => {
    const legs = new Map();
    const name = (el, pe) => {
        const cls = (el.getAttribute?.("class") ?? "").trim().split(/\s+/).filter((c) => !/[:\[\]]/.test(c)).slice(0, 2).join(".");
        const slot = el.getAttribute?.("data-slot") ?? el.getAttribute?.("data-part") ?? "";
        return `${el.tagName.toLowerCase()}${slot ? `[${slot}]` : ""}${cls ? "." + cls : ""}${pe || ""}`.slice(0, 90);
    };
    window.__phase = "load";
    const seen = new WeakSet();
    const note = (el, pe, kind) => {
        for (const a of el.getAnimations({ subtree: false }).concat(pe ? el.getAnimations({ subtree: true }) : [])) {
            if (seen.has(a)) continue;
            const t = a.effect?.target;
            if (t !== el || (a.effect.pseudoElement ?? "") !== (pe ?? "")) continue;
            seen.add(a);
            const d = Number(a.effect.getComputedTiming().activeDuration);
            if (!(d > 1)) continue;
            const kf = a.effect.getKeyframes();
            const props = [...new Set(kf.flatMap((k) => Object.keys(k)))].filter((k) => !["offset", "easing", "composite", "computedOffset"].includes(k));
            for (const p of props) {
                const vals = kf.map((k) => k[p]).filter((v) => v !== undefined).map(String);
                if (new Set(vals).size < 2 && kind === "t") continue;
                const key = `${name(el, pe)} | ${p} ${Math.round(d)}ms ${a.transitionProperty ? "t" : `a:${a.animationName ?? "waapi"}`}`;
                const row = legs.get(key) ?? { n: 0, phases: {}, ex: vals.slice(0, 1).concat(vals.slice(-1)).join(" -> ").slice(0, 110) };
                row.n++; row.phases[window.__phase] = (row.phases[window.__phase] ?? 0) + 1;
                legs.set(key, row);
            }
        }
    };
    document.addEventListener("transitionrun", (e) => note(e.target, e.pseudoElement, "t"), true);
    document.addEventListener("animationstart", (e) => note(e.target, e.pseudoElement, "a"), true);
    window.__legs = () => Object.fromEntries(legs);
};
const out = { engine: ENGINE, label: LABEL, at: new Date().toISOString(), pages: {}, legs: {} };
let browser;
await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
const origin = `http://127.0.0.1:${server.address().port}`;
try {
    browser = await pw[ENGINE].launch({ headless: true });
    out.version = browser.version();
    for (const path of stories) {
        const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce", colorScheme: "light" });
        try {
            const p = await context.newPage();
            p.setDefaultTimeout(1500);
            await p.addInitScript(RECORD);
            await p.goto(origin + path, { waitUntil: "load" });
            await p.waitForTimeout(600);
            const boxes = await p.evaluate(() => {
                const all = [...document.querySelectorAll("main button, main a[href], main input, main [role=button], main [role=tab], main [role=option], main [role=slider], main [role=switch], main [role=checkbox], main [role=radio], main [role=combobox], main [tabindex='0'], main [data-slot$=trigger], main .hover-lift, main .card, main li[draggable], [data-testid='bottom-dock-collapsible'] button")];
                const seen = new Map();
                return all.filter((el) => !el.closest(".story-header, header, nav[aria-label='Breadcrumb'], [class*='story-header'], [class*='story-pager']") && !/^(next|previous) page$/i.test(el.getAttribute("aria-label") ?? el.textContent.trim())).map((el) => {
                    const r = el.getBoundingClientRect();
                    const key = (el.getAttribute("class") ?? "").split(/\s+/).slice(0, 3).join(".") + (el.getAttribute("data-slot") ?? el.tagName) + (el.getAttribute("role") ?? "");
                    const n = seen.get(key) ?? 0; seen.set(key, n + 1);
                    return { x: r.x + r.width / 2, y: r.y + r.height / 2, w: r.width, h: r.height, n, link: el.tagName === "A" };
                }).filter((b) => b.w > 4 && b.h > 4 && b.y > 0 && b.y < 890 && b.x > 0 && b.x < 1430 && b.n < 2).slice(0, 26);
            });
            const phase = (n) => p.evaluate((v) => { window.__phase = v; }, n);
            const kept = {};
            let resets = 0;
            const keep = async () => { for (const [k, v] of Object.entries(await p.evaluate(() => window.__legs()))) { const o = (kept[k] ??= { n: 0, phases: {}, ex: v.ex }); o.n += v.n; for (const [ph, c] of Object.entries(v.phases)) o.phases[ph] = (o.phases[ph] ?? 0) + c; } };
            for (const b of boxes) {
                await phase("hover"); await p.mouse.move(b.x, b.y, { steps: 2 }); await p.waitForTimeout(45);
                if (b.link) continue;
                await phase("press"); await p.mouse.down(); await p.waitForTimeout(40); await p.mouse.up();
                await phase("open"); await p.waitForTimeout(260);
                await phase("close"); await p.keyboard.press("Escape"); await p.waitForTimeout(200);
                if (new URL(p.url()).pathname !== path) { resets++; await keep(); await p.goto(origin + path, { waitUntil: "load" }).catch(() => {}); await p.waitForTimeout(250); }
            }
            await keep();
            const legs = kept;
            out.pages[path] = { acted: boxes.length, resets, legs: Object.keys(legs).length };
            for (const [k, v] of Object.entries(legs)) { const o = (out.legs[k] ??= { n: 0, pages: [], phases: {}, ex: v.ex }); o.n += v.n; o.pages.push(path); for (const [ph, c] of Object.entries(v.phases)) o.phases[ph] = (o.phases[ph] ?? 0) + c; }
        } catch (e) { out.pages[path] = { error: String(e).slice(0, 160) }; }
        finally { await context.close().catch(() => {}); }
    }
} finally {
    if (browser) await browser.close();
    server.close();
}
writeFileSync(OUT, JSON.stringify(out, null, 1));
const SP = /^(transform|translate|scale|rotate|width|height|inlineSize|blockSize|min|max|inset|top|left|right|bottom|margin|padding|gridTemplate|filter|backdropFilter|webkitBackdropFilter|clipPath|border.*Radius|fontSize|gap)/;
const rows = Object.entries(out.legs);
const travel = rows.filter(([k]) => SP.test(k.split(" | ")[1]));
const long = rows.filter(([k]) => !SP.test(k.split(" | ")[1]) && Number(/ (\d+|Infinity)ms/.exec(k)[1]) > 151);
console.log(ENGINE, LABEL, "pages", Object.keys(out.pages).length, "errors", Object.values(out.pages).filter((p) => p.error).length, "legs", rows.length, "travel", travel.length, "long", long.length);
for (const [k, v] of travel) console.log("TRAVEL", k, JSON.stringify(v.phases), v.ex, v.pages.slice(0, 2).join(" "));
for (const [k, v] of long) console.log("LONG", k, JSON.stringify(v.phases), v.ex, v.pages.slice(0, 2).join(" "));
