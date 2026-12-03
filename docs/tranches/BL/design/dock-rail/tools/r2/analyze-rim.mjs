// analyze-rim.mjs <probe.json>: the rim figures ROOT.md cites, per tree and mode.
//   rim   behind: the most the drawn fraction trails the value given, in % of the sweep,
//         from the first notch to the page's last scroll frame; runs on: ms from that frame
//         to the ring's last moving frame (a step over 0.05 % of the sweep); jump: frames
//         to within 1 % of it, and the largest share of the jump one frame carries.
//   rimx  the jump's size, and the largest share of it one frame carries from the jump to
//         the end (a cut carries most of it in one frame), when it came and the time since
//         the row before it (a long frame on a loaded machine carries more of a glide);
//         for j16 and j50 also the time of
//         the second write after the jump; for jw also the most the ring trails the value
//         given once the jump's glide has run its clock.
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
        const behind = Math.max(...seg.filter((r) => r.t <= pageStop).map((r) => Math.abs(r.given - r[edge])));
        const j = rows.filter((r) => r.t >= m.jump);
        j.unshift(seg[seg.length - 1]);
        const from = j[0][edge];
        const to = j[j.length - 1][edge];
        const span = to - from;
        let maxShare = 0;
        let within = null;
        for (let i = 1; i < j.length; i++) {
            maxShare = Math.max(maxShare, Math.abs(j[i][edge] - j[i - 1][edge]) / Math.abs(span || 1));
            if (within == null && Math.abs(to - j[i][edge]) <= 0.01 * Math.abs(span)) within = i;
        }
        out[edge] = { behindPct: r3(behind * 100), runOnMs: r1(Math.max(0, ringStop - pageStop)), jump: { from: r3(from), to: r3(to), framesToWithin1: within, maxShare: r3(maxShare) } };
    }
    const iv = rows.slice(1).map((r, i) => r.t - rows[i].t);
    out.frames = { n: rows.length, medianMs: r1(iv.sort((a, b) => a - b)[iv.length >> 1]), maxMs: r1(Math.max(...iv)) };
    return out;
}

function rimx(d, name) {
    const rows = d.rows.filter((r) => !r.err);
    const m = Object.fromEntries(d.marks.map((k) => [k.n, k.t]));
    const before = rows.filter((r) => r.t < m.jump).at(-1);
    const after = rows.filter((r) => r.t >= m.jump);
    // the value the jump set: the first value given after the jump
    const jumped = after.find((r) => Math.abs(r.given - before.given) > 0.05);
    const J = jumped.given - before.given;
    const out = { jump: r3(J), writeAfterJumpMs: m.write != null ? r1(m.write - m.jump) : null };
    for (const edge of ["fill", "stroke"]) {
        const seq = [before, ...after];
        let maxShare = 0, at = null, dt = null;
        for (let i = 1; i < seq.length; i++) {
            const s = Math.abs(seq[i][edge] - seq[i - 1][edge]) / Math.abs(J);
            const d = seq[i].t - seq[i - 1].t;
            if (s > maxShare) { maxShare = s; at = seq[i].t - m.jump; dt = d; }
        }
        const o = { maxShare: r3(maxShare), atMs: r1(at), sinceRowMs: r1(dt) };
        if (name === "jw") {
            const late = after.filter((r) => r.t >= m.jump + 500 && r.t <= m["notches-end"] + 30);
            o.behindAfterGlidePct = late.length ? r3(Math.max(...late.map((r) => Math.abs(r.given - r[edge]))) * 100) : null;
        }
        out[edge] = o;
    }
    const iv = rows.slice(1).map((r, i) => r.t - rows[i].t);
    out.frames = { medianMs: r1(iv.sort((a, b) => a - b)[iv.length >> 1]), maxMs: r1(Math.max(...iv)) };
    return out;
}

const res = JSON.parse(readFileSync(process.argv[2], "utf8"));
const out = { engine: res.engine, browser: res.browser, cells: {} };
for (const [key, d] of Object.entries(res.out)) {
    if (d.error) { out.cells[key] = { error: d.error }; continue; }
    if (key.startsWith("rim/")) out.cells[key] = rim(d);
    else if (key.startsWith("rimx/")) out.cells[key] = Object.fromEntries(["j16", "j50", "jw"].map((n) => [n, d[n] ? rimx(d[n], n) : null]));
}
console.log(JSON.stringify(out, null, 1));
