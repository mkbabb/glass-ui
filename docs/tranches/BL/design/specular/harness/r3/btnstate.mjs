// btnstate.mjs --base <url> --cure <url> --engine chromium|webkit --out <file.json> [--grounds ...]
// Round 3's cells, on round 3's page (?sp=3, r3/app/Page3.vue). One browser per run; a new
// context per ground, tree and motion setting, closed in a finally.
//   hold      three glass Buttons that hold aria-pressed through Vue (window.__spBtn): a
//             secondary text Button, a secondary icon Button and a primary. With the
//             pointer away: their ::before on every frame after the state turns on (no
//             read of the pseudo before the change), at rest once settled, the largest
//             luma lift over the same Button without the state, hovered, pressed, after,
//             and on every frame after the state turns off.
//   menu      a secondary Button as a DropdownMenu trigger: Enter opens it (reka writes
//             aria-expanded), Escape closes it, pointer away; its ::before per frame and
//             once settled open.
//   touch     a touch context (hasTouch, isMobile): the pressed secondary Button tapped,
//             0.9 s later its ::before opacity, `:hover`, and `(hover: hover)`.
//   press     under reduced motion and without it: a glass Button hovered and then held
//             (mouse down), the plate's face luma (witness.mjs's face mean) and its
//             computed background-color and --glass-veil-rung at rest, hovered and held.
//   dragging  a bare .glass-floating holding [data-dragging]: its ::before at rest.
//   heldRestDiff  the three held Buttons at rest, base against cure, pixel by pixel.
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
const sel = (w) => `[data-w="${w}"]`;
const centre = async (page, w) => { const b = await page.locator(sel(w)).first().boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2]; };
const before = (page, w) => page.evaluate((s) => {
    const el = document.querySelector(s); if (!el) return null;
    const cs = getComputedStyle(el, "::before");
    return { content: cs.content, opacity: +parseFloat(cs.opacity).toFixed(4), display: cs.display, image: cs.backgroundImage.slice(0, 60), pressed: el.getAttribute("aria-pressed"), expanded: el.getAttribute("aria-expanded") };
}, sel(w));

// The face mean of witness.mjs: the plate face inset 2 px, the glyph or label box grown 3 px left out.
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
const css = (page, w) => page.evaluate((s) => {
    const cs = getComputedStyle(document.querySelector(s));
    return { bg: cs.backgroundColor, rung: cs.getPropertyValue("--glass-veil-rung").trim() };
}, sel(w));

// Run `action` inside a frame, then read the pseudo of each host on each of the next n
// frames. No read of the pseudo happens before the action.
const sampleAfter = (page, action, ws, n = 40) => page.evaluate(([action, ws, n]) => new Promise((done) => {
    requestAnimationFrame(() => {
        new Function(action)();
        const rows = []; let k = 0;
        const tick = () => {
            const row = { t: performance.now() };
            for (const w of ws) {
                const el = document.querySelector(`[data-w="${w}"]`);
                const cs = getComputedStyle(el, "::before");
                row[w] = { content: cs.content, opacity: cs.opacity, expanded: el.getAttribute("aria-expanded") };
            }
            rows.push(row);
            if (++k < n) requestAnimationFrame(tick); else done(rows);
        };
        requestAnimationFrame(tick);
    });
}), [action, ws, n]);

