// crit.mjs <engine> <port> <out.json> <labels>: the critic's round 2 cells off the built page
// (/<label>/?cr=1[&dark=1]). One browser per label, a new context per scheme and motion; every
// step races a timeout, since a crashed page can leave a call waiting; each context and the
// browser are closed in finally. Cells, light and dark, motion and reduced:
//   ovl    o and f, in a card on an overlay plate: the card's computed --foreground, then each
//          held 450 ms; whether the page process lives, and the fill and thumb while held
//   trans  t (fourier-analysis's row with no hue): painted fill and thumb, hovered at rest, held
//          500 ms and 600 ms after the release; the seam between them
//   img    i (a site's thumb drawn as an image): the thumb's computed background-image and its
//          painted centre at rest
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const { PNG } = require("pngjs");

const [engineName, port, out, labelsArg] = process.argv.slice(2);
const labels = labelsArg.split(",");
const engine = engineName === "webkit" ? pw.webkit : pw.chromium;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const race = (p, ms, what) => Promise.race([p, sleep(ms).then(() => { throw new Error(`${what}: no answer in ${ms} ms`); })]);
const results = [];

function painted(buf) {
    const png = PNG.sync.read(buf);
    let r = 0, g = 0, b = 0, n = 0;
    for (let i = 0; i < png.data.length; i += 4) { r += png.data[i]; g += png.data[i + 1]; b += png.data[i + 2]; n++; }
    return [Math.round(r / n), Math.round(g / n), Math.round(b / n)];
}
const dist = (a, b) => +Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]).toFixed(1);

async function crop(page, name, which) {
    const box = await page.evaluate(({ n, which }) => {
        const root = document.querySelector(`[data-name="${n}"] .glass-slider`);
        const el = root.querySelector(which === "thumb" ? ".slider-thumb" : ".slider-range");
        const r = el.getBoundingClientRect();
        const th = root.querySelector(".slider-thumb").getBoundingClientRect();
        if (which === "thumb") return { x: r.x + r.width / 2 - 3, y: r.y + r.height / 2 - 3, width: 6, height: 6 };
        return { x: Math.max(r.x + r.height, th.x - 40), y: r.y + r.height / 2 - 3, width: 16, height: 6 };
    }, { n: name, which });
    return painted(await race(page.screenshot({ clip: box }), 15000, "shot"));
}
const scrollTo = async (page, n) => {
    await race(page.evaluate((n) => document.querySelector(`[data-name="${n}"]`).scrollIntoView({ block: "center" }), n), 10000, "scroll");
    await sleep(150);
};
const state = (page, n) => race(page.evaluate((n) => {
    const r = document.querySelector(`[data-name="${n}"] .glass-slider`);
    const th = getComputedStyle(r.querySelector(".slider-thumb"));
    return { held: r.hasAttribute("data-held"), fill: getComputedStyle(r.querySelector(".slider-range")).backgroundColor, thumb: th.backgroundColor, thumbLayer: th.backgroundImage.slice(0, 120) };
}, n), 10000, "state");

