// analyze-rail.mjs <probe.json>: the rail and trigger figures ROOT.md cites.
//   rail  per change, the largest share of the change one frame carries: for the plate's
//         silhouette (a 41 x 41 grid over every plate box seen; a point's alpha is 1 minus
//         the product of 1 minus each covering plate's opacity; points whose alpha changes
//         by more than half), each face's opacity, each seat's background alpha, and each
//         seat's box along the dock's axis (its start and its extent, points that move or
//         grow by more than 1 px). Also the largest one-frame move of a face while it shows
//         (opacity above 0.05), and the plate's lowest alpha, through the change, at the
//         centre of the region both root boxes share (the overlap the critic read).
//         Each share is also given over the frames that came on time (within 20 ms of the
//         frame before), as onTime: on a loaded machine a long frame carries more of any
//         fade, while a cut carries all of it in whatever frame it lands.
//   trig  per press, the list's wrapper against its placement from the keyboard.
import { readFileSync } from "node:fs";

const r1 = (x) => (x == null || !Number.isFinite(x) ? null : +x.toFixed(1));
const r3 = (x) => (x == null || !Number.isFinite(x) ? null : +x.toFixed(3));
const alpha = (c) => {
    if (c === "transparent") return 0;
    const slash = /\/\s*([\d.e-]+)\s*\)$/.exec(c);
    if (slash) return +slash[1];
    const rgba = /^rgba\([^,]+,[^,]+,[^,]+,\s*([\d.e-]+)\)$/.exec(c);
    return rgba ? +rgba[1] : 1;
};
let DT = [];
function share(series, min = 1e-6) {
    const span = series[series.length - 1] - series[0];
    if (Math.abs(span) < min) return { span: 0, maxShare: 0, onTime: 0 };
    let mx = 0, on = 0;
    for (let i = 1; i < series.length; i++) {
        const s = Math.abs(series[i] - series[i - 1]) / Math.abs(span);
        mx = Math.max(mx, s);
        if (DT[i] <= 20) on = Math.max(on, s);
    }
    return { span: r3(span), maxShare: r3(mx), onTime: r3(on) };
}

