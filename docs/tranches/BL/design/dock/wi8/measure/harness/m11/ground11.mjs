// ground11.mjs <port> <label> [--engine chromium|webkit]: MEASURE-11 part H5, the second resume (RU-202 as amended: "the
// ground under the dock is 66 to 70 levels darker" on the dev server, read for its cause). MEASURE-10 H7 item 8 read
// w-segpair's folded light mark in WebKit on both servers (`?c=dock-wi8&cell=w-segpair&ground=flat`, 1440 by 900): every
// computed value of the mark and the plate equal, the ground under it (223,212,201) on the build and (157,142,133) on
// the dev server. This reads what lies under the mark: the same page, folded, light; at the current segment's centre,
// with the dock hidden (`visibility: hidden`), the shot's pixel there, and every element `elementsFromPoint` gives,
// each with its computed background colour and image, opacity, filter, backdrop filter and mix-blend mode; with the
// page's stylesheet count, the root's and the body's backgrounds, and the dock's own place. Run on the dev server
// (.m10-tip's, 5594) and the build (dist-m10, 5591); the first element whose values differ is the cause.
// One browser, one context, closed in finally. Log: logs/m11-ground-<label>.<engine>.json.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const a = process.argv.slice(2);
const [port, label] = a;
const engine = a.includes("--engine") ? a[a.indexOf("--engine") + 1] : "chromium";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const res = { label, port, engine };
let browser;
try {
    browser = await pw[engine].launch({ headless: true, ...(engine === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {}) });
    const c = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: "light", deviceScaleFactor: 1 });
    try {
        const p = await c.newPage();
        await p.goto(`http://127.0.0.1:${port}/?c=dock-wi8&cell=w-segpair&ground=flat`);
        await p.waitForSelector("[data-testid=w-segpair]", { timeout: 90000 });
        await p.evaluate(() => document.fonts.ready); await p.mouse.move(4, 890); await sleep(2500);
        const pt = await p.evaluate(() => { const s = document.querySelector("[data-testid=w-segpair] .segmented-tab[data-active]") ?? document.querySelector("[data-testid=w-segpair] .segmented-indicator") ?? document.querySelector("[data-testid=w-segpair]"); const r = s.getBoundingClientRect(); const d = document.querySelector("[data-testid=w-segpair]").getBoundingClientRect(); const seg = document.querySelector("[data-testid=w-segpair] .segmented-tabs, [data-testid=w-segpair-seg]")?.getBoundingClientRect() ?? r; return { x: Math.round(r.left + r.width / 2), y: Math.round(r.top + r.height / 2), px: Math.round(seg.left - 3), dock: [d.left, d.top, d.width, d.height].map((v) => +v.toFixed(1)), folded: document.querySelector("[data-testid=w-segpair]").classList.contains("collapsed") }; });
        res.point = pt;
        const PIX = async (x = pt.x) => { const b = await p.screenshot({ type: "png", clip: { x: x - 2, y: pt.y - 2, width: 5, height: 5 } }); return p.evaluate(async (b64) => { const bm = await createImageBitmap(new Blob([Uint8Array.from(atob(b64), (ch) => ch.charCodeAt(0))], { type: "image/png" })); const cv = document.createElement("canvas"); cv.width = bm.width; cv.height = bm.height; const x = cv.getContext("2d"); x.drawImage(bm, 0, 0); const d = x.getImageData(2, 2, 1, 1).data; return [d[0], d[1], d[2]]; }, b.toString("base64")); };
        res.withDock = await PIX();
        res.plateBeside = await PIX(pt.px);
        await p.evaluate(() => { document.querySelector("[data-testid=w-segpair]").style.visibility = "hidden"; });
        await sleep(200);
        res.ground = await PIX();
        res.groundBeside = await PIX(pt.px);
        res.stack = await p.evaluate(({ x, y }) => document.elementsFromPoint(x, y).map((e) => { const cs = getComputedStyle(e); return { el: `${e.tagName.toLowerCase()}${e.id ? "#" + e.id : ""}${typeof e.className === "string" && e.className ? "." + e.className.trim().split(/\s+/).slice(0, 3).join(".") : ""}${e.getAttribute("data-testid") ? `[${e.getAttribute("data-testid")}]` : ""}`, bg: cs.backgroundColor, img: cs.backgroundImage.slice(0, 80), op: cs.opacity, filter: cs.filter, bdf: cs.backdropFilter ?? cs.webkitBackdropFilter, blend: cs.mixBlendMode, pos: cs.position, z: cs.zIndex }; }), pt);
        res.page = await p.evaluate(() => ({ sheets: document.styleSheets.length, styleEls: document.querySelectorAll("style").length, links: document.querySelectorAll("link[rel=stylesheet]").length, html: getComputedStyle(document.documentElement).backgroundColor, body: getComputedStyle(document.body).backgroundColor, bodyImg: getComputedStyle(document.body).backgroundImage.slice(0, 80), background: getComputedStyle(document.documentElement).getPropertyValue("--background").trim(), scheme: document.documentElement.className, app: [...document.querySelectorAll("#app > *, #app > * > *")].slice(0, 4).map((e) => `${e.tagName.toLowerCase()}.${typeof e.className === "string" ? e.className.trim().split(/\s+/).slice(0, 2).join(".") : ""}`), title: document.title, scripts: [...document.scripts].map((s) => (s.src || "inline").split("/").slice(-2).join("/")).slice(0, 6) }));
    } finally { await c.close(); }
} finally {
    if (browser) await browser.close();
}
writeFileSync(new URL(`../../logs/m11-ground-${label}.${engine}.json`, import.meta.url), JSON.stringify(res, null, 1));
console.log(`ground ${label} (${port}, ${engine}): the mark's centre ${JSON.stringify(res.point)}; the mark ${JSON.stringify(res.withDock)} (the page there ${JSON.stringify(res.ground)}); the plate 3 px before the strip ${JSON.stringify(res.plateBeside)} (the page there ${JSON.stringify(res.groundBeside)}); html ${res.page?.html}, body ${res.page?.body} (${res.page?.bodyImg}), --background ${res.page?.background}; ${res.page?.sheets} sheets (${res.page?.styleEls} style, ${res.page?.links} link); #app ${JSON.stringify(res.page?.app)}`);
for (const s of res.stack ?? []) console.log(`   ${s.el}: bg ${s.bg} img ${s.img} op ${s.op} filter ${s.filter} backdrop ${s.bdf} blend ${s.blend} ${s.pos} z ${s.z}`);
