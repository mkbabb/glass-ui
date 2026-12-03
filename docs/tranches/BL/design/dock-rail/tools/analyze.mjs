// analyze.mjs <probe.json> [...]: the numbers ROOT.md cites, per cell.
//   rim   lag: the most the drawn fraction trails the value given, in % of the sweep, from
//         the first notch to the page's stop; run-on: ms from the page's last scroll frame to
//         the ring's last moving frame (a step over 0.05 % of the sweep); jump: frames from
//         the jump to within 1 % of it, and the largest share of the jump one frame carries.
//   rail  per change, the largest share of the change one frame carries, for the plate's
//         silhouette (a grid of points over both boxes: each point's plate alpha, 1 minus
//         the product of 1 minus each plate's opacity over the plates covering it, among
//         points whose alpha changes by more than half), each face's opacity, and each
//         seat's background alpha; and the largest one-frame move of a face while it shows
//         (opacity above 0.05).
//   trig  per frame, the list's wrapper against its placement from the keyboard (opened
//         at rest): the largest offset while it shows through the press and the Escape.
//   hero  per wheel: reversals of the landing member's content (a moving step over 0.5 px
//         against the last moving step, still rows skipped), the largest in brackets.
import { readFileSync } from "node:fs";

const r1 = (x) => (x == null || !Number.isFinite(x) ? null : +x.toFixed(1));
const r3 = (x) => (x == null || !Number.isFinite(x) ? null : +x.toFixed(3));

function rim(d) {
    const rows = d.rows.filter((r) => !r.err);
    const m = Object.fromEntries(d.marks.map((k) => [k.n, k.t]));
    const out = {};
    for (const edge of ["fill", "stroke"]) {
        const seg = rows.filter((r) => r.t >= m.notches && r.t < m.jump);
        let pageStop = null;
        for (let i = 1; i < seg.length; i++) if (seg[i].y !== seg[i - 1].y) pageStop = seg[i].t;
        let ringStop = null;
        for (let i = 1; i < seg.length; i++) if (Math.abs(seg[i][edge] - seg[i - 1][edge]) > 0.0005) ringStop = seg[i].t;
        const lag = Math.max(...seg.filter((r) => r.t <= pageStop).map((r) => Math.abs(r.given - r[edge])));
        // from the second change of the value on: the first change of a stream comes after a pause
        let changes = 0, t2 = null;
        for (let i = 1; i < seg.length; i++) if (seg[i].given !== seg[i - 1].given && ++changes === 2) { t2 = seg[i].t; break; }
        const lagOn = Math.max(0, ...seg.filter((r) => t2 != null && r.t >= t2 && r.t <= pageStop).map((r) => Math.abs(r.given - r[edge])));
        const j = rows.filter((r) => r.t >= m.jump);
        const from = seg[seg.length - 1][edge];
        j.unshift(seg[seg.length - 1]);
        const to = j[j.length - 1][edge];
        const span = to - from;
        let maxShare = 0;
        let within = null;
        for (let i = 1; i < j.length; i++) {
            maxShare = Math.max(maxShare, Math.abs(j[i][edge] - j[i - 1][edge]) / Math.abs(span || 1));
            if (within == null && Math.abs(to - j[i][edge]) <= 0.01 * Math.abs(span)) within = i;
        }
        out[edge] = { lagPct: r3(lag * 100), lagFromSecondPct: r3(lagOn * 100), pageStop: r1(pageStop), ringStop: r1(ringStop), runOnMs: r1(ringStop - pageStop), jump: { from: r3(from), to: r3(to), framesToWithin1: within, maxShare: r3(maxShare) } };
    }
    const iv = rows.slice(1).map((r, i) => r.t - rows[i].t);
    out.frames = { n: rows.length, maxGap: r1(Math.max(...iv)) };
    return out;
}

// A computed colour's alpha, in any space a browser serializes (rgb, rgba, color(), oklab()).
const alpha = (c) => {
    if (c === "transparent") return 0;
    const slash = /\/\s*([\d.e-]+)\s*\)$/.exec(c);
    if (slash) return +slash[1];
    const rgba = /^rgba\([^,]+,[^,]+,[^,]+,\s*([\d.e-]+)\)$/.exec(c);
    return rgba ? +rgba[1] : 1;
};

