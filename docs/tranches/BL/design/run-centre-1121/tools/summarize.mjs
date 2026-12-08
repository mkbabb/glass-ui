// summarize.mjs <probe.json>...: each cell's reading, base against cure, with the cell's verdict
// on the cure (GREEN) and on the base (RED where the base misses). A centring cell holds when
// the seat it names is within 1 px of the port's centre; a glide holds when no frame jumps.
import { readFileSync } from "node:fs";

const ok = (d) => d != null && Math.abs(d) <= 1;
const rows = [];
for (const file of process.argv.slice(2)) {
    const r = JSON.parse(readFileSync(file, "utf8"));
    const trees = [...new Set(Object.keys(r.cells).map((k) => k.split("|")[0]))];
    const [base, cure] = trees.includes("base") ? ["base", trees.find((t) => t !== "base")] : trees;
    const contexts = [...new Set(Object.keys(r.cells).map((k) => k.split("|")[1]))];
    const scenes = [...new Set(Object.keys(r.cells).map((k) => k.split("|")[2]))];
    for (const ctx of contexts) {
        for (const s of scenes) {
            const b = r.cells[`${base}|${ctx}|${s}`] ?? [];
            const c = r.cells[`${cure}|${ctx}|${s}`] ?? [];
            for (const cc of c) {
                const bb = b.find((x) => x.cell === cc.cell) ?? {};
                let verdict;
                let base_;
                if (cc.skipped) {
                    verdict = `n/a (${cc.skipped})`;
                } else if (cc.cell === "error" || cc.cell === "errors") {
                    verdict = `ERROR ${JSON.stringify(cc).slice(0, 160)}`;
                } else if (cc.cell.startsWith("fit")) {
                    verdict = cc.fits && cc.stable && cc.sha === bb.sha ? "GREEN" : "MISS";
                    base_ = `sha ${bb.sha} ${cc.sha}, fits ${bb.fits}/${cc.fits}, stable ${bb.stable}/${cc.stable}, after ${bb.css?.after}/${cc.css?.after}`;
                } else if (cc.cell === "touch-defer") {
                    verdict = cc.downMoves === 0 && ok(cc.delta) && !cc.travel.jump ? "GREEN" : "MISS";
                    base_ = `down moves ${bb.downMoves}/${cc.downMoves}, delta ${bb.delta}/${cc.delta}`;
                } else if (cc.cell === "wheel-mid-glide" || cc.cell === "swipe-mid-glide") {
                    verdict = cc.snap === "" && ok(cc.delta) ? "GREEN" : "MISS";
                    base_ = `near ${bb.near}/${cc.near} delta ${bb.delta}/${cc.delta} snap '${cc.snap}'`;
                } else if (/-wheel-/.test(cc.cell)) {
                    verdict = Math.abs(cc.moved) > 1 && ok(cc.delta) ? "GREEN" : "MISS";
                    base_ = `moved ${bb.moved}/${cc.moved} delta ${bb.delta}/${cc.delta}`;
                } else if (cc.cell.startsWith("key-") && cc.focus === 0) {
                    verdict = "n/a (focus on a capsule seat)";
                } else {
                    const glide = cc.travel && cc.travel.jump;
                    verdict = ok(cc.delta) && !glide ? "GREEN" : "MISS";
                    base_ = `delta ${bb.delta}/${cc.delta}` + (cc.travel ? `, travel ${cc.travel.moves}f ${cc.travel.ms}ms big ${cc.travel.big} jump ${cc.travel.jump} held ${cc.travel.heldSnap}` : "");
                }
                const red = bb.delta != null ? (ok(bb.delta) ? "base holds" : "base RED") : bb.sha != null ? (bb.sha === cc.sha ? "same pixels" : "pixels differ") : "";
                rows.push([r.engine, ctx, s, cc.cell, verdict, red, base_ ?? ""]);
            }
        }
    }
}
for (const row of rows) console.log(row.join(" | "));
const tally = {};
for (const [engine, , , , v] of rows) {
    const k = `${engine} ${v.split(" ")[0]}`;
    tally[k] = (tally[k] ?? 0) + 1;
}
console.log(JSON.stringify(tally));
