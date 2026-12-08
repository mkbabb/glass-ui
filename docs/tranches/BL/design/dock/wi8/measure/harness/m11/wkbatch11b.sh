#!/usr/bin/env bash
# wkbatch11b.sh: MEASURE-11 part H, the second WebKit batch (one --exclusive webkit run): the critic's press cells (fixed
# to press a whole seat of the port) on both witness builds; RU-195's plant (wdist-ru195: pressIsInside by contains)
# on the shadow-root press; and RU-200's reading, the reduced-motion fold of p3-fold-flow-rm and p3-fold-outlet-rm read
# ten times each on the tip's build (dist-m10 on 5591), rows to rows/m11-h5-rmfade/. Log: logs/m11-wkbatch-b.txt.
set -u
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs"; T=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.m10-tip; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8; G=~/.claude/guard/guarded
mkdir -p "$H/../rows/m11-h5-rmfade"
cat > "$L/.m11-wkbatch-b.sh" <<INNER
set -u
cd "$H"
node m11/inv11.mjs webkit tip=$T/wdist-tip,v1122=$W/.m11-1122/wdist-v1122 ../logs/m11-h-inv-press.webkit.json --only press 2>&1 | cut -c1-300
node m11/inv11.mjs webkit ru195=$T/wdist-ru195 ../logs/m11-h-inv-ru195.webkit.json --only shadowpress 2>&1 | cut -c1-300
for k in 1 2 3 4 5 6 7 8 9 10; do for c in p3-fold-flow-rm p3-fold-outlet-rm; do mkdir -p ../rows/m11-h5-rmfade/\$k; node probe.mjs $W dock-wi8 scenarios-m3/\$c.json --port 5591 --engine webkit --out ../rows/m11-h5-rmfade/\$k --no-strip 2>&1 | cut -c1-160; done; done
INNER
"$H/m10/serve10.sh" prev start >> "$L/m11-wkbatch-b.txt" 2>&1
echo "== wkbatch11b $(date '+%F %T')" >> "$L/m11-wkbatch-b.txt"
(cd "$H" && $G --exclusive webkit --timeout 60 -- bash "$L/.m11-wkbatch-b.sh") >> "$L/m11-wkbatch-b.txt" 2>&1
echo "webkit rc=$? $(date '+%F %T')" >> "$L/m11-wkbatch-b.txt"
rm -f "$L/.m11-wkbatch-b.sh"