function share(series) {
    // series: values per frame; the largest one-frame step over the whole change
    const span = series[series.length - 1] - series[0];
    if (Math.abs(span) < 1e-6) return { span: 0, maxShare: 0 };
    let mx = 0;
    for (let i = 1; i < series.length; i++) mx = Math.max(mx, Math.abs(series[i] - series[i - 1]) / Math.abs(span));
    return { span: r3(span), maxShare: r3(mx) };
}

function rail(d) {
    const rows = d.rows.filter((r) => !r.err);
    const first = rows[0];
    const last = rows[rows.length - 1];
    // the grid over both root boxes and every plate box seen
    const boxes = rows.flatMap((r) => r.plates.map((p) => p.r));
    const x0 = Math.min(...boxes.map((b) => b[0])), y0 = Math.min(...boxes.map((b) => b[1]));
    const x1 = Math.max(...boxes.map((b) => b[0] + b[2])), y1 = Math.max(...boxes.map((b) => b[1] + b[3]));
    const N = 40;
    const pts = [];
    for (let i = 0; i <= N; i++) for (let k = 0; k <= N; k++) pts.push([x0 + ((x1 - x0) * (i + 0.5)) / (N + 1), y0 + ((y1 - y0) * (k + 0.5)) / (N + 1)]);
    const a = (r, p) => 1 - r.plates.reduce((acc, pl) => (p[0] >= pl.r[0] && p[0] <= pl.r[0] + pl.r[2] && p[1] >= pl.r[1] && p[1] <= pl.r[1] + pl.r[3] ? acc * (1 - pl.o) : acc), 1);
    let plateShare = 0;
    let changed = 0;
    for (const p of pts) {
        const s = rows.map((r) => a(r, p));
        if (Math.abs(s[s.length - 1] - s[0]) > 0.5) {
            changed++;
            plateShare = Math.max(plateShare, share(s).maxShare);
        }
    }
    const faces = {};
    for (let f = 0; f < first.faces.length; f++) {
        const s = rows.map((r) => r.faces[f].o);
        let move = 0;
        for (let i = 1; i < rows.length; i++) {
            const A = rows[i - 1].faces[f], B = rows[i].faces[f];
            if (A.o > 0.05 && B.o > 0.05) move = Math.max(move, ...A.r.map((v, j) => Math.abs(B.r[j] - v)));
        }
        faces[first.faces[f].n] = { ...share(s), moveWhileShown: r1(move) };
    }
    const seats = {};
    for (let i = 0; i < first.seats.length; i++) {
        const s = rows.map((r) => alpha(r.seats[i]));
        const sh = share(s);
        if (sh.span) seats[i] = sh;
    }
    const rootMove = Math.max(...first.root.map((v, j) => Math.abs(last.root[j] - v)));
    const iv = rows.slice(1).map((r, i) => r.t - rows[i].t);
    return {
        plate: { changedPoints: changed, maxShare: r3(plateShare), copiesSeen: Math.max(...rows.map((r) => r.plates.filter((p) => p.copy).length)), rootBoxChange: r1(rootMove) },
        faces,
        seats,
        mark: [...new Set(rows.map((r) => (Array.isArray(r.mark) ? "drawn" : String(r.mark))))].join("|"),
        frames: { n: rows.length, maxGap: r1(Math.max(...iv)) },
    };
}

