#!/usr/bin/env bash
# b3.sh <engine>: MEASURE-12 part S, S3's cells on S3's build (.s12-tree's dist-tip and wdist-tip), run INSIDE one guarded
# run (WebKit: --exclusive webkit, 2287): p3-seatset-rm two takes (the plate's edges by s12/rmedge12.py, ink10's overlap,
# judge12), gregg's figure dock with its reduce branch in and out (m12/rails12.mjs --only gregg), G-10 on the eased plate
# (m12/inv12.mjs --only g10) and rmvar's five variants (m11/inv11.mjs --only rmvar). Logs logs/s12/s3-*.<engine>.*;
# rows rows/s12-s3.<engine>/.
set -u
E="$1"; H="${S12_H:-}"; [ -n "$H" ] || H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs/s12"
W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8; T="${S12_TREE:-$W/.s12-tree}"; LAB="${S12_LAB:-s3}"; cd "$H"
SC() { for d in scenarios-m12 scenarios-m11 scenarios-m10 scenarios-m9 scenarios-m6 scenarios-m5 scenarios-m3; do [ -f "$H/$d/$1.json" ] && { echo "$d/$1.json"; return; }; done; }
P() { node m12/probe12.mjs "$W" dock-wi8 "$(SC "$1")" --port 5592 --engine "$E" --out "$2" --no-strip 2>&1 | cut -c1-140; }
export -f SC P; export E W H
R="$H/../rows/s12-$LAB.$E"; rm -rf "$R"
echo "== $(date '+%F %T') $LAB b3 $E load $(sysctl -n vm.loadavg)" | tee -a "$L/q.log"
bash m12/serve12.sh "$T" dist-tip 5592 -- bash -c "P p3-seatset-rm $R/take1; P p3-seatset-rm $R/take2; node m12/rails12.mjs 5592 $LAB --engine $E --only gregg > $L/$LAB-rails.$E.txt 2>&1" > "$L/$LAB-probe.$E.txt" 2>&1
node m12/inv12.mjs "$E" "$LAB=$T/wdist-tip" "$L/$LAB-g10.$E.json" --only g10 > "$L/$LAB-g10.$E.txt" 2>&1
node m11/inv11.mjs "$E" "$LAB=$T/wdist-tip" "$L/$LAB-rmvar.$E.json" --only rmvar > "$L/$LAB-rmvar.$E.txt" 2>&1
F=$(find "$R" -name '*.rows.json' | sort)
{ python3 s12/rmedge12.py $F; node m10/ink10.mjs $F; node m12/judge12.mjs $F; } > "$L/$LAB-read.$E.txt" 2>&1
echo "== $(date '+%F %T') $LAB b3 $E done" | tee -a "$L/q.log"
