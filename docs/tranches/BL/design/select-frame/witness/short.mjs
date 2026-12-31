// node short.mjs <build> [webkit] [--wrap] [--shots]: a short Select whose words wrap, on the page itself at 390 px. INBOUND-SHORT-LIST.md.
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
const here = fileURLToPath(new URL(".", import.meta.url)), build = process.argv[2], eng = process.argv.includes("webkit") ? "webkit" : "chromium", shots = process.argv.includes("--shots");
const pw = createRequire(`${here}../trees/${build}/package.json`)("playwright"), P = eng === "webkit" ? 5686 : 5684;
const [js, css] = ["w.js", "w.css"].map((f) => readFileSync(`${here}../trees/out/${build}/${f}`));
const server = createServer((q, r) => { const [t, b] = q.url === "/w.js" ? ["text/javascript", js] : q.url === "/w.css" ? ["text/css", css] : ["text/html", '<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="/w.css"><body style="margin:0;height:2000px"><div id="app"></div><script src="/w.js"></script>']; r.writeHead(200, { "content-type": `${t}; charset=utf-8` }); r.end(b); });
const rows = []; let browser;
async function cell({ h, place, input, n }) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: h }, hasTouch: true, isMobile: eng === "chromium", deviceScaleFactor: 2 });
    let row = { cell: `${n} options, ${h} ${place * 100}% ${input}`, pass: false };
    try {
        const page = await ctx.newPage(); page.setDefaultTimeout(8000); const errors = []; page.on("pageerror", (e) => errors.push(String(e)));
        await page.goto(`http://localhost:${P}/?words=1&n=${n}&at=0&y=${Math.round(place * h - 25)}`); await page.waitForSelector("#t"); await page.waitForTimeout(150);
        const open = async () => { if (input === "keys") { await page.evaluate(() => document.querySelector("#t").focus({ preventScroll: true })); await page.keyboard.press("Enter"); } else await page.tap("#t"); };
        await open(); await page.waitForTimeout(700);
        const read = () => page.evaluate(() => { const r = window.w.read(), v = document.querySelector('[data-slot="select-viewport"]').getBoundingClientRect(); return { side: r.side, form: r.form, list: r.list, trigger: r.trigger, focus: r.focus, rows: [...document.querySelectorAll('[role="option"]')].map((o) => { const b = o.getBoundingClientRect(); return { tall: Math.round(b.height), seen: b.top >= v.top - 1 && b.bottom <= v.bottom + 1 && b.top >= 0 && b.bottom <= innerHeight }; }) }; });
        const a = await read(), frames = await page.evaluate(() => window.w.frames.map((x) => ({ side: x.side, form: x.form, b: x.b })));
        if (shots && input === "finger" && h === 844) await page.screenshot({ path: `${here}../readings/shots/short-${n}-${place * 100}-${build}-${eng}.png` });
        // Closed and opened again on its way out, then once more from rest.
        await page.evaluate(() => (window.w.frames.length = 0)); await page.keyboard.press("Escape"); await page.waitForTimeout(40); await page.keyboard.press("Enter"); await page.waitForTimeout(600);
        const again = await page.evaluate(() => [...new Set(window.w.frames.map((x) => x.form))]);
        await page.keyboard.press("ArrowDown"); await page.waitForTimeout(120); await page.keyboard.press("Enter"); await page.waitForTimeout(500);
        const picked = await page.evaluate(() => window.w.value.value === "v1" && !document.querySelector('[data-slot="select-content"]'));
        row = { ...row, side: a.side, form: a.form || "at the trigger", list: [Math.round(a.list.t), Math.round(a.list.b)], trigger: [Math.round(a.trigger.t), Math.round(a.trigger.b)], rows: a.rows.map((r) => r.tall), seen: a.rows.filter((r) => r.seen).length, forms: [...new Set(frames.map((x) => x.form))], sides: [...new Set(frames.map((x) => x.side))], again, picked, focus: a.focus?.slice(0, 20), errors };
        row.pass = row.seen === n && row.forms.length === 1 && row.sides.length === 1 && again.length === 1 && again[0] === a.form && picked && !errors.length;
    } catch (e) { row.error = String(e).split("\n")[0]; } finally { await ctx.close(); }
    rows.push(row); console.log(`${row.pass ? "PASS" : "FAIL"} ${JSON.stringify(row)}`);
}
try {
    await new Promise((ok, no) => server.once("error", no).listen(P, ok)); mkdirSync(`${here}../readings/shots`, { recursive: true }); browser = await pw[eng].launch();
    // Where the rows on one line each would fit below, and wrapped fit above alone: the map of /school-grades.
    for (const [h, place] of [[844, 0.7], [667, 0.6]]) for (const input of ["finger", "keys"]) await cell({ h, place, input, n: 4 });
    if (!process.argv.includes("--wrap")) for (const n of [4, 7]) for (const h of [844, 667]) for (const place of [0.2, 0.5, 0.85]) for (const input of ["finger", "keys"]) await cell({ h, place, input, n });
} finally { await browser?.close(); server.closeAllConnections(); server.close(); }
writeFileSync(`${here}../readings/short-${build}-${eng}${process.argv.includes("--wrap") ? "-wrap" : ""}.json`, JSON.stringify({ at: new Date().toString(), rows }, null, 1));
console.log(`${build} ${eng}: ${rows.filter((r) => r.pass).length} of ${rows.length} pass`);
