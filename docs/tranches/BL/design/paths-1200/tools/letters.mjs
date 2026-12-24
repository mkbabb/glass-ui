// Checks every line number in SITES.md against the sites' refs: node letters.mjs
// A letter names a line as `file` (12) or (12, 13), and quotes the line in backticks after it. The quote has to
// stand on that line in every ref of the letter, or in the one ref the letter names beside it. A
// (`file`, 12 to 40) is read as a range that has to exist. Home Assistant's table is read row by row.
import { execFileSync } from "node:child_process"; import fs from "node:fs"; import path from "node:path";
import { fileURLToPath } from "node:url";
const F = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."), P = path.resolve(F, "../../../../../..");
const REFS = { atlas: [["atlas", "u/o95-r12-atlas"]], "sci-report": [["sci-report", "u/o95-r12-sci"], ["sci-report", "u/school-grades-sci"]], "value.js": [["value.js", "origin/master"], ["value.js", "val-431"]], "keyframes.js": [["keyframes.js", "origin/master"], ["keyframes.js", "kf662"]], "fourier-analysis": [["fourier-analysis", "origin/master"], ["fourier-analysis", "f62g"]], daraksha: [["daraksha", "origin/master"]], gaggle: [["gaggle", "site-r-w6"], ["gaggle", "tranche-c"]], "Home Assistant": [["hassio-config", "master"]], slides: [["slides", "npig"]], "the invitation": [["wedding", "refine"], ["wedding", "notes-1223"]], speedtest: [["speedtest", "glass-10.1"]], parkway: [["parkway", "npig/v3"]], Gregg: [["gregg", null]] };
const COPIES = { atlas: ["atlas"], "sci-report": ["sci-o95", "sci-grades"], "value.js": ["value", "value-431"], "fourier-analysis": ["fourier", "fourier-f62g"], daraksha: ["daraksha"], gaggle: ["gaggle-site", "gaggle-tranche-c"], "Home Assistant": ["hassio-master"], slides: ["slides"], "the invitation": ["wedding", "wedding-refine"], speedtest: ["speedtest"], parkway: ["parkway"], Gregg: ["gregg"] };
const cache = new Map();
const text = ([repo, ref], file) => { const k = repo + ref + file; if (!cache.has(k)) { let t = null; try { t = ref ? execFileSync("git", ["-C", path.join(P, repo), "show", `${ref}:${file}`], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"], maxBuffer: 1e8 }) : fs.readFileSync(path.join(P, repo, file), "utf8"); } catch {} cache.set(k, t && t.split("\n")); } return cache.get(k); };
let checked = 0; const bad = [], open = [];
const hold = (site, refs, file, line, quote) => { for (const ref of refs) { const t = text(ref, file); checked++; if (!t) bad.push(`${site}: ${ref[1]} has no ${file}`); else if (!t[line - 1] || (quote && !t[line - 1].includes(quote))) bad.push(`${site}: ${ref[1]} ${file}:${line} is ${JSON.stringify((t[line - 1] ?? "").trim().slice(0, 90))}, not ${JSON.stringify(quote)}`); } };
const nums = (s) => [...s.matchAll(/\b(\d+)(?:\s+to\s+(\d+))?\b/g)].map(([, a, b]) => [+a, b && +b]);
for (const part of fs.readFileSync(path.join(F, "SITES.md"), "utf8").split(/^## /m).slice(1)) {
    const site = part.slice(0, part.indexOf("\n")).trim(), refs = REFS[site]; if (!refs) continue;
    const seen = []; let file = null;
    for (const raw of part.split("\n").slice(1)) {
        const own = refs.filter(([, ref]) => ref && raw.includes(`(on \`${ref}\`)`)), at = own.length ? own : refs;
        const row = site === "Home Assistant" && /^\| ([\d, to]+) \| (.*?) \| .* \|$/.exec(raw);
        if (row) { const names = [...row[2].matchAll(/`([^`]+)`/g)].map((m) => m[1].replace(/^…/, "").replace("…/<module>.js", "/").replace(/^@source "\/";$/, "@source")); const lines = nums(row[1]).flatMap(([a, b]) => (b ? Array.from({ length: b - a + 1 }, (_, i) => a + i) : [a])); lines.forEach((l, i) => hold(site, at, "frontend/src/core/sheet.css", l, names[i] ?? names[0])); continue; }
        const line = raw.replace(/ ?\(on `[^`]+`\)/g, ""), isFile = (q) => /^[\w./@-]+\.(?:css|ts|vue|json|html|mjs)$/.test(q);
        const quotes = [...line.matchAll(/`([^`]+)`/g)].map((m) => ({ end: m.index + m[0].length, q: m[1] }));
        // A bullet that opens with a number speaks of the file named last.
        const places = quotes.filter(({ q }) => isFile(q)).map(({ end, q }) => [q, end]); const last = places.at(-1)?.[0];
        for (const m of line.matchAll(/(?:^- | and |, and )(?=\(\d)/g)) if (file && !places.some(([, end]) => line.slice(end, end + 2) === " (" && end === m.index)) places.push([last ?? file, m.index + m[0].length - 1]);
        if (last) file = last;
        for (const [name, end] of places) {
            const n = /^ ?\((?:lines? )?((?:[\d, ]|to|and)+)\)/.exec(line.slice(end)); if (!n) continue;
            const next = quotes.filter((x) => x.end > end && !isFile(x.q)).map((x) => x.q);
            nums(n[1]).forEach(([a, b], k) => {
                const has = (q) => q && at.every((ref) => text(ref, name)?.[a - 1]?.includes(q));
                if (b) hold(site, at, name, b, "");
                hold(site, at, name, a, [next[k], next[0]].find(has) ?? (b ? "" : next[0] ?? ""));
                if (b && !next.some(has)) open.push(`${site}: ${name} (${a} to ${b})`);
            });
            seen.push(name);
        }
    }
    // Each line the site's copy was built with has its number in the letter.
    const told = new Set(nums(part).flatMap(([a, b]) => (b && b - a < 200 ? Array.from({ length: b - a + 1 }, (_, i) => a + i) : [a])));
    for (const copy of COPIES[site] ?? []) for (const r of JSON.parse(fs.readFileSync(path.join(F, `readings/sites/${copy}-lines.json`), "utf8")).rows) { checked++; if (r.line && !told.has(r.line)) bad.push(`${site}: the copy changed ${r.f}:${r.line} and the letter gives no ${r.line}`); }
    console.log(`${site}: ${seen.length} places`);
}
console.log(`${checked} lines read, ${bad.length} wrong`); for (const o of open) console.log("  a range with no words of its first line beside it: " + o); for (const b of bad) console.log("  " + b); process.exit(bad.length ? 1 : 0);
