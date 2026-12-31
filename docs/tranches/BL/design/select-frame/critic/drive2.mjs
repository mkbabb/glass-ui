// node drive.mjs <build> <chromium|webkit> [--only=text] [--shots]: the critic's own drive of the framed figure.
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
const here = fileURLToPath(new URL(".", import.meta.url));
const [build, eng] = process.argv.slice(2, 4), arg = (k) => (process.argv.find((a) => a.startsWith(`--${k}=`)) ?? "").slice(k.length + 3);
const only = arg("only"), shots = process.argv.includes("--shots");
const pw = createRequire(`${here}../trees/base-1150/package.json`)("playwright");
const [js, css] = ["w.js", "w.css"].map((f) => readFileSync(`${here}../trees/out/${build}/${f}`));
const P = eng === "webkit" ? 5686 : 5685, ARTICLE = `http://127.0.0.1:${P}`, OTHER = `http://localhost:${P}`;
const H = '<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1">';
const para = (i) => `<p style="height:60px;margin:0;padding:0 16px;font:17px/1.5 Georgia,serif">The article, paragraph ${i}. Its words go on for a line or two before the figure.</p>`;
const server = createServer((q, r) => {
    const u = new URL(q.url, ARTICLE), send = (t, b) => { r.writeHead(200, { "content-type": `${t}; charset=utf-8`, "access-control-allow-origin": "*" }); r.end(b); };
    if (u.pathname === "/w.js") return send("text/javascript", js);
    if (u.pathname === "/w.css") return send("text/css", css);
    if (u.pathname === "/figure") return send("text/html", `${H}<link rel="stylesheet" href="/w.css"><body style="margin:0"><div id="app"></div><script src="/w.js"></script>`);
    const g = (k) => u.searchParams.get(k);
    send("text/html", `${H}<body style="margin:0;background:#fff"><main>${Array.from({ length: 20 }, (_, i) => para(i)).join("")}<iframe ${g("box") ? 'sandbox="allow-scripts"' : ""} src="${g("same") ? ARTICLE : OTHER}/figure${u.search}" style="display:block;border:0;width:100%;height:${g("h")}px"></iframe>${Array.from({ length: 30 }, (_, i) => para(i + 20)).join("")}</main>`);
});
const rows = []; let browser; const W = (p, ms) => p.waitForTimeout(ms);
async function cell(name, o) {
    if (only && !only.split(",").some((k) => name.includes(k))) return;
    const { place = 0.5, h = 844, y = 157, fh = 1200, n = 13, at, input = "finger", q = "", w = 390, resize, above, width, fast, end = "pick" } = o;
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: w < 500, isMobile: w < 500 && eng === "chromium", deviceScaleFactor: 2 });
    const row = { cell: name };
    try {
        const page = await ctx.newPage(); page.setDefaultTimeout(9000); const errors = []; page.on("pageerror", (e) => errors.push(String(e)));
        await page.goto(`${ARTICLE}/?y=${y}&n=${n}&h=${fh}${q}${at === undefined ? "" : `&at=${at}`}`);
        const f = page.frames().find((x) => x.url().includes("/figure")); await f.waitForFunction(() => !!document.querySelector("#t"));
        await page.evaluate(([y, p, h]) => scrollTo(0, document.querySelector("iframe").offsetTop + y + 20 - p * h), [y, place, h]); await W(page, 200);
        const top = () => page.evaluate(() => document.querySelector("iframe").getBoundingClientRect().top), before = await top();
        const tr = await f.evaluate(() => { const r = document.querySelector("#t").getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
        const press = (x, y) => (w > 500 ? page.mouse.click(x, y) : page.touchscreen.tap(x, y));
        const open = async () => { if (input === "keys") { await f.evaluate(() => document.querySelector("#t").focus({ preventScroll: true })); await page.keyboard.press("Enter"); } else await press(tr.x, tr.y + (await top())); };
        const read = async () => { const r = await f.evaluate(() => { const r = window.w.read(); if (r) r.pointer = getComputedStyle(document.body).pointerEvents; return r; }), off = await top(), H = h; if (!r) return null;
            const b = { t: Math.round(r.list.t + off), b: Math.round(r.list.b + off) }, c = r.chosen; const lo = Math.max(r.port.t + off, 0, off), hi = Math.min(r.port.b + off, H, off + (await page.evaluate(() => document.querySelector("iframe").offsetHeight)));
            return { side: r.side, form: r.form, list: b, tall: b.b - b.t, trig: [Math.round(r.trigger.t + off), Math.round(r.trigger.b + off)], frac: +(Math.max(0, Math.min(b.b, H) - Math.max(b.t, 0)) / (b.b - b.t)).toFixed(2), chosen: Math.round(Math.max(0, Math.min(c.b + off, hi) - Math.max(c.t + off, lo))) + "/" + Math.round(c.b - c.t), op: r.op }; };
        await open();
        if (resize) { await W(page, resize.after); await page.evaluate((x) => (document.querySelector("iframe").style.height = `${x}px`), resize.to); }
        if (above) { await W(page, above.after); await page.evaluate((x) => { const d = document.createElement("div"); d.style.height = `${x}px`; document.querySelector("iframe").before(d); }, above.to); }
        if (width) { await W(page, width.after); await page.setViewportSize({ width: width.to, height: h }); }
        if (fast !== undefined) { await W(page, fast); await page.keyboard.press("ArrowDown"); await W(page, 500); row.focused = await f.evaluate(() => [document.activeElement?.textContent?.trim(), window.w.value.value]); }
        await W(page, 700); row.at = await read();
        const fr = await f.evaluate(() => window.w.frames.filter((x) => x.op > 0)); row.sides = [...new Set(fr.map((x) => x.side))]; row.tops = [...new Set(fr.map((x) => x.t))].slice(0, 6);
        row.moved = Math.round((await top()) - before);
        if (shots) await page.screenshot({ path: `${here}shots/${name.replace(/\W+/g, "-")}-${build}-${eng}.png` });
        if (row.at) {
            if (end === "escape") await page.keyboard.press("Escape");
            else if (end === "outside") { const x = 340, yy = row.at.side === "bottom" ? row.at.trig[0] - 60 : row.at.trig[1] + 40; await press(x, Math.max(10, Math.min(h - 10, yy))); }
            else if (end === "article") { await page.evaluate(() => scrollBy(0, 150)); await W(page, 400); row.scrolled = await read(); await page.keyboard.press("Escape"); }
            else if (input === "keys") { await page.keyboard.press("ArrowUp"); await W(page, 100); await page.keyboard.press("Enter"); }
            else { const t = await f.evaluate(() => { const v = document.querySelector('[data-slot="select-viewport"]').getBoundingClientRect(); return [...document.querySelectorAll('[role="option"]:not([data-disabled]):not([data-state="checked"])')].map((x) => x.getBoundingClientRect()).map((b) => ({ x: b.x + 30, t: Math.max(b.top, v.top), b: Math.min(b.bottom, v.bottom) })).filter((b) => b.b - b.t > 16)[0] ?? null; }); if (t) await press(t.x, (t.t + t.b) / 2 + (await top())); else row.tap = "no row to tap"; }
            await W(page, 600);
            row.after = await f.evaluate(() => ({ open: !!document.querySelector('[data-slot="select-content"]'), focus: document.activeElement?.id || document.activeElement?.tagName, value: window.w.value.value, pe: getComputedStyle(document.body).pointerEvents, of: getComputedStyle(document.documentElement).overflow, left: [...document.body.children].filter((e) => e.style.visibility === "hidden" && e.style.position === "fixed" && !e.id).length }));
            const s0 = await page.evaluate(() => scrollY);
            if (eng === "chromium" && w < 500) { // A swipe that starts on the figure moves the article.
                const c = await ctx.newCDPSession(page), t = (type, y) => c.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x: 330, y }] });
                const y0 = Math.min(h - 40, Math.max(200, (await top()) + 40)); await t("touchStart", y0); for (let i = 1; i <= 8; i++) { await t("touchMove", y0 - i * 15); await W(page, 16); } await t("touchEnd"); await W(page, 400);
            } else if (w > 500) { await page.mouse.move(300, 300); await page.mouse.wheel(0, 100); await W(page, 300); } else await page.evaluate(() => scrollBy(0, 100));
            row.swipe = Math.round((await page.evaluate(() => scrollY)) - s0);
        }
        if (errors.length) row.errors = errors;
    } catch (e) { row.error = String(e).split("\n")[0]; } finally { await ctx.close(); }
    rows.push(row); console.log(JSON.stringify(row));
}
const T = {};
for (const h of [844, 667]) for (const p of [0.2, 0.5, 0.85]) for (const input of ["finger", "keys"]) T[`grid ${h} ${p * 100} ${input}`] = { h, place: p, input, y: p === 0.5 ? 157 : 700, end: input === "keys" ? "escape" : "pick" };
for (const p of [0.2, 0.5, 0.85]) T[`outside ${p * 100}`] = { place: p, y: 400, end: "outside" };
for (const p of [0.2, 0.5, 0.85]) T[`article ${p * 100}`] = { place: p, y: 700, end: "article" };
for (const [fh, y] of [[90, 24], [160, 60], [200, 20], [200, 140], [300, 130], [400, 60]]) T[`shortframe ${fh} y${y}`] = { fh, y };
T["shortframe 200 y80 keys"] = { fh: 200, y: 80, input: "keys", end: "escape" };
for (const p of [0.2, 0.85]) { T[`same ${p * 100}`] = { place: p, q: "&same=1", y: 700 }; T[`sandbox ${p * 100}`] = { place: p, q: "&box=1", y: 700 }; T[`sandbox keys ${p * 100}`] = { place: p, q: "&box=1", y: 700, input: "keys", end: "escape" }; }
for (const after of [0, 60, 500]) { T[`resize 700-1200 y500 at85 +${after}`] = { fh: 700, y: 500, place: 0.85, resize: { after, to: 1200 } }; T[`resize 1200-800 y500 at50 +${after}`] = { fh: 1200, y: 500, place: 0.5, resize: { after, to: 800 } }; T[`resize 560-1200 y500 at50 +${after}`] = { fh: 560, y: 500, place: 0.5, resize: { after, to: 1200 } }; }
for (const p of [0.85, 0.95, 0.99]) for (const y of [0, 20, 60]) T[`edge ${p * 100} y${y}`] = { place: p, y };
for (const p of [0.02, 0.98]) T[`far ${p * 100} y700`] = { place: p, y: 700 };
for (const p of [0.2, 0.85]) T[`short7 ${p * 100}`] = { place: p, y: 400, n: 7, at: 0 };
for (const p of [0.2, 0.5, 0.85]) for (const y of [157, 700]) for (const input of ["finger", "keys"]) T[`own ${p * 100} y${y} ${input}`] = { place: p, y, input, q: "&same=1", end: input === "keys" ? "escape" : "pick" };
for (const [w, h] of [[1100, 800]]) for (const p of [0.5, 0.85]) for (const input of ["mouse", "keys"]) T[`own wide ${p * 100} ${input}`] = { w, h, place: p, y: 700, n: 40, input, q: "&same=1", end: "escape" };

