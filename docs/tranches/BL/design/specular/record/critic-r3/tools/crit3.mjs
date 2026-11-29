// crit3.mjs --base <url> --cure <url> --engine chromium|webkit --out <file.json> [--grounds ...]
// The round-3 critic's cells, on the build seat's round-3 page (?sp=3), as built into each
// tree's dist-demo. One browser per run; a new context per ground, tree and setting, closed
// in a finally.
//   inject    copies of the page's own Button markup given states the page does not hold
//             (a quiet Button pressed; a secondary Button current, data-state on, data-state
//             open, disabled and pressed, loading and pressed, armed by name and pressed), a
//             glass chip pressed and a bare .glass-card selected: each ::before at rest.
//   heldHover the three held Buttons (window.__spBtn): face mean (the label or glyph box left
//             out) and whole face, at rest and hovered; on every frame of hover in and out,
//             the ::before opacity and the host's background colour (sRGB by a canvas).
//   fade      the state turned on and off through Vue with the pointer away: each held
//             Button's ::before on every frame after the change, no read before it.
//   menu      the menu trigger opened with Enter and closed with Escape: the same.
//   heldRest  the held Buttons at rest, base against cure, pixel by pixel (> 2 levels).
//   press     under reduced motion: primary, destructive, icon and secondary Buttons hovered
//             0.7 s, then held 0.7 s: face mean held minus hovered, and the rung.
//   touch     a touch context: the held secondary Button tapped, 0.9 s later its ::before.
//   lists     the computed transition list of each control-surface and capsule-hover host.
import { chromium, webkit } from "playwright";
import { PNG } from "pngjs";
import { writeFileSync } from "node:fs";

const args = process.argv.slice(2);
const flag = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const urls = { base: flag("--base"), cure: flag("--cure") };
const engine = flag("--engine", "chromium");
const out = flag("--out");
const grounds = flag("--grounds", "dark-busy,dark-plain,light-busy,light-plain").split(",");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const luma = (d, i) => 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2];
const HOLD = ["btn-toggle", "btn-toggle-icon", "btn-toggle-primary"];
const PRESS = ["primary", "btn-destructive", "icon", "btn-secondary"];
const sel = (w) => `[data-w="${w}"]`;

async function open(ctx, tree, m, g) {
    const page = await ctx.newPage();
    await page.goto(`${urls[tree]}/?sp=3&m=${m}&g=${g}`, { waitUntil: "load" });
    await page.waitForFunction(() => window.__spReady === true || !!window.__spError, null, { timeout: 30000 });
    const err = await page.evaluate(() => window.__spError ?? null);
    if (err) throw new Error(err);
    await page.mouse.move(2, 2).catch(() => {});
    await sleep(900);
    return page;
}

const INJECT = `(() => {
    const row = document.createElement("section"); row.className = "sp-row"; row.dataset.w = "x-row";
    const clone = (w, name, edit) => { const el = document.querySelector('[data-w="' + w + '"]').cloneNode(true); el.dataset.w = name; edit(el); row.appendChild(el); };
    clone("quiet", "x-quiet-pressed", (el) => el.setAttribute("aria-pressed", "true"));
    clone("btn-secondary", "x-sec-plain", () => {});
    clone("btn-secondary", "x-sec-current", (el) => el.setAttribute("aria-current", "page"));
    clone("btn-secondary", "x-sec-dataon", (el) => el.setAttribute("data-state", "on"));
    clone("btn-secondary", "x-sec-open", (el) => el.setAttribute("data-state", "open"));
    clone("btn-secondary", "x-sec-disabled-pressed", (el) => { el.setAttribute("aria-pressed", "true"); el.setAttribute("disabled", ""); });
    clone("btn-secondary", "x-sec-loading-pressed", (el) => { el.setAttribute("aria-pressed", "true"); el.setAttribute("data-loading", ""); });
    clone("btn-secondary", "x-sec-armed-pressed", (el) => { el.setAttribute("aria-pressed", "true"); el.classList.add("glass-specular-track"); });
    const chip = document.createElement("button");
    chip.className = "glass-chip glass-capsule accent-tone inline-flex items-center justify-center glass-chip--interactive glass-capsule-hover focus-ring";
    chip.setAttribute("aria-pressed", "true"); chip.dataset.w = "x-chip-pressed"; chip.textContent = "Chip"; row.appendChild(chip);
    const card = document.createElement("div"); card.className = "glass-card"; card.style.cssText = "width:120px;height:60px";
    card.setAttribute("aria-selected", "true"); card.dataset.w = "x-card-bare-selected"; row.appendChild(card);
    document.querySelector(".sp-page").appendChild(row);
})()`;
const INJECTED = ["x-quiet-pressed", "x-sec-plain", "x-sec-current", "x-sec-dataon", "x-sec-open", "x-sec-disabled-pressed", "x-sec-loading-pressed", "x-sec-armed-pressed", "x-chip-pressed", "x-card-bare-selected"];

