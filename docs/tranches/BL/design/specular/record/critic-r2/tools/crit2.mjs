// crit2.mjs --base <url> --cure <url> --engine chromium|webkit --out <file.json> [--grounds ...]
// The round-2 critic's cells, on the critic's copy of the witness page (tools/app/Page.vue).
// One browser per run; one context per ground, tree and motion setting, closed in a finally.
//   press     a glass Button hovered and then held (mouse down), with reduced motion on and
//             off: the plate's face luma (witness.mjs's face mean) and the computed
//             background-color and --glass-veil-rung at rest, hovered and held.
//   step      hover minus rest for the secondary text Button, the destructive primary and
//             the dock seat, on the page's ground.
//   dragging  a bare .glass-floating holding [data-dragging]: its ::before at rest.
//   portal    the Select opened by a click: the menu's .glass-field-portal ::before with the
//             pointer off the menu and on it.
//   tab       a dock tab seat selected and deselected through Vue, pointer away: its
//             ::before per frame.
//   trigger   the dock dropdown trigger opened with Enter and closed with Escape, pointer
//             away: its ::before and aria-expanded per frame.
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

async function open(ctx, tree, m, g) {
    const page = await ctx.newPage();
    await page.goto(`${urls[tree]}/?sp=1&m=${m}&g=${g}`, { waitUntil: "load" });
    await page.waitForFunction(() => window.__spReady === true || !!window.__spError, null, { timeout: 30000 });
    const err = await page.evaluate(() => window.__spError ?? null);
    if (err) throw new Error(err);
    await page.mouse.move(2, 2);
    await sleep(900);
    return page;
}
const centre = async (page, w) => { const b = await page.locator(`[data-w="${w}"]`).first().boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2]; };

