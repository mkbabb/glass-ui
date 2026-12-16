// c1386.mjs <port> <out.json> [--engine chromium|webkit]: MEASURE-12 part H.4, the resume (RU-284): the cause of
// `release-11-0-2.spec.ts:1386`'s painted red in WebKit at 1440. The spec's own page (radius-harness.html, from the
// harness-pages build, served by m12/spec12.sh's preview) and the spec's own corner reader (`plateCorners`, copied:
// the four corners' unpainted area from each pixel's coverage between the plate's ground and its fill, against
// (r - pi)(r - pb)(1 - pi/4) for r half the seat's block size). Read per seat as the spec reads it (the trigger and
// the tab hovered, the active seats at rest), at 1440 and 390, and for the trigger in four forms:
//   as built     the trigger's corner `var(--radius-stadium)` (3.4e38 px) with its own padding and background clip;
//   r=half       the trigger's corner its border box's half block size in px (20 px), nothing else changed;
//   clip=border  `background-clip: border-box` (the fill painted under the padding as well);
//   stadium+pad0 the stadium with the padding 0 (the clip box then the border box);
//   no-mark      the trigger's chevron (its svg) hidden, layout kept; no-ink: everything inside the trigger hidden, so
//                each corner square reads the plate's paint alone.
// Per form: pi, pb, the clip box, the computed radius, the four corners' areas, `measured`, `expected`, the spec's
// verdict (measured >= 0.8 expected), and two arithmetic forms of the corner the clip box takes: the spec's
// (outer radius r = h/2 first, the inner radii r - pi and r - pb, an ellipse) and the other (the inner radii taken from
// the huge radius less the padding, then scaled to the content box, a circle of the content box's half height).
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const a = process.argv.slice(2); const [port, outFile] = a;
const engine = a.includes("--engine") ? a[a.indexOf("--engine") + 1] : "chromium";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const out = { engine, rows: [] };
const FORMS = {
    "as built": "",
    "r=half": ".radius-dock [data-seat^='trigger'] { border-radius: 20px !important; }",
    "clip=border": ".radius-dock [data-seat^='trigger'] { background-clip: border-box !important; }",
    "stadium+pad0": ".radius-dock [data-seat^='trigger'] { padding: 0 !important; }",
    "no-mark": ".radius-dock [data-seat^='trigger'] svg { visibility: hidden !important; }",
    "no-ink": ".radius-dock [data-seat^='trigger'] * { visibility: hidden !important; }",
};
async function corners(page, seat, ground) {
    const geo = await seat.evaluate((e) => { const r = e.getBoundingClientRect(); const cs = getComputedStyle(e); return { x: r.left, y: r.top, w: r.width, h: r.height, pi: parseFloat(cs.paddingLeft), pb: parseFloat(cs.paddingTop), clip: cs.backgroundClip, radius: parseFloat(cs.borderTopLeftRadius), radiusText: cs.borderTopLeftRadius, bg: cs.backgroundColor, img: cs.backgroundImage.slice(0, 60) }; });
    const png = await page.screenshot({ clip: { x: geo.x, y: geo.y, width: geo.w, height: geo.h }, scale: "css" });
    return page.evaluate(async ({ b64, ground, geo }) => {
        const img = new Image(); img.src = `data:image/png;base64,${b64}`; await img.decode();
        const c = document.createElement("canvas"); c.width = img.width; c.height = img.height;
        const g = c.getContext("2d"); g.drawImage(img, 0, 0); const d = g.getImageData(0, 0, c.width, c.height).data;
        const inset = geo.clip === "content-box";
        const pi = inset ? Math.round(geo.pi) : 0, pb = inset ? Math.round(geo.pb) : 0;
        const L = pi, T = pb, W = c.width - 2 * pi, H = c.height - 2 * pb;
        const px = (x, y) => { const i = (y * c.width + x) * 4; return [d[i], d[i + 1], d[i + 2]]; };
        const fill = px(L + Math.floor(W / 2), T + Math.floor(H / 2));
        const span = fill.reduce((s, v, k) => s + Math.abs(v - ground[k]), 0);
        const cover = (x, y) => Math.min(1, px(x, y).reduce((s, v, k) => s + Math.abs(v - ground[k]), 0) / Math.max(span, 1));
        const q = Math.floor(H / 2);
        const corner = (x0, y0, dx, dy) => { let open = 0; for (let j = 0; j < q; j++) for (let i = 0; i < q; i++) open += 1 - cover(x0 + dx * i, y0 + dy * j); return open; };
        const areas = [corner(L, T, 1, 1), corner(L + W - 1, T, -1, 1), corner(L, T + H - 1, 1, -1), corner(L + W - 1, T + H - 1, -1, -1)];
        const k = 1 - Math.PI / 4;
        const used = (r) => Math.max(0, Math.min(r, geo.h / 2, geo.w / 2) - pi) * Math.max(0, Math.min(r, geo.h / 2, geo.w / 2) - pb) * k;
        const hc = (geo.h - 2 * pb) / 2;
        return { geo, ground, fill, span, areas: areas.map((v) => +v.toFixed(2)), measured: +(areas.reduce((s, v) => s + v, 0) / 4).toFixed(2), expected: +used(geo.h / 2).toFixed(2), ellipse: +(Math.max(0, geo.h / 2 - pi) * Math.max(0, geo.h / 2 - pb) * k).toFixed(2), circleOfContent: +(hc * hc * k).toFixed(2), pi, pb };
    }, { b64: png.toString("base64"), ground, geo });
}
const b = await pw[engine].launch(engine === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {});
try {
    for (const width of [1440, 390]) for (const [form, css] of Object.entries(FORMS)) {
        const c = await b.newContext({ viewport: { width, height: 800 } });
        try {
            const page = await c.newPage();
            await page.goto(`http://127.0.0.1:${port}/tests-visual/release-11-0-2/radius-harness.html`);
            await page.locator("body[data-ready='1'] .radius-dock .dock-plate").waitFor({ timeout: 20000 });
            if (css) await page.addStyleTag({ content: css });
            await page.evaluate(() => document.fonts.ready);
            await page.mouse.move(4, 4); await page.waitForTimeout(900);
            const pl = await page.locator(".radius-dock .dock-plate").boundingBox();
            const gp = await page.screenshot({ clip: { x: Math.round(pl.x + pl.width / 2), y: Math.round(pl.y + 2), width: 1, height: 1 }, scale: "css" });
            const ground = await page.evaluate(async (b64) => { const img = new Image(); img.src = `data:image/png;base64,${b64}`; await img.decode(); const cv = document.createElement("canvas"); cv.width = cv.height = 1; const g = cv.getContext("2d"); g.drawImage(img, 0, 0); return [...g.getImageData(0, 0, 1, 1).data.slice(0, 3)]; }, gp.toString("base64"));
            const kinds = form === "as built" ? ["trigger", "tab", "label", "trigger-active", "tab-active", "label-active", "icon-active"] : ["trigger", "trigger-active"];
            for (const kind of kinds) {
                const seat = page.locator(`.radius-dock [data-seat='${kind}']`);
                if (!(await seat.count())) continue;
                const state = kind.endsWith("-active") ? "active" : "hover";
                await seat.evaluate((e) => e.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "instant" }));
                await page.waitForTimeout(300);
                if (state === "hover") await seat.hover();
                await page.waitForTimeout(400);
                const r = await corners(page, seat, ground);
                const pass = r.span > 12 && r.measured >= r.expected * 0.8;
                out.rows.push({ width, form, kind, state, pass, ...r });
                console.log(`${engine} ${width} ${form} ${kind} (${state}): ${r.geo.w.toFixed(2)}x${r.geo.h} pad ${r.geo.pi}/${r.geo.pb} clip ${r.geo.clip} radius ${r.geo.radiusText}; corners ${r.areas.join("/")}, measured ${r.measured} against 0.8 x ${r.expected} = ${(0.8 * r.expected).toFixed(2)} (the ellipse r-pi, r-pb: ${r.ellipse}; a circle of the clip box's half height: ${r.circleOfContent}) -> ${pass ? "pass" : "FAIL"}`);
                if (state === "hover") await page.mouse.move(4, 4);
                await page.waitForTimeout(300);
            }
        } finally { await c.close(); }
    }
} finally { await b.close(); writeFileSync(outFile, JSON.stringify(out, null, 1)); }
