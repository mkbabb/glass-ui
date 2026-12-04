// c9b-phone-sum.mjs <phone-*.json>...: atlas's phone route on each tree, one line per cell: the
// cards at rest and after a 4,000 px wheel, the first visible frame, any table frame, the rise's
// and the close's largest step and length, the leaves and the page's errors.
import { readFileSync } from "node:fs";
for (const f of process.argv.slice(2)) {
    const d = JSON.parse(readFileSync(f, "utf8"));
    console.log(f.split("/").at(-1));
    for (const [k, c] of Object.entries(d.cells)) {
        if (c.error) { console.log(" ", k, "ERROR", c.error.slice(0, 200)); continue; }
        const cs = c.closeSeries ?? [];
        const closeLen = cs.length ? Math.round(cs.at(-1)[0] - cs[0][0]) : null;
        console.log(" ", k.padEnd(22), JSON.stringify({
            cards: c.atRest?.viewportIsCards, vp: c.atRest?.viewport?.h, range: c.atRest?.vpScroll?.sh,
            wheel: c.afterWheel?.vpScroll?.top, mounted: c.afterWheel?.mounted, overlaps: c.afterWheel?.overlaps,
            first: c.firstVisible ? { cards: c.firstVisible.cards, top: c.firstVisible.top } : null,
            tableFrames: c.tableFramesVisible, riseLargest: c.rise?.largest?.px, riseMoving: c.rise?.movingFrames,
            closeLargest: c.close?.largest?.px, closeMs: closeLen, lastTop: c.close?.lastTop,
            leaves: c.leaves, errors: (c.errors ?? []).length, verdict: c.verdict,
        }));
    }
}
