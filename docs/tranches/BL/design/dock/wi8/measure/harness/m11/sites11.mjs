// sites11.mjs: MEASURE-11 part H8 (RU-205 as amended, RU-86). Each public name the build adds over v11.1.0 (the 17 of
// logs/m10m-names.txt) grepped at each consuming app's current ref, read-only (`git grep` at the ref; gregg, which has
// no commits, read as its working tree stands), and `data-dock-reserve` (M-23, the API lane's name) beside them. A
// name's site line is the first line at each ref that uses it; a ControlsDock prop or slot is read inside the files that
// mount ControlsDock; a render function's slot keys and props (Home Assistant mounts glass so) count as its template
// forms do. The refs (a sibling's live state, not its checkout's branch): value.js, keyframes.js, fourier-analysis,
// daraksha, speedtest and gaggle-site `origin/master`; slides `origin/main`; atlas `u/o73-int1-atlas` (its live branch,
// as RULINGS-10 cites it; its origin/master is July's); Home Assistant `apx/ui-r18` (hassio-config); the invitation
// `refine` (wedding, its live branch, no remote); gregg's working tree. Each
// ref is printed with its hash. Log: logs/m11-h8-sites.txt.
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
const P = "/Users/mkbabb/Programming";
const APPS = [
    ["value.js", "value.js", "origin/master", "demo"], ["keyframes.js", "keyframes.js", "origin/master", "demo"],
    ["fourier", "fourier-analysis", "origin/master", "web/src"], ["daraksha", "daraksha", "origin/master", "src"],
    ["atlas", "atlas", "u/o73-int1-atlas", "src"], ["speedtest", "speedtest", "origin/master", "."], ["gaggle-site", "gaggle-site", "origin/master", "."],
    ["slides", "slides", "origin/main", "."], ["Home Assistant", "hassio-config", "apx/ui-r18", "frontend/src"], ["the invitation", "wedding", "refine", "src"],
    ["gregg", "gregg", null, "src"],
];
const git = (dir, args) => { try { return execFileSync("git", ["-C", join(P, dir), ...args], { encoding: "utf8", maxBuffer: 1 << 28, stdio: ["ignore", "pipe", "ignore"] }); } catch (e) { return e.stdout ?? ""; } };
function walk(d, acc = []) { for (const e of readdirSync(d)) { if (e === "node_modules" || e.startsWith(".") || e === "dist") continue; const p = join(d, e); const s = statSync(p); if (s.isDirectory()) walk(p, acc); else if (/\.(vue|ts|tsx|js|css)$/.test(e)) acc.push(p); } return acc; }
function grep(app, re) {
    const [, dir, ref, sub] = app;
    const out = [];
    if (!ref) {
        const root = join(P, dir, sub); if (!existsSync(root)) return out;
        for (const f of walk(root)) { const src = readFileSync(f, "utf8").split("\n"); src.forEach((l, i) => { if (re.test(l)) out.push(`${f.slice(P.length + dir.length + 2)}:${i + 1}: ${l.trim().slice(0, 120)}`); }); }
        return out;
    }
    // a fixed token git can grep (the word the pattern must hold), then the pattern itself in JS
    const toks = re.source.split("|").map((alt) => (alt.match(/[A-Za-z][A-Za-z-]{2,}/g) || [""]).sort((a, b) => b.length - a.length)[0]).filter(Boolean);
    const r = git(dir, ["grep", "-n", "-I", "-F", ...toks.flatMap((t) => ["-e", t]), ref, "--", sub, ":(exclude)**/node_modules/**", ":(exclude)**/dist/**", ":(exclude)**/*.md", ":(exclude)**/*.json"]);
    return r.split("\n").filter(Boolean).map((l) => l.slice(ref.length + 1)).filter((l) => re.test(l.split(":").slice(2).join(":"))).map((l) => l.slice(0, 200));
}
const NAMES = [
    ["component DockOutlet", /<DockOutlet\b/], ["component ControlsDock", /<ControlsDock\b/],
    ["prop GlassDock.run", /<GlassDock[^>]*\s:?run=|^\s+:?run="|\brun\s*:\s*"plain"/], ["prop GlassDock.hoverIntent", /hover-intent|hoverIntent/],
    ["slot GlassDock#rim", /#rim\b|v-slot:rim|\brim\s*:\s*\(/], ["slot GlassDock#capsule", /#capsule\b|v-slot:capsule|\bcapsule\s*:\s*\(/],
    ["exposed GlassDock.controlCount()", /controlCount/], ["prop DockOutlet.to", /<DockOutlet[^>]*\sto=|^\s+:?to="[^"]*"\s*$/],
    ["prop DockOutlet.region", /\s:?region="(persistent|persistent-end)/], ["slot DockOutlet#default", /<DockOutlet\b[^/]*>\s*$|<DockOutlet\b[^>]*[^/]>/],
];
const CD = [["prop ControlsDock.label", /\s:?label=/], ["prop ControlsDock.corner", /\s:?corner=/], ["prop ControlsDock.within", /\s:?within=/],
    ["slot ControlsDock#default", /<ControlsDock\b[^>]*[^/]>\s*$|<ControlsDock\b\s*$/], ["slot ControlsDock#collapsed", /#collapsed\b/], ["slot ControlsDock#persistent", /#persistent\b(?!-)/], ["slot ControlsDock#persistent-end", /#persistent-end\b/]];
const out = [];
out.push("refs: " + APPS.map(([n, d, ref]) => `${n} ${ref ?? "working tree"} ${ref ? git(d, ["rev-parse", "--short", ref]).trim() : ""}`).join("; "));
const none = [];
for (const [name, re] of [...NAMES, ["the API lane's data-dock-reserve (M-23)", /data-dock-reserve/]]) {
    out.push(`## ${name}`);
    let any = 0;
    for (const app of APPS) { const hits = grep(app, re); if (hits.length) { any++; out.push(`  ${app[0]}: ${hits.length} line(s); ${hits.slice(0, 2).join(" | ")}`); } }
    if (!any) { out.push("  no line at any app's current ref"); none.push(name); }
}
// ControlsDock's props and slots, inside the files that mount it
for (const [name, re] of CD) {
    out.push(`## ${name}`);
    let any = 0;
    for (const app of APPS) {
        const files = [...new Set(grep(app, /<ControlsDock\b/).map((l) => l.split(":")[0]))];
        const hits = [];
        for (const f of files) {
            const src = app[2] ? git(app[1], ["show", `${app[2]}:${f}`]) : readFileSync(join(P, app[1], f), "utf8");
            const L = src.split("\n"); let inTag = false;
            L.forEach((l, i) => { if (/<ControlsDock\b/.test(l)) inTag = true; const scope = /^slot/.test(name) ? true : inTag; if (scope && re.test(l)) hits.push(`${f}:${i + 1}: ${l.trim().slice(0, 110)}`); if (inTag && />\s*$/.test(l)) inTag = false; });
        }
        if (hits.length) { any++; out.push(`  ${app[0]}: ${hits.length} line(s); ${hits.slice(0, 2).join(" | ")}`); }
    }
    if (!any) { out.push("  no line at any app's current ref"); none.push(name); }
}
out.push(`# names with no site line at any app's current ref: ${none.length ? none.join(", ") : "none"}`);
writeFileSync(new URL("../../logs/m11-h8-sites.txt", import.meta.url), out.join("\n") + "\n");
console.log(out.join("\n"));
