// plate-table.mjs <probe.json>...: plate-probe.mjs's readings as one row per list read, with
// items 1 and 2's claims judged where they apply. At 390 (either pointer) a five-option list
// opens at its field (no `data-form`) on the firm plate: a backdrop blur, a fill under alpha 1,
// no blur nested inside, and in Chromium both rows at 4.5:1 or more; under reduced
// transparency (Chromium) and under the opaque switch, no backdrop filter and alpha 1. A demo
// route is judged the same way where its list is short. At 1440 the anchored list keeps the
// floating plate; its figures are recorded, not judged. WebKit's contrast is recorded.
import { readFileSync } from "node:fs";

const lists = (cell) => {
    if (cell.what === "harness" || cell.what === "reduced" || cell.what === "opaque") return [["dock", cell.dock], ["plain", cell.plain]];
    return [[cell.trigger ?? "-", cell.select]];
};

let red = 0;
for (const file of process.argv.slice(2)) {
    const run = JSON.parse(readFileSync(file, "utf8"));
    console.log(`# ${file.replace(/^.*\//, "")}: ${run.engine} ${run.browserVersion ?? ""} on ${run.tree.replace(/^.*\//, "")}${run.error ? ` ERROR ${run.error}` : ""}`);
    console.log("width pointer(query) scheme | cell list | options form plate alpha backdrop nested | rows | verdict");
    for (const cell of run.cells) {
        for (const [name, l] of lists(cell)) {
            const head = `${cell.width} ${cell.pointer}(${cell.pointerQuery}) ${cell.scheme} | ${cell.what} ${name}`;
            if (cell.error) {
                console.log(`${head} | ERROR ${cell.error.slice(0, 160)} | ERROR`);
                red++;
                continue;
            }
            if (!l) {
                console.log(`${head} | no Select on this route at this width | -`);
                continue;
            }
            const rows = (l.reads ?? []).map((r) => `${r.row} ${r.ratio}`).join(", ");
            const min = Math.min(...(l.reads ?? []).map((r) => r.ratio));
            const short = l.options === undefined || l.options <= 7;
            let verdict = "recorded";
            if (cell.width === 390 && short) {
                const fails = [];
                if (cell.what === "reduced" || cell.what === "opaque") {
                    if (l.bf !== "none") fails.push(`backdrop ${l.bf}`);
                    if (l.alpha !== 1) fails.push(`alpha ${l.alpha}`);
                } else {
                    if (l.form !== null) fails.push(`form ${l.form}`);
                    if (l.plate !== "firm") fails.push(`plate ${l.plate}`);
                    if (!/blur\((?!0px)/.test(l.bf ?? "")) fails.push(`backdrop ${l.bf}`);
                    if (!(l.alpha < 1)) fails.push(`alpha ${l.alpha}`);
                    if (l.nested?.length) fails.push(`nested ${l.nested.length}`);
                    if (run.engine === "chromium" && !(min >= 4.5)) fails.push(`rows ${min}`);
                }
                verdict = fails.length ? `RED (${fails.join("; ")})` : "green";
                if (fails.length) red++;
            } else if (cell.width === 390) verdict = `recorded (${l.options} options, the sheet)`;
            console.log(`${head} | ${l.options ?? "-"} ${l.form ?? "-"} ${l.plate ?? "-"} ${l.alpha} ${l.bf} ${l.nested?.length ?? 0} | ${rows || "-"} | ${verdict}`);
        }
    }
}
console.log(`red: ${red}`);
