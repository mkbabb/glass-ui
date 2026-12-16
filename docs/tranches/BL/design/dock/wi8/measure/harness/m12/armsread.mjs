// armsread.mjs <chromium|webkit> <label=wdist,...>: MEASURE-12 part H.2, the resume (RU-260): whether the arms plant
// (`ru260-arms`, 11.2.2's cut-cap arms re-expressed) paints on the merged tree's build. Twelve pages, 1440 fine, open,
// each shape, the run at its start, its middle and its end: the plate's computed leading and trailing corners (used:
// clamped to half its box), its animations (name, timeline, play state, progress), the run's scroll-timeline name, the
// root's timeline-scope and `--dock-pitch`, and whether the engine supports `animation-timeline: --dock-run`.
import { readFileSync, existsSync } from "node:fs";
import { extname, join } from "node:path";
import { createRequire } from "node:module";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const [eng, labels] = process.argv.slice(2);
const DIST = Object.fromEntries(labels.split(",").map((kv) => kv.split("=")));
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const b = await pw[eng].launch(eng === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {});
try {
    for (const [label, dist] of Object.entries(DIST)) for (const shape of ["pill", "rounded", "card"]) {
        const c = await b.newContext({ viewport: { width: 1440, height: 900 } });
        try {
            await c.route("http://w.test/**", (r) => { const p = new URL(r.request().url()).pathname.replace(/^\//, "") || "index.html"; const f = join(dist, p); return existsSync(f) ? r.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) }) : r.fulfill({ status: 404, body: "" }); });
            const p = await c.newPage();
            await p.goto(`http://w.test/?n=12&mount=open&compact=0&cur=1&cap=640&shape=${shape}&toggle=run`);
            await p.waitForFunction(() => !!window.__root?.querySelector(".glass-dock"), null, { timeout: 15000 });
            await p.evaluate(() => window.__dock?.keepOpen()); await sleep(1200);
            for (const where of ["start", "middle", "end"]) {
                await p.evaluate((w) => { const r = window.__root.querySelector(".glass-dock .dock-run"); r.scrollLeft = w === "start" ? 0 : w === "end" ? r.scrollWidth : (r.scrollWidth - r.clientWidth) / 2; }, where);
                await sleep(500);
                const r = await p.evaluate(() => {
                    const d = window.__root.querySelector(".glass-dock"); const pl = d.querySelector(":scope > .dock-plate:not(.dock-capsule-plate)"); const run = d.querySelector(".dock-run");
                    const cs = getComputedStyle(pl); const box = pl.getBoundingClientRect(); const half = Math.min(box.width, box.height) / 2; const u = (v) => +Math.min(parseFloat(v) || 0, half).toFixed(2);
                    return { corners: [u(cs.borderStartStartRadius), u(cs.borderEndStartRadius), u(cs.borderStartEndRadius), u(cs.borderEndEndRadius)], inline: pl.style.borderRadius || null, anims: pl.getAnimations().map((x) => `${x.animationName ?? "?"} ${x.playState} ${x.timeline?.constructor?.name ?? "doc"} ${(+(x.effect?.getComputedTiming().progress ?? -1)).toFixed(2)}`), runTimeline: run ? getComputedStyle(run).scrollTimelineName ?? getComputedStyle(run).getPropertyValue("scroll-timeline-name") : null, scope: getComputedStyle(d).getPropertyValue("timeline-scope") || getComputedStyle(d).timelineScope, pitch: getComputedStyle(d).getPropertyValue("--dock-pitch"), supports: CSS.supports("animation-timeline: --dock-run"), pos: run?.scrollLeft, max: run ? run.scrollWidth - run.clientWidth : null };
                });
                console.log(`arms ${eng} ${label} ${shape} at the run's ${where} (${r.pos} of ${r.max}): corners ss/es/se/ee ${r.corners.join("/")}, inline ${r.inline}; animations ${r.anims.join(" | ") || "none"}; run timeline ${r.runTimeline}, root scope ${r.scope}, pitch ${r.pitch}, supports ${r.supports}`);
            }
        } finally { await c.close(); }
    }
} finally { await b.close(); }
