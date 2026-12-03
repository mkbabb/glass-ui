// summary.mjs <probe.json> [paint.json]: one line per cell kind and target from a probe run, and the paint
// readings' tint boxes. Reads only.
import { readFileSync } from "node:fs";

const [probePath, paintPath] = process.argv.slice(2);
const rows = JSON.parse(readFileSync(probePath, "utf8"));
const meta = rows.find((r) => r.witness === "meta");
console.log(`${meta.engine} ${meta.version}`);
const by = new Map();
for (const r of rows) {
    if (r.witness === "meta") continue;
    const k = `${r.witness} ${r.target}`;
    if (!by.has(k)) by.set(k, []);
    by.get(k).push(r);
}
const range = (xs) => {
    const v = xs.filter((x) => x != null);
    if (!v.length) return "none";
    const lo = Math.min(...v);
    const hi = Math.max(...v);
    return lo === hi ? `${lo}` : `${lo} to ${hi}`;
};
for (const [k, rs] of by) {
    const pass = rs.filter((r) => r.pass).length;
    const w = rs[0].witness;
    let detail = "";
    if (w === "rest" || w === "slow" || w === "restSearch" || w === "restSwitchS")
        detail = `opened ${range(rs.map((r) => r.openedMsAfterArrival))} ms after arrival; toggle moved ${range(rs.map((r) => r.toggleMovedPx))} px; flips ${range(rs.map((r) => r.flips))}; click on ${[...new Set(rs.flatMap((r) => r.clickOn))].join(", ")}${w === "restSearch" ? `; Search presses ${range(rs.map((r) => r.searchPresses))}` : ""}`;
    else if (w === "face") detail = `opened ${range(rs.map((r) => r.openedMsAfterArrival))} ms after arrival`;
    else if (w === "crossEF") detail = `folded on the switch ${rs.filter((r) => r.foldedOnSwitch).length}/${rs.length}; opened ${range(rs.map((r) => r.openedMsAfterMoveToFace))} ms after the move onto the face`;
    else if (w === "crossFE") detail = `into the dock to the switch ${range(rs.map((r) => r.inToSwitchMs ?? r.faceToSwitchMs))} ms, inside the wait in ${rs.filter((r) => r.premise ?? (r.faceToSwitchMs < 60)).length}/${rs.length}; opened ${range(rs.map((r) => r.openedMsAfterFace))} ms after the face; flips ${range(rs.map((r) => r.flips))}; click on ${[...new Set(rs.flatMap((r) => r.clickOn))].join(", ")}`;
    else if (w === "tap") detail = `coarse ${rs.every((r) => r.coarse)}; switch toggled ${rs.filter((r) => r.switchToggled).length}, folded throughout ${rs.filter((r) => r.switchFoldedThroughout).length}; face opened ${rs.filter((r) => r.faceOpened).length}`;
    else if (w === "invite") {
        const held = rs.map((r) => Math.min(...Object.values(r.hoverHeld ?? { x: 0 })));
        detail = `worst ${range(rs.map((r) => r.worstPx))} px; plate ${range(rs.map((r) => r.plate?.d ?? 0))} px; moved frames ${range(rs.map((r) => r.movedFrames))} of ${range(rs.map((r) => r.frames))}; fewest hovered frames per seat ${range(held)}`;
    }
    const errors = rs.filter((r) => r.error);
    if (errors.length) detail += `; ${errors.length} cell(s) failed to run: ${[...new Set(errors.map((r) => r.error))].join(" | ")}`;
    console.log(`${k}: ${pass}/${rs.length} pass; ${detail}`);
}
if (paintPath) {
    const paint = JSON.parse(readFileSync(paintPath, "utf8"));
    console.log(`paint: ${paint[0].engine} ${paint[0].version}`);
    for (const r of paint.slice(1)) {
        const p = r.read;
        console.log(
            `${r.target} ${r.w} ${r.scheme} ${r.seat}: ` +
                (p
                    ? `tint ${p.changed.join(",")}; ${p.belowPlateTop} below the plate's top, ${p.abovePlateBottom} above its bottom; centre ${p.centreBelowPlateCentre} below the plate's, ${p.centreBelowSeatCentre} below the seat's`
                    : "no change") +
                `; clip ${r.clip}; plate moved ${r.plate.some((v, i) => Math.abs(v - r.plateAfter[i]) > 0.01)}`,
        );
    }
}
