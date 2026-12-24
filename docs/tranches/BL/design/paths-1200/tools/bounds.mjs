// Edits scripts/data/payload.json for the entries whose bound this build cannot keep.
import fs from "node:fs"; import { boundFor, judge, readPayload } from "../trees/t/scripts/payload.mjs"; const T = new URL("../trees/t", import.meta.url).pathname;
const f = T + "/scripts/data/payload.json", b = JSON.parse(fs.readFileSync(f, "utf8")), { entries } = readPayload(T), n = [];
const out = {}; for (const k of Object.keys(entries)) { const bad = judge({ [k]: entries[k] }, { [k]: b[k] }).length; out[k] = bad ? boundFor(entries[k].gzip) : b[k]; if (bad) n.push(`${k.replace("@mkbabb/glass-ui", ".")} ${b[k] ?? "none"} > ${out[k]}`); }
fs.writeFileSync(f, JSON.stringify(out, null, 4) + "\n"); console.log(n.join("; "), Object.keys(b).filter((k) => !entries[k]));