const before = (page, w) => page.evaluate((s) => {
    const el = document.querySelector(s); if (!el) return null;
    const cs = getComputedStyle(el, "::before"); const hs = getComputedStyle(el);
    return { content: cs.content, opacity: +parseFloat(cs.opacity).toFixed(4), position: hs.position, tProp: cs.transitionProperty, tDur: cs.transitionDuration };
}, sel(w));

async function geometry(page, w, inset) {
    return page.evaluate(([s, inset]) => {
        const el = document.querySelector(s);
        const b = el.getBoundingClientRect(); const cs = getComputedStyle(el);
        const face = { x: b.x + inset, y: b.y + inset, w: b.width - 2 * inset, h: b.height - 2 * inset };
        const rad = cs.borderTopLeftRadius;
        const r = rad.endsWith("%") ? (parseFloat(rad) / 100) * face.w : parseFloat(rad);
        const glyph = el.querySelector("svg") ?? null;
        let hole;
        if (glyph) { const g = glyph.getBoundingClientRect(); hole = { x: g.x - 3, y: g.y - 3, w: g.width + 6, h: g.height + 6 }; }
        else { const range = document.createRange(); range.selectNodeContents(el); const g = range.getBoundingClientRect(); hole = { x: g.x - 3, y: g.y - 3, w: g.width + 6, h: g.height + 6 }; }
        return { box: { x: b.x, y: b.y, width: b.width, height: b.height }, face, r: Math.max(0, r - inset), hole };
    }, [sel(w), inset]);
}
function faceMean(img, geo, dpr, keepHole = false) {
    const { face, r } = geo; const hole = keepHole ? null : geo.hole; let sum = 0; let n = 0;
    for (let y = 0; y < img.height; y++) for (let x = 0; x < img.width; x++) {
        const cx = x / dpr + geo.box.x; const cy = y / dpr + geo.box.y;
        if (cx < face.x || cx > face.x + face.w || cy < face.y || cy > face.y + face.h) continue;
        const rx = Math.min(r, face.w / 2); const ry = Math.min(r, face.h / 2);
        const qx = Math.max(face.x + rx - cx, cx - (face.x + face.w - rx), 0);
        const qy = Math.max(face.y + ry - cy, cy - (face.y + face.h - ry), 0);
        if ((qx / rx) ** 2 + (qy / ry) ** 2 > 1) continue;
        if (hole && cx > hole.x && cx < hole.x + hole.w && cy > hole.y && cy < hole.y + hole.h) continue;
        sum += luma(img.data, (y * img.width + x) * 4); n += 1;
    }
    return +(sum / n).toFixed(2);
}
const shot = async (page, box) => PNG.sync.read(await page.screenshot({ clip: box, animations: "allow" }));

