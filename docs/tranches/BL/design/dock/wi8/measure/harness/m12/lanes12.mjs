// lanes12.mjs <rows.json[.gz]>...: MEASURE-12 part H.4 (RU-274). For every row in which a seat above 0.1 opacity meets the
// layers' lane (judge11m's clause: its box overlaps the lane by over 1 px each way and lies in the run's port) and is
// hidden (the sampler's visible box through every clip is empty), which clip hides it: the layers region's own clip
// (the lane the carrier writes, `inset(...)` on .dock-layers), the run's port (the run's own box, a scroll port), the
// seat's own clip (its `clip-path`, the carrier's cut), or none of these alone; and the lane's edge against the seat's
// in that row, beside the plate's painted edge in that row and in the row before (a lane written from a box a frame
// old shows as an edge that matches the earlier row's plate). No browser.
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
const parseInset = (s) => { const m = /inset\(([^)]*?)(?: round [^)]*)?\)/.exec(s || ""); if (!m) return null; const v = m[1].trim().split(/\s+/).map(parseFloat); return { t: v[0], r: v[1] ?? v[0], b: v[2] ?? v[0], l: v[3] ?? v[1] ?? v[0] }; };
for (const f of process.argv.slice(2)) {
    const raw = readFileSync(f); const d = JSON.parse((f.endsWith(".gz") ? gunzipSync(raw) : raw).toString());
    const rows = d.rows; const out = [];
    for (let i = 0; i < rows.length; i++) {
        const r = rows[i]; const Lg = r.el.layers, F = r.el.full, P = r.el.plate;
        if (!Lg || !P) continue;
        if (r.el.dock?.["a:data-morphing"] == null) continue;
        const ci = parseInset(Lg.clip);
        // the written lane (the clip the carrier put on .dock-layers) and the judge's lane (judge11m: the plate's painted
        // box narrowed to the neighbouring regions' facing edges, the non-fresh boundary)
        const written = ci ? { L: Lg.x + ci.l, R: Lg.x + Lg.w - ci.r } : null;
        const ps = r.el.persistent, pe = r.el.pend;
        const lane = { L: Math.max(P.x, ps && ps.w > 0.5 ? ps.x + ps.w : -Infinity), R: Math.min(P.x + P.w, pe && pe.w > 0.5 ? pe.x : Infinity), T: P.y, B: P.y + P.h };
        for (const k of Object.keys(r.el)) {
            if (!/^seat#/.test(k)) continue;
            const e = r.el[k];
            if (!e || !(e.eop > 0.1) || e.vis === 0 || !e.w || !e.h || e.vb !== 0) continue;
            const ix = Math.min(e.x + e.w, lane.R) - Math.max(e.x, lane.L), iy = Math.min(e.y + e.h, lane.B) - Math.max(e.y, lane.T);
            const inPort = !F || !F.w || Math.min(e.x + e.w, F.x + F.w) - Math.max(e.x, F.x) > 0.5;
            // judge11m counts a seat out of the port only where the run does not fit (segFull); here every one is listed
            if (!(ix > 1 && iy > 1)) continue;
            const own = parseInset(e.clip);
            const ownBox = own ? { L: e.x + own.l, R: e.x + e.w - own.r } : null;
            const by = [];
            if (written && Math.min(e.x + e.w, written.R) - Math.max(e.x, written.L) <= 0.5) by.push(`the written lane [${written.L.toFixed(2)}, ${written.R.toFixed(2)}]`);
            if (F && F.w && Math.min(e.x + e.w, F.x + F.w) - Math.max(e.x, F.x) <= 0.5) by.push("port");
            if (ownBox && ownBox.R - ownBox.L <= 0.5) by.push("own clip");
            const Pp = rows[i - 1]?.el.plate;
            out.push({ inPort, row: i, t: +r.t.toFixed(1), seat: k, seatX: [e.x, e.x + e.w].map((v) => +v.toFixed(2)), lane: [lane.L, lane.R].map((v) => +v.toFixed(2)), laneClip: Lg.clip, written: written ? [written.L, written.R].map((v) => +v.toFixed(2)) : null, port: F ? [F.x, F.x + F.w].map((v) => +v.toFixed(2)) : null, ownClip: e.clip, plate: [P.x, P.x + P.w].map((v) => +v.toFixed(2)), platePrev: Pp ? [Pp.x, Pp.x + Pp.w].map((v) => +v.toFixed(2)) : null, by: by.length ? by : ["none alone (the chain: an ancestor's overflow or clip)"], meets: +ix.toFixed(2) });
        }
    }
    console.log(`== ${f.split("/").pop()}: ${out.length} hidden seat-rows that meet the lane`);
    for (const o of out) console.log(`  row ${o.row} t ${o.t} ${o.seat} [${o.seatX}] meets the judge's lane [${o.lane}] by ${o.meets} (written [${o.written}]); port [${o.port}]; own clip ${o.ownClip}; plate [${o.plate}] (row before [${o.platePrev}]); hidden by ${o.by.join(" + ")}${o.inPort ? "" : " (outside the run's port)"}; lane clip ${o.laneClip}`);
}
