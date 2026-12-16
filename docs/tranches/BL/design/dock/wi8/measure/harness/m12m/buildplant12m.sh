#!/usr/bin/env bash
# buildplant12m.sh: MEASURE-12 part M, buildplant11m.sh with m12m/plant12m.py. buildplant11m.sh: MEASURE-11 part M, m10/buildplant10.sh with m12m/plant12m.py (the merged tip's anchors). buildplant10.sh <plant>[+<plant>...]: MEASURE-10 part H. The plant applied to .m10-tip's src (m10/plant10.py), the demo
# built to .m10-tip/dist-plant (VITE_DOCK_HOLD=1, source maps) under the guard, the plant reverted and the tree checked
# clean (pm/clean.py) whatever the build did. The item that reads it deletes dist-plant when its cells are read.
set -u; export PYTHONDONTWRITEBYTECODE=1
H="$(cd "$(dirname "$0")/.." && pwd)"; T=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.m10-tip
L="$H/../logs"; NAME="$1"
python3 "$H/m12m/plant12m.py" "$T" "$NAME" apply || exit 2
echo "$(date '+%F %T') buildplant10 $NAME start load $(sysctl -n vm.loadavg)" >> "$L/m10-q.log"
(cd "$T" && ~/.claude/guard/guarded --timeout 25 -- sh -c "VITE_DOCK_HOLD=1 node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts --outDir dist-plant --emptyOutDir --sourcemap > '$L/m10-buildplant-$NAME.log' 2>&1")
rc=$?
python3 "$H/m12m/plant12m.py" "$T" "$NAME" revert
python3 "$H/pm/clean.py" "$T" || exit 3
echo "$(date '+%F %T') buildplant10 $NAME rc=$rc" >> "$L/m10-q.log"
echo "$(date '+%F %T') dist-plant built for $NAME" >> "$L/m10-disk.log"
exit $rc
