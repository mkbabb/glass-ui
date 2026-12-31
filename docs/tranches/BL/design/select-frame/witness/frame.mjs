// node frame.mjs <build> [webkit] [--only=text] [--shots]: a long Select in a figure embedded in an article of another site.
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
const here = fileURLToPath(new URL(".", import.meta.url));
const build = process.argv[2], eng = process.argv.includes("webkit") ? "webkit" : "chromium", shots = process.argv.includes("--shots");
const only = (process.argv.find((a) => a.startsWith("--only=")) ?? "").slice(7);
const pw = createRequire(`${here}../trees/${build}/package.json`)("playwright");
const [js, css] = ["w.js", "w.css"].map((f) => readFileSync(`${here}../trees/out/${build}/${f}`));
// WebKit runs beside a Chromium one, so it has a port of its own; its two hosts are two origins.
const [A, F] = eng === "webkit" ? [5686, 5686] : [5684, 5685], FRAME = `http://localhost:${F}`, ARTICLE = `http://127.0.0.1:${A}`;
const send = (res, type, body) => { res.writeHead(200, { "content-type": `${type}; charset=utf-8` }); res.end(body); };
const head = '<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1">';
const line = (i) => `<p style="height:60px;margin:0;padding:0 16px;font:17px/1.5 Georgia,serif">The article, paragraph ${i}. Its words go on for a line or two before the figure.</p>`;
const answer = (req, res) => {
    const u = new URL(req.url, ARTICLE);
    if (u.pathname === "/w.js") return send(res, "text/javascript", js);
    if (u.pathname === "/w.css") return send(res, "text/css", css);
    if (u.pathname === "/figure") return send(res, "text/html", `${head}<link rel="stylesheet" href="/w.css"><body style="margin:0"><div id="app"></div><script src="/w.js"></script>`);
    send(res, "text/html", `${head}<body style="margin:0;background:#fff"><main>${Array.from({ length: 20 }, (_, i) => line(i)).join("")}<iframe src="${u.searchParams.has("own") ? ARTICLE : FRAME}/figure${u.search}" style="display:block;border:0;width:100%;height:${u.searchParams.get("h") ?? 1200}px"></iframe>${Array.from({ length: 30 }, (_, i) => line(i + 20)).join("")}</main>`);
};
const servers = [...new Set([A, F])].map((port) => [port, createServer(answer)]);
const wait = (p, ms) => p.waitForTimeout(ms);
const rows = []; let browser;
const part = (b, h) => Math.max(0, Math.min(b.b, h) - Math.max(b.t, 0));
async function cell(name, { place, h, y = 157, input = "finger", n = 13, at, w = 390, fh = 1200, own = false, grow }, extra) {
    if (only && !name.includes(only)) return;
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: w < 500, isMobile: w < 500 && eng === "chromium", deviceScaleFactor: 2 });
    let row = { cell: name, pass: false };
    try {
        const page = await ctx.newPage(); page.setDefaultTimeout(8000);
        const errors = []; page.on("pageerror", (e) => errors.push(String(e)));
        await page.goto(`${ARTICLE}/?y=${y}&n=${n}&h=${fh}${at === undefined ? "" : `&at=${at}`}${own ? "&own=1" : ""}`);
        const f = page.frames().find((x) => x.url().includes("/figure")); await f.waitForFunction(() => !!window.w && !!document.querySelector("#t"));
        await page.evaluate(([y, p, h]) => scrollTo(0, document.querySelector("iframe").offsetTop + y + 20 - p * h), [y, place, h]); await wait(page, 250);
        const top = () => page.evaluate(() => document.querySelector("iframe").getBoundingClientRect().top), before = await top();
        const tr = await f.evaluate(() => { const r = document.querySelector("#t").getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
        const shoot = shots && input === "finger" && y === 157 && h === 844 && w === 390;
        const press = (x, yy) => input === "mouse" ? page.mouse.click(x, yy) : page.touchscreen.tap(x, yy);
        if (input === "keys") { await f.evaluate(() => document.querySelector("#t").focus({ preventScroll: true })); await page.keyboard.press("Enter"); } else await press(tr.x, tr.y + before);
        // The frame takes another height with the list open, so many ms after the press.
        if (grow) { await wait(page, grow.after); await page.evaluate((x) => (document.querySelector("iframe").style.height = `${x}px`), grow.to); }
        await wait(page, 700);
        const r = await f.evaluate(() => window.w.read()), off = await top(), frames = await f.evaluate(() => window.w.frames);
        if (!r) throw new Error("no list");
        const on = (b) => ({ t: Math.round(b.t + off), b: Math.round(b.b + off) }), L = on(r.list), C = on(r.chosen), T = on(r.trigger), tall = L.b - L.t;
        const shown = frames.filter((x) => x.op > 0), sides = [...new Set(shown.map((x) => x.side))];
        const delay = shown[0] ? shown[0].ms - Math.round(await f.evaluate(() => window.w.pressed)) : null;
        if (shoot) await page.screenshot({ path: `${here}../readings/shots/${name.replace(/\W+/g, "-")}-${build}-${eng}.png` });
        const inPort = r.chosen.t >= r.port.t - 1 && r.chosen.b <= r.port.b + 1;
        row = { ...row, side: r.side, form: r.form, plate: r.plate, list: L, trigger: T, tall, seen: +(part(L, h) / tall).toFixed(2), rows: +(part(L, h) / 44).toFixed(1), chosen: inPort && C.t >= 0 && C.b <= h, focus: r.focus, moved: Math.round(off - before), delay, sides, first: shown[0], errors };
        // A choice made from the list.
        if (input === "keys") { await page.keyboard.press("ArrowUp"); await wait(page, 120); await page.keyboard.press("Enter"); } else { const o = await f.evaluate(() => { const v = document.querySelector('[data-slot="select-viewport"]').getBoundingClientRect(); const e = [...document.querySelectorAll('[role="option"]:not([data-disabled]):not([data-state="checked"])')].map((x) => x.getBoundingClientRect()).map((b) => ({ x: b.x + 30, t: Math.max(b.top, v.top), b: Math.min(b.bottom, v.bottom) })).filter((b) => b.b - b.t >= 24)[0]; return e ? { x: e.x, y: (e.t + e.b) / 2 } : null; }); if (o && o.y + off < h) await press(o.x, o.y + off); }
        await wait(page, 500);
        row.picked = await f.evaluate((v) => window.w.value.value !== v && !document.querySelector('[data-slot="select-content"]'), `v${at ?? n - 1}`);
        row.article = Math.round((await top()) - before);
        const beside = r.side === "bottom" ? Math.abs(L.t - T.b - 4) <= 1 : Math.abs(T.t - L.b - 4) <= 1;
        row.pass = row.seen === 1 && row.chosen && beside && row.moved === 0 && row.picked && sides.length === 1 && !errors.length && tall >= 100;
        row.beside = beside; if (name.startsWith("edge")) row.pass = row.chosen && beside && row.picked && !errors.length;
        if (extra) await extra(row, page, f);
    } catch (e) { row.error = String(e).split("\n")[0]; } finally { await ctx.close(); }
    rows.push(row); console.log(`${row.pass ? "PASS" : "FAIL"} ${JSON.stringify(row)}`);
}
const started = new Date().toString();
try {
    for (const [port, s] of servers) await new Promise((ok, no) => s.once("error", no).listen(port, ok));
    mkdirSync(`${here}../readings/shots`, { recursive: true });
    browser = await pw[eng].launch();
    for (const h of [844, 667]) for (const place of [0.2, 0.5, 0.85]) for (const input of ["finger", "keys"]) for (const y of [157, 700])
        await cell(`${h} ${place * 100}% ${input} y${y}`, { place, h, y, input });
    for (const place of [0.2, 0.5, 0.85]) {
        await cell(`first chosen 844 ${place * 100}%`, { place, h: 844, y: 157, at: 4 });
        await cell(`short 844 ${place * 100}%`, { place, h: 844, y: 157, n: 5 });
        await cell(`wide 900 ${place * 100}%`, { place, h: 900, y: 500, n: 40, w: 1100, input: "mouse" });
    }
    // A swipe that starts on the list scrolls the list, and the article stays (Chromium's own touch input).
    if (eng === "chromium") for (const place of [0.2, 0.5, 0.85]) await cell(`swipe 844 ${place * 100}%`, { place, h: 844, y: 157, input: "keys" }, async (row, page, f) => {
        await f.evaluate(() => document.querySelector("#t").focus({ preventScroll: true })); await page.keyboard.press("Enter"); await wait(page, 700);
        const read = () => f.evaluate(() => { const v = document.querySelector('[data-slot="select-viewport"]'), r = v?.getBoundingClientRect(); return v ? { top: v.scrollTop, x: r.x + 40, y: r.y + 30 } : null; });
        const top = () => page.evaluate(() => [document.querySelector("iframe").getBoundingClientRect().top, scrollY]);
        const a = await read(), [off, sy] = await top(), cdp = await page.context().newCDPSession(page);
        const touch = (type, y) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x: a.x, y }] });
        const y0 = a.y + off; await touch("touchStart", y0); for (let i = 1; i <= 8; i++) { await touch("touchMove", y0 + i * 10); await wait(page, 16); } await touch("touchEnd"); await wait(page, 500);
        const b = await read(), [, sy2] = await top(); row.swipe = { list: b && Math.round(b.top - a.top), article: sy2 - sy }; row.pass &&= !!b && b.top < a.top - 30 && sy2 === sy;
    });
    // Where neither side has room for three rows: the chosen option is in sight.
    if (only === "edge" || !only) for (const input of ["finger", "keys"]) {
        await cell(`edge, trigger at 95% ${input}`, { place: 0.95, h: 844, y: 157, input });
        await cell(`edge, trigger at 85% and at the figure's top ${input}`, { place: 0.85, h: 844, y: 20, input });
        await cell(`edge, trigger at 20% in a 400 px frame ${input}`, { place: 0.2, h: 844, y: 60, fh: 400, input });
    }
    // A frame that grows, or loses its foot, under an open list: the list stays where the reader sees it.
    for (const after of [0, 60, 500]) for (const input of ["finger", "keys"]) {
        await cell(`grow 700 to 1200, 85% ${input} +${after}`, { place: 0.85, h: 844, y: 500, fh: 700, grow: { after, to: 1200 }, input });
        await cell(`grow 700 to 1200, 50% ${input} +${after}`, { place: 0.5, h: 844, y: 157, fh: 700, grow: { after, to: 1200 }, input });
        await cell(`shrink 1200 to 800, 50% ${input} +${after}`, { place: 0.5, h: 844, y: 157, grow: { after, to: 800 }, input });
    }
    // A frame of the article's own origin, where a focus can scroll the article.
    for (const place of [0.2, 0.5, 0.85]) for (const y of [157, 700]) for (const input of ["finger", "keys"]) await cell(`own ${place * 100}% ${input} y${y}`, { place, h: 844, y, input, own: true });
    for (const place of [0.5, 0.85]) for (const input of ["mouse", "keys"]) await cell(`own wide ${place * 100}% ${input}`, { place, h: 800, y: 700, n: 40, w: 1100, input, own: true });
    // Closed and opened again on its way out: the list keeps its place and is never taken away.
    await cell("reopened 844 85%", { place: 0.85, h: 844, y: 700, input: "keys" }, async (row, page, f) => {
        await f.evaluate(() => document.querySelector("#t").focus({ preventScroll: true })); await page.keyboard.press("Enter"); await wait(page, 700);
        await f.evaluate(() => (window.w.frames.length = 0)); const was = await f.evaluate(() => window.w.read());
        await page.keyboard.press("Escape"); await wait(page, 30); await page.keyboard.press("Enter"); await wait(page, 600);
        const now = await f.evaluate(() => window.w.read()), low = await f.evaluate(() => Math.min(...window.w.frames.map((x) => x.op)));
        row.reopened = { low, stays: !!now && Math.abs(now.list.t - was.list.t) <= 1, op: now?.op }; row.pass &&= low > 0 && row.reopened.stays && now.op === 1;
    });
} finally {
    await browser?.close(); for (const [, s] of servers) { s.closeAllConnections(); s.close(); }
}
const fails = rows.filter((r) => !r.pass).length;
if (!only) writeFileSync(`${here}../readings/frame-${build}-${eng}.json`, JSON.stringify({ build, eng, started, ended: new Date().toString(), cells: rows.length, fails, rows }, null, 1));
console.log(`${build} ${eng}: ${rows.length - fails} of ${rows.length} pass`);
