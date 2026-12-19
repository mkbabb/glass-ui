#!/usr/bin/env bash
# build13.sh <state> [out]: MEASURE-13 part H. One build of the measure page (m13/dock-wi8.vue, VITE_DOCK_HOLD=1, source
# maps) over .m10-tip (the twelfth tip 01bbb68e7, src 5fe1aa045), with <state> `tip` or a plant of m13/plant13.py
# (`+`-joined) applied before the build and reverted after it (also on exit); the tree is then checked equal to its
# commit by pm/clean.py. The output goes to one reused directory, <out> (default dist-h13), which the build empties
# itself: no build tree is removed by any other route, and each plant's build replaces the last. A quick command
# (`guarded --light`). Log: logs/m13-build.log; disk lines in logs/m13-disk.log.
set -uo pipefail
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs"; ST="$1"; OUT="${2:-dist-h13}"
T=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.m10-tip; G=~/.claude/guard/guarded
PL="$H/m13/plant13.py"; log="$L/m13-build.log"
[ "$(cat "$T/.g16-ref")" = 01bbb68e7 ] || { echo "the tree is not 01bbb68e7" | tee -a "$log"; exit 2; }
[ -e "$T/node_modules" ] || ln -s /Users/mkbabb/Programming/glass-ui/node_modules "$T/node_modules"
revert() { if [ "$ST" != tip ]; then python3 -I "$PL" "$T" "$ST" revert >> "$log" 2>&1; fi; return 0; }
echo "== $(date '+%F %T') build13 $ST -> $OUT load $(sysctl -n vm.loadavg)" >> "$log"
if [ "$ST" != tip ]; then python3 -I "$PL" "$T" "$ST" apply >> "$log" 2>&1 || { echo "apply failed: $ST" | tee -a "$log"; exit 2; }; fi
trap revert EXIT INT TERM
cp "$H/m13/dock-wi8.vue" "$T/demo/__anim/mounts/dock-wi8.vue"
(cd "$T" && $G --light --timeout 10 -- sh -c "VITE_DOCK_HOLD=1 node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts --outDir $OUT --emptyOutDir --sourcemap" >> "$log" 2>&1); rc=$?
revert; trap - EXIT
cp "$H/m12/dock-wi8.vue" "$T/demo/__anim/mounts/dock-wi8.vue"
echo "$(date '+%F %T') $T/$OUT built from $ST (rc $rc), $(du -sh "$T/$OUT" 2>/dev/null | cut -f1)" >> "$L/m13-disk.log"
CLEAN_REF=01bbb68e7 python3 -I "$H/pm/clean.py" "$T" >> "$log" 2>&1 || { echo "TREE NOT CLEAN after $ST" | tee -a "$log"; exit 3; }
echo "-- $(date '+%F %T') build13 $ST rc=$rc" >> "$log"; exit $rc