// Round 2.
for (const n of [4, 7]) for (const p of [0.2, 0.5, 0.85]) for (const input of ["finger", "keys"]) T[`wrap ${n} ${p * 100} ${input}`] = { n, place: p, y: 700, at: n - 1, q: "&words=1", input, end: input === "keys" ? "escape" : "pick" };
for (const after of [0, 30, 60, 500]) { T[`shift +${after}`] = { place: 0.85, y: 500, above: { after, to: 200 } }; T[`turn +${after}`] = { place: 0.5, y: 500, width: { after, to: 600 } }; }
T["grow own 85"] = { fh: 700, y: 500, place: 0.85, q: "&same=1", resize: { after: 60, to: 1200 } };
for (const gap of [0, 20, 60, 150]) T[`fast gap${gap}`] = { place: 0.5, y: 500, at: 6, input: "keys", fast: gap };
const started = new Date().toString();
try {
    await new Promise((ok, no) => server.once("error", no).listen(P, ok)); browser = await pw[eng].launch();
    for (const [k, o] of Object.entries(T)) await cell(k, o);
} finally { await browser?.close(); server.closeAllConnections(); server.close(); }
writeFileSync(`${here}r2-${build}-${eng}${only ? `-${only.replace(/\W+/g, "-")}` : ""}.json`, JSON.stringify({ started, ended: new Date().toString(), rows }, null, 1));
