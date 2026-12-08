#!/usr/bin/env bash
# boot.sh <rev> <label>: builds the demo's dist (npm run demo:dist:build) from trees/r1 checked out at <rev>,
# one guarded heavy run, then measures its eager graph as tests/gates/boot-graph.test.ts does (the
# modulepreloads and the entry script in dist-demo/index.html, summed by size) into readings/r3/boot-<label>.txt,
# one line per eager file (name without its hash, bytes). The tree goes back to the branch it was on. vite empties
# dist-demo/ itself as it builds.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/m1-api
T=$D/trees/r1
REV=$1; L=$2
[ -d "$T/.git" ] || { echo "no tree $T"; exit 1; }
git -C "$T" diff --quiet && git -C "$T" diff --cached --quiet || { echo "tree dirty"; exit 1; }
BR=$(git -C "$T" branch --show-current)
trap 'git -C "$T" checkout -q -f "$BR"' EXIT
git -C "$T" checkout -q -f "$REV"
echo "$(date +%T) demo build $L at $(git -C "$T" rev-parse --short HEAD)"
LOG=/private/tmp/claude-504/s/988127592248/scratchpad/demo-build-$L.log
~/.claude/guard/guarded --timeout 20 -- bash -c "cd '$T' && node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts" > "$LOG" 2>&1 || { echo "build failed: $LOG"; tail -20 "$LOG"; exit 1; }
node -e '
const fs = require("fs"), path = require("path");
const dir = process.argv[1];
const html = fs.readFileSync(path.join(dir, "index.html"), "utf8");
const pre = [...html.matchAll(/<link[^>]+rel="modulepreload"[^>]+href="([^"]+)"/g)].map((m) => m[1]);
const ent = [...html.matchAll(/<script[^>]+type="module"[^>]+src="([^"]+)"/g)].map((m) => m[1]);
const files = [...new Set([...ent, ...pre])];
let total = 0; const rows = [];
for (const h of files) { const n = fs.statSync(path.join(dir, h.replace(/^\//, ""))).size; total += n; rows.push([path.basename(h).replace(/-[A-Za-z0-9_-]{8}\.js$/, ".js"), n]); }
rows.sort((a, b) => a[0].localeCompare(b[0]));
console.log(`total ${pre.length} modulepreloads + ${ent.length} entry = ${files.length} files / ${total} B`);
for (const [n, s] of rows) console.log(`${n}\t${s}`);
' "$T/dist-demo" > "$D/readings/r3/boot-$L.txt"
head -1 "$D/readings/r3/boot-$L.txt"