const browserFor = async () => engine.launch({ headless: true });
for (const label of labels) {
    const browser = await browserFor();
    try {
        for (const scheme of ["light", "dark"]) {
            for (const motion of ["no-preference", "reduce"]) {
                const row = { label, scheme, motion };
                const ctx = await race(browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: scheme, reducedMotion: motion }), 20000, "newContext");
                let crashed = false;
                try {
                    const page = await race(ctx.newPage(), 20000, "newPage");
                    page.on("crash", () => { crashed = true; });
                    await race(page.goto(`http://127.0.0.1:${port}/${label}/?cr=1${scheme === "dark" ? "&dark=1" : ""}`), 30000, "goto");
                    await race(page.waitForFunction(() => window.__crReady === true, null, { timeout: 30000 }), 35000, "ready");
                    // img: at rest, untouched
                    try {
                        await scrollTo(page, "i");
                        await page.mouse.move(5, 5);
                        await sleep(300);
                        const bg = await race(page.evaluate(() => getComputedStyle(document.querySelector('[data-name="i"] .slider-thumb')).backgroundImage.slice(0, 140)), 10000, "img");
                        row.img = { backgroundImage: bg, centre: await crop(page, "i", "thumb") };
                    } catch (e) { row.img = `error: ${String(e).slice(0, 120)}`; }
                    // trans
                    try {
                        await scrollTo(page, "t");
                        const tb = await race(page.locator('[data-name="t"] .slider-thumb').boundingBox(), 10000, "box");
                        await page.mouse.move(tb.x + tb.width / 2, tb.y + tb.height / 2);
                        await sleep(450);
                        const read = async () => ({ ...(await state(page, "t")), fillPaint: await crop(page, "t", "fill"), thumbPaint: await crop(page, "t", "thumb") });
                        const rest = await read();
                        await page.mouse.down();
                        await sleep(500);
                        const held = await read();
                        await page.mouse.up();
                        await sleep(600);
                        const after = await read();
                        for (const s of [rest, held, after]) s.seam = dist(s.fillPaint, s.thumbPaint);
                        row.trans = { rest, held, after, thumbStep: dist(rest.thumbPaint, held.thumbPaint), fillStep: dist(rest.fillPaint, held.fillPaint) };
                        await page.mouse.move(5, 5);
                        await sleep(300);
                    } catch (e) { row.trans = `error: ${String(e).slice(0, 120)}`; }
                    // ovl (last: it may take the page down)
                    try {
                        await scrollTo(page, "o");
                        row.cardInk = await race(page.evaluate(() => {
                            const card = document.querySelector('[data-cr="card"]');
                            const cs = getComputedStyle(card);
                            return { fg: cs.getPropertyValue("--foreground").trim(), backdrop: cs.getPropertyValue("--glass-backdrop").trim(), supportsContrast: CSS.supports("color", "contrast-color(white)") };
                        }), 10000, "cardInk");
                        for (const n of ["o", "f"]) {
                            if (crashed) { row[n] = "page already gone"; continue; }
                            try {
                                await scrollTo(page, n);
                                const tb = await race(page.locator(`[data-name="${n}"] .slider-thumb`).boundingBox(), 10000, "box");
                                await race(page.mouse.move(tb.x + tb.width / 2, tb.y + tb.height / 2), 10000, "move");
                                await sleep(250);
                                const rest = await state(page, n);
                                const restPaint = await crop(page, n, "fill");
                                await race(page.mouse.down(), 10000, "down");
                                await sleep(450);
                                const held = await state(page, n);
                                const heldPaint = await crop(page, n, "fill");
                                const heldThumb = await crop(page, n, "thumb");
                                await race(page.mouse.up(), 10000, "up");
                                await sleep(400);
                                row[n] = { rest, held, after: await state(page, n), fillStep: dist(restPaint, heldPaint), heldSeam: dist(heldPaint, heldThumb), alive: !crashed };
                            } catch (e) { row[n] = { error: String(e).slice(0, 140), crashed }; }
                        }
                    } catch (e) { row.ovl = `error: ${String(e).slice(0, 140)}`; }
                } catch (e) { row.error = String(e).slice(0, 160); }
                finally { row.crashed = crashed; await race(ctx.close(), 10000, "close").catch(() => {}); }
                results.push(row);
                console.log(JSON.stringify({ label, scheme, motion, crashed, cardInk: row.cardInk, o: row.o?.alive ?? row.o, f: row.f?.alive ?? row.f }));
                writeFileSync(out, JSON.stringify(results, null, 1));
            }
        }
    } finally { await race(browser.close(), 15000, "browser.close").catch(() => {}); }
}
writeFileSync(out, JSON.stringify(results, null, 1));
console.log(`wrote ${results.length} rows to ${out}`);
process.exit(0);
