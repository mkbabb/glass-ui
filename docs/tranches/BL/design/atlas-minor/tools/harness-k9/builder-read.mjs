// builder-read.mjs: the builder's Dialog cells (tools/harness/probe.mjs) judged again on the
// 30 Hz clock. The probe judges each pair of readings against one 60 Hz frame of the clock in
// play, which held while the clock covered at most 16.7 ms a frame. The clock now covers its
// frame's interval held to 33.3 ms, and the probe's reading in a frame's callback can land on
// either side of the clock's own callback, so a pair can carry the step of the frame beside it.
// Each pair is allowed what the clock covers in the longest of its interval and its neighbours',
// held to one 30 Hz frame.
//   node builder-read.mjs <builder-*.json>...
import { readFileSync } from "node:fs";
import { span30 } from "./judge-fold.mjs";
for (const file of process.argv.slice(2)) {
    const d = JSON.parse(readFileSync(file, "utf8"));
    for (const [cell, c] of Object.entries(d.cells ?? {})) {
        if (!cell.startsWith("dialog") || !c.centers) continue;
        const reduced = cell.includes("-rm-");
        const judge = (phase) => {
            const s = c.centers[phase];
            const o = c.opacities[phase];
            const b = c.clock?.[phase];
            if (!s?.length || !b) return null;
            const moved = c.row === "panel" || c.row === "bloom";
            const widthSpan = moved ? Math.abs(c.rest.w - c.opener.w) : 0.05 * c.rest.w;
            const allowC = reduced ? 1 : b * c.travel + 0.5;
            const allowW = reduced ? 1 : b * widthSpan + 0.5;
            const allowO = b + 0.002;
            const ms = s.map((f, i) => (i ? f[4] - s[i - 1][4] : 0));
            let worst = null;
            for (let i = 1; i < s.length; i++) {
                const centre = Math.hypot(s[i][0] - s[i - 1][0], s[i][1] - s[i - 1][1]);
                const w = Math.abs(s[i][2] - s[i - 1][2]);
                const op = Math.abs(o[i] - o[i - 1]);
                const longest = Math.max(ms[i], ms[i - 1] ?? 0, ms[i + 1] ?? 0);
                const over = Math.max(centre / allowC, w / allowW, op / allowO) / span30(longest, 1);
                if (!worst || over > worst.over) worst = { frame: i, ms: +ms[i].toFixed(1), longest: +longest.toFixed(1), centre: +centre.toFixed(2), width: +w.toFixed(2), opacity: +op.toFixed(4), over: +over.toFixed(3) };
            }
            return worst;
        };
        const wo = judge("open");
        const wc = judge("close");
        const holds = (wo?.over ?? 0) <= 1 && (wc?.over ?? 0) <= 1;
        // The probe's other conditions, as it states them, with this step rule.
        const near = (m, tol) => m && m.centerOfTravel <= tol && Math.abs(m.widthOfChange) <= tol && Math.abs(m.heightOfChange) <= tol;
        const op = c.opacities;
        const rest = reduced
            ? c.restSteady && c.still && op.open.length >= 3 && op.open[0] < 0.3 && op.close.length >= 3 && op.close.at(-1) < 0.3
            : cell.includes("-deep-")
              ? c.restSteady && c.still && op.open[0] < 0.3 && c.closeMonotone
              : c.restSteady && near(c.mount, 0.02) && near(c.firstPainted, 0.1) && near(c.lastPainted, 0.1) && c.closeMonotone;
        const verdict = rest && holds ? "GREEN" : "RED";
        console.log(`${file.split("/").pop()} ${cell}: probe ${c.verdict}, on the 30 Hz clock ${verdict}; steps ${holds ? "hold" : "FAIL"}; open worst ${JSON.stringify(wo)}; close worst ${JSON.stringify(wc)}; rest steady ${c.restSteady}, still ${c.still}, close monotone ${c.closeMonotone}; first painted at ${c.firstPainted?.centerOfTravel?.toFixed(3)} of the travel, opacity ${c.firstPainted?.opacity}`);
    }
}
