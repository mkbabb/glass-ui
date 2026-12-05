// sum.mjs <probe.json>...: the critic's per-cell facts and verdicts.
//   atlas, pagerseat  no mark and no data-marked at rest, in any frame or at the end; the dot transparent
//                     throughout; the worm on the chosen dot at rest and at the end
//   nested            facts only: marked or not, and where (a link inside a plain wrapper, no declared seat)
//   alone             no mark, no data-marked; the step list keeps its own marker colour
//   others            the build seat's verdicts (tools/sum.mjs), plus: with motion the marked seat's own
//                     fill transparent in every frame
import { readFileSync } from "node:fs";
const OWN = "rgb(0, 128, 96)";
const T = (c) => c === "rgba(0, 0, 0, 0)" || c === "transparent";
const near = (a, b, tol = 1) => a != null && b != null && Math.abs(a - b) <= tol;
const tally = {};
for (const file of process.argv.slice(2)) {
    const [head, ...cells] = JSON.parse(readFileSync(file, "utf8"));
    console.log(`${file.split("/").pop()}: ${head.engine} ${head.version}`);
    for (const r of cells) {
        const key = `${head.engine} ${r.tree} ${r.mode}`;
        tally[key] ??= { pass: 0, fail: 0, error: 0, facts: new Set() };
        if (r.error) { tally[key].error++; console.log(`${key} ${r.width} ${r.scheme} ${r.motion} ERROR ${r.error.slice(0, 160)}`); continue; }
        const { rest, end, frames } = r;
        const marks = frames.filter((f) => f.mx != null).length;
        const anyMarked = rest.marked || end.marked || frames.some((f) => f.marked);
        const dotOk = !rest.dot || (T(rest.dot.bg) && T(end.dot.bg) && frames.every((f) => f.dotBg == null || T(f.dotBg)));
        const why = [];
        let fact = "";
        if (r.mode === "atlas" || r.mode === "pagerseat") {
            if (anyMarked || rest.mark || end.mark || marks > 0) why.push(`mark(rest=${rest.mark ? `${rest.mark.w}x${rest.mark.h} r=${rest.mark.r} ${rest.mark.display}` : "none"},frames=${marks},end=${end.mark ? `${end.mark.w}x${end.mark.h}` : "none"})`);
            if (!dotOk) why.push(`dot-painted(rest ${rest.dot?.bg} end ${end.dot?.bg})`);
            if (!near(rest.worm?.dx, 0) || !near(end.worm?.dx, 0)) why.push(`worm-off(${rest.worm?.dx},${end.worm?.dx})`);
            fact = rest.dot ? `dot ${rest.dot.w}x${rest.dot.h} r=${rest.dot.r}` : "";
        } else if (r.mode === "nested") {
            const lb = (q) => q.mark && q.link ? `mark ${q.mark.w}x${q.mark.h} ${q.mark.display} on ${q.link.text}(cx ${(q.mark.x + q.mark.w / 2).toFixed(1)} vs ${(q.link.x + q.link.w / 2).toFixed(1)})` : "no mark";
            fact = `marked rest=${rest.marked} end=${end.marked}; rest ${lb(rest)}; end ${lb(end)}; end link bg ${end.link?.bg}; dot ${dotOk ? "transparent" : "painted " + end.dot?.bg}`;
            tally[key].facts.add(`${r.motion}: marked=${end.marked} dot=${dotOk ? "clear" : "painted"}`);
            console.log(`${key} ${r.width} ${r.scheme} ${r.motion} FACTS | ${fact}`);
            continue;
        } else if (r.mode === "alone") {
            if (anyMarked || rest.mark || end.mark || marks > 0) why.push(`mark(rest=${!!rest.mark},frames=${marks},end=${!!end.mark})`);
            if (rest.step?.bg !== OWN || end.step?.bg !== OWN || frames.some((f) => f.stepBg != null && f.stepBg !== OWN)) why.push(`step-lost(${rest.step?.bg}/${end.step?.bg})`);
        } else {
            if (r.mode === "composite" && (rest.step?.bg !== OWN || end.step?.bg !== OWN || frames.some((f) => f.stepBg != null && f.stepBg !== OWN))) why.push(`step-lost(${rest.step?.bg}/${end.step?.bg})`);
            const full = r.motion === "full";
            if (!rest.marked || !end.marked) why.push("unmarked");
            const onSeat = (q) => q.mark && q.seat && near(q.mark.x + q.mark.w / 2, q.seat.x + q.seat.w / 2) && near(q.mark.y + q.mark.h / 2, q.seat.y + q.seat.h / 2);
            if (full) {
                if (!onSeat(rest) || !onSeat(end)) why.push(`off-seat(end ${end.mark?.x}/${end.seat?.x})`);
                const fills = [rest.seat?.bg, end.seat?.bg, ...frames.map((f) => f.seatBg)].filter((b) => b != null && !T(b));
                if (fills.length) why.push(`seat-filled-under-mark(${fills.length})`);
            } else {
                if (rest.mark && rest.mark.display !== "none") why.push("mark-drawn-under-reduce");
                if (T(end.seat?.bg)) why.push("seat-unpainted");
                const seen = new Set(frames.map((f) => f.seatBg)).size;
                if (seen < 3) why.push(`seat-plate-cut(${seen} values)`);
            }
            if (!dotOk) why.push(`dot-painted(rest ${rest.dot?.bg} end ${end.dot?.bg})`);
        }
        const ok = why.length === 0;
        tally[key][ok ? "pass" : "fail"]++;
        console.log(`${key} ${r.width} ${r.scheme} ${r.motion} ${ok ? "PASS" : "FAIL " + why.join(", ")}${fact ? " | " + fact : ""}`);
    }
}
console.log("\ncounts:");
for (const [k, v] of Object.entries(tally)) console.log(`${k}: ${v.facts.size ? [...v.facts].join("; ") : `${v.pass} pass, ${v.fail} fail${v.error ? `, ${v.error} error` : ""}`}`);
