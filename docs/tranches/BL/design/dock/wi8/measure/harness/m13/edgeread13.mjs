// edgeread13.mjs: MEASURE-13 part H, the page-side readers m13/owner13.mjs evaluates in the page (each is passed to
// page.evaluate, so it carries no closure).
//   MARK(nbSel)     marks the current element `[data-h13-cur]` (the run's mark when one shows, else the
//                   `aria-current` seat, else the dock's selected segment) and its neighbour `[data-h13-nb]` (nbSel's
//                   element when given, else the seat or segment beside it); returns their names and the current's
//                   computed box-shadow and corner.
//   EDGE_READ       RU-353 as amended M17, m13/edge13.mjs's statistic: the 5th percentile, over the straight runs of
//                   the current element's perimeter, of the contrast between the edge's pixel (0.5 CSS px inside) and
//                   the pixel 1 CSS px outside it (the dock behind it); and, on the side facing the neighbour, of the
//                   edge's pixels against the neighbour's own fill (its box's modal colour, its ink left out).
//   WORDS_READ      m12/fivey12.mjs's two readers on one frame, unchanged: the ink reader (every text run in the dock,
//                   its colour mixed by its opacity over the modal colour of a 2 px ring 1 px outside it) and the
//                   labeller (each current seat's computed text colour against its fill's modal colour).
export const MARK = (nbSel) => {
    const d = document.querySelector("[data-story-stage] .glass-dock"); if (!d) return null;
    for (const e of d.querySelectorAll("[data-h13-cur], [data-h13-nb]")) { e.removeAttribute("data-h13-cur"); e.removeAttribute("data-h13-nb"); }
    const vis = (e) => e && e.getBoundingClientRect().width > 4 && getComputedStyle(e).display !== "none" && e.checkVisibility({ opacityProperty: true });
    const seats = [...d.querySelectorAll(".dock-tab-button, .dock-icon-button, .dock-trigger")].filter(vis);
    const mark = d.querySelector(".dock-run-mark");
    const curSeat = seats.find((e) => e.matches("[aria-current]:not([aria-current=false]), [data-active]"));
    let cur = vis(mark) ? mark : curSeat ?? null;
    let nb = nbSel ? d.querySelector(nbSel) : null;
    if (cur && curSeat && !nb) { const i = seats.indexOf(curSeat); nb = seats[i - 1] ?? seats[i + 1] ?? null; }
    if (!cur) {
        const ind = [...d.querySelectorAll(".segmented-indicator")].find(vis);
        if (ind) { cur = ind; if (!nb) { const tabs = [...ind.closest(".segmented-tabs").querySelectorAll(".segmented-tab")].filter(vis); const r = ind.getBoundingClientRect(); const sel = tabs.findIndex((t) => Math.abs(t.getBoundingClientRect().left - r.left) < 3); nb = tabs[sel - 1] ?? tabs[sel + 1] ?? null; } }
    }
    if (!cur) return null;
    cur.setAttribute("data-h13-cur", ""); nb?.setAttribute("data-h13-nb", "");
    const cs = getComputedStyle(cur);
    return { cur: cur.className.toString().split(" ")[0], name: (curSeat?.getAttribute("aria-label") || curSeat?.textContent || cur.textContent || "").trim().slice(0, 16), nb: (nb?.getAttribute("aria-label") || nb?.textContent || "").trim().slice(0, 16), shadow: cs.boxShadow, radius: cs.borderTopLeftRadius };
};
export const EDGE_READ = async ({ b64 }) => {
    const bm = await createImageBitmap(new Blob([Uint8Array.from(atob(b64), (c) => c.charCodeAt(0))], { type: "image/png" }));
    const cv = new OffscreenCanvas(bm.width, bm.height); const g = cv.getContext("2d", { willReadFrequently: true }); g.drawImage(bm, 0, 0);
    const img = g.getImageData(0, 0, bm.width, bm.height); const sx = bm.width / innerWidth;
    const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
    const L = (q) => 0.2126 * lin(q[0]) + 0.7152 * lin(q[1]) + 0.0722 * lin(q[2]);
    const CR = (u, v) => { const x = L(u), y = L(v); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
    const px = (x, y) => { x = Math.floor(x * sx); y = Math.floor(y * sx); const i = (y * img.width + x) * 4; return [img.data[i], img.data[i + 1], img.data[i + 2]]; };
    const pdev = (x, y) => { const i = (y * img.width + x) * 4; return [img.data[i], img.data[i + 1], img.data[i + 2]]; };
    const modal = (pts) => { const m = new Map(); for (const q of pts) { const k = (q[0] >> 4) * 256 + (q[1] >> 4) * 16 + (q[2] >> 4); const e = m.get(k) || [0, 0, 0, 0]; e[0] += q[0]; e[1] += q[1]; e[2] += q[2]; e[3]++; m.set(k, e); } let best = null; for (const e of m.values()) if (!best || e[3] > best[3]) best = e; return best ? [best[0] / best[3], best[1] / best[3], best[2] / best[3]] : null; };
    const pct = (xs, p) => { const s = [...xs].sort((u, v) => u - v); return s.length ? +s[Math.min(s.length - 1, Math.floor(p * (s.length - 1)))].toFixed(3) : null; };
    const cur = document.querySelector("[data-h13-cur]"), nb = document.querySelector("[data-h13-nb]");
    if (!cur) return null;
    const r = cur.getBoundingClientRect(); const rad = Math.min(parseFloat(getComputedStyle(cur).borderTopLeftRadius) || 0, r.width / 2, r.height / 2);
    const ink = (el) => { const oc = new OffscreenCanvas(1, 1).getContext("2d"); oc.fillStyle = getComputedStyle(el).color; oc.fillRect(0, 0, 1, 1); return [...oc.getImageData(0, 0, 1, 1).data].slice(0, 3); };
    const fillOf = (el) => { const b = el.getBoundingClientRect(); const ic = ink(el); const pts = []; for (let y = Math.ceil((b.top + 2) * sx); y < Math.floor((b.bottom - 2) * sx); y++) for (let x = Math.ceil((b.left + 2) * sx); x < Math.floor((b.right - 2) * sx); x++) { const q = pdev(x, y); if (CR(q, ic) >= 1.6) pts.push(q); } return modal(pts); };
    const pairs = []; const step = 1 / sx; const inset = 0.5, out = 1.0;
    // each run lies on the box's own edge; the edge's pixel is `inset` inside it, the outside pixel `out` beyond it
    const side = (name, x0, y0, x1, y1, ox, oy) => { const n = Math.max(0, Math.floor(Math.hypot(x1 - x0, y1 - y0) / step)); for (let k = 0; k <= n; k++) { const t = n ? k / n : 0; const x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t; pairs.push({ side: name, e: px(x - ox * inset, y - oy * inset), o: px(x + ox * out, y + oy * out) }); } };
    const m = rad + 1;
    side("top", r.left + m, r.top, r.right - m, r.top, 0, -1);
    side("bottom", r.left + m, r.bottom, r.right - m, r.bottom, 0, 1);
    side("left", r.left, r.top + m, r.left, r.bottom - m, -1, 0);
    side("right", r.right, r.top + m, r.right, r.bottom - m, 1, 0);
    const vsDock = pairs.map((q) => CR(q.e, q.o));
    const own = fillOf(cur);
    let vsHover = null, facing = null, nbFill = null;
    if (nb) {
        const b = nb.getBoundingClientRect(); facing = b.left >= r.right - 1 ? "right" : b.right <= r.left + 1 ? "left" : b.top >= r.bottom - 1 ? "bottom" : b.bottom <= r.top + 1 ? "top" : null;
        nbFill = fillOf(nb);
        if (facing && nbFill) vsHover = pairs.filter((q) => q.side === facing).map((q) => CR(q.e, nbFill));
    }
    const edgeCol = modal(pairs.map((q) => q.e));
    return { n: pairs.length, radius: +rad.toFixed(2), vsDock5: pct(vsDock, 0.05), vsDockMed: pct(vsDock, 0.5), vsHover5: vsHover ? pct(vsHover, 0.05) : null, facing, edge: edgeCol?.map(Math.round), own: own?.map(Math.round), nbFill: nbFill?.map(Math.round), edgeVsOwn: own && edgeCol ? +CR(edgeCol, own).toFixed(3) : null };
};
export const WORDS_READ = async ({ b64 }) => {
    const bm = await createImageBitmap(new Blob([Uint8Array.from(atob(b64), (c) => c.charCodeAt(0))], { type: "image/png" }));
    const cv = new OffscreenCanvas(bm.width, bm.height); const g = cv.getContext("2d", { willReadFrequently: true }); g.drawImage(bm, 0, 0);
    const img = g.getImageData(0, 0, bm.width, bm.height);
    const sx = bm.width / innerWidth;
    const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
    const L = (q) => 0.2126 * lin(q[0]) + 0.7152 * lin(q[1]) + 0.0722 * lin(q[2]);
    const CR = (u, v) => { const x = L(u), y = L(v); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
    const oc = new OffscreenCanvas(1, 1).getContext("2d", { willReadFrequently: true });
    const rgba = (css) => { oc.clearRect(0, 0, 1, 1); oc.fillStyle = "#000"; oc.fillStyle = css; oc.fillRect(0, 0, 1, 1); const d = oc.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; };
    const px = (x, y) => { const i = (y * img.width + x) * 4; return [img.data[i], img.data[i + 1], img.data[i + 2]]; };
    const modal = (pts) => { const m = new Map(); for (const q of pts) { const k = (q[0] >> 4) * 256 + (q[1] >> 4) * 16 + (q[2] >> 4); const e = m.get(k) || [0, 0, 0, 0]; e[0] += q[0]; e[1] += q[1]; e[2] += q[2]; e[3]++; m.set(k, e); } let best = null; for (const e of m.values()) if (!best || e[3] > best[3]) best = e; return best ? [best[0] / best[3], best[1] / best[3], best[2] / best[3]] : null; };
    const ringPts = (r, off, wd) => { const o = []; const L0 = Math.floor((r.left - off - wd) * sx), T0 = Math.floor((r.top - off - wd) * sx), R0 = Math.ceil((r.right + off + wd) * sx), B0 = Math.ceil((r.bottom + off + wd) * sx); const iw = Math.round(wd * sx); for (let y = T0; y < B0; y++) for (let x = L0; x < R0; x++) { const inner = x >= L0 + iw && x < R0 - iw && y >= T0 + iw && y < B0 - iw; if (!inner && x >= 0 && y >= 0 && x < img.width && y < img.height) o.push(px(x, y)); } return o; };
    const d = document.querySelector("[data-story-stage] .glass-dock");
    const ink = [];
    const tw = document.createTreeWalker(d, NodeFilter.SHOW_TEXT);
    for (let n = tw.nextNode(); n; n = tw.nextNode()) {
        if (!/[\p{L}\p{N}]/u.test(n.data)) continue;
        const el = n.parentElement; if (!el || !el.checkVisibility({ opacityProperty: true, visibilityProperty: true }) || el.closest(".sr-only")) continue;
        const rg = document.createRange(); rg.selectNodeContents(n); const q = rg.getBoundingClientRect(); if (q.width < 2 || q.height < 2) continue;
        let op = 1; for (let e = el; e && e !== document.body; e = e.parentElement) op *= parseFloat(getComputedStyle(e).opacity);
        const c = rgba(getComputedStyle(el).color); const bg = modal(ringPts(q, 1, 2)); if (!bg) continue;
        const al = c[3] * op; const mix = [0, 1, 2].map((i) => c[i] * al + bg[i] * (1 - al));
        ink.push({ text: n.data.trim().slice(0, 16), cr: +CR(mix, bg).toFixed(3), bg: bg.map(Math.round) });
    }
    const label = [];
    for (const cur of d.querySelectorAll("[aria-current]:not([aria-current=false]), [aria-pressed='true'], [aria-selected='true'], [data-state='on'], [data-state='active']")) {
        if (!cur.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
        const b = cur.getBoundingClientRect(); if (b.width < 8) continue;
        const cs = getComputedStyle(cur), clip = cs.backgroundClip, nn = (k) => parseFloat(cs[k]) || 0; const inC = clip === "content-box", inP = inC || clip === "padding-box";
        const r = { left: b.left + (inP ? nn("borderLeftWidth") : 0) + (inC ? nn("paddingLeft") : 0), right: b.right - (inP ? nn("borderRightWidth") : 0) - (inC ? nn("paddingRight") : 0), top: b.top + (inP ? nn("borderTopWidth") : 0) + (inC ? nn("paddingTop") : 0), bottom: b.bottom - (inP ? nn("borderBottomWidth") : 0) - (inC ? nn("paddingBottom") : 0) };
        const ic = rgba(cs.color).slice(0, 3); const pts = [];
        for (let y = Math.ceil(r.top * sx); y < Math.floor(r.bottom * sx); y++) for (let x = Math.ceil(r.left * sx); x < Math.floor(r.right * sx); x++) { const q = px(x, y); if (CR(q, ic) >= 1.6) pts.push(q); }
        const f = modal(pts);
        label.push({ name: (cur.getAttribute("aria-label") || cur.textContent).trim().slice(0, 16), wordsOnCurrent: f ? +CR(ic, f).toFixed(3) : null, fill: f?.map(Math.round), ink: ic });
    }
    return { sx, ink, label };
};
