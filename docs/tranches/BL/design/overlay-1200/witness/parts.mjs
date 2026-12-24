// On paths-1200 a part's stylesheet comes from the build, not from the script's source: puts the built sheets behind the page's own. parts.mjs <build>
import { appendFileSync, readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
const T = fileURLToPath(new URL("../trees/", import.meta.url));
const { PART_SHEETS } = await import(`${T}out/part-sheets.mjs`);
const sheets = Object.keys(PART_SHEETS).map((n) => `${T}w/dist/styles/${n}.css`).filter(existsSync);
for (const f of sheets) appendFileSync(`${T}out/${process.argv[2]}/w.css`, `\n${readFileSync(f, "utf8")}`);
console.log(sheets.length, "sheets");
