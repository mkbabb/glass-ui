// summarize.mjs <witness.json>...: one row per engine, context and tree, each criterion
// GREEN or RED by the thresholds below, written as TSV to stdout.
//   room     the folded dock's box against its twin with no capsule: |room| <= 0.5 px
//   folded   the capsule's seats folded: not painted, inert, no Tab stop, not in the
//            accessibility tree
//   open     open: painted, live, in the tree
//   law      full motion: every frame of the expand, the fold and both reversals within
//            1 px of the scalar's law (silhouette ends, bud from the rest corner, gap), and
//            the silhouette's centre within 0.5 px through all of them
//   reduce   reduced motion: the seats' strength moves at most 0.34 a frame, they do not
//            move while painted (<= 0.5 px), and the capsule's glass at its open place
//            moves at most 0.34 a frame
//   press    a capsule seat's press: the seat's act once, the dock open and still
//   popover  open on the trigger, the dock held open while it is, closed by Escape
//   focus    focus on a capsule seat as the dock folds (a fold, an Escape) ends on the
//            folded face
//   dwell    fine: hover opens, the leave after a capsule press keeps the idle window, the
//            idle window folds; coarse: a press opens, a press away folds
import { readFileSync } from "node:fs";

const files = process.argv.slice(2);
const ok = (b) => (b ? "GREEN" : "RED");
const abs = (o) => Math.max(...Object.values(o ?? {}).map((v) => Math.abs(v ?? 0)));
const head = ["engine", "context", "tree", "room", "folded", "open", "law", "reduce", "press", "popover", "focus", "dwell", "readings"];
console.log(head.join("\t"));
for (const file of files) {
    const j = JSON.parse(readFileSync(file, "utf8"));
    for (const r of j.results) {
        if (r.error) {
            console.log([j.engine, r.context, r.tree, `ERROR ${r.error.slice(0, 80)}`].join("\t"));
            continue;
        }
        const reduce = r.context.endsWith("reduce");
        const coarse = r.context.includes("coarse");
        const capIn = (aria) => /Theme|Music/.test(aria);
        const room = Math.abs(r.folded.room) <= 0.5;
        const folded = !r.folded.seatShown && r.folded.seatInert && !r.folded.stops.some((s) => /Theme|Music/.test(s)) && !capIn(r.foldedAria);
        const open = r.open.seatShown && !r.open.seatInert && /Theme/.test(r.openAria) && /Music/.test(r.openAria);
        const runs = [r.expand, r.fold, r.revExpand, r.revFold];
        const lawMax = Math.max(...runs.map((s) => abs(s.law)));
        const drift = Math.max(...runs.map((s) => s.centreDrift ?? 0));
        const law = reduce ? null : lawMax <= 1 && drift <= 0.5;
        const seatStep = Math.max(...runs.map((s) => s.seat.step));
        const travel = Math.max(...[r.expand, r.fold].map((s) => s.seatTravel ?? 0));
        const glass = Math.max(...[r.expand, r.fold].map((s) => s.capGlass.step));
        const red = reduce ? seatStep <= 0.34 && travel <= 0.5 && glass <= 0.34 : null;
        const press = r.seatPress.presses === 1 && Math.abs(r.seatPress.moved) <= 0.5 && r.seatPress.posture === "e";
        const pop = r.popover.at.open && r.popover.held.open && r.popover.held.posture === "e" && !r.popover.closed.open;
        const focus = r.refolded.active === "summary" && r.escape.posture === "c" && r.escape.active === "summary";
        const d = r.dwell;
        const dwell = !d ? null : coarse ? d.opened === "e" && d.afterAway === "c" : d.opened === "e" && d.afterLeave500 === "e" && d.afterIdle === "c";
        const readings = [
            `room ${r.folded.room}`,
            `stops ${r.folded.stops.join("+")}`,
            reduce ? `seat step ${seatStep} travel ${travel} glass ${glass}` : `law ${lawMax} drift ${drift} bud0 ${r.expand.firstBud}/${r.lawRef.r0}`,
            `seats at the expand's ends ${JSON.stringify(r.expand.seatEnds)}`,
            `pop dx ${r.popover.at.dx}`,
            `fold focus ${r.foldFrom.active}->${r.refolded.active}`,
            `escape ${r.escape.posture}/${r.escape.active}`,
            d ? `dwell ${JSON.stringify(d)}` : "",
            r.errors?.length ? `errors ${r.errors.length}` : "",
        ].filter(Boolean).join("; ");
        console.log([j.engine, r.context, r.tree, ok(room), ok(folded), ok(open), law === null ? "-" : ok(law), red === null ? "-" : ok(red), ok(press), ok(pop), ok(focus), dwell === null ? "-" : ok(dwell), readings].join("\t"));
    }
}
