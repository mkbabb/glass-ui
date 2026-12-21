// x-diff.mjs <project-part>...: for each exits part, every cell's outcome on the head (this
// folder's readings/x-<id>.json) against the same part on e107a8169 (the release seat's
// battery, ~/.dev-logs/glass-1140/rel-final) and on v11.3.1 (~/.dev-logs/glass-1131/rel-final).
// Prints the counts of each and every cell whose outcome is not the same on all three, with a
// cell the head has and a report lacks shown as "-". Outcomes: passed, failed, skipped, flaky.
import { existsSync, readFileSync } from "node:fs";

const HEAD = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-4/readings";
const BASE = "/Users/mkbabb/.dev-logs/glass-1140/rel-final";
const V1131 = "/Users/mkbabb/.dev-logs/glass-1131/rel-final";

function outcomes(path) {
    if (!existsSync(path)) return null;
    const report = JSON.parse(readFileSync(path, "utf8"));
    const map = new Map();
    const walk = (suite) => {
        for (const spec of suite.specs ?? []) {
            for (const t of spec.tests ?? []) {
                const status = t.status === "expected" ? "passed" : t.status === "unexpected" ? "failed" : t.status;
                map.set(spec.title, status);
            }
        }
        for (const s of suite.suites ?? []) walk(s);
    };
    for (const s of report.suites ?? []) walk(s);
    const st = report.stats ?? {};
    return { map, stats: `${st.expected} passed, ${st.unexpected} failed, ${st.skipped} skipped, ${st.flaky} flaky` };
}

for (const id of process.argv.slice(2)) {
    const [h, b, a] = [HEAD, BASE, V1131].map((d) => outcomes(`${d}/x-${id}.json`));
    console.log(`== ${id}\n   head      ${h?.stats ?? "no report"}\n   e107a8169 ${b?.stats ?? "no report"}\n   v11.3.1   ${a?.stats ?? "no report"}`);
    if (!h) continue;
    const titles = new Set([...h.map.keys(), ...(b?.map.keys() ?? []), ...(a?.map.keys() ?? [])]);
    for (const t of [...titles].sort()) {
        const row = [h, b, a].map((r) => r?.map.get(t) ?? "-");
        if (row[0] !== row[1] || row[0] !== row[2]) console.log(`   ${row.map((x) => x.padEnd(7)).join(" ")} ${t}`);
    }
}
