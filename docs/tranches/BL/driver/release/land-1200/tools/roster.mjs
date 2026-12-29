// roster.mjs <roster file>: the package's check of names that left, with a given roster and the tree's MIGRATION. node tools/roster.mjs trees/x/roster-1150
import { mkdtempSync, copyFileSync, readFileSync } from "node:fs"; import { join, dirname } from "node:path"; import { tmpdir } from "node:os"; import { fileURLToPath } from "node:url";
const T = join(dirname(fileURLToPath(import.meta.url)), "../trees/t"); const { rosterRatchetFailures } = await import(`${T}/scripts/verify-export-types.mjs`);
const d = mkdtempSync(join(process.env.OUT ?? tmpdir(), "roster-")); copyFileSync(process.argv[2], `${d}/.published-roster`); copyFileSync(`${T}/MIGRATION.md`, `${d}/MIGRATION.md`);
const now = readFileSync(`${T}/.published-roster`, "utf8").split("\n").map((l) => l.trim()).filter((l) => l && !l.startsWith("#")); const r = rosterRatchetFailures(d, now); console.log(r.datum, r.emitted, r.failures.filter((f) => !f.includes("are not in the datum")).join("\n") || "names nothing");
