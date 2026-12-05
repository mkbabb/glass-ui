// sum.mjs <probe.json>...: one line per cell with its verdict, then counts per tree and mode.
// Verdicts (the row's witnesses):
//   atlas      no mark and no data-marked at rest, in any frame of the turn, or at the end; the
//              chosen dot's button transparent throughout; the worm on the chosen dot at rest
//              and at the end (|dx| < 1 px)
//   link/wrap  the seat is marked; with motion the mark sits on the seat (|dx|, |dw| <= 1 px) and
//              takes >= 3 frames between its two seats (on the seat: centred on it, 1 px, and
//              inside its box); under Reduce Motion the mark is not
//              drawn and the reached seat paints its own plate; the pager's dot transparent
//   composite  as link, and the step list's own marker keeps its colour throughout
//   alone      no mark, no data-marked; the step list's marker keeps its colour
//   tabs/gregg/tracker  as link, without the pager
//   pagerseat  as atlas (a PagerDots declared as a seat: the shape the record reports, not a
//              witness the cure passes)
//   pagerlink  as link, beside a PagerDots declared as a seat
//   nested     facts only: marked or not, the link's own fill (links in plain spans, no seat)
// Every seat mode also holds, after the critic of round 1: with motion the marked seat's own fill
// is transparent in every frame; under Reduce Motion its plate passes through 3 or more values
// (it fades in, it does not cut).
import { readFileSync } from "node:fs";