// A series: the change, the frames that moved, the largest share one sampled frame
// carries, the same on a 60 Hz clock, the 60 Hz frames that carry over 1% of it, and the
// highest value read.
function summarise(rows, key) {
    const ops = rows.map((r) => (r[key].content === "none" ? 0 : parseFloat(r[key].opacity)));
    const ts = rows.map((r) => r.t);
    const first = ops[0]; const last = ops[ops.length - 1]; const total = Math.abs(last - first);
    let largest = 0; let frames = 0; let t0 = null; let t1 = null;
    for (let i = 1; i < ops.length; i++) {
        const d = Math.abs(ops[i] - ops[i - 1]);
        if (d > 1e-4) { frames++; if (t0 === null) t0 = ts[i - 1]; t1 = ts[i]; }
        largest = Math.max(largest, d);
    }
    const at = (t) => {
        if (t <= ts[0]) return ops[0];
        for (let i = 1; i < ts.length; i++) if (t <= ts[i]) { const f = (t - ts[i - 1]) / (ts[i] - ts[i - 1] || 1); return ops[i - 1] + f * (ops[i] - ops[i - 1]); }
        return ops[ops.length - 1];
    };
    let largest60 = 0; let frames60 = 0;
    if (t0 !== null) for (let t = t0; t < t1 + 16.7; t += 16.667) {
        const d = Math.abs(at(t + 16.667) - at(t));
        largest60 = Math.max(largest60, d);
        if (total && d > 0.01 * total) frames60++;
    }
    return {
        from: first, to: last, frames, frames60, ms: t0 === null ? 0 : +(t1 - t0).toFixed(1),
        largestShare: total ? +(largest / total).toFixed(3) : 0,
        largestShare60: total ? +(largest60 / total).toFixed(3) : 0,
        max: Math.max(...ops), contents: [...new Set(rows.map((r) => r[key].content))],
        expanded: [...new Set(rows.map((r) => r[key].expanded))],
        opacities: ops.slice(0, 16).map((o) => +o.toFixed(4)),
    };
}

const heldShots = {};
async function hold(page, tag) {
    const r = { off: {}, on: {} };
    await page.mouse.move(2, 2); await sleep(400);
    const imgs = {};
    for (const w of HOLD) { const geo = await geometry(page, w, 2); imgs[w] = [geo, await shot(page, geo.box)]; r.off[w] = await before(page, w); }
    const rowsIn = await sampleAfter(page, "window.__spBtn(true)", HOLD);
    r.fadeIn = Object.fromEntries(HOLD.map((w) => [w, summarise(rowsIn, w)]));
    await sleep(700);
    for (const w of HOLD) {
        const [geo, img0] = imgs[w];
        const img1 = await shot(page, geo.box);
        heldShots[`${tag}:${w}`] = img1;
        let maxUp = 0; let over4 = 0;
        for (let i = 0; i < img0.data.length; i += 4) { const d = luma(img1.data, i) - luma(img0.data, i); if (d > maxUp) maxUp = d; if (Math.abs(d) > 4) over4++; }
        const atRest = await before(page, w);
        const [x, y] = await centre(page, w);
        await page.mouse.move(x, y); await sleep(700);
        const hovered = await before(page, w);
        await page.mouse.down(); await sleep(500);
        const pressed = await before(page, w);
        // Release off the Button, so the toggle's state is not changed by a click.
        await page.mouse.move(2, 2); await page.mouse.up(); await sleep(700);
        const after = await before(page, w);
        r.on[w] = { atRest, hovered, pressed, after, boxMaxLift: +maxUp.toFixed(1), boxPixelsOver4: over4 };
    }
    const rowsOut = await sampleAfter(page, "window.__spBtn(false)", HOLD);
    r.fadeOut = Object.fromEntries(HOLD.map((w) => [w, summarise(rowsOut, w)]));
    await sleep(500);
    return r;
}

