// s5-blur-read.mjs (round 4's SCI critic): the blur probe's records, one line per cell.
//   node s5-blur-read.mjs <blur-*.json>...
// Each line: the plate, device pixels per CSS pixel, the held x scale and opacity, and the
// hinted plate's sharpness as a share of the fresh raster's (Laplacian, gradient) and of the
// hint-aside picture's (Laplacian).
import { readFileSync } from "node:fs";
for (const file of process.argv.slice(2)) {
    const d = JSON.parse(readFileSync(file, "utf8"));
    for (const c of d.cells) {
        if (c.error) {
            console.log(`${file.split("/").at(-1)} ${c.plate} ${c.dsf} ${c.stop}: ERROR ${c.error}`);
            continue;
        }
        const fresh = c.fresh ? `lap ${c.lapFresh} grad ${c.gradFresh}` : "no fresh";
        console.log(
            `${file.split("/").at(-1)} ${c.early ? "early " : ""}${c.plate} dsf ${c.dsf}: sx ${c.held.sx.toFixed(3)} o ${c.held.opacity.toFixed(3)} wc ${c.held.willChange} | against fresh ${fresh} | against hint-aside lap ${c.lapRatio} | rest wc ${c.rest?.willChange}`,
        );
    }
}
