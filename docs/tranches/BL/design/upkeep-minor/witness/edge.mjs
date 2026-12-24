// Forced colours: each selected part carries a 2 px Highlight edge inside its own box, at the
// size it has without forced colours, and focus draws the edge and a ring. Chromium only
// (Playwright's WebKit does not emulate forced colours).
import { require, run, sleep } from "./lib.mjs"; const { PNG } = require("pngjs");
const S = '[aria-checked="true"],[aria-selected="true"],[aria-pressed="true"],[aria-current]:not([aria-current="false"])', U = '[aria-checked="false"],[aria-selected="false"],[aria-pressed="false"]';
const p = (n) => [n, `[data-p="${n}:on"]`, `[data-p="${n}:off"]`], q = (n, r) => [n, `${r} :is(${S})`, `${r} :is(${U})`];
const PARTS = { "": [p("toggle"), q("tabs-pill", '[data-tabs="pill"]'), q("tabs-tablist", '[data-tabs="tablist"]'), q("tabs-underline", '[data-tabs="underline"]'), p("chip"), p("card"), p("button"), p("quiet"), ["row", "[data-table] tbody tr:nth-child(1)", "[data-table] tbody tr:nth-child(2)"], ["preset", `[data-conf] :is(${S})`, `[data-conf] :is(${U})`]],
    select: [p("select")], menu: [p("menucheck"), p("menuradio")] };
const SEATS = [p("checkbox"), p("switch"), p("radio")];
const box = (page, s) => page.locator(s).first().evaluate((e) => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); return { x: r.x, y: r.y, w: Math.round(r.width * 10) / 10, h: Math.round(r.height * 10) / 10, o: `${c.outlineStyle} ${c.outlineWidth} ${c.outlineOffset}` }; });
const HL = (page) => page.evaluate(() => { const e = document.body.appendChild(document.createElement("i")); e.style.cssText = "forced-color-adjust:none;color:Highlight"; const v = getComputedStyle(e).color.match(/[\d.]+/g).map(Number); e.remove(); return v; });
/** Chromium's Highlight is not opaque, so a pixel counts over any ground, if it leaves the page's.
    Highlight pixels in from the left edge at mid height, from 1 px outside. */
async function edge(page, b, hl) { const img = PNG.sync.read(await page.screenshot({ clip: { x: Math.floor(b.x) - 2, y: Math.round(b.y + b.h / 2), width: 14, height: 1 } })); const al = hl[3] ?? 1; let s = ""; for (let i = 0; i < 14; i++) s += [0, 1, 2].every((k) => { const v = img.data[i * 4 + k], low = hl[k] * al; return v > low - 20 && v < low + 255 * (1 - al) + 20; }) && [0, 1, 2].some((k) => Math.abs(img.data[i * 4 + k] - img.data[k]) > 60) ? "#" : "."; return s; }
const cells = [];
for (const t of ["light", "dark"]) for (const w of [390, 1440]) {
    for (const [open, parts] of Object.entries(PARTS)) for (const [name, on, off] of parts)
        cells.push([`${name}/${t}/${w}`, { s: "selected", q: open && `&open=${open}`, t, w }, async (page) => {
            await page.locator(on).first().scrollIntoViewIfNeeded(); await sleep(120); const rest = await box(page, on);
            await page.emulateMedia({ forcedColors: "active" }); await sleep(350); const hl = await HL(page), a = await box(page, on);
            const lit = await edge(page, a, hl); let far = null, foc = null;
            if (await page.locator(off).count()) { await page.locator(off).first().scrollIntoViewIfNeeded(); far = (await box(page, off)).o; }
            if (await page.locator(on).first().evaluate((e) => e.matches("button,a[href],[tabindex='0']"))) { await page.locator(on).first().focus(); await page.keyboard.press("Shift"); await page.locator(on).first().evaluate((e) => e.focus({ focusVisible: true })); await sleep(80); foc = (await box(page, on)).o; }
            return [a.w === rest.w && a.h === rest.h && (a.o === "solid 2px -2px" || (name === "select" && a.o === "double 6px -6px")) && /^\.{1,3}#{2}/.test(lit) && far !== "solid 2px -2px" && (foc === null || /double 6px/.test(foc)), { size: `${rest.w}x${rest.h} -> ${a.w}x${a.h}`, edge: a.o, lit, off: far, focus: foc }];
        }]);
    for (const [name, on] of SEATS) cells.push([`${name}/${t}/${w}`, { s: "selected", t, w }, async (page) => {
        const rest = await box(page, on); await page.emulateMedia({ forcedColors: "active" }); await sleep(350); const a = await box(page, on), hl = await HL(page);
        const face = await page.locator(on).first().evaluate((e) => { const f = e.querySelector(".control-bit__face") ?? e.firstElementChild; const c = getComputedStyle(f); return `${c.backgroundColor} ${getComputedStyle(e).borderTopWidth}`; });
        return [a.w === rest.w && a.h === rest.h && a.o.startsWith("none") && / 0px$/.test(face) && face.match(/[\d.]+/g).slice(0, 3).join() === hl.slice(0, 3).join(), { size: `${rest.w}x${rest.h} -> ${a.w}x${a.h}`, seat: a.o, face }];
    }]);
}
await run("edge", cells);
