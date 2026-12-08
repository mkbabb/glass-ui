#!/usr/bin/env bash
# buildplant11.sh <plant>[+<plant>...]: MEASURE-11 part H (m10/buildplant10.sh with m11/plant11.py). The plant applied to .m10-tip's src (m11/plant11.py), the demo
# built to .m10-tip/dist-plant (VITE_DOCK_HOLD=1, source maps) under the guard, the plant reverted and the tree checked
# clean (pm/clean.py) whatever the build did. The item that reads it deletes dist-plant when its cells are read.
set -u; export PYTHONDONTWRITEBYTECODE=1
# MEASURE-11: the demo build (about 7 s) runs `--light`, as a quick command; the heavy queue held it 6 min at 10:23.
H="$(cd "$(dirname "$0")/.." && pwd)"; T=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.m10-tip
L="$H/../logs"; NAME="$1"
python3 "$H/m11/plant11.py" "$T" "$NAME" apply || exit 2
echo "$(date '+%F %T') buildplant11 $NAME start load $(sysctl -n vm.loadavg)" >> "$L/m10-q.log"
(cd "$T" && ~/.claude/guard/guarded --light --timeout 10 -- sh -c "VITE_DOCK_HOLD=1 node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts --outDir dist-plant --emptyOutDir --sourcemap > '$L/m10-buildplant-$NAME.log' 2>&1")
rc=$?
python3 "$H/m11/plant11.py" "$T" "$NAME" revert
python3 "$H/pm/clean.py" "$T" || exit 3
echo "$(date '+%F %T') buildplant11 $NAME rc=$rc" >> "$L/m10-q.log"
echo "$(date '+%F %T') dist-plant built for $NAME" >> "$L/m10-disk.log"
exit $rc
