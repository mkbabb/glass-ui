#!/usr/bin/env bash
# chainB.sh: MEASURE-14 part H.4, RU-384, RU-385 and RU-386's causes, one guarded run at a time: B's held layout on the
# d14 diag build (dist-plant13: d14-carrier+diag13-face+d14-faces) in Chromium, WebKit 2287 and 2311 (with the loop-error
# reader); the twelve reversal cells on the same build, both engines (rows/m14-rev.<engine>); gregg's figure dock under
# Reduce Motion, branch in and out, 1440 and 390, on v11.3.1 (.m13-1131/gdist14) and on the tip (.s13-tree/gdist14), in
# Chromium, WebKit 2287 and 2311. A VOID run (exit 86) is taken again.
H="$(cd "$(dirname "$0")/.." && pwd)"; cd "$H"; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8; T=$W/.s13-tree; V=$W/.m13-1131; L=../logs/m14
r() { for k in 1 2 3; do bash m14/run14.sh "$@"; rc=$?; [ $rc = 86 ] || return $rc; done; }
grep -q "BUILT d14-carrier+diag13-face+d14-faces" $T/dist-plant13/plant14.txt || { echo "dist-plant13 is not the d14 diag build" > $L/chainB.err; exit 2; }
r bheld chromium $T dist-plant13 5642 -- node m14/bheld14.mjs 5642 $L/bheld.chromium.json > $L/bheld.chromium.txt 2>&1
r bheld webkit $T dist-plant13 5642 -- node m14/bheld14.mjs 5642 $L/bheld.webkit.json --engine webkit > $L/bheld.webkit.txt 2>&1
r bheld-2311 wk2311 $T dist-plant13 5642 -- node m14/bheld14.mjs 5642 $L/bheld.webkit-2311.json --engine webkit --wk 2311 > $L/bheld.webkit-2311.txt 2>&1
for E in chromium webkit; do
  r rev $E $T dist-plant13 5642 -- sh -c 'for s in p3-rev-fold-25-ptr p3-rev-fold-50-ptr p3-rev-fold-75-ptr p3-rev-fold-25-press p3-rev-fold-50-press p3-rev-fold-75-press p3-rev-unfold-25-out p3-rev-unfold-50-out p3-rev-unfold-75-out p3-rev-unfold-25-esc p3-rev-unfold-50-esc p3-rev-unfold-75-esc; do node m12/probe12.mjs '"$W"' dock-wi8 scenarios-m12/$s.json --port 5642 --engine '"$E"' --out ../rows/m14-rev.'"$E"' --no-strip 2>&1 | cut -c1-140; done' > $L/rev.$E.txt 2>&1
done
for tr in v1131:$V tip:$T; do
  n=${tr%%:*}; d=${tr#*:}
  r rails-$n chromium $d gdist14 5643 -- node m14/rails14.mjs 5643 $n --only gregg > $L/rails-$n.chromium.txt 2>&1
  r rails-$n webkit $d gdist14 5643 -- node m14/rails14.mjs 5643 $n --only gregg --engine webkit > $L/rails-$n.webkit.txt 2>&1
  r rails-$n-2311 wk2311 $d gdist14 5643 -- node m14/rails14.mjs 5643 $n --only gregg --engine webkit --wk 2311 > $L/rails-$n.webkit-2311.txt 2>&1
done
echo done > $L/chainB.done
