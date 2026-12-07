#!/usr/bin/env bash
# MEASURE-10 H8: the Chromium readings on the tip's build (dist-m10, 5591), each item holding the seat (m10/seat10.py).
# <only> (optional) names the items to run. Logs: logs/m10-*-h8-*.chromium.json, rows/m10-h8/, logs/m10-h8-build.out.
set -u; cd "$(dirname "$0")/../.."; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8; G=~/.claude/guard/guarded
ONLY="${1:-cells face adds probes judge}"
run() { local name="$1" mins="$2"; shift 2; echo "$(date '+%T') $name"; python3 m10/seat10.py $G --timeout "$mins" -- ./m10/at10.sh "$name.chromium" "$@"; local rc=$?; echo "$(date '+%T') $name rc=$rc"; [ $rc = 75 ] && { echo "guard REFUSED"; exit 75; }; return 0; }
has() { case " $ONLY " in *" $1 "*) return 0;; esac; return 1; }
if has cells; then
  run h8-cells 15 node m10/cells10.mjs 5591 h8-tip
  run h8-cells-hc1live 10 node m10/cells10.mjs 5591 h8-tip-hc1live --only hc1 --q "&reserve=live"
  run h8-cells-ringinset 10 node m10/cells10.mjs 5591 h8-tip-ringinset --only ringd --q "&inset=1"
fi
has face && run h8-face 15 node m10/face10.mjs 5591 h8-tip
has adds && run h8-adds 10 node m10/adds10.mjs 5591 h8-tip
if has probes; then
  mkdir -p ../rows/m10-h8
  for s in scenarios-m9/p9-persist-fine.json scenarios-m10/p10-kfedge-fine.json scenarios-m10/p3-seatset-fine.json scenarios-m10/p3-seatset-coarse.json scenarios-m10/p3-seatset-rm.json scenarios-m10/p10-seatset184-fine.json scenarios-m10/p10-seatset184-coarse.json scenarios-m9/p9-press-fine.json scenarios-m3/p3-seat-long-coarse.json; do
    n=$(basename "$s" .json); ls ../rows/m10-h8/$n.wi8.chromium.*.rows.json >/dev/null 2>&1 && continue
    run "h8-probe-$n" 10 node probe.mjs $W dock-wi8 $s --port 5591 --engine chromium --out ../rows/m10-h8 --no-strip
  done
fi
if has judge; then
  R=../rows/m10-h8; E=chromium
  echo "-- ride (RU-144): w-persist's persistent regions"; node m10/law10.mjs --q persistent.x,pend.r $R/p9-persist-fine.wi8.$E.*.rows.json
  echo "-- w-kfedge in the edge recipe: Play still (RU-144)"; node m10/law10.mjs --q plate.l,plate.r --still play.x $R/p10-kfedge-fine.wi8.$E.*.rows.json
  echo "-- the seat-set glide (RU-161)"; node m10/law10.mjs --q plate.l,plate.r $R/p3-seatset-*.wi8.$E.*.rows.json $R/p10-seatset184-*.wi8.$E.*.rows.json
  echo "-- hard cell 4 on the fold (RU-143)"; node m10/law10.mjs --q plate.l,plate.r ../rows/m10-h7/p3-fold-wide-*.wi8.$E.*.rows.json ../rows/m10-h7/p10-edge-*.wi8.$E.*.rows.json
  echo "-- hard cell 5, the press (G-6's g6d)"; node m9/g6d.mjs $R/p9-press-fine.wi8.$E.*.rows.json
  echo "-- hard cell 5, the reach (law 7)"; node m10/law10.mjs --q seat#0.x,seat#9.x $R/p3-seat-long-coarse.wi8.$E.*.rows.json
fi
