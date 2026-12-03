// analyze-film.mjs <film.json> [threshold px]: reads a film's drawn frames and prints, per
// cell, the frame intervals, the park gaps, and the frame-to-frame steps of the goo's
// alpha-weighted centroid (px), its covered area (%) and its edge (the median and the
// share of the 90 rays that moved more than 3 px), with the largest steps and their time
// from mount. Writes <film>.summary.json beside it.
import { readFileSync, writeFileSync } from "node:fs";

const [file, thrArg] = process.argv.slice(2);
const THR = Number(thrArg ?? "1");
const film = JSON.parse(readFileSync(file, "utf8"));
const q = (xs, p) => {
    if (!xs.length) return 0;
    const s = [...xs].sort((a, b) => a - b);
    return s[Math.min(s.length - 1, Math.floor(p * (s.length - 1)))];
};
const r2 = (n) => Math.round(n * 100) / 100;
const out = { engine: film.engine, label: film.label, browserVersion: film.browserVersion, cells: {} };
for (const [cfg, cell] of Object.entries(film.cells)) {
    const F = cell.frames;
    const steps = [];
    for (let i = 1; i < F.length; i++) {
        const a = F[i - 1];
        const b = F[i];
        const dt = b.t - a.t;
        const dC = Math.hypot(b.cx - a.cx, b.cy - a.cy);
        const dA = a.a ? (100 * (b.a - a.a)) / a.a : 0;
        const dr = b.r.map((v, k) => Math.abs(v - a.r[k]));
        const moved = dr.filter((v) => v > 3).length / dr.length;
        steps.push({ i, t: r2(b.t - cell.mountAt), dt: r2(dt), dC: r2(dC), dA: r2(dA), drMed: r2(q(dr, 0.5)), drMax: r2(Math.max(...dr)), moved: r2(moved) });
    }
    const dts = steps.map((s) => s.dt);
    const gaps = steps.filter((s) => s.dt > 50);
    const big = steps.filter((s) => s.dC > THR || Math.abs(s.dA) > 3 || s.moved > 0.1);
    const summary = {
        renderer: cell.renderer,
        status: cell.status.at(-1),
        frames: F.length,
        raf: cell.raf.length,
        errors: cell.errors,
        dt: { median: r2(q(dts, 0.5)), p95: r2(q(dts, 0.95)), max: r2(Math.max(0, ...dts)) },
        gaps: gaps.length,
        dC: { median: r2(q(steps.map((s) => s.dC), 0.5)), p95: r2(q(steps.map((s) => s.dC), 0.95)), p99: r2(q(steps.map((s) => s.dC), 0.99)), max: r2(Math.max(0, ...steps.map((s) => s.dC))) },
        dA: { p95: r2(q(steps.map((s) => Math.abs(s.dA)), 0.95)), max: r2(Math.max(0, ...steps.map((s) => Math.abs(s.dA)))) },
        drMed: { median: r2(q(steps.map((s) => s.drMed), 0.5)), p95: r2(q(steps.map((s) => s.drMed), 0.95)), max: r2(Math.max(0, ...steps.map((s) => s.drMed))) },
        steps: big.length,
        top: [...steps].sort((x, y) => y.dC - x.dC).slice(0, 12),
        bigSteps: big.slice(0, 60),
    };
    out.cells[cfg] = summary;
    console.log(`\n== ${film.engine} ${film.label} ${cfg}: ${F.length} frames, renderer ${cell.renderer}, ${JSON.stringify(summary.status)}`);
    console.log(`dt ms ${JSON.stringify(summary.dt)}, gaps>50ms ${gaps.length}, errors ${cell.errors.length}`);
    console.log(`centroid step px ${JSON.stringify(summary.dC)}; area step % ${JSON.stringify(summary.dA)}; edge median step px ${JSON.stringify(summary.drMed)}`);
    console.log(`steps over the line (centroid > ${THR} px, area > 3 %, or > 10 % of rays > 3 px): ${big.length}`);
    for (const s of big.slice(0, 40)) console.log(`  t ${s.t} ms dt ${s.dt} centroid ${s.dC} px area ${s.dA} % edge med ${s.drMed} max ${s.drMax} rays>3px ${s.moved}`);
}
writeFileSync(file.replace(/\.json$/, ".summary.json"), JSON.stringify(out, null, 1));
