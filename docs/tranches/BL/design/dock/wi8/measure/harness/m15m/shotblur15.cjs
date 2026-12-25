// shotblur15.cjs: MEASURE-15 part M, m14m/shotblur.cjs with the plate drawn inside the shot's clip written beside the
// figure (`drawn`: its size and corner, for m15/labels15.py), and m15/blur15.mjs's figure. shotblur.cjs: MEASURE-14 part M (RU-381 as amended M13-10, RU-416). Preloaded after m14/gpu.cjs into the strip tools
// that predate the blur figure (m13m/row184m.mjs, m11/q31strip11.mjs, m13/owner13w.mjs, m12/owner12.mjs, m8/plate8.mjs):
// every page's screenshot that writes a file is followed, in the same page and state, by m14/blur14.mjs's in-frame blur
// figure, written beside the file as `<file>.blur.json` with the browser's renderer (gpu.cjs's string, or WebKit's name),
// so the strip composer refuses a Chromium frame that drew no blur. Nothing else changes; the figure's own patches are
// removed before the tool's next step.
const fs = require("node:fs");
const pw = require("/Users/mkbabb/Programming/glass-ui/node_modules/playwright");
const BLUR = require("node:path").join(__dirname, "..", "m15", "blur15.mjs");
let mod;
const load = async () => (mod ??= await import(BLUR));
function wrapPage(p, b, engine) {
    if (!p || p.__sb14) return p;
    p.__sb14 = true;
    const orig = p.screenshot.bind(p);
    p.screenshot = async (o = {}) => {
        const r = await orig(o);
        if (o && o.path && !p.__inblur14) {
            p.__inblur14 = true;
            try {
                const drawn = await p.evaluate((cl) => { const c = cl ?? { x: 0, y: 0, width: innerWidth, height: innerHeight }; let best = null; for (const d of document.querySelectorAll(".glass-dock")) { const pl = d.querySelector(":scope > .dock-plate") ?? d, r = pl.getBoundingClientRect(); const ox = Math.min(r.right, c.x + c.width) - Math.max(r.left, c.x), oy = Math.min(r.bottom, c.y + c.height) - Math.max(r.top, c.y); if (ox > 0 && oy > 0 && (!best || ox * oy > best.a)) best = { a: ox * oy, w: +r.width.toFixed(1), h: +r.height.toFixed(1), corner: +parseFloat(getComputedStyle(pl).borderTopLeftRadius).toFixed(1) }; } return best; }, o.clip ?? null).catch(() => null);
                const m = await load();
                const f = await m.blurFigure(p, { sel: process.env.SHOTBLUR_SEL || ".glass-dock" });
                fs.writeFileSync(o.path + ".blur.json", JSON.stringify({ engine, renderer: m.rendererOf(b, engine), drawn, ...f }));
            } catch (e) {
                try { fs.writeFileSync(o.path + ".blur.json", JSON.stringify({ engine, figure: null, ok: false, why: String(e).slice(0, 160) })); } catch {}
            } finally { p.__inblur14 = false; }
        }
        return r;
    };
    return p;
}
for (const engine of ["chromium", "webkit"]) {
    const launch = pw[engine].launch.bind(pw[engine]);
    pw[engine].launch = async (o) => {
        const b = await launch(o);
        const nc = b.newContext.bind(b);
        b.newContext = async (...a) => { const c = await nc(...a); const np = c.newPage.bind(c); c.newPage = async (...x) => wrapPage(await np(...x), b, engine); return c; };
        const bp = b.newPage.bind(b);
        b.newPage = async (...x) => wrapPage(await bp(...x), b, engine);
        return b;
    };
}
