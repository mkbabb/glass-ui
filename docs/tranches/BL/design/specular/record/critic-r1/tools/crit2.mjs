// crit2.mjs --base <url> --cure <url> --engine chromium|webkit --out <file.json> [--grounds ...]
// The 3-level gate on one ground: the glass icon button and the primary Button moved
// onto the dock's plate beside the seats, so the Button and the seat stand on the same
// ground, and each is read with the witness's own face mean (witness.mjs's helpers,
// copied below unchanged). One browser; one context per ground and tree, closed in a finally.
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
const lin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const decode = (buf) => PNG.sync.read(buf);
const luma = (d, i) => 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2];
const relY = (d, i) => 0.2126 * lin(d[i] / 255) + 0.7152 * lin(d[i + 1] / 255) + 0.0722 * lin(d[i + 2] / 255);

async function shot(page, box) {
    return decode(await page.screenshot({ clip: { x: box.x, y: box.y, width: box.width, height: box.height }, animations: "allow" }));
}

// Mean luma over the face: inside the rounded box (inset), outside the glyph box (grown).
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
    return { mean: sum / n, n };
}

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
        let hole = null;
        if (glyph) { const g = glyph.getBoundingClientRect(); hole = { x: g.x - 3, y: g.y - 3, w: g.width + 6, h: g.height + 6 }; }
        else {
            const range = document.createRange(); range.selectNodeContents(el);
            const g = range.getBoundingClientRect(); hole = { x: g.x - 3, y: g.y - 3, w: g.width + 6, h: g.height + 6 };
        }
        return { box: { x: b.x, y: b.y, width: b.width, height: b.height }, face, r: Math.max(0, r - inset), hole };
    }, [w, inset]);
}

const centre = async (page, w, fx = 0.5, fy = 0.5) => {
    const b = await page.locator(`[data-w="${w}"]`).first().boundingBox();
    return [b.x + b.width * fx, b.y + b.height * fy];
};
const away = async (page) => { await page.mouse.move(2, 2); };

async function hoverStep(page, w, dpr) {
    await away(page); await sleep(700);
    const geo = await geometry(page, w, 2);
    const rest = faceMean(await shot(page, geo.box), geo, dpr);
    const [x, y] = await centre(page, w);
    await page.mouse.move(x, y); await sleep(700);
    const hov = faceMean(await shot(page, geo.box), geo, dpr);
    await away(page); await sleep(700);
    return { rest: +rest.mean.toFixed(2), hover: +hov.mean.toFixed(2), delta: +(hov.mean - rest.mean).toFixed(2), px: rest.n };
}

// Record a computed property on every frame while the pointer enters, then leaves.
const report = { engine, grounds: {} };
const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
try {
    report.version = browser.version();
    for (const key of grounds) {
        const [m, g] = key.split("-");
        report.grounds[key] = {};
        for (const tree of ["base", "cure"]) {
            const ctx = await browser.newContext({ viewport: { width: 1100, height: 1500 }, deviceScaleFactor: 2, colorScheme: m });
            try {
                const page = await ctx.newPage();
                await page.goto(`${urls[tree]}/?sp=1&m=${m}&g=${g}`, { waitUntil: "load" });
                await page.waitForFunction(() => window.__spReady === true || !!window.__spError, null, { timeout: 30000 });
                await sleep(600);
                const r = {};
                r.onGround = {};
                for (const w of ["seat", "icon", "primary"]) r.onGround[w] = await hoverStep(page, w, 2);
                // move both Buttons into the dock row, after the last seat
                await page.evaluate(() => {
                    const seats = document.querySelectorAll(".glass-dock .dock-icon-button");
                    const last = seats[seats.length - 1];
                    last.after(document.querySelector('[data-w="primary"]'));
                    last.after(document.querySelector('[data-w="icon"]'));
                });
                await sleep(800);
                r.onDock = {};
                for (const w of ["seat", "icon", "primary"]) r.onDock[w] = await hoverStep(page, w, 2);
                report.grounds[key][tree] = r;
            } finally {
                await ctx.close();
            }
        }
        console.log(key, "done");
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(report, null, 1));
console.log("wrote", out);