function rail(d, vertical) {
    const rows = d.rows.filter((r) => !r.err);
    DT = rows.map((r, i) => (i ? r.t - rows[i - 1].t : 0));
    const first = rows[0];
    const last = rows[rows.length - 1];
    const boxes = rows.flatMap((r) => r.plates.map((p) => p.r));
    const x0 = Math.min(...boxes.map((b) => b[0])), y0 = Math.min(...boxes.map((b) => b[1]));
    const x1 = Math.max(...boxes.map((b) => b[0] + b[2])), y1 = Math.max(...boxes.map((b) => b[1] + b[3]));
    const N = 40;
    const pts = [];
    for (let i = 0; i <= N; i++) for (let k = 0; k <= N; k++) pts.push([x0 + ((x1 - x0) * (i + 0.5)) / (N + 1), y0 + ((y1 - y0) * (k + 0.5)) / (N + 1)]);
    const inside = (p, b) => p[0] >= b[0] && p[0] <= b[0] + b[2] && p[1] >= b[1] && p[1] <= b[1] + b[3];
    const a = (r, p) => 1 - r.plates.reduce((acc, pl) => (inside(p, pl.r) ? acc * (1 - pl.o) : acc), 1);
    let plateShare = 0, plateOnTime = 0, changed = 0;
    for (const p of pts) {
        const s = rows.map((r) => a(r, p));
        if (Math.abs(s[s.length - 1] - s[0]) > 0.5) {
            changed++;
            const sh = share(s);
            plateShare = Math.max(plateShare, sh.maxShare);
            plateOnTime = Math.max(plateOnTime, sh.onTime);
        }
    }
    // the centre of the region both root boxes cover
    const A = first.root, B = last.root;
    const ox0 = Math.max(A[0], B[0]), oy0 = Math.max(A[1], B[1]);
    const ox1 = Math.min(A[0] + A[2], B[0] + B[2]), oy1 = Math.min(A[1] + A[3], B[1] + B[3]);
    let overlapMin = null;
    if (ox1 > ox0 && oy1 > oy0 && (A[2] !== B[2] || A[3] !== B[3])) {
        const c = [(ox0 + ox1) / 2, (oy0 + oy1) / 2];
        overlapMin = r3(Math.min(...rows.map((r) => a(r, c))));
    }
    const faces = {};
    for (let f = 0; f < first.faces.length; f++) {
        const s = rows.map((r) => r.faces[f].o);
        let move = 0;
        for (let i = 1; i < rows.length; i++) {
            const P = rows[i - 1].faces[f], Q = rows[i].faces[f];
            if (P.o > 0.05 && Q.o > 0.05) move = Math.max(move, ...P.r.map((v, j) => Math.abs(Q.r[j] - v)));
        }
        faces[first.faces[f].n] = { ...share(s), moveWhileShown: r1(move) };
    }
    const seats = {};
    for (let i = 0; i < first.seats.length; i++) {
        const sh = share(rows.map((r) => alpha(r.seats[i])));
        if (sh.span) seats[i] = sh;
    }
    // each seat's start and extent along the axis
    const geo = {};
    if (first.seatBoxes) {
        const [p, e] = vertical ? [1, 3] : [0, 2];
        for (let i = 0; i < first.seatBoxes.length; i++) {
            for (const [name, j] of [["start", p], ["extent", e]]) {
                const sh = share(rows.map((r) => r.seatBoxes[i][j]), 1);
                if (sh.span) geo[`${i}.${name}`] = sh;
            }
        }
    }
    const geoMax = Object.values(geo).reduce((m, s) => Math.max(m, s.maxShare), 0);
    const geoOn = Object.values(geo).reduce((m, s) => Math.max(m, s.onTime), 0);
    const iv = rows.slice(1).map((r, i) => r.t - rows[i].t);
    return {
        plate: { changedPoints: changed, maxShare: r3(plateShare), onTime: r3(plateOnTime), overlapMinAlpha: overlapMin, copiesSeen: Math.max(...rows.map((r) => r.plates.filter((p) => p.copy).length)) },
        faces,
        seats,
        seatGeometry: { maxShare: r3(geoMax), onTime: r3(geoOn), each: geo },
        mark: [...new Set(rows.map((r) => (Array.isArray(r.mark) ? "drawn" : String(r.mark))))].join("|"),
        frames: { n: rows.length, maxMs: r1(Math.max(...iv)), late: iv.filter((x) => x > 20).length },
    };
}

function trig(key, press) {
    const kmarks = Object.fromEntries(key.marks.map((k) => [k.n, k.t]));
    const settled = key.rows.filter((r) => r.list && r.t < kmarks["key-esc"]).at(-1);
    const P0 = settled.list;
    const m = Object.fromEntries(press.marks.map((k) => [k.n, k.t]));
    const rest = press.rows.find((r) => r.t >= 0).trig;
    const phase = (t) => (t < m.up ? "held" : t < m.esc ? "released" : "escape");
    const worst = { held: 0, released: 0, escape: 0 };
    let trigMin = Infinity;
    for (const r of press.rows) {
        trigMin = Math.min(trigMin, r.trig[2] / rest[2]);
        if (!r.list) continue;
        const off = Math.max(Math.abs(r.list[0] - P0[0]), Math.abs(r.list[1] - P0[1]));
        worst[phase(r.t)] = Math.max(worst[phase(r.t)], off);
    }
    return { offsetPx: { held: r3(worst.held), released: r3(worst.released), escape: r3(worst.escape) }, triggerMinScale: r3(trigMin) };
}

const res = JSON.parse(readFileSync(process.argv[2], "utf8"));
const out = { engine: res.engine, browser: res.browser, cells: {} };
for (const [key, d] of Object.entries(res.out)) {
    if (d.error) { out.cells[key] = { error: d.error }; continue; }
    if (key.startsWith("rail/")) {
        const o = {};
        for (const [k, v] of Object.entries(d)) if (v && v.rows) o[k] = rail(v, k.includes("-v-"));
        o.errs = [...(d["group-errs"] ?? []), ...(d["direct-errs"] ?? [])];
        out.cells[key] = o;
    } else if (key.startsWith("trig/")) {
        out.cells[key] = { errs: d.errs, select: trig(d["select-key"], d["select-press"]), dropdown: trig(d["dropdown-key"], d["dropdown-press"]) };
    }
}
console.log(JSON.stringify(out, null, 1));
