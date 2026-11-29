// gate3.mjs --base <url> --cure <url> --engine chromium|webkit --out <file.json> [--grounds ...] [--sweep]
// The 3-level gate on two layouts, with the witness's own face mean (witness.mjs's
// helpers, copied below unchanged):
//   ground  the page as built: the Buttons on the page's ground, the seat on the dock's plate
//   dock    the icon button and the primary Button moved onto the dock's plate after the
//           last seat, so the Buttons and the seat stand on the same ground (the critic's
//           crit2 layout)
// --sweep reads the cure tree only, on the light grounds, once per candidate light hover
// injected as an unlayered rule (it outranks the layered one), to choose the step.
// One browser; one context per ground and tree, closed in a finally.
import { chromium, webkit } from "playwright";
import { PNG } from "pngjs";
import { writeFileSync } from "node:fs";
const args = process.argv.slice(2);
const flag = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const urls = { base: flag("--base"), cure: flag("--cure") };
const engine = flag("--engine", "chromium");
const out = flag("--out");
const sweep = args.includes("--sweep");
const grounds = flag("--grounds", "dark-busy,dark-plain,light-busy,light-plain").split(",").filter((k) => !sweep || k.startsWith("light"));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const decode = (buf) => PNG.sync.read(buf);
const luma = (d, i) => 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2];

const HOVER = '.button:is([data-emphasis="primary"], [data-emphasis="secondary"]):hover:not(:disabled, [aria-disabled="true"], [data-loading])';
const CANDIDATES = {
    "rung + resting (round 1)": null,
    "rung + resting x 1.10": `${HOVER} { --glass-veil-rung: calc(var(--glass-veil-rest) + var(--glass-veil-resting) * 1.1) }`,
    "rung + resting x 1.14": `${HOVER} { --glass-veil-rung: calc(var(--glass-veil-rest) + var(--glass-veil-resting) * 1.14) }`,
    "rung + resting / 0.84": `${HOVER} { --glass-veil-rung: calc(var(--glass-veil-rest) + var(--glass-veil-resting) / 0.84) }`,
    "rung + resting x 1.25": `${HOVER} { --glass-veil-rung: calc(var(--glass-veil-rest) + var(--glass-veil-resting) * 1.25) }`,
    "rest mixed 14% toward the ink (srgb)": `${HOVER} { --glass-veil-rung: var(--glass-veil-rest); background-color: color-mix(in srgb, var(--glass-capsule-rest), var(--glass-veil-ink) 14%) }`,
};

async function shot(page, box) {
    return decode(await page.screenshot({ clip: { x: box.x, y: box.y, width: box.width, height: box.height }, animations: "allow" }));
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
const centre = async (page, w) => { const b = await page.locator(`[data-w="${w}"]`).first().boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2]; };
const away = async (page) => { await page.mouse.move(2, 2); };
async function hoverStep(page, w, dpr) {
    await away(page); await sleep(700);
    const geo = await geometry(page, w, 2);
    const rest = faceMean(await shot(page, geo.box), geo, dpr);
    const [x, y] = await centre(page, w);
    await page.mouse.move(x, y); await sleep(700);
    const hov = faceMean(await shot(page, geo.box), geo, dpr);
    await away(page); await sleep(700);
    return { rest: +rest.mean.toFixed(2), hover: +hov.mean.toFixed(2), delta: +(hov.mean - rest.mean).toFixed(2) };
}
async function layouts(page) {
    const r = { ground: {}, dock: {} };
    for (const w of ["seat", "icon", "primary"]) r.ground[w] = await hoverStep(page, w, 2);
    await page.evaluate(() => {
        const seats = document.querySelectorAll(".glass-dock .dock-icon-button");
        const last = seats[seats.length - 1];
        last.after(document.querySelector('[data-w="primary"]'));
        last.after(document.querySelector('[data-w="icon"]'));
    });
    await sleep(800);
    for (const w of ["seat", "icon", "primary"]) r.dock[w] = await hoverStep(page, w, 2);
    for (const l of ["ground", "dock"]) for (const w of ["icon", "primary"]) r[l][w].offSeat = +(r[l][w].delta - r[l].seat.delta).toFixed(2);
    return r;
}

const report = { engine, sweep, grounds: {} };
const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
try {
    report.version = browser.version();
    for (const key of grounds) {
        const [m, g] = key.split("-");
        report.grounds[key] = {};
        const runs = sweep ? Object.entries(CANDIDATES).map(([name, css]) => ["cure", name, css]) : [["base", "base", null], ["cure", "cure", null]];
        for (const [tree, name, css] of runs) {
            const ctx = await browser.newContext({ viewport: { width: 1100, height: 1500 }, deviceScaleFactor: 2, colorScheme: m });
            try {
                const page = await ctx.newPage();
                await page.goto(`${urls[tree]}/?sp=1&m=${m}&g=${g}`, { waitUntil: "load" });
                await page.waitForFunction(() => window.__spReady === true || !!window.__spError, null, { timeout: 30000 });
                if (css) await page.addStyleTag({ content: css });
                await sleep(600);
                report.grounds[key][name] = await layouts(page);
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
