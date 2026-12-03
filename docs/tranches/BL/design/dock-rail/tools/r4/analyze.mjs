// analyze.mjs <probe.json>: round 3's figures from probe.mjs's frames.
//   rim, a stream (notches, flick): "behind" is the largest gap, in % of the sweep, between
//     the value the rim was given and the fraction its fill and its stroke draw, up to the
//     page's last scroll frame; "on" is the time from that frame to the ring's last frame
//     that moves by more than 0.05 % of the sweep.
//   rim, a jump: "share" is the largest one-frame move of the fill or the stroke over the
//     jump's size (the larger jump in jj), in any frame and in frames that came on time
//     (at most 1.5 times the median frame); "lands" is whether both end on the value given.
//   dock: per change, over the overlap's points the lowest composite alpha and the most
//     backdrops at once; over the points one box covers, the largest one-frame share of
//     their alpha's change (of its whole travel, for a change that comes back); for each persistent seat and the rim, the largest one-frame move
//     of the real one while shown (opacity above 0.05 in both frames), and the largest
//     one-frame change of what shows at its old box and at its new one (the real one or its
//     copy, whichever stands there); the most plate layers at once.
//   site and name fades: the transition-property, and the largest one-frame share of the
//     opacity's change (and of the colour's red channel for the name).
//   seat change: the largest one-frame share of any seat's change in box.
//   trig: the list's largest move from where it first stood until Escape, and the
//     trigger's scale; the paint at rest, hover and press.
import { readFileSync } from "node:fs";

const d = JSON.parse(readFileSync(process.argv[2], "utf8"));
const f3 = (x) => (x == null || !Number.isFinite(x) ? "-" : (+x).toFixed(3));
const at = (rec, n) => rec.marks.find((m) => m.n === n)?.t;
const out = { engine: d.engine, browser: d.browser, rim: {}, dock: {}, trig: {} };
console.log(`${d.engine} ${d.browser}`);

function stream(rec) {
    const rows = rec.rows.filter((r) => !r.err && r.fill != null);
    const live = rows.filter((r) => r.t >= (at(rec, "notches") ?? 0));
    let lastScroll = live[0];
    for (let i = 1; i < live.length; i++) if (live[i].y !== live[i - 1].y) lastScroll = live[i];
    let behind = 0;
    for (const r of live) {
        if (r.t > lastScroll.t) break;
        behind = Math.max(behind, Math.abs(r.given - r.fill), Math.abs(r.given - r.stroke));
    }
    let lastMove = lastScroll;
    const after = live.filter((r) => r.t >= lastScroll.t);
    for (let i = 1; i < after.length; i++) if (Math.abs(after[i].fill - after[i - 1].fill) > 0.0005 || Math.abs(after[i].stroke - after[i - 1].stroke) > 0.0005) lastMove = after[i];
    return { behind: +(100 * behind).toFixed(2), on: +(lastMove.t - lastScroll.t).toFixed(1) };
}

function jump(rec) {
    const rows = rec.rows.filter((r) => !r.err && r.fill != null);
    const t0 = at(rec, "jump");
    const i0 = rows.findIndex((r) => r.t >= t0);
    const live = rows.slice(Math.max(0, i0 - 1));
    let J = 0;
    for (let i = 1; i < live.length; i++) J = Math.max(J, Math.abs(live[i].given - live[i - 1].given));
    const gaps = live.slice(1).map((r, i) => r.t - live[i].t).sort((a, b) => a - b);
    const onTime = 1.5 * gaps[Math.floor(gaps.length / 2)];
    let share = 0, timely = 0, longest = 0;
    for (let i = 1; i < live.length; i++) {
        const s = Math.max(Math.abs(live[i].fill - live[i - 1].fill), Math.abs(live[i].stroke - live[i - 1].stroke)) / J;
        const gap = live[i].t - live[i - 1].t;
        share = Math.max(share, s);
        if (gap <= onTime) timely = Math.max(timely, s);
        if (live[i].t < t0 + 300) longest = Math.max(longest, gap);
    }
    const end = live[live.length - 1];
    return { share: +share.toFixed(3), timely: +timely.toFixed(3), longest: +longest.toFixed(1), lands: Math.abs(end.given - end.fill) < 0.0005 && Math.abs(end.given - end.stroke) < 0.0005 };
}

