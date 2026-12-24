// blur15.mjs: the fifteenth pass, H.2 (RU-440). m14m/blur14m.mjs with the patch laid over the card a dock sits in: Format's light
// frames drew a figure of 0.088 because the patch lay on the page under the card's ground, where it varied by less than it
// should beside the plate and the figure's own base was off. The base must now read 0.2 or more. blur14m.mjs's header follows.
// blur14m.mjs: MEASURE-14 part M, m14/blur14.mjs with one change: in the sibling placement a patch whose containing block is
// not the viewport (a transformed or filtered ancestor, such as the card around the action row's dock) is moved by the
// offset it landed at, so the figure is taken where it is asked. Its header follows.
// blur14.mjs: MEASURE-14 part H.1, the in-frame blur figure (RU-381 as amended M13-10). The computed `backdrop-filter`
// reads the same whether or not the frame draws the blur (verify-13), so a frame says it drew blur by its pixels: a fixed
// high-contrast patch of the page (1 px stripes, black and white, 24 by 5 CSS px) is laid under the plate's top padding
// at its middle, and the same patch beside it, 9 px above the plate; one screenshot of the same frame takes both, and the
// figure is the variance of the luminance under the plate over the variance beside it. The blur lowers it to about 0;
// a plate that draws no blur only tints the stripes, which leaves them a large share of their variance (the plate's own
// level at most). `ok` is the figure under BLUR_MAX (calibrated in MEASURE-14 H.1 on the flagged and unflagged shell).
// The patches are fixed, first in <body>, z-index 0, so they paint over the page's ground and under the dock; where a
// ground paints over them there (`hidden`: the beside patch does not show) they go just before the dock, in its parent;
// if the beside patch is still hidden the figure is not taken. They are removed after
// the shot, so the reading's own frame, taken next, carries none of them.
export const BLUR_MAX = 0.05;
export async function blurFigure(page, opts = {}) {
    const r1 = await blurFigure1(page, { ...opts, at: "body" });
    // the page's patch reads only where it paints clear of any card: black and white 1 px stripes vary by 0.25, and under a
    // card's own ground they vary by less, so then the patch goes over the card, just before the dock in its parent
    if (r1.varBeside >= 0.2) return { ...r1, at: "body" };
    const r2 = await blurFigure1(page, { ...opts, at: "sibling" });
    return { ...r2, ok: r2.ok && r2.varBeside >= 0.2, at: "sibling", bodyBeside: r1.varBeside ?? null };
}
async function blurFigure1(page, { sel = ".glass-dock", plate = ".dock-plate", at = "body" } = {}) {
    const box = await page.evaluate(({ sel, plate, at }) => {
        const d = document.querySelector(`[data-story-stage] ${sel}`) || document.querySelector(sel);
        const p = d && (d.querySelector(`:scope > ${plate}`) || d.querySelector(plate));
        if (!p) return null;
        const r = p.getBoundingClientRect();
        const mk = (x, y) => { const e = document.createElement("div"); e.setAttribute("data-blur14", ""); e.style.cssText = `position:fixed;left:${x}px;top:${y}px;width:24px;height:5px;z-index:0;pointer-events:none;background:repeating-linear-gradient(90deg,#000 0 1px,#fff 1px 2px)`; if (at === "body") document.body.prepend(e); else d.parentElement.insertBefore(e, d); if (at === "sibling") { const q = e.getBoundingClientRect(); if (Math.abs(q.left - x) > 0.5 || Math.abs(q.top - y) > 0.5) { e.style.left = `${x + (x - q.left)}px`; e.style.top = `${y + (y - q.top)}px`; } } };
        const cx = Math.round(r.left + r.width / 2 - 12), ty = Math.round(r.top + 1);
        mk(cx, ty); mk(cx, ty - 14);
        return { cx, ty, plate: [r.left, r.top, r.right, r.bottom].map((v) => +v.toFixed(2)) };
    }, { sel, plate, at });
    if (!box) return { figure: null, ok: false, why: "no plate" };
    await page.waitForTimeout(120);
    const clip = { x: box.cx - 2, y: box.ty - 16, width: 28, height: 24 };
    const png = await page.screenshot({ type: "png", clip });
    await page.evaluate(() => document.querySelectorAll("[data-blur14]").forEach((e) => e.remove()));
    const r = await page.evaluate(async ({ b64, box, clip }) => {
        const bm = await createImageBitmap(new Blob([Uint8Array.from(atob(b64), (c) => c.charCodeAt(0))], { type: "image/png" }));
        const cv = new OffscreenCanvas(bm.width, bm.height); const g = cv.getContext("2d", { willReadFrequently: true }); g.drawImage(bm, 0, 0);
        const img = g.getImageData(0, 0, bm.width, bm.height); const s = bm.width / clip.width;
        const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
        const stat = (x0, y0) => { const v = []; for (let y = Math.ceil((y0 - clip.y + 1) * s); y < Math.floor((y0 - clip.y + 4) * s); y++) for (let x = Math.ceil((x0 - clip.x + 1) * s); x < Math.floor((x0 - clip.x + 23) * s); x++) { const i = (y * img.width + x) * 4; v.push(0.2126 * lin(img.data[i]) + 0.7152 * lin(img.data[i + 1]) + 0.0722 * lin(img.data[i + 2])); } const m = v.reduce((p, q) => p + q, 0) / v.length; return v.reduce((p, q) => p + (q - m) ** 2, 0) / v.length; };
        return { under: stat(box.cx, box.ty), beside: stat(box.cx, box.ty - 14) };
    }, { b64: png.toString("base64"), box, clip });
    const hidden = r.beside < 0.01;
    const figure = hidden ? null : +(r.under / r.beside).toFixed(4);
    return { figure, ok: figure != null && figure < BLUR_MAX, hidden, varUnder: +r.under.toFixed(5), varBeside: +r.beside.toFixed(5), plate: box.plate };
}
// The renderer string the preload (m14/gpu.cjs) read for this browser, or WebKit's name.
export const rendererOf = (browser, engine) => (engine === "chromium" ? browser.__renderer14 || process.env.GPU14_RENDERER || "unread (no m14/gpu.cjs preload)" : `WebKit ${browser.version?.() ?? ""} (2287, draws no backdrop blur)`);
