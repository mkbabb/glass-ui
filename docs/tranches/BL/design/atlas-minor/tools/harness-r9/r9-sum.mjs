// r9-sum.mjs <late-or-dark.json>...: one line per cell from r9-late.mjs's readings: when the scrim
// reaches 0.5 and 0.99, its longest stop while it comes in (value, frames, ms), its largest one-frame
// step and its falls while open; at the close, where it starts, whether it rises and when it is gone;
// the plate's first visible frame (ms, opacity, share of the way from the opener); and the page's
// scheme (the root's `.dark`, the page's ink, the scrim's colour, the rested plate's background).
import { readFileSync } from "node:fs";
for (const file of process.argv.slice(2)) {
    const r = JSON.parse(readFileSync(file, "utf8"));
    console.log(`# ${file.split("/").pop()} (${r.engine} ${r.version})`);
    for (const [key, c] of Object.entries(r.cells)) {
        if (c.error) { console.log(key, "ERROR", c.error.split("\n")[0]); continue; }
        const s = c.scrimOpen, st = s.longestStall;
        const stop = st ? `stops at ${st.value} for ${st.frames} frames (${st.lasts} ms)` : "no stop";
        const close = c.close ? `close from ${c.close.scrimAtClose?.toFixed(3)} rises ${c.close.rises} gone ${c.close.scrimGoneAt - c.close.from} ms after` : "";
        const fv = c.firstVisible ? `first visible ${c.firstVisible.at} ms o=${c.firstVisible.o} way=${c.firstVisible.ofTravel}` : "plate never visible";
        const sc = c.scheme ? `dark=${c.scheme.rootDark} ink=${c.scheme.bodyInk} plate=${c.scheme.plateBg ?? "-"}` : "";
        console.log(`${key}: body ${c.at.body ?? "-"} ms; 0.5 at ${s.at50}, 0.99 at ${s.at99}; ${stop}; step ${s.maxStep}, falls ${s.fallCount}; ${close}; ${fv}; leaves ${c.leaves}; scrim ${c.scrimColour}; ${sc}`);
    }
}
