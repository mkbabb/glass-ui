#!/usr/bin/env bash
# b2.sh <engine>: MEASURE-12 part S, S2's cells on S2's build (.s12-tree's dist-tip), run INSIDE one guarded run (WebKit:
# --exclusive webkit, 2287): the three swap cells five takes each (RU-314 read again after RU-272's cure; the corner
# between RU-213's two rests, RU-272, RU-270, printed held by ORCH-LINES-11 item 8) and the outlet and region cells'
# first window (RU-271), judged by m12/judge12.mjs; and corner12's cells (RU-272's two, speedtest and w-tallrow). Logs logs/s12/<lab>-swap.<engine>.txt; rows rows/s12-<lab>.<engine>/.
set -u
E="$1"; H="${S12_H:-}"; [ -n "$H" ] || H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs/s12"
W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8; T="${S12_TREE:-$W/.s12-tree}"; LAB="${S12_LAB:-s2}"; cd "$H"
SC() { for d in scenarios-m12 scenarios-m11 scenarios-m10 scenarios-m9 scenarios-m6 scenarios-m5 scenarios-m3; do [ -f "$H/$d/$1.json" ] && { echo "$d/$1.json"; return; }; done; }
P() { node m12/probe12.mjs "$W" dock-wi8 "$(SC "$1")" --port 5592 --engine "$E" --out "$2" --no-strip 2>&1 | cut -c1-140; }
export -f SC P; export E W H
R="$H/../rows/s12-$LAB.$E"; rm -rf "$R"
echo "== $(date '+%F %T') $LAB b2 $E load $(sysctl -n vm.loadavg)" | tee -a "$L/q.log"
bash m12/serve12.sh "$T" dist-tip 5592 -- bash -c "for k in 1 2 3 4 5; do for s in p3-swap-xf-fine p3-swap-xf-coarse p3-swap-xf-dark; do P \$s $R/take\$k; done; done; for s in p3-fold-outlet-coarse p3-fold-outlet-dark p3-fold-outlet-fine p3-region-fine; do P \$s $R; done; node m12/corner12.mjs 5592 5592 $LAB --engine $E --only w-twoline,w-transport-coarse,w-speedtest,w-tallrow > $L/$LAB-corner.$E.txt 2>&1" > "$L/$LAB-probe.$E.txt" 2>&1
node m12/judge12.mjs $(find "$R" -name '*.rows.json' | sort) > "$L/$LAB-judge.$E.txt" 2>&1
echo "== $(date '+%F %T') $LAB b2 $E done" | tee -a "$L/q.log"
