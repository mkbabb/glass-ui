// dialog-read.mjs: the dialog cells' close judged again on the 30 Hz clock, from each cell's
// recorded close series ([ft, cx, cy, w, h, o] per painted frame), one frame per reading.
//   node dialog-read.mjs <fold-*.json>...
import { readFileSync } from "node:fs";
import { span30 } from "./judge-fold.mjs";
for (const file of process.argv.slice(2)) {
    const d = JSON.parse(readFileSync(file, "utf8"));
    for (const [cell, c] of Object.entries(d.cells ?? {})) {
        if (!cell.startsWith("dialog-held") || !c.closeSeries?.length || !c.bound?.panelExit) continue;
        const { opener, rest, travel, bound } = c;
        const allowC = bound.panelExit * travel + 0.5;
        const allowW = bound.panelExit * Math.abs(rest.w - opener.w) + 0.5;
        const allowO = bound.panelExit + 0.002;
        let worst = null;
        const s = c.closeSeries;
        for (let i = 1; i < s.length; i++) {
            const [ta, xa, ya, wa, , oa] = s[i - 1];
            const [tb, xb, yb, wb, , ob] = s[i];
            const step = { ms: +(tb - ta).toFixed(1), centre: +Math.hypot(xb - xa, yb - ya).toFixed(2), width: +Math.abs(wb - wa).toFixed(2), opacity: +Math.abs(ob - oa).toFixed(4) };
            step.over = +(Math.max(step.centre / allowC, step.width / allowW, step.opacity / allowO) / span30(tb - ta, 1)).toFixed(3);
            if (!worst || step.over > worst.over) worst = step;
        }
        const gaps = s.slice(1).map((f, i) => +(f[0] - s[i][0]).toFixed(1));
        console.log(file.split("/").pop(), cell, `frames ${c.closeFrames}, moved ${c.movedFrames}, last at ${c.lastMoved?.centreOfTravel} of the travel, monotone ${c.monotone}; worst ${JSON.stringify(worst)}; gaps ${gaps.join(" ")}`);
    }
}
