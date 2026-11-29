// r3-read.mjs <data-dir>: round 3's readings from r3-probe.mjs's files
// (<data-dir>/r3-{chromium,webkit}-{base,cure,cure2}.json): the close of atlas's structure,
// the fold frame by frame, and the boxes at rest against round 2's.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const dir = process.argv[2] ?? ".";
const runs = {};
for (const engine of ["chromium", "webkit"])
    for (const tree of ["base", "cure", "cure2"]) {
        const file = join(dir, `r3-${engine}-${tree}.json`);
        if (existsSync(file)) runs[`${engine}-${tree}`] = JSON.parse(readFileSync(file, "utf8"));
    }
const movingMs = (series) => {
    const moving = series.filter((f) => f.mv > 0);
    return moving.length ? +(moving.at(-1).ft - moving[0].ft).toFixed(0) : 0;
};
// The fold's judge, as r3-probe.mjs's judgeFold (re-run here on every run's frames, so runs
// probed before the judge's allowance took the painted width beside the column read alike).
// Two corrections to what the sampler hands back. The sampler reads a frame in a task posted
// from its rAF callback; when the engine runs the next frame first, that task reads the next
// frame. A run whose readings carry the sampler's frame count (fc) gives the frames between two
// readings exactly; for a run without it, m readings under one stamp are taken as m frames. And WebKit reports a header cell whose width is 0 as 33,554,432 px wide while
// the table does not overflow; such a cell's width is read as the viewport less the others.
function merged(series) {
    const out = [];
    for (const f of series) {
        const last = out.at(-1);
        if (last && last.ft === f.ft) {
            last.frames += 1;
            Object.assign(last, f, { frames: last.frames });
        } else out.push({ ...f, frames: 1 });
    }
    // A run that carries the sampler's frame count gives the frames between readings exactly.
    if (out.every((f) => f.fc !== undefined))
        out.forEach((f, i) => (f.frames = i === 0 ? 1 : Math.max(1, f.fc - out[i - 1].fc)));
    for (const f of out) {
        const total = f.ws.reduce((x, y) => x + y, 0);
        f.ws = f.ws.map((w) => (f.cw != null && w > f.cw + 1 ? Math.max(0, +(f.cw - (total - w)).toFixed(2)) : w));
    }
    return out;
}
function judge(raw, { bound, swap }) {
    const series = merged(raw);
    const steps = [];
    const vanished = [];
    const appeared = [];
    for (let i = 1; i < series.length; i++) {
        const a = series[i - 1];
        const b = series[i];
        if (b.n < a.n) vanished.push({ leftWidth: +a.ws.slice(b.n).reduce((x, y) => x + y, 0).toFixed(2), leftOpacity: a.os.at(-1) });
        if (b.n > a.n) appeared.push({ newWidth: +b.ws.slice(a.n).reduce((x, y) => x + y, 0).toFixed(2), newOpacity: b.os.at(-1) });
        const n = Math.min(a.n, b.n);
        let max = 0;
        for (let c = 0; c < n; c++) max = Math.max(max, Math.abs(b.ws[c] - a.ws[c]));
        const beside = Math.max(...a.ws.slice(1, n - 1), ...b.ws.slice(1, n - 1));
        const allow = bound * beside * b.frames + 0.5;
        steps.push({ ms: +(b.ft - a.ft).toFixed(1), frames: b.frames, max: +max.toFixed(2), allow: +allow.toFixed(2), over: +(max / allow).toFixed(3), host: b.cw !== a.cw });
    }
    const judged = (swap ? steps.slice(1) : steps).filter((x) => !x.host);
    const worst = judged.reduce((m, x) => (x.over > (m?.over ?? -1) ? x : m), null);
    const movingFrames = series.filter((f) => f.mv > 0).length;
    const overflow = series.filter((f) => f.sw != null && f.sw > f.cw + 1).length;
    const held = overflow === 0 && vanished.every((v) => v.leftWidth <= 1.5) && appeared.every((v) => v.newWidth <= 1.5) && (!worst || worst.over <= 1) && movingFrames >= 3;
    const mergedFrames = series.filter((f) => f.frames > 1).length;
    return { frames: series.length, mergedFrames, movingFrames, overflow, vanished, appeared, swapStep: swap ? steps[0] : undefined, worst, held };
}
const row = (cols) => `| ${cols.join(" | ")} |`;
const j = (v) => JSON.stringify(v);
console.log("versions:", Object.entries(runs).map(([k, r]) => `${k} ${r.version}`).join(", "));