// A per-frame sampler of hosts' ::before opacity and background colour (sRGB by a canvas,
// premultiplied). Started inside a frame; `act` runs after it starts, from Node or the page.
async function sampled(page, ws, act, n = 40) {
    await page.evaluate(([ws, n]) => {
        const cv = document.createElement("canvas"); cv.width = cv.height = 1; const cx = cv.getContext("2d", { willReadFrequently: true });
        const rgb = (c) => { cx.clearRect(0, 0, 1, 1); cx.fillStyle = "#000"; cx.fillStyle = c; cx.fillRect(0, 0, 1, 1); return [...cx.getImageData(0, 0, 1, 1).data]; };
        window.__crRows = []; window.__crDone = false; let k = 0;
        const tick = () => {
            const row = { t: performance.now() };
            for (const w of ws) {
                const el = document.querySelector(`[data-w="${w}"]`);
                const b = getComputedStyle(el, "::before"); const h = getComputedStyle(el);
                row[w] = { op: b.content === "none" ? 0 : parseFloat(b.opacity), bg: rgb(h.backgroundColor), expanded: el.getAttribute("aria-expanded") };
            }
            window.__crRows.push(row);
            if (++k < n) requestAnimationFrame(tick); else window.__crDone = true;
        };
        requestAnimationFrame(tick);
    }, [ws, n]);
    await act();
    await page.waitForFunction(() => window.__crDone === true, null, { timeout: 15000 });
    return page.evaluate(() => window.__crRows);
}
function series(rows, val) {
    const v = rows.map(val); const ts = rows.map((r) => r.t);
    const dist = (a, b) => Array.isArray(a) ? Math.hypot(...a.map((x, i) => x - b[i])) : Math.abs(a - b);
    const total = dist(v[v.length - 1], v[0]);
    let frames = 0; let largest = 0; let t0 = null; let t1 = null;
    for (let i = 1; i < v.length; i++) { const d = dist(v[i], v[i - 1]); if (d > 1e-3) { frames++; if (t0 === null) t0 = ts[i - 1]; t1 = ts[i]; } largest = Math.max(largest, d); }
    const at = (t) => {
        if (t <= ts[0]) return v[0];
        for (let i = 1; i < ts.length; i++) if (t <= ts[i]) { const f = (t - ts[i - 1]) / (ts[i] - ts[i - 1] || 1); return Array.isArray(v[i]) ? v[i].map((x, j) => v[i - 1][j] + f * (x - v[i - 1][j])) : v[i - 1] + f * (v[i] - v[i - 1]); }
        return v[v.length - 1];
    };
    let largest60 = 0; let frames60 = 0;
    if (t0 !== null) for (let t = t0; t < t1 + 16.7; t += 16.667) { const d = dist(at(t + 16.667), at(t)); largest60 = Math.max(largest60, d); if (total && d > 0.01 * total) frames60++; }
    const max = Math.max(...v.map((x) => (Array.isArray(x) ? 0 : x)));
    return { from: Array.isArray(v[0]) ? null : v[0], to: Array.isArray(v[0]) ? null : v[v.length - 1], total: +total.toFixed(4), frames, frames60, ms: t0 === null ? 0 : +(t1 - t0).toFixed(1), largestShare: total ? +(largest / total).toFixed(3) : 0, largestShare60: total ? +(largest60 / total).toFixed(3) : 0, max };
}
const pm = (c) => [c[0] * c[3] / 255, c[1] * c[3] / 255, c[2] * c[3] / 255, c[3]];