async function menu(page) {
    await page.mouse.move(2, 2);
    await page.locator(sel("btn-menu")).focus(); await sleep(300);
    const r = {};
    const rowsOpen = await sampleAfter(page, "document.querySelector('[data-w=\"btn-menu\"]').dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))", ["btn-menu"]);
    // A synthetic key may not open reka's menu; fall back to Playwright's key press.
    if (!rowsOpen.some((row) => row["btn-menu"].expanded === "true")) {
        const p = page.evaluate(() => new Promise((done) => {
            const rows = []; let k = 0;
            const tick = () => {
                const el = document.querySelector('[data-w="btn-menu"]'); const cs = getComputedStyle(el, "::before");
                rows.push({ t: performance.now(), "btn-menu": { content: cs.content, opacity: cs.opacity, expanded: el.getAttribute("aria-expanded") } });
                if (++k < 40) requestAnimationFrame(tick); else done(rows);
            };
            requestAnimationFrame(tick);
        }));
        await page.keyboard.press("Enter");
        r.open = summarise(await p, "btn-menu"); r.openBy = "keyboard";
    } else { r.open = summarise(rowsOpen, "btn-menu"); r.openBy = "keydown event"; }
    await sleep(700);
    r.openSettled = await before(page, "btn-menu");
    const p2 = page.evaluate(() => new Promise((done) => {
        const rows = []; let k = 0;
        const tick = () => {
            const el = document.querySelector('[data-w="btn-menu"]'); const cs = getComputedStyle(el, "::before");
            rows.push({ t: performance.now(), "btn-menu": { content: cs.content, opacity: cs.opacity, expanded: el.getAttribute("aria-expanded") } });
            if (++k < 40) requestAnimationFrame(tick); else done(rows);
        };
        requestAnimationFrame(tick);
    }));
    await page.keyboard.press("Escape");
    r.close = summarise(await p2, "btn-menu");
    await sleep(500);
    r.closedSettled = await before(page, "btn-menu");
    return r;
}

async function press(page, w) {
    const geo = await geometry(page, w, 2);
    const r = {};
    await page.mouse.move(2, 2); await sleep(500);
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

const report = { engine, urls, grounds: {} };
const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
try {
    report.version = browser.version();
    for (const key of grounds) {
        const [m, g] = key.split("-");
        const r = (report.grounds[key] = { base: {}, cure: {} });
        for (const tree of ["base", "cure"]) {
            const t = r[tree];
            for (const motion of ["no-preference", "reduce"]) {
                const ctx = await browser.newContext({ viewport: { width: 1100, height: 1900 }, deviceScaleFactor: 2, colorScheme: m, reducedMotion: motion });
                try {
                    const page = await open(ctx, tree, m, g);
                    t[`press-${motion}`] = {};
                    for (const w of PRESS) t[`press-${motion}`][w] = await press(page, w);
                    if (motion === "no-preference") {
                        t.hold = await hold(page, tree);
                        t.menu = await menu(page);
                        t.dragging = await before(page, "dragging");
                        t.position = await page.evaluate((ws) => Object.fromEntries(ws.map((w) => [w, getComputedStyle(document.querySelector(`[data-w="${w}"]`)).position])), [...HOLD, "btn-menu", "quiet"]);
                    }
                    await page.close();
                } finally {
                    await ctx.close();
                }
            }
            // touch: the pressed secondary Button tapped
            const tctx = await browser.newContext({ viewport: { width: 1100, height: 1900 }, deviceScaleFactor: 2, colorScheme: m, hasTouch: true, isMobile: engine !== "webkit" ? true : undefined });
            try {
                const page = await open(tctx, tree, m, g);
                await page.evaluate(() => window.__spBtn(true)); await sleep(700);
                const restOn = await before(page, "btn-toggle");
                const [x, y] = await centre(page, "btn-toggle");
                await page.touchscreen.tap(x, y); await sleep(900);
                t.touch = {
                    restOn, afterTap: await before(page, "btn-toggle"),
                    hoverMatches: await page.evaluate(() => document.querySelector('[data-w="btn-toggle"]').matches(":hover")),
                    hoverMedia: await page.evaluate(() => matchMedia("(hover: hover)").matches),
                };
                await page.close();
            } finally {
                await tctx.close();
            }
        }
        // The held Buttons at rest, base against cure: pixels with any channel over 2 levels.
        r.heldRestDiff = {};
        for (const w of HOLD) {
            const a = heldShots[`base:${w}`]; const b = heldShots[`cure:${w}`];
            if (!a || !b || a.data.length !== b.data.length) { r.heldRestDiff[w] = "size differs"; continue; }
            let n = 0;
            for (let i = 0; i < a.data.length; i += 4) if (Math.abs(a.data[i] - b.data[i]) > 2 || Math.abs(a.data[i + 1] - b.data[i + 1]) > 2 || Math.abs(a.data[i + 2] - b.data[i + 2]) > 2) n++;
            r.heldRestDiff[w] = n;
        }
        console.log(key, "done");
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(report, null, 1));
console.log("wrote", out);