console.log("\n### The close of atlas's structure\n");
console.log(row(["run", "cell", "verdict", "plate after the close's flush, next frame", "close frames (moved)", "first moved", "last moved", "monotone", "worst step / exit bound", "leave-finished", "address after", "scrim point"]));
console.log(row(Array(12).fill("---")));
for (const [r, d] of Object.entries(runs)) {
    if (r.endsWith("cure2")) continue;
    for (const [n, c] of Object.entries(d.cells)) {
        if (!/^(dialog|sheet)-/.test(n)) continue;
        if (c.error) {
            console.log(row([r, n, "ERROR " + c.error.slice(0, 80), "", "", "", "", "", "", "", "", ""]));
            continue;
        }
        const s = (m) =>
            m ? (n.startsWith("sheet") ? `top ${m.top}, seen ${m.seen}, o ${m.o}` : `centre ${m.centreOfTravel}, w ${m.widthOfChange}, h ${m.heightOfChange}, o ${m.o}`) : "—";
        console.log(
            row([
                r,
                n,
                c.verdict,
                c.tick ? `${c.tick.afterFlush}, ${c.tick.nextFrame}` : "—",
                `${c.closeFrames} (${c.movedFrames})`,
                s(c.firstMoved),
                s(c.lastMoved),
                c.monotone,
                c.worstClose ? `${c.worstClose.over} (${c.worstClose.ms} ms)` : "—",
                c.leaves,
                c.url.replace("?am=r3-dialog&", "") || "(none)",
                c.how === "scrim" ? j(c.closeAction).slice(0, 60) : "",
            ]),
        );
    }
}

console.log("\n### The fold\n");
console.log(row(["run", "cell", "phase", "verdict", "readings (moving)", "overflow frames", "column left at width, opacity", "column came in at width, opacity", "swap frame's largest step px", "step nearest its allowance: px (frame ms) / allowed px = share", "moving ms (first to last moving frame)", "rows: largest overlap, gap px"]));
console.log(row(Array(12).fill("---")));
for (const [r, d] of Object.entries(runs))
    for (const [n, c] of Object.entries(d.cells)) {
        if (!n.startsWith("fold")) continue;
        if (c.error) {
            console.log(row([r, n, "ERROR " + c.error.slice(0, 80), "", "", "", "", "", "", "", "", ""]));
            continue;
        }
        for (const [p, ph] of Object.entries(c.phases)) {
            const x = judge(ph.series, { bound: c.reduced ? c.bound.reduced : c.bound.dock, swap: p.startsWith("grain") });
            const ov = ph.series.some((f) => f.ov != null) ? `${Math.max(...ph.series.map((f) => f.ov ?? 0))}, ${Math.max(...ph.series.map((f) => f.gp ?? 0))}` : "—";
            console.log(
                row([
                    r,
                    n,
                    p,
                    x.held ? "held" : "FAILS",
                    `${x.frames} (${x.movingFrames})${x.mergedFrames ? `, ${x.mergedFrames} read late` : ""}`,
                    x.overflow,
                    x.vanished.map((v) => `${v.leftWidth}, ${v.leftOpacity}`).join("; ") || "—",
                    x.appeared.map((v) => `${v.newWidth}, ${v.newOpacity}`).join("; ") || "—",
                    x.swapStep ? x.swapStep.max : "—",
                    x.worst ? `${x.worst.max} (${x.worst.ms}${x.worst.frames > 1 ? `, ${x.worst.frames} frames` : ""}) / ${x.worst.allow} = ${x.worst.over}` : "—",
                    movingMs(ph.series),
                    ov,
                ]),
            );
        }
    }

console.log("\n### Boxes at rest, round 3 against round 2 (every header cell, the first 8 rows' cells)\n");
const flat = (b) => [...b.heads.flat(), ...b.rows.flat(2), ...(b.viewport ?? [])];
for (const engine of ["chromium", "webkit"]) {
    const a = runs[`${engine}-cure`];
    const b = runs[`${engine}-cure2`];
    if (!a || !b) continue;
    for (const [n, c] of Object.entries(a.cells)) {
        if (!n.startsWith("fold") || c.error || b.cells[n]?.error || !b.cells[n]) continue;
        const pairs = [["start", c.boxes0, b.cells[n].boxes0], ...Object.keys(c.phases).map((p) => [p, c.phases[p].boxes, b.cells[n].phases[p]?.boxes])];
        for (const [p, x, y] of pairs) {
            if (!x || !y) continue;
            const fx = flat(x);
            const fy = flat(y);
            let diff = 0;
            let count = Math.max(fx.length, fy.length);
            for (let i = 0; i < count; i++) diff = Math.max(diff, Math.abs((fx[i] ?? NaN) - (fy[i] ?? NaN)) || (fx[i] === fy[i] ? 0 : Infinity));
            console.log(`${engine} ${n} ${p}: ${x.heads.length} heads, ${x.rows.length} rows; numbers ${fx.length} vs ${fy.length}; largest difference ${diff} px; folded ${j(x.folded)} vs ${j(y.folded)}`);
        }
    }
}

console.log("\n### Frame series, the 7-to-6 edge (the last three header widths, the last header's opacity)\n");
for (const [r, d] of Object.entries(runs))
    for (const n of ["fold-resize-1440", "fold-grain-1440", "fold-rm-1440"]) {
        const c = d.cells[n];
        if (!c || c.error) continue;
        for (const [p, ph] of Object.entries(c.phases)) {
            const t0 = ph.series[0]?.ft ?? 0;
            console.log(`${r} ${n} ${p}: ` + ph.series.slice(0, 40).map((f) => `${(f.ft - t0).toFixed(0)}ms ${f.n}:${f.ws.slice(-3).join("/")} o${f.os.at(-1)}`).join(" | "));
        }
    }