async function heldHover(page) {
    const r = {};
    for (const on of [false, true]) {
        await page.evaluate((on) => window.__spBtn(on), on); await page.mouse.move(2, 2); await sleep(900);
        for (const w of HOLD) {
            const geo = await geometry(page, w, 2);
            const restImg = await shot(page, geo.box);
            const b = geo.box; const cx = b.x + b.width / 2; const cy = b.y + b.height / 2;
            const inRows = await sampled(page, [w], () => page.mouse.move(cx, cy), 36);
            await sleep(500);
            const hovImg = await shot(page, geo.box);
            const outRows = await sampled(page, [w], () => page.mouse.move(2, 2), 36);
            await sleep(500);
            const rest = faceMean(restImg, geo, 2); const hovered = faceMean(hovImg, geo, 2);
            const restWhole = faceMean(restImg, geo, 2, true); const hoveredWhole = faceMean(hovImg, geo, 2, true);
            r[`${w}:${on ? "held" : "idle"}`] = {
                rest, hovered, step: +(hovered - rest).toFixed(2), restWhole, hoveredWhole, stepWhole: +(hoveredWhole - restWhole).toFixed(2),
                lightIn: series(inRows, (x) => x[w].op), lightOut: series(outRows, (x) => x[w].op),
                bgIn: series(inRows, (x) => pm(x[w].bg)), bgOut: series(outRows, (x) => pm(x[w].bg)),
                lightRest: inRows[0][w].op, lightHovered: inRows[inRows.length - 1][w].op,
            };
        }
    }
    await page.evaluate(() => window.__spBtn(false)); await sleep(500);
    return r;
}

async function fade(page, restShots) {
    await page.mouse.move(2, 2); await sleep(400);
    const r = {};
    const onRows = await sampled(page, HOLD, () => page.evaluate(() => window.__spBtn(true)));
    r.on = Object.fromEntries(HOLD.map((w) => [w, series(onRows, (x) => x[w].op)]));
    await sleep(700);
    r.atRest = {};
    for (const w of HOLD) { r.atRest[w] = await before(page, w); const geo = await geometry(page, w, 2); restShots[w] = await shot(page, geo.box); }
    const offRows = await sampled(page, HOLD, () => page.evaluate(() => window.__spBtn(false)));
    r.off = Object.fromEntries(HOLD.map((w) => [w, series(offRows, (x) => x[w].op)]));
    await sleep(500);
    // The menu: Enter opens it (reka writes aria-expanded), Escape closes it.
    await page.locator(sel("btn-menu")).focus(); await sleep(300);
    const openRows = await sampled(page, ["btn-menu"], () => page.keyboard.press("Enter"));
    r.menuOpen = { ...series(openRows, (x) => x["btn-menu"].op), expanded: [...new Set(openRows.map((x) => x["btn-menu"].expanded))] };
    await sleep(700);
    r.menuSettled = await before(page, "btn-menu");
    const closeRows = await sampled(page, ["btn-menu"], () => page.keyboard.press("Escape"));
    r.menuClose = { ...series(closeRows, (x) => x["btn-menu"].op), expanded: [...new Set(closeRows.map((x) => x["btn-menu"].expanded))] };
    await sleep(700);
    r.menuClosed = await before(page, "btn-menu");
    // Held, then pressed with the pointer on it, then released away.
    await page.evaluate(() => window.__spBtn(true)); await page.mouse.move(2, 2); await sleep(800);
    r.pressed = {};
    for (const w of HOLD) {
        const geo = await geometry(page, w, 2); const b = geo.box;
        await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await sleep(400);
        await page.mouse.down(); await sleep(500);
        r.pressed[w] = await before(page, w);
        await page.mouse.move(2, 2); await page.mouse.up(); await sleep(700);
        r.pressed[`${w}:after`] = await before(page, w);
    }
    await page.evaluate(() => window.__spBtn(false)); await sleep(500);
    return r;
}