function trig(key, press) {
    const ref = key.rows.filter((r) => r.list).at(-1 - Math.floor(key.rows.filter((r) => r.list).length / 2));
    const kmarks = Object.fromEntries(key.marks.map((k) => [k.n, k.t]));
    const settled = key.rows.filter((r) => r.list && r.t < kmarks["key-esc"]).at(-1);
    const P0 = settled.list;
    const m = Object.fromEntries(press.marks.map((k) => [k.n, k.t]));
    const rest = press.rows.find((r) => r.t >= 0).trig;
    const phase = (t) => (t < m.up ? "held" : t < m.esc ? "released" : "escape");
    const worst = { held: 0, released: 0, escape: 0 };
    let firstListT = null;
    let trigMin = Infinity;
    for (const r of press.rows) {
        trigMin = Math.min(trigMin, r.trig[2] / rest[2]);
        if (!r.list) continue;
        if (firstListT == null) firstListT = r.t;
        const off = Math.max(Math.abs(r.list[0] - P0[0]), Math.abs(r.list[1] - P0[1]));
        worst[phase(r.t)] = Math.max(worst[phase(r.t)], off);
    }
    const endOpen = press.rows.filter((r) => r.list && r.t < m.esc).at(-1);
    return {
        restPlacement: P0.slice(0, 2),
        offsetPx: { held: r3(worst.held), released: r3(worst.released), escape: r3(worst.escape) },
        restingOffset: endOpen ? [r3(endOpen.list[0] - P0[0]), r3(endOpen.list[1] - P0[1])] : null,
        triggerMinScale: r3(trigMin),
        keyRef: ref ? ref.list.slice(0, 2) : null,
    };
}

function motion(pos) {
    const steps = [];
    for (let i = 1; i < pos.length; i++) steps.push(pos[i] - pos[i - 1]);
    const moving = steps.map((s) => Math.abs(s) > 0.5);
    const fm = moving.indexOf(true);
    if (fm < 0) return { reversals: 0, revMax: 0, list: [] };
    const lm = moving.lastIndexOf(true);
    let last = steps[fm];
    let reversals = 0, revMax = 0;
    const list = [];
    for (let i = fm + 1; i <= lm; i++) {
        const s = steps[i];
        if (Math.abs(s) > 0.5) {
            if (Math.sign(s) !== Math.sign(last)) {
                reversals++;
                revMax = Math.max(revMax, Math.abs(s));
                list.push({ i, step: r1(s) });
            }
            last = s;
        }
    }
    return { reversals, revMax: r1(revMax), list };
}

function hero(d) {
    const rows = d.rows.filter((r) => !r.err);
    const out = {};
    for (const g of ["wheel", "wheel2"]) {
        const t0 = d.marks.find((k) => k.n === g).t;
        const next = d.marks.find((k) => k.n === (g === "wheel" ? "wheel2" : "__none"));
        const tEnd = next ? next.t : Infinity;
        const seg = rows.filter((r) => r.t >= t0 && r.t < tEnd);
        const lastRow = seg[seg.length - 1];
        const centre = lastRow.sw / 2;
        let ref = 0, bd = Infinity;
        lastRow.m.forEach((mm, i) => {
            const v = Math.abs(mm[0] + mm[1] / 2 - centre);
            if (v < bd) { bd = v; ref = i; }
        });
        const pic = motion(seg.map((r) => r.m[ref][0] + r.m[ref][1] / 2));
        const sl = motion(seg.map((r) => -r.sl));
        const endT = d.marks.find((k) => k.n === g + "-end").t;
        out[g] = { landing: ref, picture: { reversals: pic.reversals, revMax: pic.revMax, at: pic.list.map((x) => [r1(seg[x.i + 1].t - t0), x.step]) }, scroll: { reversals: sl.reversals, revMax: sl.revMax, from: seg[0].sl, to: lastRow.sl }, wheelMs: r1(endT - t0) };
    }
    return out;
}

for (const f of process.argv.slice(2)) {
    const d = JSON.parse(readFileSync(f, "utf8"));
    console.log(`# ${f.split("/").pop()} ${d.engine} ${d.browser}`);
    for (const [key, v] of Object.entries(d.out)) {
        if (v.error) {
            console.log(key, "ERROR", v.error);
            continue;
        }
        const errs = v.errs?.length ? ` errs=${JSON.stringify(v.errs)}` : "";
        if (key.startsWith("rim/")) console.log(key, JSON.stringify(rim(v)) + errs);
        else if (key.startsWith("rail/")) for (const [k, s] of Object.entries(v)) { if (k !== "errs") console.log(key, k, JSON.stringify(rail(s))); }
        else if (key.startsWith("trig/")) for (const w of ["select", "dropdown"]) console.log(key, w, JSON.stringify(trig(v[`${w}-key`], v[`${w}-press`])) + errs);
        else if (key.startsWith("hero/")) console.log(key, JSON.stringify(hero(v)) + errs);
    }
}