// witness.mjs's face mean: the plate face inset 2 px, the glyph or label box grown 3 px left out.
async function geometry(page, w, inset) {
    return page.evaluate(([w, inset]) => {
        const el = document.querySelector(`[data-w="${w}"]`);
        const b = el.getBoundingClientRect(); const cs = getComputedStyle(el);
        const clip = cs.backgroundClip === "content-box";
        const pl = clip ? parseFloat(cs.paddingLeft) : 0; const pt = clip ? parseFloat(cs.paddingTop) : 0;
        const pr = clip ? parseFloat(cs.paddingRight) : 0; const pb = clip ? parseFloat(cs.paddingBottom) : 0;
        const face = { x: b.x + pl + inset, y: b.y + pt + inset, w: b.width - pl - pr - 2 * inset, h: b.height - pt - pb - 2 * inset };
        const rad = cs.borderTopLeftRadius;
        const r = rad.endsWith("%") ? (parseFloat(rad) / 100) * face.w : parseFloat(rad);
        const glyph = el.querySelector("svg") ?? el.querySelector("span, .button__label") ?? null;
        let hole;
        if (glyph) { const g = glyph.getBoundingClientRect(); hole = { x: g.x - 3, y: g.y - 3, w: g.width + 6, h: g.height + 6 }; }
        else { const range = document.createRange(); range.selectNodeContents(el); const g = range.getBoundingClientRect(); hole = { x: g.x - 3, y: g.y - 3, w: g.width + 6, h: g.height + 6 }; }
        return { box: { x: b.x, y: b.y, width: b.width, height: b.height }, face, r: Math.max(0, r - inset), hole };
    }, [w, inset]);
}
function faceMean(img, geo, dpr) {
    const { face, r, hole } = geo; let sum = 0; let n = 0;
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
const css = (page, w) => page.evaluate((w) => {
    const el = document.querySelector(`[data-w="${w}"]`); const cs = getComputedStyle(el);
    return { bg: cs.backgroundColor, rung: cs.getPropertyValue("--glass-veil-rung").trim(), scale: cs.scale, transform: cs.transform };
}, w);

async function press(page, w) {
    const geo = await geometry(page, w, 2);
    const r = {};
    r.rest = { luma: faceMean(await shot(page, geo.box), geo, 2), ...(await css(page, w)) };
    const [x, y] = await centre(page, w);
    await page.mouse.move(x, y); await sleep(700);
    r.hover = { luma: faceMean(await shot(page, geo.box), geo, 2), ...(await css(page, w)) };
    await page.mouse.down(); await sleep(700);
    r.held = { luma: faceMean(await shot(page, geo.box), geo, 2), ...(await css(page, w)) };
    await page.mouse.up(); await page.mouse.move(2, 2); await sleep(700);
    r.hoverMinusRest = +(r.hover.luma - r.rest.luma).toFixed(2);
    r.heldMinusHover = +(r.held.luma - r.hover.luma).toFixed(2);
    r.heldMinusRest = +(r.held.luma - r.rest.luma).toFixed(2);
    return r;
}
async function step(page, w) {
    await page.mouse.move(2, 2); await sleep(700);
    const geo = await geometry(page, w, 2);
    const rest = faceMean(await shot(page, geo.box), geo, 2);
    const [x, y] = await centre(page, w);
    await page.mouse.move(x, y); await sleep(700);
    const hov = faceMean(await shot(page, geo.box), geo, 2);
    await page.mouse.move(2, 2); await sleep(700);
    return { rest, hover: hov, delta: +(hov - rest).toFixed(2) };
}
const before = (page, sel) => page.evaluate((sel) => {
    const el = document.querySelector(sel); if (!el) return null;
    const cs = getComputedStyle(el, "::before");
    return { content: cs.content, opacity: cs.opacity, display: cs.display, image: cs.backgroundImage.slice(0, 90) };
}, sel);
// A sampler started in the page; the action runs from Node while it records.
const sampler = (page, sel, n) => page.evaluate(([sel, n]) => new Promise((done) => {
    const rows = []; let k = 0;
    const tick = () => {
        const el = document.querySelector(sel); const cs = getComputedStyle(el, "::before");
        rows.push({ t: performance.now(), content: cs.content, opacity: +parseFloat(cs.opacity).toFixed(4), expanded: el.getAttribute("aria-expanded") });
        if (++k < n) requestAnimationFrame(tick); else done(rows);
    };
    requestAnimationFrame(tick);
}), [sel, n]);
function series(rows) {
    const ops = rows.map((r) => (r.content === "none" ? 0 : r.opacity));
    const from = ops[0]; const to = ops[ops.length - 1]; const total = Math.abs(to - from);
    let largest = 0; let frames = 0;
    for (let i = 1; i < ops.length; i++) { const d = Math.abs(ops[i] - ops[i - 1]); if (d > 1e-4) frames++; largest = Math.max(largest, d); }
    return { from, to, frames, largestShare: total ? +(largest / total).toFixed(3) : 0, max: Math.max(...ops), contents: [...new Set(rows.map((r) => r.content))], expanded: [...new Set(rows.map((r) => r.expanded))], first: ops.slice(0, 14) };
}

const report = { engine, urls, grounds: {} };
const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
try {
    report.version = browser.version();
    for (const key of grounds) {
        const [m, g] = key.split("-");
        const r = (report.grounds[key] = { base: {}, cure: {} });
        for (const tree of ["base", "cure"]) {
            const t = r[tree];
            for (const motion of ["reduce", "no-preference"]) {
                const ctx = await browser.newContext({ viewport: { width: 1100, height: 1700 }, deviceScaleFactor: 2, colorScheme: m, reducedMotion: motion });
                try {
                    const page = await open(ctx, tree, m, g);
                    t[`press-${motion}`] = {};
                    for (const w of ["primary", "icon", "btn-destructive"]) t[`press-${motion}`][w] = await press(page, w);
                    if (motion === "no-preference") {
                        t.step = {};
                        for (const w of ["seat", "btn-secondary", "btn-destructive", "primary"]) t.step[w] = await step(page, w);
                        for (const w of ["btn-secondary", "btn-destructive", "primary"]) t.step[w].offSeat = +(t.step[w].delta - t.step.seat.delta).toFixed(2);
                        t.dragging = await before(page, '[data-w="dragging"]');
                        // A glass Button holding a state, as a toggle (aria-pressed) and as an
                        // open menu's trigger (aria-expanded), pointer away, then hovered.
                        {
                            await page.mouse.move(2, 2); await sleep(500);
                            const cells = { pressed: ["btn-secondary", "aria-pressed"], expanded: ["primary", "aria-expanded"] };
                            const restL = {};
                            for (const [k, [w]] of Object.entries(cells)) { const geo = await geometry(page, w, 2); const img = await shot(page, geo.box); restL[k] = [geo, faceMean(img, geo, 2), img]; }
                            await page.evaluate((cells) => { for (const [w, a] of Object.values(cells)) document.querySelector(`[data-w="${w}"]`).setAttribute(a, "true"); }, cells);
                            await sleep(800);
                            t.buttonState = {};
                            for (const [k, [w]] of Object.entries(cells)) {
                                const [geo, l0, img0] = restL[k];
                                const atRest = await before(page, `[data-w="${w}"]`);
                                const img1 = await shot(page, geo.box);
                                const l1 = faceMean(img1, geo, 2);
                                // The whole box, the label included: the state light sits at the centre.
                                let maxUp = 0; let over4 = 0;
                                for (let i = 0; i < img0.data.length; i += 4) { const d = luma(img1.data, i) - luma(img0.data, i); if (d > maxUp) maxUp = d; if (Math.abs(d) > 4) over4++; }
                                const [x, y] = await centre(page, w);
                                await page.mouse.move(x, y); await sleep(700);
                                const hovered = await before(page, `[data-w="${w}"]`);
                                await page.mouse.move(2, 2); await sleep(700);
                                t.buttonState[k] = { atRest, hovered, faceLumaStateMinusNone: +(l1 - l0).toFixed(2), boxMaxLift: +maxUp.toFixed(1), boxPixelsOver4: over4, classes: await page.evaluate((w) => document.querySelector(`[data-w="${w}"]`).className, w) };
                            }
                            await page.evaluate((cells) => { for (const [w, a] of Object.values(cells)) document.querySelector(`[data-w="${w}"]`).removeAttribute(a); }, cells);
                            await sleep(500);
                        }
                        // tab seat: select, then deselect, pointer away
                        let p = sampler(page, '[data-w="tab-seat"]', 40);
                        await page.evaluate(() => window.__crTab(true));
                        t.tabSelect = series(await p);
                        p = sampler(page, '[data-w="tab-seat"]', 40);
                        await page.evaluate(() => window.__crTab(false));
                        t.tabDeselect = series(await p);
                        // dropdown trigger: Enter opens, Escape closes, pointer away
                        await page.locator('[data-w="dd-trigger"]').focus();
                        await sleep(300);
                        p = sampler(page, '[data-w="dd-trigger"]', 40);
                        await page.keyboard.press("Enter");
                        t.triggerOpen = series(await p);
                        await sleep(400);
                        p = sampler(page, '[data-w="dd-trigger"]', 40);
                        await page.keyboard.press("Escape");
                        t.triggerClose = series(await p);
                        await sleep(400);
                        // Select menu: the field portal's ::before, pointer off the menu and on it
                        await page.locator('[data-w="select"]').click();
                        await sleep(700);
                        await page.mouse.move(2, 2); await sleep(700);
                        t.portalAway = await before(page, ".glass-field-portal");
                        const box = await page.locator(".glass-field-portal").first().boundingBox();
                        await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2); await sleep(700);
                        t.portalOn = await before(page, ".glass-field-portal");
                        await page.keyboard.press("Escape"); await sleep(300);
                    }
                    await page.close();
                } finally {
                    await ctx.close();
                }
            }
        }
        console.log(key, "done");
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(report, null, 1));
console.log("wrote", out);