function change(rec) {
    const rows = rec.rows.filter((r) => !r.err);
    const name = rec.marks[0]?.n;
    const t0 = rec.marks[0]?.t ?? 0;
    const w = rows.filter((r) => r.t >= t0 - 20);
    const pts = rec.pts ?? [];
    const res = { n: Math.max(...w.map((r) => r.n)) };
    const inO = pts.map((p, i) => (p.o ? i : -1)).filter((i) => i >= 0), outO = pts.map((p, i) => (p.o ? -1 : i)).filter((i) => i >= 0);
    if (inO.length) {
        res.oMin = Math.min(...w.flatMap((r) => inO.map((i) => r.pts[i][0])));
        res.oBd = Math.max(...w.flatMap((r) => inO.map((i) => r.pts[i][1])));
    }
    if (outO.length) {
        let s = 0, bd = 0;
        for (const i of outO) {
            const a0 = w[0].pts[i][0], a1 = w[w.length - 1].pts[i][0];
            const as = w.map((r) => r.pts[i][0]);
            // An interrupted change ends where it began: its span is how far it went between.
            const span = Math.max(Math.abs(a1 - a0), Math.max(...as) - Math.min(...as));
            if (span < 0.05) continue;
            for (let j = 1; j < w.length; j++) s = Math.max(s, Math.abs(w[j].pts[i][0] - w[j - 1].pts[i][0]) / span);
            bd = Math.max(bd, ...w.map((r) => r.pts[i][1]));
        }
        res.xShare = +s.toFixed(3);
        res.xBd = bd;
    }
    const same = (a, b) => a && b && [0, 1, 2, 3].every((n) => Math.abs(a[n] - b[n]) < 0.6);
    for (const k of ["ps", "pe", "rim"]) {
        if (!w.some((r) => r[k])) continue;
        let move = 0, total = 0, dOld = 0, dNew = 0;
        // An interrupted change ends where it began: its second place is the one between.
        const A = w[0][k]?.r;
        const B = name === "quick" ? (w.map((r) => r[k]?.r).find((r) => r && !same(r, A)) ?? A) : w[w.length - 1][k]?.r;
        const shown = (r, box) => Math.max(0, ...[r[k], ...(r[`${k}c`] ?? [])].filter((x) => x && same(x.r, box)).map((x) => x.o));
        for (let j = 1; j < w.length; j++) {
            const p = w[j - 1][k], q = w[j][k];
            if (p && q) {
                const dx = Math.max(...[0, 1, 2, 3].map((n) => Math.abs(q.r[n] - p.r[n])));
                total += dx;
                if (Math.min(p.o, q.o) > 0.05) move = Math.max(move, dx);
            }
            if (!same(A, B)) {
                dOld = Math.max(dOld, Math.abs(shown(w[j], A) - shown(w[j - 1], A)));
                dNew = Math.max(dNew, Math.abs(shown(w[j], B) - shown(w[j - 1], B)));
            }
        }
        res[k] = { move: +move.toFixed(1), total: +total.toFixed(1), old: +dOld.toFixed(3), new: +dNew.toFixed(3) };
    }
    if (w[0].seats?.length && name?.endsWith("seat")) {
        let s = 0;
        const S0 = w[0].seats, S1 = w[w.length - 1].seats;
        S0.forEach((b0, i) => {
            const b1 = S1[i];
            for (let n = 0; n < 4; n++) {
                const span = Math.abs(b1[n] - b0[n]);
                if (span < 1) continue;
                for (let j = 1; j < w.length; j++) s = Math.max(s, Math.abs(w[j].seats[i][n] - w[j - 1].seats[i][n]) / span);
            }
        });
        res.seatShare = +s.toFixed(3);
        res.marked = w[0].marked;
    }
    return res;
}