const T = (c) => c === "rgba(0, 0, 0, 0)" || c === "transparent";
const OWN = "rgb(0, 128, 96)";
const near = (a, b, tol = 1) => a != null && b != null && Math.abs(a - b) <= tol;
const lines = [];
const tally = {};
for (const file of process.argv.slice(2)) {
    const [head, ...cells] = JSON.parse(readFileSync(file, "utf8"));
    for (const r of cells) {
        const key = `${head.engine} ${r.tree} ${r.mode}`;
        tally[key] ??= { pass: 0, fail: 0, error: 0 };
        if (r.error) { tally[key].error++; lines.push(`${key} ${r.width} ${r.scheme} ${r.motion} ERROR ${r.error.slice(0, 120)}`); continue; }
        if (r.mode === "type") {
            const v = Object.entries(r.read).filter(([k]) => !["coarse", "innerWidth"].includes(k));
            const min = Math.min(...v.map(([, n]) => n));
            const ok = r.touch || r.width < 768 ? min >= 13.995 : true;
            tally[key][ok ? "pass" : "fail"]++;
            lines.push(`${key} ${r.width} ${r.touch ? "touch" : "mouse"} coarse=${r.read.coarse} ${ok ? "PASS" : "FAIL"} ${v.map(([k, n]) => `${k}=${n}`).join(" ")}`);
            continue;
        }
        const { rest, end, frames } = r;
        const full = r.motion === "full";
        const why = [];
        const marks = frames.filter((f) => f.mx != null).length;
        const startX = frames.find((f) => f.mx != null)?.mx ?? null;
        const endX = end.mark?.x ?? null;
        const mid = frames.filter((f) => f.mx != null && startX != null && endX != null && Math.min(f.mx, ...[]) !== null &&
            f.mx > Math.min(startX, endX) + 1 && f.mx < Math.max(startX, endX) - 1).length;
        const dotOk = !rest.dot || (T(rest.dot.bg) && T(end.dot.bg) && frames.every((f) => f.dotBg == null || T(f.dotBg)));
        // On the seat: centred on it (1 px) and inside its box. A seat that clips its fill to its
        // content box (a tab control) has its plate, and so the mark, inset from its border box.
        const onSeat = (q) => q.mark && q.seat && near(q.mark.x + q.mark.w / 2, q.seat.x + q.seat.w / 2) &&
            near(q.mark.y + q.mark.h / 2, q.seat.y + q.seat.h / 2) && q.mark.w <= q.seat.w + 1 && q.mark.h <= q.seat.h + 1;
        if (r.mode === "nested") {
            const lb = (q) => (q.mark ? `mark ${q.mark.w}x${q.mark.h} ${q.mark.display}` : "no mark");
            const fact = `marked rest=${rest.marked} end=${end.marked}; rest ${lb(rest)}; end ${lb(end)}; end link ${end.link?.text} bg=${end.link?.bg}; dot ${dotOk ? "transparent" : "painted " + end.dot?.bg}`;
            tally[key].facts ??= new Set();
            tally[key].facts.add(`${r.motion}: marked=${end.marked}, link ${T(end.link?.bg) ? "unfilled" : "filled"}, dot ${dotOk ? "clear" : "painted"}`);
            lines.push(`${key} ${r.width} ${r.scheme} ${r.motion} FACTS | ${fact}`);
            continue;
        }
        if (r.mode === "atlas" || r.mode === "pagerseat") {
            if (rest.marked || rest.mark || end.marked || end.mark || marks > 0 || frames.some((f) => f.marked)) why.push(`mark(rest=${!!rest.mark},frames=${marks},end=${!!end.mark})`);
            if (!dotOk) why.push(`dot-painted(${rest.dot?.bg}/${end.dot?.bg})`);
            if (!near(rest.worm?.dx, 0) || !near(end.worm?.dx, 0)) why.push(`worm-off(${rest.worm?.dx},${end.worm?.dx})`);
        } else if (r.mode === "alone") {
            if (rest.marked || rest.mark || end.marked || end.mark || marks > 0) why.push(`mark(rest=${!!rest.mark},frames=${marks},end=${!!end.mark})`);
            if (rest.step?.bg !== OWN || end.step?.bg !== OWN || frames.some((f) => f.stepBg != null && f.stepBg !== OWN)) why.push(`step-lost(${rest.step?.bg}/${end.step?.bg})`);
        } else {
            if (!rest.marked || !end.marked) why.push("unmarked");
            if (full) {
                if (!onSeat(rest) || !onSeat(end)) why.push(`off-seat(rest ${rest.mark?.x}/${rest.seat?.x} ${rest.mark?.w}/${rest.seat?.w}; end ${end.mark?.x}/${end.seat?.x})`);
                if (mid < 3) why.push(`no-glide(mid=${mid})`);
                if (rest.mark?.display === "none") why.push("mark-hidden");
                const fills = [rest.seat?.bg, end.seat?.bg, ...frames.map((f) => f.seatBg)].filter((b) => b != null && !T(b));
                if (fills.length) why.push(`seat-filled-under-mark(${fills.length})`);
            } else {
                if (rest.mark && rest.mark.display !== "none") why.push("mark-drawn-under-reduce");
                if (T(end.seat?.bg)) why.push("seat-unpainted");
                const seen = new Set(frames.map((f) => f.seatBg)).size;
                if (seen < 3) why.push(`seat-plate-cut(${seen} values)`);
            }
            if (!dotOk) why.push(`dot-painted(${rest.dot?.bg}/${end.dot?.bg})`);
            if (r.mode === "composite" && (rest.step?.bg !== OWN || end.step?.bg !== OWN || frames.some((f) => f.stepBg != null && f.stepBg !== OWN)))
                why.push(`step-lost(${rest.step?.bg}/${end.step?.bg})`);
        }
        const ok = why.length === 0;
        tally[key][ok ? "pass" : "fail"]++;
        const facts = [
            rest.mark ? `mark ${rest.mark.w}x${rest.mark.h} r=${rest.mark.r} ${rest.mark.display}` : "no mark",
            rest.dot ? `dot ${rest.dot.w}x${rest.dot.h} bg=${rest.dot.bg}` : "",
            rest.seat ? `seat ${rest.seat.text} ${rest.seat.w}x${rest.seat.h} r=${rest.seat.r}` : "",
            r.mode !== "alone" && r.mode !== "atlas" ? `glide ${mid}/${frames.length}` : `frames ${frames.length}`,
            end.seat ? `end-seat-bg=${end.seat.bg}` : "",
        ].filter(Boolean).join("; ");
        lines.push(`${key} ${r.width} ${r.scheme} ${r.motion} ${ok ? "PASS" : "FAIL " + why.join(", ")} | ${facts}`);
    }
}
console.log(lines.join("\n"));
console.log("\ncounts:");
for (const [k, v] of Object.entries(tally)) console.log(`${k}: ${v.facts ? [...v.facts].join("; ") : `${v.pass} pass, ${v.fail} fail${v.error ? `, ${v.error} error` : ""}`}`);
