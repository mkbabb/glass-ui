#!/usr/bin/env bash
# sums.sh: every round-7 reading summed into readings/r7/sums.txt (rimsum, rjsum, sum, round 4's
# rail analyzer, the seat cells and the rim's streams on the round-3 critic's page).
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
R=$L/readings/r7
C=$L/tools/r7
{
for e in chromium webkit; do
    echo "######## $e"
    for f in rim-cure rim-r6 rim-o29 rim-cure-reduce; do
        [ -f "$R/$e-$f.json" ] && { echo "== $e-$f"; node "$C/rimsum.mjs" "$R/$e-$f.json" | grep -E "TALLY|WHOLE|ERROR"; }
    done
    for f in rjump rjump-low rjump-c rjump-low-c; do
        [ -f "$R/$e-$f.json" ] && node "$C/rjsum.mjs" "$R/$e-$f.json"
    done
    for f in fold fold-refold fold-long kfade rimx chev fold-c fold-refold-c fold-long-c kfade-c; do
        [ -f "$R/$e-$f.json" ] && node "$C/sum.mjs" "$R/$e-$f.json"
    done
    [ -f "$R/$e-rail.json" ] && { echo "== $e-rail"; (cd "$L/tools/r4" && node analyze.mjs "$R/$e-rail.json"); }
    for f in c rim-c; do
        [ -f "$R/$e-$f.json" ] && { echo "== $e-$f"; node -e '
const j=JSON.parse(require("fs").readFileSync(process.argv[1]));
for (const [k,v] of Object.entries(j.cells)) console.log(k, JSON.stringify(v).slice(0,400));' "$R/$e-$f.json"; }
    done
done
} > "$R/sums.txt" 2>&1
wc -l "$R/sums.txt"