function fadeShare(rec, key, val = (x) => x) {
    const w = rec.rows.filter((r) => !r.err && r.t >= rec.marks[0].t - 20);
    const v0 = val(w[0][key]), v1 = val(w[w.length - 1][key]);
    let s = 0;
    for (let j = 1; j < w.length; j++) s = Math.max(s, Math.abs(val(w[j][key]) - val(w[j - 1][key])) / Math.max(1e-9, Math.abs(v1 - v0)));
    return { from: v0, to: v1, share: +s.toFixed(3) };
}
const red = (c) => { const m = /(\d+(?:\.\d+)?)/.exec(c ?? ""); return m ? +m[1] : 0; };

for (const [key, rec] of Object.entries(d.out)) {
    const [cell, tree, v] = key.split("/");
    if (rec.error) { console.log(key, "ERROR", rec.error.slice(0, 300)); continue; }
    if (cell === "rim") {
        for (const [sub, r] of Object.entries(rec)) {
            const f = /-(notches|flick)$/.test(sub) ? stream(r) : jump(r);
            out.rim[`${tree}/${v}/${sub}`] = f;
            console.log(`rim ${tree} ${v} ${sub}: ${"behind" in f ? `behind ${f.behind} %, on ${f.on} ms` : `share ${f.share} (on-time frames ${f.timely}, longest frame ${f.longest} ms), lands ${f.lands}`}${r.errs?.length ? " ERR " + r.errs : ""}`);
        }
    } else if (cell === "dock") {
        for (const [shape, recs] of Object.entries(rec)) {
            if (recs.errs?.length) console.log(key, shape, "ERR", recs.errs);
            for (const [name, r] of Object.entries(recs)) {
                if (name === "errs") continue;
                let f;
                if (name === "site") f = { tr: r.rows[0].siteTr, ...fadeShare(r, "site") };
                else if (name === "name") f = { tr: r.rows[0].hdTr, opacity: fadeShare(r, "hd"), red: fadeShare(r, "hdc", red) };
                else f = change(r);
                out.dock[`${tree}/${shape}/${name}`] = f;
                console.log(`dock ${tree} ${shape} ${name}: ${JSON.stringify(f)}`);
            }
        }
    } else if (cell === "trig") {
        for (const [sub, r] of Object.entries(rec)) {
            if (sub === "errs" || sub === "rest") continue;
            if (sub === "paint") {
                out.trig[`${tree}/${v}/paint`] = r;
                console.log(`trig ${tree} ${v} paint: rest ${r.rest.bg} | hover ${r.hover.bg} | press ${r.press.bg} scale ${r.press.scale}`);
                continue;
            }
            const rows = r.rows.filter((x) => !x.err);
            const tEsc = at(r, "esc");
            const shown = rows.filter((x) => x.list && x.t < tEsc + 400);
            let move = 0;
            if (shown.length) {
                const L0 = shown[0].list;
                for (const x of shown) move = Math.max(move, Math.abs(x.list[0] - L0[0]), Math.abs(x.list[1] - L0[1]));
            }
            const scales = [...new Set(rows.map((x) => x.scale))].join(" ");
            const tMoves = Math.max(0, ...rows.map((x) => Math.max(Math.abs(x.trig[0] - rows[0].trig[0]), Math.abs(x.trig[1] - rows[0].trig[1]))));
            out.trig[`${tree}/${v}/${sub}`] = { listMove: +move.toFixed(2), scales, trigMove: +tMoves.toFixed(2), frames: shown.length };
            console.log(`trig ${tree} ${v} ${sub}: list moves ${move.toFixed(2)} px over ${shown.length} frames shown; trigger painted box moves ${tMoves.toFixed(2)} px; scales ${scales}${rec.errs?.length ? " ERR " + rec.errs : ""}`);
        }
    }
}
if (process.argv[3]) (await import("node:fs")).writeFileSync(process.argv[3], JSON.stringify(out, null, 1));
