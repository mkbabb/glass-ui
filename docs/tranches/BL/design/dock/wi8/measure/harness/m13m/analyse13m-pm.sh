#!/usr/bin/env bash
# analyse13m-pm.sh: MEASURE-13 part M, analyse12m-pm.sh with m13/judge13.mjs (RU-337, RU-338 M5, RU-378) in judge12s place. Its header: analyse12m-pm.sh: MEASURE-12 part M, analyse11m-pm.sh with m12/judge12.mjs in judge11m's place and m12/read12.mjs beside read6 (RU-273, RU-309). analyse11m-pm.sh: MEASURE-11 part M, pm/analyse.sh with m11m/judge11m.mjs (judge11 with the fade ending at its rest) in judge8's place. pm/analyse.sh (part M: m7/analyse8.sh with m8/judge8.mjs in judge7's place, RU-70 and RU-71; gates4 reads its JSON; logs <tag>-judge8, -gates8). analyse8.sh <engine> <rows-dir-name> <log-tag>: MEASURE-7, m6/analyse7.sh with g6c (the per-axis unscale) for g6b and
# words7 (the per-row bound) for words; then gzips the rows. Also lists the cells read at a load over 36 (void, to read again).
set -u
H="$(cd "$(dirname "$0")/.." && pwd)"; R="$H/../rows/$2"; L="$H/../logs"; E="$1"; T="$3"
all=$(ls "$R"/p[3456]-*.wi8.$E.*.rows.json* 2>/dev/null) || { echo "no rows for $E"; exit 1; }
F=$(echo "$all" | grep -vE -- "/p[3456]-seat-|-overlay-|/p6-")
node "$H/m13/judge13.mjs" $F > "$L/$T-judge8-$E.txt"
node "$H/m13/judge13.mjs" $F --json > "$L/$T-judge8-$E.json"
node "$H/m4/gates4.mjs" "$L/$T-judge8-$E.json" > "$L/$T-gates8-$E.txt"
S=$(echo "$all" | grep -E -- "/p[345]-(seat|seatset)-"); [ -n "$S" ] && node "$H/m3/seat4.mjs" $S > "$L/$T-seat-$E.txt"
S=$(echo "$all" | grep -- "p3-scope\|p3-swap-xf-fine"); [ -n "$S" ] && node "$H/g9b.mjs" $S > "$L/$T-g9-$E.txt"
node "$H/read2.mjs" $all > "$L/$T-read2-$E.txt"
node "$H/m6/read6.mjs" $all > "$L/$T-read6-$E.txt"; node "$H/m12/read12.mjs" $all > "$L/$T-read12-$E.txt"
S=$(echo "$all" | grep -E -- "-hover-|p6-press"); [ -n "$S" ] && node "$H/m7/g6c.mjs" $S > "$L/$T-g6-$E.txt"
S=$(echo "$all" | grep -- "p6-words"); [ -n "$S" ] && node "$H/m7/words7.mjs" $S > "$L/$T-words-$E.txt"
S=$(echo "$all" | grep -- "-overlay-"); [ -n "$S" ] && { node "$H/overlay3.mjs" $S > "$L/$T-overlay-$E.txt" 2>&1; node "$H/m13/judge13.mjs" $S >> "$L/$T-overlay-$E.txt" 2>&1; }
node -e '
const fs=require("fs"),z=require("zlib");const out=[];
for(const f of process.argv.slice(1)){const raw=fs.readFileSync(f);const d=JSON.parse((f.endsWith(".gz")?z.gunzipSync(raw):raw).toString());const l=d.meta.load||[0,0];if(Math.max(...l)>36)out.push(d.meta.scenario+" "+l.join("/"));}
console.log(out.length?out.join("\n"):"none");' $all > "$L/$T-void-$E.txt"
for f in "$R"/p[3456]-*.wi8.$E.*.rows.json; do [ -f "$f" ] && gzip -f "$f"; done
echo done
