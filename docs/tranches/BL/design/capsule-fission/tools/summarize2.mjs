// summarize2.mjs <witness.json>...: round 2's summary, from round 1's (summarize.mjs). One
// row per engine, context and tree, each criterion GREEN or RED by the thresholds below,
// written as TSV to stdout. Round 2 reads the page with hold=none (a default Popover, no
// hold of the page's), so `popover` changes; people=N runs have no popover ("-").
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
//   popover  open on the trigger; on a fine pointer the idle window folds the dock under
//            it and the fold closes it (OPEN-LIVE where the folded seat stays live, as
//            on 11.2.0, RED where it stays open over a hidden seat); on a coarse pointer
//            the dock stays open under it and Escape closes it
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
        const people = !r.popover;
        const capIn = (aria) => (people ? /Mike Babb/ : /Theme|Music/).test(aria);
        const room = Math.abs(r.folded.room) <= 0.5;
        const folded = !r.folded.seatShown && r.folded.seatInert && !r.folded.stops.some((s) => (people ? /Mike Babb/ : /Theme|Music/).test(s)) && !capIn(r.foldedAria);
        const open = r.open.seatShown && !r.open.seatInert && (people ? /Mike Babb/.test(r.openAria) : /Theme/.test(r.openAria) && /Music/.test(r.openAria));
        const runs = [r.expand, r.fold, r.revExpand, r.revFold];
        const lawMax = Math.max(...runs.map((s) => abs(s.law)));
        const drift = Math.max(...runs.map((s) => s.centreDrift ?? 0));
        const law = reduce ? null : lawMax <= 1 && drift <= 0.5;
        const seatStep = Math.max(...runs.map((s) => s.seat.step));
        const travel = Math.max(...[r.expand, r.fold].map((s) => s.seatTravel ?? 0));
        // The capsule's glass at its open place, read again from the frames without the
        // fade's `hold` copy: that copy is clipped to where the glass covers the same place
        // before and after (dockMorphMeasure.ts, `roundedPath(overlap, ...)`), and held at
        // full strength there by design, so its box is not the capsule's open place. The
        // probe's own `capGlass` counted it, which read a step of 1 wherever the folded plate
        // overlaps the open capsule (three and six seats at 390).
        const openCap = r.openGeom?.cap;
        const near = (a, b) => !!a && !!b && a.every((v, i) => Math.abs(v - b[i]) <= 1.5);
        const glassOf = (frames) => {
            let step = 0;
            const g = frames.map((f) => Math.max(near(f.cap, openCap) ? f.capS : 0, ...f.copies.filter((c) => c.k !== "hold" && near(c.box, openCap)).map((c) => c.s)));
            for (let i = 1; i < g.length; i++) step = Math.max(step, Math.abs(g[i] - g[i - 1]));
            return +step.toFixed(2);
        };
        const glass = r.expandFrames && r.foldFrames ? Math.max(glassOf(r.expandFrames), glassOf(r.foldFrames)) : Math.max(...[r.expand, r.fold].map((s) => s.capGlass.step));
        const red = reduce ? seatStep <= 0.34 && travel <= 0.5 && glass <= 0.34 : null;
        const fit = r.openFit ? `fit run ${r.openFit.runPort}/${r.openFit.runContent} seats in port ${r.openFit.runSeatsInPort}, capsule seats in view ${r.openFit.capSeatsInView}/${r.openFit.capSeats}` : "";
        const press = r.seatPress.presses === 1 && Math.abs(r.seatPress.moved) <= 0.5 && r.seatPress.posture === "e";
        const P = r.popover;
        const pop = !P
            ? null
            : !P.at.open
              ? "RED"
              : coarse
                ? (P.held.open && P.held.posture === "e" && !P.closed.open ? "GREEN" : "RED")
                : P.held.posture !== "c"
                  ? "NOFOLD"
                  : !P.held.open
                    ? "GREEN"
                    : P.held.seatShown === false || P.closed?.seatShown === false
                      ? "RED"
                      : "OPEN-LIVE";
        const focus = r.refolded.active === "summary" && r.escape.posture === "c" && r.escape.active === "summary";
        const d = r.dwell;
        const dwell = !d ? null : coarse ? d.opened === "e" && d.afterAway === "c" : d.opened === "e" && d.afterLeave500 === "e" && d.afterIdle === "c";
        const readings = [
            `room ${r.folded.room}`,
            `stops ${r.folded.stops.join("+")}`,
            reduce ? `seat step ${seatStep} travel ${travel} glass ${glass}` : `law ${lawMax} drift ${drift} bud0 ${r.expand.firstBud}/${r.lawRef.r0}`,
            `seats at the expand's ends ${JSON.stringify(r.expand.seatEnds)}`,
            P ? `pop dx ${P.at.dx} after idle ${JSON.stringify({ open: P.held.open, posture: P.held.posture })}` : "",
            `fold focus ${r.foldFrom.active}->${r.refolded.active}`,
            `escape ${r.escape.posture}/${r.escape.active}`,
            d ? `dwell ${JSON.stringify(d)}` : "",
            fit,
            r.errors?.length ? `errors ${r.errors.length}` : "",
        ].filter(Boolean).join("; ");
        console.log([j.engine, r.context, r.tree, ok(room), ok(folded), ok(open), law === null ? "-" : ok(law), red === null ? "-" : ok(red), ok(press), pop ?? "-", ok(focus), dwell === null ? "-" : ok(dwell), readings].join("\t"));
    }
}
