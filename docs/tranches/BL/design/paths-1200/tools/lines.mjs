// The lines each site changes, from readings/sites. node lines.mjs [--md]
import fs from "node:fs";
const D = new URL("../readings/sites/", import.meta.url).pathname;
for (const f of fs.readdirSync(D).filter((x) => x.endsWith("-lines.json"))) {
    const rows = JSON.parse(fs.readFileSync(D + f, "utf8")).rows; const name = f.replace("-lines.json", ""); let n = 0;
    const show = (l) => (l.length > 4 ? "`" + l[0] + "` and the " + (l.length - 1) + " lines under it" : "`" + l.map((x) => x.trim()).join("` then `") + "`");
    if (!process.argv.includes("--md")) console.log("## " + name);
    for (const x of rows) {
        if (x.f.endsWith("sheet.css") && /@source .*dist\/[^"*]+\.js/.test(x.old)) { n++; continue; }
        const t = (s) => (s === null ? "(deleted)" : s === "" ? "(deleted)" : show(s.trim().split("\n")));
        console.log(process.argv.includes("--md") ? `| ${name} | \`${x.f}\` (${x.line}) | ${t(x.old)} | ${t(x.to)} |` : `${x.f}:${x.line} ${x.old.trim().slice(0, 120)} => ${t(x.to).slice(0, 160)}`);
    }
    if (n) console.log(process.argv.includes("--md") ? `| ${name} | the sheet's ${n} \`@source\` lines over glass's modules | \`@source "…/dist/<module>.js";\` | (deleted) |` : `${n} @source lines`);
}
