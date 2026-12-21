// calib14.mjs <port> <log.json> [--engine chromium|webkit]: MEASURE-14 part H.1, the blur figure's calibration (RU-381
// as amended M13-10). On the measured build's dock-comp page, nav and dials on the grid, field and flat grounds, light and
// dark, 1440, the dock opened by a hover and the pointer parked on its plate: the blur figure (m14/blur14.mjs), the
// plate's computed backdrop-filter, and the renderer string. Run once with the flags (the preload's default) and once
// with GPU14_OFF=1 (the control): the figure must part the two runs, and BLUR_MAX is set between them.
import { writeFileSync } from "node:fs";
import { launch14, openDock, sleep, DOCK } from "./dock14.mjs";
import { blurFigure, rendererOf, BLUR_MAX } from "./blur14.mjs";
const a = process.argv.slice(2); const [port, logf] = a;
const engine = a.includes("--engine") ? a[a.indexOf("--engine") + 1] : "chromium";
const b = await launch14(engine);
const out = { engine, renderer: rendererOf(b, engine), off: process.env.GPU14_OFF === "1", BLUR_MAX, cells: [] };
try {
    for (const scheme of ["light", "dark"]) for (const [pg, gr] of [["nav", "grid"], ["nav", "field"], ["nav", "flat"], ["dials", "field"]]) {
        const c = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, colorScheme: scheme });
        try {
            const p = await c.newPage();
            await p.goto(`http://127.0.0.1:${port}/?c=dock-comp&page=${pg}&ground=${gr}&scheme=${scheme}`);
            await p.waitForSelector(DOCK, { timeout: 60000 });
            await p.evaluate((s) => document.documentElement.classList.toggle("dark", s === "dark"), scheme);
            await sleep(2000);
            const open = await openDock(p);
            const bf = await blurFigure(p);
            const filt = await p.evaluate((s) => { const pl = document.querySelector(s).querySelector(".dock-plate"); const cs = getComputedStyle(pl); return cs.backdropFilter || cs.webkitBackdropFilter; }, DOCK);
            out.cells.push({ scheme, page: pg, ground: gr, open, filter: filt, ...bf });
            console.log(`calib14 ${engine}${out.off ? " (flags OFF)" : ""} ${scheme} ${pg}@${gr}: open ${open}, blur figure ${bf.figure} (var under ${bf.varUnder}, beside ${bf.varBeside}${bf.hidden ? ", the beside patch HIDDEN" : ""}), filter ${filt}`);
        } finally { await c.close(); }
    }
} finally {
    await b.close();
    console.log(`renderer: ${out.renderer}`);
    writeFileSync(logf, JSON.stringify(out, null, 1));
}