async function press(browser, tree, m, g) {
    const ctx = await browser.newContext({ viewport: { width: 1100, height: 1500 }, deviceScaleFactor: 2, colorScheme: m === "dark" ? "dark" : "light", reducedMotion: "reduce" });
    try {
        const page = await open(ctx, tree, m, g);
        const r = {};
        for (const w of PRESS) {
            const geo = await geometry(page, w, 2); const b = geo.box;
            await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await sleep(700);
            const hovered = faceMean(await shot(page, geo.box), geo, 2);
            const rungH = await page.evaluate((s) => getComputedStyle(document.querySelector(s)).getPropertyValue("--glass-veil-rung").trim(), sel(w));
            await page.mouse.down(); await sleep(700);
            const held = faceMean(await shot(page, geo.box), geo, 2);
            const rungP = await page.evaluate((s) => getComputedStyle(document.querySelector(s)).getPropertyValue("--glass-veil-rung").trim(), sel(w));
            await page.mouse.move(2, 2); await page.mouse.up(); await sleep(600);
            r[w] = { hovered, held, heldMinusHovered: +(held - hovered).toFixed(2), rungHovered: rungH, rungHeld: rungP };
        }
        return r;
    } finally { await ctx.close(); }
}

async function touch(browser, tree, m, g) {
    const ctx = await browser.newContext({ viewport: { width: 1100, height: 1500 }, deviceScaleFactor: 2, colorScheme: m === "dark" ? "dark" : "light", hasTouch: true, isMobile: engine === "chromium" });
    try {
        const page = await open(ctx, tree, m, g);
        await page.evaluate(() => window.__spBtn(true)); await sleep(800);
        const b = await page.locator(sel("btn-toggle")).boundingBox();
        await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2); await sleep(900);
        const after = await before(page, "btn-toggle");
        const hover = await page.evaluate((s) => document.querySelector(s).matches(":hover"), sel("btn-toggle"));
        const canHover = await page.evaluate(() => matchMedia("(hover: hover)").matches);
        const pressed = await page.evaluate((s) => document.querySelector(s).getAttribute("aria-pressed"), sel("btn-toggle"));
        return { after, hover, canHover, pressed };
    } finally { await ctx.close(); }
}

async function lists(page) {
    return page.evaluate(() => Object.fromEntries(["select", "tile", "tile-on", "btn-secondary", "seat", "x-chip-pressed"].map((w) => {
        const el = document.querySelector(`[data-w="${w}"]`); if (!el) return [w, null];
        const cs = getComputedStyle(el);
        return [w, { prop: cs.transitionProperty, dur: cs.transitionDuration }];
    })));
}

const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
const result = { engine, version: browser.version(), grounds: {} };
try {
    for (const gr of grounds) {
        const [m, g] = gr.split("-");
        result.grounds[gr] = {};
        const restShots = { base: {}, cure: {} };
        for (const tree of ["base", "cure"]) {
            const ctx = await browser.newContext({ viewport: { width: 1100, height: 1500 }, deviceScaleFactor: 2, colorScheme: m === "dark" ? "dark" : "light" });
            const cell = {};
            try {
                const page = await open(ctx, tree, m, g);
                cell.fade = await fade(page, restShots[tree]);
                await page.evaluate(INJECT); await sleep(700);
                cell.inject = {}; for (const w of INJECTED) cell.inject[w] = await before(page, w);
                cell.lists = await lists(page);
                cell.heldHover = await heldHover(page);
            } catch (e) { cell.error = String(e); console.log(engine, gr, tree, "error", String(e)); }
            finally { await ctx.close(); }
            try { cell.press = await press(browser, tree, m, g); } catch (e) { cell.pressError = String(e); }
            try { cell.touch = await touch(browser, tree, m, g); } catch (e) { cell.touchError = String(e); }
            result.grounds[gr][tree] = cell;
            console.log(engine, gr, tree, "done");
        }
        result.grounds[gr].heldRestDiff = {};
        for (const w of HOLD) {
            const a = restShots.base[w]; const c = restShots.cure[w]; let n = 0;
            if (a && c && a.data.length === c.data.length) { for (let i = 0; i < a.data.length; i += 4) if (Math.max(Math.abs(a.data[i] - c.data[i]), Math.abs(a.data[i + 1] - c.data[i + 1]), Math.abs(a.data[i + 2] - c.data[i + 2])) > 2) n++; }
            else n = -1;
            result.grounds[gr].heldRestDiff[w] = n;
        }
    }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(result, null, 1));
}
